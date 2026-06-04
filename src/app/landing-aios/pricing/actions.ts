'use server';

import { headers } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  getAvailableSlots,
  provisionLeadAccount,
  type AvailableSlot,
} from '@/lib/db/bookings';
import { getCatalogItem } from '@/app/portal-hub/_lib/catalog';
import type { ServiceUnit } from '@/lib/db/types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAYS_AHEAD = 14;

async function portalOrigin() {
  const h = await headers();
  const host = h.get('host') ?? 'aioshq.cloud';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  if (host.startsWith('localhost')) return `${proto}://${host}`;
  return process.env.NEXT_PUBLIC_PORTAL_URL ?? 'https://app.aioshq.cloud';
}

export type KnownRequestState =
  | { status: 'idle' }
  | {
      status: 'success';
      kind: 'project' | 'subscription';
      title: string;
      clientEmail: string;
      accountCreated: boolean;
      initialPassword: string | null;
      emailSent: boolean;
      loginUrl: string;
    }
  | { status: 'error'; message: string };

export type SubmitKnownRequestInput = {
  unit: ServiceUnit;
  type: 'quote' | 'subscribe';
  clientName: string;
  clientEmail: string;
  company?: string;
  industry?: string;
  notes?: string;
};

/**
 * Records intent from a lead on the public /pricing page (they already know
 * which project or subscription they want). Provisions a portal account with
 * a generated password so they get the same onboarding as a booking lead,
 * then drops a service_requests row tagged with the chosen unit.
 */
export async function submitKnownRequest(
  input: SubmitKnownRequestInput,
): Promise<KnownRequestState> {
  const email = input.clientEmail.trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return { status: 'error', message: 'Necesitamos un email válido.' };
  }
  if (!input.clientName.trim()) {
    return { status: 'error', message: 'Decinos tu nombre.' };
  }
  const item = getCatalogItem(input.unit);
  if (!item) {
    return { status: 'error', message: 'Servicio inválido.' };
  }
  if (input.type === 'subscribe' && item.kind !== 'subscription') {
    return { status: 'error', message: 'Ese servicio no se contrata como suscripción.' };
  }
  if (input.type === 'quote' && item.kind !== 'project') {
    return { status: 'error', message: 'Ese servicio no se presupuesta.' };
  }

  const origin = await portalOrigin();
  // Provisioning doesn't need a real booking id; pass null and the helper
  // will skip the booking-link step.
  const provision = await provisionLeadAccount({
    bookingId: '00000000-0000-0000-0000-000000000000',
    clientName: input.clientName,
    clientEmail: email,
    company: input.company || null,
    industry: input.industry || null,
    portalOrigin: origin,
    callDateTime: 'a confirmar con el equipo',
  });

  const admin = createAdminClient();
  const payload = {
    profile_id: provision.profileId,
    email,
    client_name: input.clientName.trim(),
    company: input.company?.trim() || null,
    unit: input.unit,
    type: input.type,
    status: 'new' as const,
    notes: input.notes?.trim() || null,
  };
  const { error } = await admin
    .from('service_requests')
    .insert(payload as unknown as never);
  if (error) {
    console.error('[submitKnownRequest]', error);
    return { status: 'error', message: 'No pudimos registrar la solicitud. Probá de nuevo.' };
  }

  return {
    status: 'success',
    kind: input.type === 'subscribe' ? 'subscription' : 'project',
    title: item.title,
    clientEmail: email,
    accountCreated: provision.accountCreated,
    initialPassword: provision.initialPassword,
    emailSent: provision.emailSent,
    loginUrl: provision.loginUrl,
  };
}

/**
 * Returns the next 14 days of bookable slots so the modal scheduling tab
 * can render them without piggy-backing on the dedicated /agendar route.
 */
export async function fetchUpcomingSlots(): Promise<AvailableSlot[]> {
  const now = new Date();
  const from = new Date(now);
  from.setUTCHours(0, 0, 0, 0);
  from.setUTCDate(from.getUTCDate() + 1);
  const to = new Date(from);
  to.setUTCDate(to.getUTCDate() + DAYS_AHEAD);
  return getAvailableSlots(from, to, 60);
}
