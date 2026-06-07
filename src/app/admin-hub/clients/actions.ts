'use server';

import { revalidatePath } from 'next/cache';
import { deleteAdminClient } from '@/lib/db/admin-hub';

export async function removeClient(id: string) {
  const result = await deleteAdminClient(id);
  if (result.ok) {
    revalidatePath('/clients');
    revalidatePath('/projects');
    revalidatePath('/billing');
    revalidatePath('/requests');
    revalidatePath('/leads');
    revalidatePath('/consultations');
  }
  return result;
}
