'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getCatalogItem } from '../_lib/catalog';
import type { ServiceUnit } from '@/lib/db/types';

export type RequestServiceState =
  | { status: 'idle' }
  | { status: 'success'; unit: ServiceUnit; type: 'subscribe' | 'quote' }
  | { status: 'error'; message: string };

const VALID_UNITS: ServiceUnit[] = [
  'agents',
  'automations',
  'ai_apps',
  'products',
  'web',
  'ecommerce',
  'crm_erp',
  'ai_audit',
  'discovery',
  'sprint',
  'workshop',
  'roadmap',
  'ai_ops',
  'ai_cost_optim',
  'ai_monitoring',
  'cto_fractional',
  'cto_advisor',
  'team_training',
  'team_workshops',
  'support_sla',
  'support_premium',
  'maint_updates',
  'security_audit',
  'quality_audit',
  'consulting',
];

export async function requestService(
  unit: ServiceUnit,
  type: 'subscribe' | 'quote',
  details?: { need?: string; context?: string },
): Promise<RequestServiceState> {
  if (!VALID_UNITS.includes(unit)) {
    return { status: 'error', message: 'Servicio inválido' };
  }
  const item = getCatalogItem(unit);
  if (!item) {
    return { status: 'error', message: 'Servicio no encontrado' };
  }
  if (type === 'subscribe' && item.kind !== 'subscription') {
    return { status: 'error', message: 'Este servicio no se contrata como suscripción' };
  }
  if (type === 'quote' && item.kind !== 'project') {
    return { status: 'error', message: 'Este servicio no se presupuesta' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) {
    return { status: 'error', message: 'Iniciá sesión para solicitar' };
  }

  // Pull a minimal profile snapshot so the admin sees who's asking even if
  // the profile gets edited later.
  const { data: profile } = await supabase
    .from('profiles')
    .select('first_name, last_name, company_name')
    .eq('id', user.id)
    .maybeSingle();

  const clientName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(' ').trim() ||
    (user.user_metadata?.name as string | undefined) ||
    null;

  const admin = createAdminClient();
  const payload = {
    profile_id: user.id,
    email: user.email.toLowerCase(),
    client_name: clientName,
    company: profile?.company_name ?? null,
    unit,
    type,
    status: 'new' as const,
    notes: null,
    client_need: details?.need?.trim() || null,
    client_context: details?.context?.trim() || null,
  };
  const { error } = await admin
    .from('service_requests')
    .insert(payload as unknown as never);
  if (error) {
    console.error('[requestService]', error);
    return { status: 'error', message: 'No pudimos registrar la solicitud. Probá de nuevo.' };
  }

  return { status: 'success', unit, type };
}
