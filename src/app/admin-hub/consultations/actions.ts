'use server';

import { revalidatePath } from 'next/cache';
import { updateBookingStatus } from '@/lib/db/bookings';

const VALID_STATUSES = ['pending', 'confirmed', 'cancelled', 'no_show', 'completed'] as const;
type Status = (typeof VALID_STATUSES)[number];

export async function changeBookingStatus(
  bookingId: string,
  status: Status,
  cancelReason?: string,
) {
  if (!VALID_STATUSES.includes(status)) {
    return { ok: false as const, error: 'Estado inválido' };
  }
  const result = await updateBookingStatus(bookingId, status, {
    cancel_reason: cancelReason,
  });
  if (result.ok) {
    revalidatePath('/admin-hub/consultations');
  }
  return result;
}
