import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm'
import { requestPasswordReset } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Portal · Olvidé mi contraseña' }

export default function PortalForgotPasswordPage() {
  return <ForgotPasswordForm action={requestPasswordReset} brandTag="Portal" />
}
