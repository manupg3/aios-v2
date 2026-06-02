'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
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
  const { error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) {
    return { ok: false, formError: 'Email o contraseña incorrectos.' }
  }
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
  const supabase = await createClient()
  const origin = await siteOrigin()
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { name: parsed.data.name, role: 'client' },
      emailRedirectTo: `${origin}/auth/callback?next=/onboarding`,
    },
  })
  if (error) {
    return { ok: false, formError: error.message }
  }
  if (data.session) {
    // Email confirmation disabled in Supabase: user is now signed in.
    redirect('/onboarding')
  }
  return { ok: true, message: 'Cuenta creada. Revisá tu email para confirmarla.' }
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
