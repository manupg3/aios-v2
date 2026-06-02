export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  service: 'agents' | 'automations' | 'web' | 'products' | 'consulting';
  problem: string;
  solution: string;
  stack: string[];
  outcomes: Array<{ label: string; value: string }>;
  timelineWeeks: number;
  accent: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'real-estate-lead-qualifier',
    title: 'Agente comercial 24/7 para inmobiliaria boutique',
    industry: 'Real estate',
    service: 'agents',
    problem:
      'El equipo de ventas perdía leads fuera de horario y dedicaba 3h diarias a calificar consultas que no convertían.',
    solution:
      'Un agente conectado al CRM y WhatsApp que califica el lead, agenda visitas según disponibilidad y deja el resumen en HubSpot.',
    stack: ['Claude 4.5', 'WhatsApp Cloud API', 'HubSpot', 'Google Calendar'],
    outcomes: [
      { label: 'Leads calificados / mes', value: '+312%' },
      { label: 'Tiempo a primera respuesta', value: '2.4 s' },
      { label: 'Horas/semana liberadas', value: '14 h' },
    ],
    timelineWeeks: 5,
    accent: '#5e6ad2',
  },
  {
    slug: 'ecommerce-restock-automation',
    title: 'Reposición automática multi-tienda para e-commerce',
    industry: 'E-commerce',
    service: 'automations',
    problem:
      'Stock-outs constantes en 4 marketplaces porque la carga manual de inventario tardaba 6h y se hacía 2 veces por semana.',
    solution:
      'Un flujo que consolida stock real desde el WMS, aplica reglas de prioridad por margen y publica updates en Mercado Libre, Amazon, Shopify y la tienda propia.',
    stack: ['n8n', 'Supabase', 'ML/Amazon APIs', 'Shopify Admin API'],
    outcomes: [
      { label: 'Stock-outs mensuales', value: '-83%' },
      { label: 'Latencia de sync', value: '< 4 min' },
      { label: 'Horas/mes liberadas', value: '52 h' },
    ],
    timelineWeeks: 4,
    accent: '#4cb782',
  },
  {
    slug: 'health-clinic-portal',
    title: 'Portal de pacientes con historia clínica unificada',
    industry: 'Salud',
    service: 'products',
    problem:
      'Pacientes recibían recetas y estudios por mail; secretaría dedicaba 5h diarias a buscar documentos previos para los médicos.',
    solution:
      'Plataforma multi-rol (paciente, médico, secretaría) con HCE digital, turnos online y recetas firmadas. Integrada al sistema de facturación.',
    stack: ['Next.js', 'Supabase', 'Stripe', 'Resend'],
    outcomes: [
      { label: 'Tiempo de admisión', value: '-68%' },
      { label: 'Turnos online', value: '74% del total' },
      { label: 'NPS pacientes', value: '+38 pts' },
    ],
    timelineWeeks: 10,
    accent: '#eb5757',
  },
  {
    slug: 'agency-ops-fractional-cto',
    title: 'CTO fraccional para agencia en escala',
    industry: 'Marketing',
    service: 'consulting',
    problem:
      'Agencia con 22 clientes activos sin liderazgo técnico — proyectos atrasados, deuda técnica creciente y rotación alta.',
    solution:
      'Acompañamiento de 12h/semana: roadmap, hiring técnico, code reviews, ceremonias ágiles y arquitectura de plataforma interna.',
    stack: ['Linear', 'Notion', 'Vercel', 'Slack'],
    outcomes: [
      { label: 'On-time delivery', value: '94%' },
      { label: 'Rotación equipo dev', value: '-60%' },
      { label: 'Margen por proyecto', value: '+22 pts' },
    ],
    timelineWeeks: 24,
    accent: '#9b7ae0',
  },
  {
    slug: 'fintech-ai-app',
    title: 'App de análisis crediticio con scoring por IA',
    industry: 'Finanzas',
    service: 'products',
    problem:
      'Originación manual de créditos: 3 días por solicitud y 28% de mora porque las reglas de scoring no contemplaban variables blandas.',
    solution:
      'App web donde el oficial sube documentación; un modelo procesa balances + comportamiento histórico y entrega scoring explicable con citas a la fuente.',
    stack: ['Next.js', 'Claude 4.5', 'Supabase', 'pgvector'],
    outcomes: [
      { label: 'Tiempo de aprobación', value: '< 6 h' },
      { label: 'Mora 30+ días', value: '-41%' },
      { label: 'Volumen mensual', value: '+180%' },
    ],
    timelineWeeks: 12,
    accent: '#4ea1f3',
  },
  {
    slug: 'landing-conversion-revamp',
    title: 'Landing de alta conversión para SaaS B2B',
    industry: 'SaaS',
    service: 'web',
    problem:
      'Landing genérica heredada de un template: 0.9% de conversión y CAC subiendo trimestre a trimestre.',
    solution:
      'Rediseño centrado en jobs-to-be-done con secciones específicas por vertical, testing A/B en hero y formularios reducidos.',
    stack: ['Next.js', 'Framer Motion', 'PostHog', 'Vercel'],
    outcomes: [
      { label: 'Conversión visita → demo', value: '4.7%' },
      { label: 'CAC blended', value: '-32%' },
      { label: 'Time-to-interactive', value: '0.9 s' },
    ],
    timelineWeeks: 3,
    accent: '#4cb782',
  },
];

const SERVICE_LABEL: Record<CaseStudy['service'], string> = {
  agents: 'Agentes de IA',
  automations: 'Automatizaciones',
  web: 'Web & Apps',
  products: 'Productos SaaS',
  consulting: 'Consultoría',
};

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function serviceLabel(s: CaseStudy['service']) {
  return SERVICE_LABEL[s];
}
