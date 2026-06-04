import type { ServiceUnit } from '@/lib/db/types';

export type CatalogKind = 'project' | 'subscription' | 'free';

export type CatalogItem = {
  unit: ServiceUnit;
  kind: CatalogKind;
  title: string;
  tagline: string;
  description: string;
  /**
   * Monthly price in USD for subscriptions, null for projects (presupuestado)
   * and free items.
   */
  monthlyPrice: number | null;
  deliverables: string[];
  accent: string;
};

// ----------------------------------------------------------------------
// Subscriptions — fixed monthly cost, predictable MRR, locked in at signup
// ----------------------------------------------------------------------

const SUBSCRIPTIONS: CatalogItem[] = [
  {
    unit: 'ai_ops',
    kind: 'subscription',
    title: 'AI Ops & mantenimiento',
    tagline: 'Tus agentes en producción, sin sorpresas',
    description:
      'Monitoreo continuo de agentes y automatizaciones que ya construimos: tracking de costos LLM, control de drift, ajuste de prompts, dashboards en vivo y respuesta proactiva a regresiones.',
    monthlyPrice: 1800,
    deliverables: ['Monitoreo 24/7', 'Cost control', 'Tuning de prompts', 'Reporte mensual'],
    accent: '#5e6ad2',
  },
  {
    unit: 'cto_fractional',
    kind: 'subscription',
    title: 'CTO fraccional',
    tagline: 'Liderazgo técnico part-time',
    description:
      'Acompañamiento de 12–20 h/semana para definir roadmap, hiring técnico, ceremonias ágiles, code reviews y arquitectura. Para empresas que necesitan dirección sin tener un CTO full-time.',
    monthlyPrice: 4800,
    deliverables: ['Roadmap trimestral', 'Code reviews', 'Hiring técnico', 'Office hours del equipo'],
    accent: '#9b7ae0',
  },
  {
    unit: 'support_sla',
    kind: 'subscription',
    title: 'Soporte & SLA premium',
    tagline: 'Garantía y respuesta para apps custom',
    description:
      'Retainer mensual para las apps y productos que construimos. Tiempo de respuesta garantizado, parches de seguridad, updates de dependencias y horas de desarrollo incluidas.',
    monthlyPrice: 1200,
    deliverables: ['Respuesta < 4 h', 'Patches automáticos', '10 h dev incluidas', 'On-call P1'],
    accent: '#eb5757',
  },
  {
    unit: 'team_training',
    kind: 'subscription',
    title: 'Capacitación continua del equipo',
    tagline: 'Tu equipo dominando IA en semanas',
    description:
      'Workshops mensuales, office hours abiertas y biblioteca interna de recursos para que el equipo de tu empresa aprenda a usar IA en su día a día. Hands-on, sin pizarrón.',
    monthlyPrice: 1500,
    deliverables: ['Workshops mensuales', 'Office hours', 'Biblioteca interna', 'Asistencia ilimitada'],
    accent: '#f2994a',
  },
  {
    unit: 'quality_audit',
    kind: 'subscription',
    title: 'Audit mensual de calidad',
    tagline: 'Performance review de tus agentes',
    description:
      'Revisamos cada mes la performance de tus agentes en producción: identificamos regresiones, comparamos contra benchmarks, te entregamos un informe con prioridades y aplicamos los fixes que aprueben.',
    monthlyPrice: 1200,
    deliverables: ['Benchmark vs baseline', 'Detección de drift', 'Reporte ejecutivo', 'Patches aprobados'],
    accent: '#4ea1f3',
  },
];

// ----------------------------------------------------------------------
// Projects — scope cerrado, "presupuestar", cobranza adelantada
// ----------------------------------------------------------------------

const PROJECTS: CatalogItem[] = [
  {
    unit: 'ai_audit',
    kind: 'project',
    title: 'AI Audit',
    tagline: 'Diagnóstico + roadmap + prototipo',
    description:
      'En 2 semanas: auditamos tu operación, identificamos las 3 oportunidades con mejor ROI para IA, y entregamos un prototipo funcional sobre el caso de uso más prometedor. Ideal como primer paso.',
    monthlyPrice: null,
    deliverables: ['Auditoría operativa', 'Roadmap priorizado', 'Prototipo funcional', '2 semanas'],
    accent: '#4cb782',
  },
  {
    unit: 'agents',
    kind: 'project',
    title: 'Build de agente',
    tagline: 'Asistente autónomo en producción',
    description:
      'Diseñamos, construimos y desplegamos un agente que ejecuta workflows reales en tu stack — sales, ops, soporte o lo que necesites. Entregamos código, integraciones y panel de supervisión.',
    monthlyPrice: null,
    deliverables: ['Arquitectura', 'Integraciones', 'Panel de control', 'Handover técnico'],
    accent: '#5e6ad2',
  },
  {
    unit: 'automations',
    kind: 'project',
    title: 'Build de automatización',
    tagline: 'Flujos entre tus apps, sin código',
    description:
      'Automatizamos procesos repetitivos entre tus sistemas (CRM, billing, marketplaces, comms). Sin que tu equipo tenga que copiar y pegar nunca más.',
    monthlyPrice: null,
    deliverables: ['Mapa de procesos', 'Implementación', 'Documentación', 'Onboarding equipo'],
    accent: '#f2994a',
  },
  {
    unit: 'ai_apps',
    kind: 'project',
    title: 'App con IA',
    tagline: 'Productos internos potenciados por LLMs',
    description:
      'Construimos apps a medida con IA generativa para que tu equipo o tus clientes resuelvan tareas más rápido — chat con contexto privado, generación de docs, scoring asistido y más.',
    monthlyPrice: null,
    deliverables: ['Discovery', 'Diseño UX', 'Desarrollo', 'Deploy + observabilidad'],
    accent: '#9b7ae0',
  },
  {
    unit: 'products',
    kind: 'project',
    title: 'MVP SaaS',
    tagline: 'Idea a producción en 6–12 semanas',
    description:
      'Diseñamos y construimos productos digitales completos — backend, frontend, billing, panel admin, observabilidad. Listos para escalar desde el primer cliente.',
    monthlyPrice: null,
    deliverables: ['Arquitectura', 'MVP funcional', 'Stack productivo', 'Roadmap a 6 meses'],
    accent: '#eb5757',
  },
  {
    unit: 'web',
    kind: 'project',
    title: 'Web & e-commerce',
    tagline: 'Sitios y tiendas que convierten',
    description:
      'Landings de alta conversión, e-commerce optimizado, plataformas custom. Diseño + dev + SEO técnico + performance. De 0 a en línea en semanas, no en meses.',
    monthlyPrice: null,
    deliverables: ['Diseño', 'Desarrollo', 'SEO técnico', 'Performance'],
    accent: '#4ea1f3',
  },
  {
    unit: 'discovery',
    kind: 'project',
    title: 'Discovery + roadmap técnico',
    tagline: 'Plan antes de buildear',
    description:
      'Para empresas más grandes que necesitan claridad antes de invertir. 3 semanas de entrevistas, levantamiento técnico, definición de KPIs y plan a 6–12 meses con estimaciones realistas.',
    monthlyPrice: null,
    deliverables: ['Entrevistas stakeholders', 'Auditoría stack', 'KPIs medibles', 'Plan 6–12 meses'],
    accent: '#9b7ae0',
  },
  {
    unit: 'sprint',
    kind: 'project',
    title: 'Sprint de implementación',
    tagline: 'Una cosa concreta, en 4 semanas',
    description:
      'Pack cerrado para ejecutar una mejora específica que ya tenés en claro — una integración, un dashboard, un feature. Scope fijo, deadline fijo, sin scope creep.',
    monthlyPrice: null,
    deliverables: ['Scope cerrado', '4 semanas', 'Demo semanal', 'Documentación'],
    accent: '#f2a93b',
  },
];

// ----------------------------------------------------------------------
// Free — el gancho de entrada
// ----------------------------------------------------------------------

const FREE: CatalogItem[] = [
  {
    unit: 'consulting',
    kind: 'free',
    title: 'Consultoría gratuita',
    tagline: 'Call de 1 hora con el equipo Aios',
    description:
      'Revisamos tu operación, identificamos 2–3 oportunidades concretas y te dejamos un resumen escrito. Sin pitch comercial. Si no podemos ayudarte, te lo decimos.',
    monthlyPrice: null,
    deliverables: ['1 hora videollamada', 'Diagnóstico técnico', 'Resumen escrito', 'Sin compromiso'],
    accent: '#4cb782',
  },
];

export const catalog: CatalogItem[] = [...FREE, ...SUBSCRIPTIONS, ...PROJECTS];

export function getCatalogItem(unit: ServiceUnit) {
  return catalog.find((c) => c.unit === unit);
}

export function getCatalogByKind(kind: CatalogKind) {
  return catalog.filter((c) => c.kind === kind);
}
