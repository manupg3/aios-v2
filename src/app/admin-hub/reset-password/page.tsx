import { redirect } from 'next/navigation'
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm'
import { createClient } from '@/lib/supabase/server'
import { resetPassword } from '../_lib/auth-actions'

export const metadata = { title: 'Aios · Admin · Nueva contraseña' }

export default async function AdminResetPasswordPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/forgot-password')
  }
  return <ResetPasswordForm action={resetPassword} brandTag="Admin" />
}
