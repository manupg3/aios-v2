'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { recordLogin } from '@/lib/db/logins'
import { recordReferralOnSignup, resolveReferralCode } from '@/lib/db/referrals'
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
  zodToFieldErrors,
  type AuthState,
} from '@/lib/auth/schemas'

async function siteOrigin() {
  const h = await headers()
  const host = h.get('host') ?? 'localhost:3000'
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https')
  return `${proto}://${host}`
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodToFieldErrors(parsed.error) }
  }
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) {
    await recordLogin({
      email: parsed.data.email,
      method: 'password',
      success: false,
      failureReason: error.message,
    })
    return { ok: false, formError: 'Email o contraseña incorrectos.' }
  }
  await recordLogin({
    email: parsed.data.email,
    userId: data.user?.id ?? null,
    method: 'password',
    success: true,
  })
  redirect('/')
}

export async function signup(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = signupSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodToFieldErrors(parsed.error) }
  }

  let admin
  try {
    admin = createAdminClient()
  } catch {
    return {
      ok: false,
      formError: 'Registro no disponible en este entorno. Contactá al equipo Aios.',
    }
  }

  // Capture optional referral code from a hidden form field (set when the
  // visitor landed via /signup?ref=CODE). Resolved here so we can fail-soft
  // if the code is invalid without blocking signup.
  const referralCodeRaw = (formData.get('referral_code') as string | null)?.trim().toUpperCase().slice(0, 12) ?? ''
  const referrerId = referralCodeRaw ? await resolveReferralCode(referralCodeRaw) : null

  // Create the user already confirmed so we can sign them in without email verification.
  const { data: createdUser, error: createError } = await admin.auth.admin.createUser({
    email: parsed.data.email,
    password: parsed.data.password,
    email_confirm: true,
    user_metadata: {
      name: parsed.data.name,
      role: 'client',
      ...(referralCodeRaw ? { referred_by_code: referralCodeRaw } : {}),
    },
  })
  if (createError) {
    const msg = createError.message?.toLowerCase() ?? ''
    if (msg.includes('already') || msg.includes('registered') || msg.includes('exists')) {
      return {
        ok: false,
        fieldErrors: { email: 'Ya existe una cuenta con ese email. Iniciá sesión.' },
      }
    }
    console.error('[signup] admin.createUser:', createError)
    return { ok: false, formError: 'No pudimos crear tu cuenta. Probá de nuevo en un momento.' }
  }

  // Now sign in to put the session cookies on the browser.
  const supabase = await createClient()
  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })
  if (signInError) {
    console.error('[signup] signInWithPassword after create:', signInError)
    return {
      ok: true,
      message: 'Cuenta creada. Iniciá sesión para continuar.',
    }
  }
  await recordLogin({
    email: parsed.data.email,
    userId: signInData.user?.id ?? null,
    method: 'password',
    success: true,
  })

  if (referrerId && (createdUser?.user?.id || signInData.user?.id)) {
    await recordReferralOnSignup({
      referrerId,
      referredProfileId: (createdUser?.user?.id ?? signInData.user!.id) as string,
      referredEmail: parsed.data.email,
    })
  }

  redirect('/onboarding')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export async function requestPasswordReset(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = forgotPasswordSchema.safeParse({ email: formData.get('email') })
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodToFieldErrors(parsed.error) }
  }
  const supabase = await createClient()
  const origin = await siteOrigin()
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  })
  if (error) {
    // Don't leak whether the email exists. Log it server-side only.
    console.error('[forgot] resetPasswordForEmail:', error)
  }
  return {
    ok: true,
    message: 'Si esa cuenta existe, te enviamos un link para restablecer tu contraseña.',
  }
}

export async function resetPassword(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = resetPasswordSchema.safeParse({
    password: formData.get('password'),
    confirm: formData.get('confirm'),
  })
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodToFieldErrors(parsed.error) }
  }
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return {
      ok: false,
      formError: 'El link expiró. Pedí uno nuevo desde "Olvidé mi contraseña".',
    }
  }
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password })
  if (error) {
    return { ok: false, formError: error.message }
  }
  redirect('/')
}

/**
 * Records that the user dismissed the booking-flow welcome modal so it
 * doesn't show up on every dashboard visit. Stored in user_metadata so it
 * survives across devices without needing a profile column.
 */
export async function dismissBookingWelcome() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { ok: false as const }
  const { error } = await supabase.auth.updateUser({
    data: { ...(user.user_metadata ?? {}), booking_welcome_seen_at: new Date().toISOString() },
  })
  if (error) {
    console.error('[dismissBookingWelcome]', error)
    return { ok: false as const }
  }
  return { ok: true as const }
}
