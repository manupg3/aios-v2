import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
})

export const signupSchema = loginSchema.extend({
  name: z.string().trim().min(1, 'Nombre requerido').max(80, 'Máximo 80 caracteres'),
})

export const forgotPasswordSchema = z.object({
  email: z.email('Email inválido'),
})

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Mínimo 8 caracteres'),
    confirm: z.string().min(8, 'Mínimo 8 caracteres'),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'Las contraseñas no coinciden',
    path: ['confirm'],
  })

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>

export type AuthField = 'email' | 'password' | 'name' | 'confirm'

export type AuthState =
  | { ok: false; formError?: string; fieldErrors?: Partial<Record<AuthField, string>> }
  | { ok: true; message?: string }

export const emptyAuthState: AuthState = { ok: false }

export function zodToFieldErrors(error: z.ZodError): Partial<Record<AuthField, string>> {
  const out: Partial<Record<AuthField, string>> = {}
  for (const issue of error.issues) {
    const key = issue.path[0]
    if (key === 'email' || key === 'password' || key === 'name' || key === 'confirm') {
      if (!out[key]) out[key] = issue.message
    }
  }
  return out
}
