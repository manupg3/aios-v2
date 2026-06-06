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
  agents: 'Asistente inteligente',
  automations: 'Automatización de procesos',
  ai_apps: 'Aplicación con IA',
  products: 'Plataforma digital',
  web: 'Sitio web / tienda online',
  ecommerce: 'Tienda online',
  crm_erp: 'CRM / ERP a medida',
  ai_audit: 'Diagnóstico de IA',
  discovery: 'Diagnóstico estratégico',
  sprint: 'Implementación rápida',
  workshop: 'Workshop de descubrimiento',
  roadmap: 'Roadmap de producto',
  // Subscriptions
  ai_ops: 'Mantenimiento de IA',
  ai_cost_optim: 'Optimización de costos IA',
  ai_monitoring: 'Monitoreo continuo IA',
  cto_fractional: 'Dirección técnica',
  cto_advisor: 'Asesoría técnica ejecutiva',
  team_training: 'Capacitación del equipo',
  team_workshops: 'Workshops mensuales de IA',
  support_sla: 'Soporte garantizado',
  support_premium: 'Soporte premium 24/7',
  maint_updates: 'Mantenimiento de plataformas',
  security_audit: 'Auditoría de seguridad',
  quality_audit: 'Revisión mensual de calidad',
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
  new: 'Nueva',
  contacted: 'Contactada',
  won: 'Ganada',
  lost: 'Perdida',
};
