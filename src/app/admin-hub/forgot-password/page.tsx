import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm'
import { requestPasswordReset } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Admin · Olvidé mi contraseña' }

export default function AdminForgotPasswordPage() {
  return <ForgotPasswordForm action={requestPasswordReset} brandTag="Admin" />
}
