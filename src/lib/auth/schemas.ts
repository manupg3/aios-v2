import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
})

export const signupSchema = loginSchema.extend({
  name: z.string().trim().min(1, 'Nombre requerido').max(80, 'Máximo 80 caracteres'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>

export type AuthState =
  | { ok: false; formError?: string; fieldErrors?: Partial<Record<'email' | 'password' | 'name', string>> }
  | { ok: true; message?: string }

export const emptyAuthState: AuthState = { ok: false }

export function zodToFieldErrors(error: z.ZodError): Partial<Record<'email' | 'password' | 'name', string>> {
  const out: Partial<Record<'email' | 'password' | 'name', string>> = {}
  for (const issue of error.issues) {
    const key = issue.path[0]
    if (key === 'email' || key === 'password' || key === 'name') {
      out[key] = issue.message
    }
  }
  return out
}
