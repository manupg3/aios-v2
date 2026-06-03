'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { linkBookingsToProfile } from '@/lib/db/bookings'
import {
  onboardingFieldErrors,
  onboardingSchema,
  type OnboardingState,
} from '@/lib/db/onboarding-schema'

export async function completeOnboarding(
  _prev: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const parsed = onboardingSchema.safeParse({
    first_name: formData.get('first_name'),
    last_name: formData.get('last_name'),
    company_name: formData.get('company_name'),
    industry: formData.get('industry'),
    country: formData.get('country'),
    phone: formData.get('phone'),
    contact_email: formData.get('contact_email'),
  })
  if (!parsed.success) {
    return { ok: false, fieldErrors: onboardingFieldErrors(parsed.error) }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { ok: false, formError: 'Sesión expirada. Volvé a iniciar sesión.' }
  }

  const { error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: user.id,
        ...parsed.data,
        contact_email: parsed.data.contact_email ?? user.email ?? null,
        account_status: 'active',
        onboarding_completed_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    )

  if (error) {
    console.error('[onboarding] upsert failed:', error)
    const hint =
      error.code === '42703'
        ? ' Probablemente falta correr la migración 0003 en Supabase.'
        : ''
    return {
      ok: false,
      formError: `No pudimos guardar tu información: ${error.message}.${hint}`,
    }
  }

  // Backfill any consultation bookings the user made before signing up so the
  // admin sees the link between the lead and their portal profile.
  if (user.email) {
    await linkBookingsToProfile(user.email, user.id)
  }

  revalidatePath('/')
  revalidatePath('/profile')
  redirect('/')
}
