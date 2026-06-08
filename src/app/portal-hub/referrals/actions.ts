'use server'

import { revalidatePath } from 'next/cache'
import { ensureMyReferralCode } from '@/lib/db/referrals'

export async function activateReferralsAction(): Promise<{ ok: boolean; message?: string }> {
  const code = await ensureMyReferralCode()
  if (!code) return { ok: false, message: 'No pudimos activar referidos. Probá de nuevo.' }
  revalidatePath('/referrals')
  return { ok: true }
}
