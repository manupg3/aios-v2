import { z } from 'zod'

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null))

export const profileSchema = z.object({
  first_name: optionalText(80),
  last_name: optionalText(80),
  contact_email: z
    .string()
    .trim()
    .max(160)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null))
    .refine((v) => v === null || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Email inválido'),
  phone: optionalText(40),
  country: optionalText(80),
  company_name: optionalText(120),
  industry: optionalText(80),
})

export type ProfileInput = z.infer<typeof profileSchema>

export type ProfileFormState =
  | { ok: false; formError?: string; fieldErrors?: Partial<Record<keyof ProfileInput, string>> }
  | { ok: true; message: string }

export const profileInitialState: ProfileFormState = { ok: false }

export function profileFieldErrors(
  error: z.ZodError,
): Partial<Record<keyof ProfileInput, string>> {
  const out: Partial<Record<keyof ProfileInput, string>> = {}
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ProfileInput | undefined
    if (key) out[key] = issue.message
  }
  return out
}
