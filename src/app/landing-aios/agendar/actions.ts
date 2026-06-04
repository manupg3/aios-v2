'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { createBooking, provisionLeadAccount } from '@/lib/db/bookings';

export type SubmitBookingState =
  | { status: 'idle' }
  | {
      status: 'success';
      booking: {
        id: string;
        startAt: string;
        endAt: string;
        clientEmail: string;
        teamMemberName: string;
        accountCreated: boolean;
        initialPassword: string | null;
        emailSent: boolean;
        loginUrl: string;
      };
    }
  | { status: 'error'; message: string };

async function portalOrigin() {
  const h = await headers();
  const host = h.get('host') ?? 'aioshq.cloud';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  if (host.startsWith('localhost')) return `${proto}://${host}`;
  // The booking lives on the landing domain; the portal redirect needs to
  // land on the app subdomain. Override with NEXT_PUBLIC_PORTAL_URL when
  // running staging/preview deployments.
  return process.env.NEXT_PUBLIC_PORTAL_URL ?? 'https://app.aioshq.cloud';
}

const INDUSTRIES = [
  'real-estate',
  'e-commerce',
  'salud',
  'finanzas',
  'marketing',
  'saas',
  'educacion',
  'logistica',
  'otra',
];

export async function submitBooking(
  _prev: SubmitBookingState,
  form: FormData,
): Promise<SubmitBookingState> {
  const startAt = String(form.get('startAt') ?? '');
  const endAt = String(form.get('endAt') ?? '');
  const clientName = String(form.get('clientName') ?? '');
  const clientEmail = String(form.get('clientEmail') ?? '');
  const company = String(form.get('company') ?? '');
  const industry = String(form.get('industry') ?? '');
  const problem = String(form.get('problem') ?? '');

  if (!startAt || !endAt) {
    return { status: 'error', message: 'Elegí un horario antes de continuar.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
    return { status: 'error', message: 'Necesitamos un email válido para confirmarte.' };
  }
  if (industry && !INDUSTRIES.includes(industry)) {
    return { status: 'error', message: 'Rubro inválido.' };
  }

  const result = await createBooking({
    startAt,
    endAt,
    clientName,
    clientEmail,
    company: company || undefined,
    industry: industry || undefined,
    problem: problem || undefined,
  });

  if (!result.ok) {
    return { status: 'error', message: result.error };
  }

  const origin = await portalOrigin();
  const callDateTime = new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Argentina/Buenos_Aires',
    hourCycle: 'h23',
  }).format(new Date(result.booking.start_at));

  const provision = await provisionLeadAccount({
    bookingId: result.booking.id,
    clientName,
    clientEmail,
    company: company || null,
    industry: industry || null,
    portalOrigin: origin,
    callDateTime,
  });

  revalidatePath('/landing-aios/agendar');

  return {
    status: 'success',
    booking: {
      id: result.booking.id,
      startAt: result.booking.start_at,
      endAt: result.booking.end_at,
      clientEmail: result.booking.client_email,
      teamMemberName: result.teamMember.name,
      accountCreated: provision.accountCreated,
      initialPassword: provision.initialPassword,
      emailSent: provision.emailSent,
      loginUrl: provision.loginUrl,
    },
  };
}
