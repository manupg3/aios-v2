import { AuthForm } from '@/components/auth/AuthForm'
import { signup } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Portal · Signup' }

export default function PortalSignupPage() {
  return (
    <AuthForm
      mode="signup"
      action={signup}
      brandTag="Portal"
      title="Crear cuenta"
      subtitle="Registrate para acceder a tu portal Aios."
      submitLabel="Crear cuenta"
      altHref="/login"
      altPrompt="¿Ya tenés cuenta?"
      altLabel="Iniciar sesión"
    />
  )
}
