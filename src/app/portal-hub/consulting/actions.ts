'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createBooking, linkBookingsToProfile } from '@/lib/db/bookings';

export type BookConsultingState =
  | { status: 'idle' }
  | {
      status: 'success';
      booking: {
        id: string;
        startAt: string;
        endAt: string;
        teamMemberName: string;
      };
    }
  | { status: 'error'; message: string };

export async function bookConsultingSlot(
  _prev: BookConsultingState,
  form: FormData,
): Promise<BookConsultingState> {
  const startAt = String(form.get('startAt') ?? '');
  const endAt = String(form.get('endAt') ?? '');
  const problem = String(form.get('problem') ?? '').trim();

  if (!startAt || !endAt) {
    return { status: 'error', message: 'Elegí un horario antes de continuar.' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) {
    return { status: 'error', message: 'Iniciá sesión para agendar la consultoría.' };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('first_name, last_name, company_name, industry')
    .eq('id', user.id)
    .maybeSingle();

  const clientName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(' ').trim() ||
    (user.user_metadata?.name as string | undefined) ||
    user.email.split('@')[0];

  const result = await createBooking({
    startAt,
    endAt,
    clientName,
    clientEmail: user.email,
    company: profile?.company_name ?? undefined,
    industry: profile?.industry ?? undefined,
    problem: problem || undefined,
  });

  if (!result.ok) {
    return { status: 'error', message: result.error };
  }

  await linkBookingsToProfile(user.email, user.id);
  revalidatePath('/portal-hub/consulting');

  return {
    status: 'success',
    booking: {
      id: result.booking.id,
      startAt: result.booking.start_at,
      endAt: result.booking.end_at,
      teamMemberName: result.teamMember.name,
    },
  };
}
