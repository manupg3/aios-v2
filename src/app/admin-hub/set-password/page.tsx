import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm'
import { setPasswordDirect } from '../_lib/auth-actions'

// ponytail: one-off direct password reset for the seed admin, no email/login needed.
// Delete this route once you're back in.
export const metadata = { title: 'Aios · Admin · Setear contraseña' }

export default function AdminSetPasswordPage() {
  return <ResetPasswordForm action={setPasswordDirect} brandTag="Admin · reset directo" />
}
