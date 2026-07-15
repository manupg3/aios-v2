'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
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

  let admin
  try {
    admin = createAdminClient()
  } catch {
    return {
      ok: false,
      formError: 'Registro no disponible en este entorno. Contactá al equipo Aios.',
    }
  }

  const { error: createError } = await admin.auth.admin.createUser({
    email: parsed.data.email,
    password: parsed.data.password,
    email_confirm: true,
    user_metadata: { name: parsed.data.name, role: 'admin' },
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

  const supabase = await createClient()
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })
  if (signInError) {
    console.error('[signup] signInWithPassword after create:', signInError)
    return { ok: true, message: 'Cuenta creada. Iniciá sesión para continuar.' }
  }

  redirect('/')
}

// ponytail: one-off direct password setter with service role, no email.
// Locked to the seed admin so it can't reset arbitrary accounts.
// Delete this action + /set-password page once you're back in.
const DIRECT_RESET_EMAIL = 'forexdarwin01@gmail.com'

export async function setPasswordDirect(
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

  let admin
  try {
    admin = createAdminClient()
  } catch {
    return { ok: false, formError: 'Falta SUPABASE_SERVICE_ROLE_KEY en este entorno.' }
  }

  const { data, error: listErr } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 })
  if (listErr) {
    return { ok: false, formError: listErr.message }
  }
  const target = data.users.find((u) => u.email?.toLowerCase() === DIRECT_RESET_EMAIL)
  if (!target) {
    return { ok: false, formError: `No existe el usuario ${DIRECT_RESET_EMAIL}.` }
  }

  const { error } = await admin.auth.admin.updateUserById(target.id, {
    password: parsed.data.password,
    email_confirm: true,
  })
  if (error) {
    return { ok: false, formError: error.message }
  }
  return { ok: true, message: `Contraseña actualizada para ${DIRECT_RESET_EMAIL}. Ya podés entrar.` }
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
