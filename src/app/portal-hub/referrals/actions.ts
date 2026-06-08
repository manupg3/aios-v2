'use server'

import { ensureMyReferralCode, type ReferralCode } from '@/lib/db/referrals'

export async function ensureReferralCodeAction(): Promise<ReferralCode | null> {
  return ensureMyReferralCode()
}
