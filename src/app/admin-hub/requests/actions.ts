'use server';

import { revalidatePath } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  updateServiceRequestFollowUp,
  updateServiceRequestStatus,
  type ServiceRequestStatus,
} from '@/lib/db/admin-hub';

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

export async function saveRequestFollowUp(id: string, formData: FormData) {
  const adminMessage = String(formData.get('admin_message') ?? '').trim();
  const meetingUrl = String(formData.get('meeting_url') ?? '').trim();
  const meetingScheduledAt = String(formData.get('meeting_scheduled_at') ?? '').trim();
  const quoteFileUrlInput = String(formData.get('quote_file_url') ?? '').trim();
  const file = formData.get('quote_file');
  const hasFile = file instanceof File && file.size > 0;

  if (!hasFile && !quoteFileUrlInput && !adminMessage && !meetingUrl && !meetingScheduledAt) {
    return { ok: true as const };
  }

  let meetingIso: string | null = null;
  if (meetingScheduledAt) {
    const meetingDate = new Date(meetingScheduledAt);
    if (Number.isNaN(meetingDate.getTime())) {
      return { ok: false as const, error: 'Fecha de reunión inválida.' };
    }
    meetingIso = meetingDate.toISOString();
  }

  let quoteFileUrl = quoteFileUrlInput || null;
  let quoteFileName: string | null = quoteFileUrlInput ? quoteFileUrlInput.split('/').pop() ?? 'Presupuesto' : null;

  if (hasFile) {
    if (file.type && file.type !== 'application/pdf') {
      return { ok: false as const, error: 'El archivo debe ser PDF.' };
    }
    const admin = createAdminClient();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const path = `${id}/${Date.now()}-${safeName}`;
    const { error } = await admin.storage
      .from('service-request-quotes')
      .upload(path, file, { contentType: file.type || 'application/pdf', upsert: true });
    if (error) {
      console.error('[saveRequestFollowUp] upload:', error);
      if (isMissingWorkflowMigrationError(error.message)) {
        return { ok: false as const, error: 'Falta aplicar la migración 0008 en Supabase para habilitar PDFs de presupuesto.' };
      }
      return { ok: false as const, error: 'No pudimos subir el PDF.' };
    }
    const { data } = admin.storage.from('service-request-quotes').getPublicUrl(path);
    quoteFileUrl = data.publicUrl;
    quoteFileName = file.name;
  }

  const result = await updateServiceRequestFollowUp(id, {
    quoteFileUrl,
    quoteFileName,
    adminMessage: adminMessage || null,
    meetingUrl: meetingUrl || null,
    meetingScheduledAt: meetingIso,
  });

  if (result.ok) revalidatePath('/requests');
  return result;
}

function isMissingWorkflowMigrationError(message: string) {
  const normalized = message.toLowerCase();
  return normalized.includes('bucket') || normalized.includes('not found');
}
