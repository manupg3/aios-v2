import { randomBytes } from 'node:crypto';
import { createAdminClient } from '@/lib/supabase/admin';
import { sendBookingCredentialsEmail } from '@/lib/email/booking-credentials';

export const BOOKING_TZ = 'America/Argentina/Buenos_Aires';

export type AvailabilityRule = {
  id: string;
  team_member_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  slot_minutes: number;
  active: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: string | null;
  active: boolean;
};

export type Booking = {
  id: string;
  team_member_id: string;
  client_name: string;
  client_email: string;
  company: string | null;
  industry: string | null;
  problem: string | null;
  start_at: string;
  end_at: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'no_show' | 'completed';
  notes: string | null;
};

export type Slot = {
  start: Date;
  end: Date;
  teamMemberId: string;
};

/**
 * Returns the wall-clock hour/minute of `date` interpreted in the booking
 * timezone. Used to compare against availability_rules.start_time which
 * is stored as a local TIME without zone.
 */
function localPartsAt(date: Date) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: BOOKING_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
    dayOfWeek: new Date(`${parts.year}-${parts.month}-${parts.day}T12:00:00Z`).getUTCDay(),
  };
}

/**
 * Convert (date in BOOKING_TZ, hh:mm) into a real UTC Date. Naïvely we'd
 * construct `new Date('YYYY-MM-DDTHH:MM:00-03:00')`, but Argentina's offset
 * is fixed at -03:00 (no DST), so we lean on that here. If we ever expand
 * timezones we'd swap this for a tz-aware lib.
 */
function dateAtLocalTime(year: number, month: number, day: number, time: string) {
  const [h, m] = time.split(':').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');
  return new Date(`${year}-${pad(month)}-${pad(day)}T${pad(h)}:${pad(m)}:00-03:00`);
}

export async function listActiveTeamMembers(): Promise<TeamMember[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('team_members')
    .select('id, name, email, role, active')
    .eq('active', true);
  if (error) {
    console.error('[bookings] listActiveTeamMembers:', error);
    return [];
  }
  return (data ?? []) as TeamMember[];
}

export async function listAvailabilityRules(): Promise<AvailabilityRule[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('availability_rules')
    .select('*')
    .eq('active', true);
  if (error) {
    console.error('[bookings] listAvailabilityRules:', error);
    return [];
  }
  return (data ?? []) as AvailabilityRule[];
}

/**
 * Build candidate slots between `from` and `to` (UTC) based on team member
 * availability rules and the daily slot granularity. Caller is expected to
 * subtract already-booked slots afterwards.
 */
export function generateCandidateSlots(
  rules: AvailabilityRule[],
  from: Date,
  to: Date,
  slotDurationMinutes: number,
): Slot[] {
  const slots: Slot[] = [];
  const DAY_MS = 24 * 60 * 60_000;
  // Iterate from one UTC day before `from` to one UTC day after `to`. Reason:
  // for negative-offset timezones (ART is UTC-3) the UTC midnight of day D
  // maps to local 21:00 of day D-1, so a naïve `from → to` UTC sweep can skip
  // an entire local day at the boundary. The inner filter (`slotStart < from
  // || slotEnd > to`) drops anything outside the requested range anyway.
  const cursor = new Date(from.getTime() - DAY_MS);
  cursor.setUTCHours(0, 0, 0, 0);
  const stopAt = to.getTime() + DAY_MS;

  while (cursor.getTime() < stopAt) {
    const parts = localPartsAt(cursor);
    const dailyRules = rules.filter((r) => r.day_of_week === parts.dayOfWeek);

    for (const rule of dailyRules) {
      const windowStart = dateAtLocalTime(parts.year, parts.month, parts.day, rule.start_time);
      const windowEnd = dateAtLocalTime(parts.year, parts.month, parts.day, rule.end_time);
      const step = rule.slot_minutes * 60_000;
      const duration = slotDurationMinutes * 60_000;

      for (let t = windowStart.getTime(); t + duration <= windowEnd.getTime(); t += step) {
        const slotStart = new Date(t);
        const slotEnd = new Date(t + duration);
        if (slotStart < from || slotEnd > to) continue;
        slots.push({ start: slotStart, end: slotEnd, teamMemberId: rule.team_member_id });
      }
    }

    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return slots;
}

export async function listBookingsInRange(from: Date, to: Date): Promise<Booking[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .in('status', ['pending', 'confirmed'])
    .gte('start_at', from.toISOString())
    .lt('start_at', to.toISOString());
  if (error) {
    console.error('[bookings] listBookingsInRange:', error);
    return [];
  }
  return (data ?? []) as Booking[];
}

export type AvailableSlot = {
  start: string;
  end: string;
  teamMemberIds: string[];
};

/**
 * Returns all available start times in the range, deduped across team
 * members. The lead does not pick a team member — assignment happens at
 * booking time (round-robin across whoever is free at that slot).
 */
export async function getAvailableSlots(
  from: Date,
  to: Date,
  slotDurationMinutes = 60,
): Promise<AvailableSlot[]> {
  const [rules, taken] = await Promise.all([
    listAvailabilityRules(),
    listBookingsInRange(from, to),
  ]);
  const candidates = generateCandidateSlots(rules, from, to, slotDurationMinutes);

  const takenByMember = new Map<string, Array<[number, number]>>();
  for (const b of taken) {
    const arr = takenByMember.get(b.team_member_id) ?? [];
    arr.push([new Date(b.start_at).getTime(), new Date(b.end_at).getTime()]);
    takenByMember.set(b.team_member_id, arr);
  }

  const bucket = new Map<string, AvailableSlot>();
  for (const slot of candidates) {
    const overlaps = (takenByMember.get(slot.teamMemberId) ?? []).some(
      ([ts, te]) => ts < slot.end.getTime() && te > slot.start.getTime(),
    );
    if (overlaps) continue;
    const key = slot.start.toISOString();
    const existing = bucket.get(key);
    if (existing) {
      if (!existing.teamMemberIds.includes(slot.teamMemberId)) {
        existing.teamMemberIds.push(slot.teamMemberId);
      }
    } else {
      bucket.set(key, {
        start: slot.start.toISOString(),
        end: slot.end.toISOString(),
        teamMemberIds: [slot.teamMemberId],
      });
    }
  }

  return Array.from(bucket.values()).sort((a, b) => a.start.localeCompare(b.start));
}

export type BookingWithMember = Booking & {
  team_member_name: string | null;
  team_member_email: string | null;
};

export async function listAllBookings(): Promise<BookingWithMember[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('bookings')
    .select('*, team_members!inner(name, email)')
    .order('start_at', { ascending: false });
  if (error) {
    console.error('[bookings] listAllBookings:', error);
    return [];
  }
  type Row = Booking & { team_members: { name: string; email: string } | null };
  return ((data ?? []) as unknown as Row[]).map((row) => ({
    ...row,
    team_member_name: row.team_members?.name ?? null,
    team_member_email: row.team_members?.email ?? null,
  }));
}

export async function updateBookingStatus(
  bookingId: string,
  status: Booking['status'],
  extras: { cancel_reason?: string; notes?: string } = {},
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = createAdminClient();
  const payload = {
    status,
    cancel_reason: extras.cancel_reason ?? null,
    ...(extras.notes !== undefined ? { notes: extras.notes } : {}),
    updated_at: new Date().toISOString(),
  };
  const { error } = await supabase
    .from('bookings')
    .update(payload as unknown as never)
    .eq('id', bookingId);
  if (error) {
    console.error('[bookings] updateBookingStatus:', error);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export type ProvisionLeadResult = {
  profileId: string | null;
  accountCreated: boolean;
  /**
   * Plaintext default password we set on the new account. Returned to the
   * success page only when accountCreated=true so the user has a fallback
   * if the credential email fails to deliver. Never persisted server-side.
   */
  initialPassword: string | null;
  /** True when the credentials email was successfully handed off to Resend. */
  emailSent: boolean;
  loginUrl: string;
};

const PASSWORD_CHARS =
  'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';

/**
 * 14 chars, mixed-case alphanumeric. Skips look-alike characters
 * (0/O/I/l/1) so anyone reading from email can type it without confusion.
 */
function generateInitialPassword(): string {
  const bytes = randomBytes(14);
  let out = '';
  for (const b of bytes) {
    out += PASSWORD_CHARS[b % PASSWORD_CHARS.length];
  }
  return `Aios-${out}`;
}

/**
 * Provisions a portal account for a lead that just booked a call. Creates the
 * Supabase auth user if it doesn't exist, upserts a profile row pre-filled
 * with the booking context (so onboarding shows their data already), links
 * the booking to the new profile, and asks Supabase Auth to email a magic
 * link so the lead can enter the portal in one click.
 *
 * Failures here never abort the booking — we log and continue. The booking
 * exists; the lead can still create a portal account manually later.
 */
export async function provisionLeadAccount(input: {
  bookingId: string | null;
  clientName: string;
  clientEmail: string;
  company?: string | null;
  industry?: string | null;
  /** Used for the login URL in the credentials email + button. */
  portalOrigin: string;
  /** Human-friendly date/time string to show in the email body. */
  callDateTime: string;
}): Promise<ProvisionLeadResult> {
  const admin = createAdminClient();
  const email = input.clientEmail.toLowerCase();
  const loginUrl = `${input.portalOrigin}/login`;
  const result: ProvisionLeadResult = {
    profileId: null,
    accountCreated: false,
    initialPassword: null,
    emailSent: false,
    loginUrl,
  };

  // Look up an existing auth user by email. Supabase admin SDK has no
  // get-by-email helper, so we page through listUsers — fine at our volume.
  let userId: string | null = null;
  try {
    const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
    if (error) throw error;
    const match = data.users.find((u) => u.email?.toLowerCase() === email);
    userId = match?.id ?? null;
  } catch (err) {
    console.error('[provisionLeadAccount] listUsers:', err);
  }

  // Create the auth user with an auto-generated password. The lead receives
  // those credentials by email and is expected to change the password from
  // their profile after the first login. If a user with that email already
  // exists (returning lead) we leave their password untouched.
  if (!userId) {
    const password = generateInitialPassword();
    try {
      const { data, error } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          role: 'client',
          name: input.clientName,
          source: 'booking',
        },
      });
      if (error) {
        const msg = error.message?.toLowerCase() ?? '';
        if (!msg.includes('already') && !msg.includes('exists')) {
          console.error('[provisionLeadAccount] createUser:', error);
        }
      } else if (data.user?.id) {
        userId = data.user.id;
        result.accountCreated = true;
        result.initialPassword = password;
      }
    } catch (err) {
      console.error('[provisionLeadAccount] createUser threw:', err);
    }
  }

  // Pre-fill profile so onboarding shows their data already.
  if (userId) {
    const [firstName, ...rest] = input.clientName.trim().split(/\s+/);
    const profilePayload = {
      id: userId,
      first_name: firstName ?? null,
      last_name: rest.join(' ') || null,
      company_name: input.company ?? null,
      industry: input.industry ?? null,
      contact_email: email,
      account_status: 'lead',
    };
    const { error: upsertErr } = await admin
      .from('profiles')
      .upsert(profilePayload as unknown as never, { onConflict: 'id' });
    if (upsertErr) {
      console.error('[provisionLeadAccount] profiles upsert:', upsertErr);
    } else {
      result.profileId = userId;
    }

    // Link the booking we just created to this profile.
    if (input.bookingId) {
      const { error: linkErr } = await admin
        .from('bookings')
        .update({ profile_id: userId } as unknown as never)
        .eq('id', input.bookingId);
      if (linkErr) {
        console.error('[provisionLeadAccount] booking link:', linkErr);
      }
    }
  }

  // Send the credentials email via Resend. Best-effort: if RESEND_API_KEY is
  // unset or the API fails the booking still goes through and the success
  // page falls back to displaying the password inline.
  if (result.initialPassword) {
    const send = await sendBookingCredentialsEmail({
      to: email,
      name: input.clientName,
      email,
      password: result.initialPassword,
      loginUrl,
      callDateTime: input.callDateTime,
    });
    result.emailSent = send.ok;
  }

  return result;
}

export async function linkBookingsToProfile(email: string, profileId: string) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('bookings')
    .update({ profile_id: profileId } as unknown as never)
    .eq('client_email', email.toLowerCase())
    .is('profile_id', null);
  if (error) {
    console.error('[bookings] linkBookingsToProfile:', error);
  }
}

// ----------------------------------------------------------------
// Team members admin CRUD
// ----------------------------------------------------------------

export type TeamMemberWithRules = TeamMember & {
  rules: AvailabilityRule[];
};

export async function listAllTeamMembers(): Promise<TeamMemberWithRules[]> {
  const supabase = createAdminClient();
  const [{ data: members, error: mErr }, { data: rules, error: rErr }] = await Promise.all([
    supabase.from('team_members').select('*').order('created_at', { ascending: true }),
    supabase.from('availability_rules').select('*'),
  ]);
  if (mErr) {
    console.error('[bookings] listAllTeamMembers members:', mErr);
    return [];
  }
  if (rErr) {
    console.error('[bookings] listAllTeamMembers rules:', rErr);
  }
  const ruleMap = new Map<string, AvailabilityRule[]>();
  for (const r of (rules ?? []) as AvailabilityRule[]) {
    const arr = ruleMap.get(r.team_member_id) ?? [];
    arr.push(r);
    ruleMap.set(r.team_member_id, arr);
  }
  return ((members ?? []) as TeamMember[]).map((m) => ({
    ...m,
    rules: ruleMap.get(m.id) ?? [],
  }));
}

export async function createTeamMember(input: {
  name: string;
  email: string;
  role?: string;
}): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const supabase = createAdminClient();
  const payload = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role?.trim() || null,
    active: true,
  };
  const { data, error } = await supabase
    .from('team_members')
    .insert(payload as unknown as never)
    .select('id')
    .single();
  if (error || !data) {
    return { ok: false, error: error?.message ?? 'No se pudo crear el integrante' };
  }
  return { ok: true, id: (data as { id: string }).id };
}

export async function setTeamMemberActive(id: string, active: boolean) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('team_members')
    .update({ active } as unknown as never)
    .eq('id', id);
  if (error) {
    return { ok: false as const, error: error.message };
  }
  return { ok: true as const };
}

export async function replaceAvailabilityRules(
  teamMemberId: string,
  rules: Array<Omit<AvailabilityRule, 'id' | 'team_member_id' | 'active'>>,
) {
  const supabase = createAdminClient();
  const { error: delErr } = await supabase
    .from('availability_rules')
    .delete()
    .eq('team_member_id', teamMemberId);
  if (delErr) return { ok: false as const, error: delErr.message };

  if (rules.length === 0) return { ok: true as const };

  const payload = rules.map((r) => ({
    team_member_id: teamMemberId,
    day_of_week: r.day_of_week,
    start_time: r.start_time,
    end_time: r.end_time,
    slot_minutes: r.slot_minutes,
    active: true,
  }));
  const { error: insErr } = await supabase
    .from('availability_rules')
    .insert(payload as unknown as never);
  if (insErr) return { ok: false as const, error: insErr.message };
  return { ok: true as const };
}

export type CreateBookingInput = {
  startAt: string;
  endAt: string;
  clientName: string;
  clientEmail: string;
  company?: string;
  industry?: string;
  problem?: string;
};

export type CreateBookingResult =
  | { ok: true; booking: Booking; teamMember: TeamMember }
  | { ok: false; error: string };

/**
 * Atomically assigns a free team member for the requested slot and inserts
 * the booking. The PG exclusion constraint guards against a race winning a
 * double-booking — if it fires, we retry once with the next candidate.
 */
export async function createBooking(input: CreateBookingInput): Promise<CreateBookingResult> {
  const start = new Date(input.startAt);
  const end = new Date(input.endAt);
  if (!(start < end)) return { ok: false, error: 'Rango horario inválido' };
  if (start.getTime() < Date.now() + 60 * 60_000) {
    return { ok: false, error: 'El horario elegido ya pasó o es demasiado próximo' };
  }
  if (!input.clientName.trim() || !input.clientEmail.trim()) {
    return { ok: false, error: 'Faltan datos de contacto' };
  }

  const slots = await getAvailableSlots(
    new Date(start.getTime() - 60_000),
    new Date(end.getTime() + 60_000),
    Math.round((end.getTime() - start.getTime()) / 60_000),
  );
  const match = slots.find((s) => s.start === input.startAt && s.end === input.endAt);
  if (!match || match.teamMemberIds.length === 0) {
    return { ok: false, error: 'Ese horario ya no está disponible. Probá otro.' };
  }

  const supabase = createAdminClient();
  const candidates = [...match.teamMemberIds].sort(() => Math.random() - 0.5);

  for (const memberId of candidates) {
    const payload = {
      team_member_id: memberId,
      client_name: input.clientName.trim(),
      client_email: input.clientEmail.trim().toLowerCase(),
      company: input.company?.trim() || null,
      industry: input.industry?.trim() || null,
      problem: input.problem?.trim() || null,
      start_at: input.startAt,
      end_at: input.endAt,
      status: 'confirmed' as const,
    };
    const { data, error } = await supabase
      .from('bookings')
      // The admin client lacks generated types so .insert() infers `never`.
      // Cast through unknown to bypass without losing payload safety above.
      .insert(payload as unknown as never)
      .select('*')
      .single();

    if (!error && data) {
      const { data: tm } = await supabase
        .from('team_members')
        .select('id, name, email, role, active')
        .eq('id', memberId)
        .single();
      return {
        ok: true,
        booking: data as Booking,
        teamMember: (tm ?? { id: memberId, name: 'Equipo Aios', email: '', role: null, active: true }) as TeamMember,
      };
    }
    // Exclusion constraint fired (race) → try next candidate.
    if (error && error.code !== '23P01') {
      console.error('[bookings] createBooking insert:', error);
      return { ok: false, error: 'No pudimos guardar la reserva. Intentá de nuevo.' };
    }
  }

  return { ok: false, error: 'Ese horario ya no está disponible. Probá otro.' };
}
