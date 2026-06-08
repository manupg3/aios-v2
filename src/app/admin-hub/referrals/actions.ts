'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

export async function setReferralCreditApplied(id: string, applied: boolean): Promise<{ ok: boolean; message?: string }> {
  if (!id) return { ok: false, message: 'Falta el id' }
  const admin = createAdminClient()
  const payload = { credit_applied: applied } as unknown as never
  const { error } = await admin.from('referrals').update(payload).eq('id', id)
  if (error) {
    console.error('[referrals admin] setCredit:', error)
    return { ok: false, message: 'No pudimos actualizar el crédito.' }
  }
  revalidatePath('/referrals')
  return { ok: true }
}

export async function setReferralStatus(
  id: string,
  status: 'invited' | 'registered' | 'contracted',
): Promise<{ ok: boolean; message?: string }> {
  if (!id) return { ok: false, message: 'Falta el id' }
  const admin = createAdminClient()
  const patch: Record<string, unknown> = { status }
  if (status === 'contracted') patch.contracted_at = new Date().toISOString()
  if (status === 'registered') patch.registered_at = patch.registered_at ?? new Date().toISOString()
  const { error } = await admin.from('referrals').update(patch as unknown as never).eq('id', id)
  if (error) {
    console.error('[referrals admin] setStatus:', error)
    return { ok: false, message: 'No pudimos actualizar el estado.' }
  }
  revalidatePath('/referrals')
  return { ok: true }
}

export async function deleteReferral(id: string): Promise<{ ok: boolean; message?: string }> {
  if (!id) return { ok: false, message: 'Falta el id' }
  const admin = createAdminClient()
  const { error } = await admin.from('referrals').delete().eq('id', id)
  if (error) {
    console.error('[referrals admin] delete:', error)
    return { ok: false, message: 'No pudimos eliminar el referido.' }
  }
  revalidatePath('/referrals')
  return { ok: true }
}
