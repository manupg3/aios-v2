import type { User } from '@supabase/supabase-js';

export function isAdminUser(user: User | null | undefined): boolean {
  if (!user) return false;
  const role = (user.user_metadata?.role ?? user.app_metadata?.role) as string | undefined;
  return role === 'admin';
}
