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
