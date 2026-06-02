import { createClient } from '@/lib/supabase/server'
import type { Invoice, Profile, Project, Subscription } from './types'

async function requireUserId(): Promise<string | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user?.id ?? null
}

export async function getMyProfile(): Promise<Profile | null> {
  const uid = await requireUserId()
  if (!uid) return null
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', uid)
    .maybeSingle()
  if (error) {
    console.error('[portal] getMyProfile:', error)
    return null
  }
  return data as Profile | null
}

export async function getMySubscriptions(): Promise<Subscription[]> {
  const uid = await requireUserId()
  if (!uid) return []
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('profile_id', uid)
    .order('started_at', { ascending: false })
  if (error) {
    console.error('[portal] getMySubscriptions:', error)
    return []
  }
  return (data ?? []) as Subscription[]
}

export async function getMyProjects(): Promise<Project[]> {
  const uid = await requireUserId()
  if (!uid) return []
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('profile_id', uid)
    .order('started_at', { ascending: false })
  if (error) {
    console.error('[portal] getMyProjects:', error)
    return []
  }
  return (data ?? []) as Project[]
}

export async function getMyInvoices(): Promise<Invoice[]> {
  const uid = await requireUserId()
  if (!uid) return []
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .eq('profile_id', uid)
    .order('issued_at', { ascending: false })
  if (error) {
    console.error('[portal] getMyInvoices:', error)
    return []
  }
  return (data ?? []) as Invoice[]
}
