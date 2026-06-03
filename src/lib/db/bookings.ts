import { createAdminClient } from '@/lib/supabase/admin';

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
  const cursor = new Date(from);
  cursor.setUTCHours(0, 0, 0, 0);

  while (cursor < to) {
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
