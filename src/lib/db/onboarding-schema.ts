import { z } from 'zod'

const required = (max: number, msg = 'Campo requerido') =>
  z.string().trim().min(1, msg).max(max)

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null))

export const onboardingSchema = z.object({
  first_name: required(80),
  last_name: required(80),
  company_name: required(120),
  industry: required(80),
  country: required(80),
  phone: optional(40),
  contact_email: z
    .string()
    .trim()
    .max(160)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null))
    .refine(
      (v) => v === null || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      'Email inválido',
    ),
})

export type OnboardingInput = z.infer<typeof onboardingSchema>

export type OnboardingFieldErrors = Partial<Record<keyof OnboardingInput, string>>

export type OnboardingState =
  | { ok: false; formError?: string; fieldErrors?: OnboardingFieldErrors }
  | { ok: true }

export const onboardingInitialState: OnboardingState = { ok: false }

export function onboardingFieldErrors(error: z.ZodError): OnboardingFieldErrors {
  const out: OnboardingFieldErrors = {}
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof OnboardingInput | undefined
    if (key && !out[key]) out[key] = issue.message
  }
  return out
}
