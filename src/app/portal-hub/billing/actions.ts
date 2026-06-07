'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export type PaymentProvider = 'mercado_pago' | 'stripe';

const VALID: PaymentProvider[] = ['mercado_pago', 'stripe'];

export type PaymentIntegrationState =
  | { status: 'idle' }
  | { status: 'connected'; provider: PaymentProvider }
  | { status: 'disconnected'; provider: PaymentProvider }
  | { status: 'error'; message: string };

export async function connectPaymentProvider(
  provider: PaymentProvider,
): Promise<PaymentIntegrationState> {
  if (!VALID.includes(provider)) {
    return { status: 'error', message: 'Proveedor inválido' };
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { status: 'error', message: 'Iniciá sesión para conectar' };

  const { error } = await supabase
    .from('payment_integrations')
    .upsert(
      { profile_id: user.id, provider, connected_at: new Date().toISOString() } as never,
      { onConflict: 'profile_id,provider' },
    );
  if (error) {
    console.error('[connectPaymentProvider]', error);
    return { status: 'error', message: 'No pudimos guardar la conexión.' };
  }
  revalidatePath('/portal-hub/billing');
  return { status: 'connected', provider };
}

export async function disconnectPaymentProvider(
  provider: PaymentProvider,
): Promise<PaymentIntegrationState> {
  if (!VALID.includes(provider)) {
    return { status: 'error', message: 'Proveedor inválido' };
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { status: 'error', message: 'Iniciá sesión' };

  const { error } = await supabase
    .from('payment_integrations')
    .delete()
    .eq('profile_id', user.id)
    .eq('provider', provider);
  if (error) {
    console.error('[disconnectPaymentProvider]', error);
    return { status: 'error', message: 'No pudimos desconectar.' };
  }
  revalidatePath('/portal-hub/billing');
  return { status: 'disconnected', provider };
}
