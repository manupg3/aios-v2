import { AuthForm } from '@/components/auth/AuthForm'
import { login } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Portal · Login' }

export default function PortalLoginPage() {
  return (
    <AuthForm
      mode="login"
      action={login}
      brandTag="Portal"
      title="Entrar al portal"
      subtitle="Accedé a tus servicios contratados y facturación."
      submitLabel="Entrar"
      altHref="/signup"
      altPrompt="¿Aún no tenés cuenta?"
      altLabel="Crear cuenta"
      forgotHref="/forgot-password"
    />
  )
}
