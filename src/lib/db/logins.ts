import { headers } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';

export type LoginMethod = 'password' | 'magiclink' | 'invite' | 'recovery';

export type ClientLogin = {
  id: string;
  created_at: string;
  user_id: string | null;
  email: string;
  method: LoginMethod;
  success: boolean;
  failure_reason: string | null;
  ip_address: string | null;
  user_agent: string | null;
};

export type ClientLoginWithProfile = ClientLogin & {
  profile_first_name: string | null;
  profile_last_name: string | null;
  profile_company_name: string | null;
};

async function captureRequestMeta() {
  const h = await headers();
  // Common proxy headers — Vercel sets x-forwarded-for. Fall back through the
  // usual suspects so this also works behind nginx or self-hosted setups.
  const ip =
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    h.get('x-real-ip') ??
    h.get('cf-connecting-ip') ??
    null;
  const userAgent = h.get('user-agent');
  return { ip, userAgent };
}

export async function recordLogin(input: {
  email: string;
  userId?: string | null;
  method?: LoginMethod;
  success: boolean;
  failureReason?: string;
}) {
  const { ip, userAgent } = await captureRequestMeta();
  let admin;
  try {
    admin = createAdminClient();
  } catch (error) {
    console.error('[recordLogin] admin client unavailable', error);
    return;
  }
  const payload = {
    email: input.email.toLowerCase(),
    user_id: input.userId ?? null,
    method: input.method ?? 'password',
    success: input.success,
    failure_reason: input.failureReason ?? null,
    ip_address: ip,
    user_agent: userAgent,
  };
  const { error } = await admin
    .from('client_logins')
    .insert(payload as unknown as never);
  if (error) {
    console.error('[recordLogin]', error);
  }
}

export async function listClientLogins(limit = 200): Promise<ClientLoginWithProfile[]> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('client_logins')
    .select('id, created_at, user_id, email, method, success, failure_reason, ip_address, user_agent')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) {
    console.error('[listClientLogins]', error);
    return [];
  }

  const rows = (data ?? []) as unknown as ClientLogin[];
  const userIds = Array.from(new Set(rows.map((row) => row.user_id).filter((id): id is string => !!id)));
  const emails = Array.from(new Set(rows.map((row) => row.email.toLowerCase())));
  const profileById = new Map<string, ProfileLookup>();
  const profileByEmail = new Map<string, ProfileLookup>();

  if (userIds.length > 0) {
    const { data: profiles, error: profileError } = await admin
      .from('profiles')
      .select('id, contact_email, first_name, last_name, company_name')
      .in('id', userIds);
    if (profileError) {
      console.error('[listClientLogins] profiles by id', profileError);
    } else {
      for (const profile of (profiles ?? []) as unknown as ProfileLookup[]) {
        profileById.set(profile.id, profile);
        if (profile.contact_email) profileByEmail.set(profile.contact_email.toLowerCase(), profile);
      }
    }
  }

  const missingEmails = emails.filter((email) => !profileByEmail.has(email));
  if (missingEmails.length > 0) {
    const { data: profiles, error: profileError } = await admin
      .from('profiles')
      .select('id, contact_email, first_name, last_name, company_name')
      .in('contact_email', missingEmails);
    if (profileError) {
      console.error('[listClientLogins] profiles by email', profileError);
    } else {
      for (const profile of (profiles ?? []) as unknown as ProfileLookup[]) {
        profileById.set(profile.id, profile);
        if (profile.contact_email) profileByEmail.set(profile.contact_email.toLowerCase(), profile);
      }
    }
  }

  return rows.map((row) => {
    const profile =
      (row.user_id ? profileById.get(row.user_id) : null) ??
      profileByEmail.get(row.email.toLowerCase()) ??
      null;
    return {
      ...row,
      profile_first_name: profile?.first_name ?? null,
      profile_last_name: profile?.last_name ?? null,
      profile_company_name: profile?.company_name ?? null,
    };
  });
}

type ProfileLookup = {
  id: string;
  contact_email: string | null;
  first_name: string | null;
  last_name: string | null;
  company_name: string | null;
};
