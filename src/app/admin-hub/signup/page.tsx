import { AuthForm } from '@/components/auth/AuthForm'
import { signup } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Admin · Signup' }

export default function AdminSignupPage() {
  return (
    <AuthForm
      mode="signup"
      action={signup}
      brandTag="Admin"
      title="Crear cuenta"
      subtitle="Registrate para acceder al panel administrativo."
      submitLabel="Crear cuenta"
      altHref="/login"
      altPrompt="¿Ya tenés cuenta?"
      altLabel="Iniciar sesión"
    />
  )
}
