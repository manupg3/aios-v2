import { AuthForm } from '@/components/auth/AuthForm'
import { login } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Admin · Login' }

export default function AdminLoginPage() {
  return (
    <AuthForm
      mode="login"
      action={login}
      brandTag="Admin"
      title="Entrar al Hub"
      subtitle="Acceso restringido al equipo Aios."
      submitLabel="Entrar"
      altHref="/signup"
      altPrompt="¿Aún no tenés cuenta?"
      altLabel="Crear cuenta"
      forgotHref="/forgot-password"
    />
  )
}
