import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export type ReferralStatus = 'invited' | 'registered' | 'contracted'

export type ReferralCode = {
  profile_id: string
  code: string
  created_at: string
}

export type Referral = {
  id: string
  referrer_id: string
  referred_profile_id: string | null
  referred_email: string | null
  status: ReferralStatus
  registered_at: string | null
  contracted_at: string | null
  discount_register_percent: number
  discount_contract_percent: number
  discount_contract_months: number
  credit_applied: boolean
  notes: string | null
  created_at: string
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no 0/O/1/I to avoid confusion
const CODE_LEN = 7

function generateCode(): string {
  let out = ''
  for (let i = 0; i < CODE_LEN; i++) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  }
  return out
}

export async function getMyReferralCode(): Promise<ReferralCode | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data, error } = await supabase
    .from('referral_codes')
    .select('*')
    .eq('profile_id', user.id)
    .maybeSingle()
  if (error) {
    console.error('[referrals] getMyReferralCode:', error)
    return null
  }
  return (data as ReferralCode | null) ?? null
}

/**
 * Returns the caller's referral code, creating one if it doesn't exist.
 * Retries on the (unlikely) chance the generated code collides with an
 * existing one.
 */
export async function ensureMyReferralCode(): Promise<ReferralCode | null> {
  const existing = await getMyReferralCode()
  if (existing) return existing

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateCode()
    const { data, error } = await supabase
      .from('referral_codes')
      .insert({ profile_id: user.id, code })
      .select()
      .single()
    if (!error) return data as ReferralCode
    // 23505 = unique_violation. Retry with a fresh code.
    if ((error as { code?: string }).code !== '23505') {
      console.error('[referrals] ensureMyReferralCode insert:', error)
      return null
    }
  }
  return null
}

export async function getMyReferrals(): Promise<Referral[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []
  const { data, error } = await supabase
    .from('referrals')
    .select('*')
    .eq('referrer_id', user.id)
    .order('created_at', { ascending: false })
  if (error) {
    console.error('[referrals] getMyReferrals:', error)
    return []
  }
  return (data ?? []) as Referral[]
}

/**
 * Resolves a referral code to its owner profile_id without requiring auth.
 * Reads from the narrow `referral_code_lookup` view granted to anon.
 */
export async function resolveReferralCode(code: string): Promise<string | null> {
  const clean = code.trim().toUpperCase()
  if (!clean) return null
  const admin = createAdminClient()
  const { data, error } = await admin
    .from('referral_code_lookup')
    .select('profile_id')
    .eq('code', clean)
    .maybeSingle()
  if (error) {
    console.error('[referrals] resolveReferralCode:', error)
    return null
  }
  return (data as { profile_id: string } | null)?.profile_id ?? null
}

/**
 * Called from the signup action right after the user is created. Records the
 * referral in 'registered' state. Self-referrals are silently dropped.
 */
/**
 * Admin-side fetch: every referral_code + every referral, joined client-side
 * to the minimal profile fields the analytics view needs. Uses the service
 * role so it bypasses the per-user RLS that drives the portal-side reads.
 */
export type AdminReferralRow = Referral & {
  referrer_name: string | null
  referrer_email: string | null
  referred_name: string | null
}

export type AdminReferralStats = {
  rows: AdminReferralRow[]
  codes: ReferralCode[]
  // referrer_id -> { invited, registered, contracted, name, email }
  byReferrer: Array<{
    referrer_id: string
    name: string
    email: string | null
    invited: number
    registered: number
    contracted: number
    credits_pending: number
  }>
}

export async function listAdminReferrals(): Promise<AdminReferralStats> {
  const admin = createAdminClient()
  const [codesRes, referralsRes, profilesRes] = await Promise.all([
    admin.from('referral_codes').select('*'),
    admin.from('referrals').select('*').order('created_at', { ascending: false }),
    admin.from('profiles').select('id, first_name, last_name, contact_email, company_name'),
  ])

  if (codesRes.error) console.error('[referrals] admin codes:', codesRes.error)
  if (referralsRes.error) console.error('[referrals] admin referrals:', referralsRes.error)
  if (profilesRes.error) console.error('[referrals] admin profiles:', profilesRes.error)

  const codes = (codesRes.data ?? []) as ReferralCode[]
  const referrals = (referralsRes.data ?? []) as Referral[]
  const profiles = (profilesRes.data ?? []) as Array<{
    id: string
    first_name: string | null
    last_name: string | null
    contact_email: string | null
    company_name: string | null
  }>
  const byId = new Map(profiles.map((p) => [p.id, p]))

  const profileName = (id: string | null) => {
    if (!id) return null
    const p = byId.get(id)
    if (!p) return null
    const full = [p.first_name, p.last_name].filter(Boolean).join(' ').trim()
    return full || p.company_name || p.contact_email || null
  }

  const rows: AdminReferralRow[] = referrals.map((r) => ({
    ...r,
    referrer_name: profileName(r.referrer_id),
    referrer_email: byId.get(r.referrer_id)?.contact_email ?? null,
    referred_name: profileName(r.referred_profile_id),
  }))

  const grouped = new Map<string, AdminReferralStats['byReferrer'][number]>()
  for (const r of rows) {
    let entry = grouped.get(r.referrer_id)
    if (!entry) {
      entry = {
        referrer_id: r.referrer_id,
        name: r.referrer_name ?? 'Cliente',
        email: r.referrer_email,
        invited: 0,
        registered: 0,
        contracted: 0,
        credits_pending: 0,
      }
      grouped.set(r.referrer_id, entry)
    }
    if (r.status === 'invited') entry.invited += 1
    if (r.status === 'registered') entry.registered += 1
    if (r.status === 'contracted') entry.contracted += 1
    if (!r.credit_applied && (r.status === 'registered' || r.status === 'contracted')) {
      entry.credits_pending += 1
    }
  }

  const byReferrer = Array.from(grouped.values()).sort(
    (a, b) => (b.contracted - a.contracted) || (b.registered - a.registered),
  )

  return { rows, codes, byReferrer }
}

export async function recordReferralOnSignup(params: {
  referrerId: string
  referredProfileId: string
  referredEmail: string
}): Promise<void> {
  if (params.referrerId === params.referredProfileId) return
  const admin = createAdminClient()
  const payload = {
    referrer_id: params.referrerId,
    referred_profile_id: params.referredProfileId,
    referred_email: params.referredEmail.toLowerCase(),
    status: 'registered',
    registered_at: new Date().toISOString(),
  }
  const { error } = await admin
    .from('referrals')
    .insert(payload as unknown as never)
  if (error && (error as { code?: string }).code !== '23505') {
    // 23505 = duplicate referred_profile_id; ignore silently.
    console.error('[referrals] recordReferralOnSignup:', error)
  }
}
