'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import {
  profileFieldErrors,
  profileSchema,
  type ProfileFormState,
} from '@/lib/db/profile-schema'

export async function updateProfile(
  _prev: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const parsed = profileSchema.safeParse({
    first_name: formData.get('first_name'),
    last_name: formData.get('last_name'),
    contact_email: formData.get('contact_email'),
    phone: formData.get('phone'),
    country: formData.get('country'),
    company_name: formData.get('company_name'),
    industry: formData.get('industry'),
  })
  if (!parsed.success) {
    return { ok: false, fieldErrors: profileFieldErrors(parsed.error) }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { ok: false, formError: 'Sesión expirada. Volvé a iniciar sesión.' }
  }

  const { error } = await supabase
    .from('profiles')
    .upsert({ id: user.id, ...parsed.data }, { onConflict: 'id' })

  if (error) {
    console.error('[profile] upsert failed:', error)
    return { ok: false, formError: 'No pudimos guardar los cambios. Intentá de nuevo.' }
  }

  revalidatePath('/profile')
  revalidatePath('/')
  return { ok: true, message: 'Perfil actualizado.' }
}

export type DeleteAccountState =
  | { ok: false; formError?: string }
  | { ok: true }

export async function deleteAccount(
  _prev: DeleteAccountState,
  formData: FormData,
): Promise<DeleteAccountState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/login')
  }

  const expected = (user.email ?? '').trim().toLowerCase()
  const typed = String(formData.get('confirm') ?? '').trim().toLowerCase()
  if (!expected || typed !== expected) {
    return {
      ok: false,
      formError: 'El email no coincide. Escribilo igual al de tu cuenta para confirmar.',
    }
  }

  let admin
  try {
    admin = createAdminClient()
  } catch {
    return {
      ok: false,
      formError: 'Borrado de cuenta no disponible en este entorno. Contactá al equipo Aios.',
    }
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id)
  if (deleteError) {
    console.error('[deleteAccount] admin.deleteUser failed:', deleteError)
    return { ok: false, formError: 'No pudimos eliminar tu cuenta. Probá de nuevo en un momento.' }
  }

  await supabase.auth.signOut()
  redirect('/login?deleted=1')
}

