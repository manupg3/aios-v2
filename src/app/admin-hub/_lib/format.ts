export function fmtMoney(amount: number, currency: 'USD' | 'EUR' | 'ARS' = 'USD') {
  const symbol = currency === 'USD' ? 'US$' : currency === 'EUR' ? '€' : '$';
  return `${symbol} ${amount.toLocaleString('en-US')}`;
}

export function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function fmtShortDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short' });
}

export function fmtRelative(iso: string, now = new Date('2026-05-31T16:00:00Z')) {
  const past = new Date(iso).getTime();
  const diffMin = Math.floor((now.getTime() - past) / 60000);
  if (diffMin < 1) return 'recién';
  if (diffMin < 60) return `hace ${diffMin} min`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `hace ${diffHr} h`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `hace ${diffDay} d`;
  const diffMo = Math.floor(diffDay / 30);
  return `hace ${diffMo} m`;
}

export const SERVICE_LABEL: Record<string, string> = {
  // Projects
  agents: 'Build de agente',
  automations: 'Build de automatización',
  ai_apps: 'App con IA',
  products: 'MVP SaaS',
  web: 'Web / e-commerce',
  ai_audit: 'AI audit',
  discovery: 'Discovery + roadmap',
  sprint: 'Sprint de implementación',
  // Subscriptions
  ai_ops: 'AI Ops & mantenimiento',
  cto_fractional: 'CTO fraccional',
  team_training: 'Capacitación equipo',
  support_sla: 'Soporte & SLA premium',
  quality_audit: 'Audit mensual',
  consulting: 'Consultoría gratuita',
};

export const STATUS_LABEL: Record<string, string> = {
  active: 'Activo',
  paused: 'Pausa',
  churned: 'Baja',
  lead: 'Lead',
  discovery: 'Discovery',
  in_progress: 'En curso',
  review: 'Revisión',
  shipped: 'Entregado',
  on_hold: 'En espera',
  on_track: 'En tiempo',
  at_risk: 'En riesgo',
  off_track: 'Fuera de plan',
  draft: 'Borrador',
  sent: 'Enviada',
  paid: 'Pagada',
  overdue: 'Vencida',
  void: 'Anulada',
  scheduled: 'Agendada',
  failed: 'Falló',
};
