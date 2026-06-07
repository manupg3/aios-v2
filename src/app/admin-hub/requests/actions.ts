'use server';

import { revalidatePath } from 'next/cache';
import { updateServiceRequestStatus, type ServiceRequestStatus } from '@/lib/db/admin-hub';

const STATUSES: ServiceRequestStatus[] = ['new', 'contacted', 'won', 'lost'];

export async function changeRequestStatus(id: string, status: ServiceRequestStatus) {
  if (!STATUSES.includes(status)) {
    return { ok: false as const, error: 'Estado inválido' };
  }
  const result = await updateServiceRequestStatus(id, status);
  if (result.ok) {
    revalidatePath('/requests');
    revalidatePath('/clients');
    revalidatePath('/projects');
    revalidatePath('/billing');
  }
  return result;
}
