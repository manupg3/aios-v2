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
  /** Typical timeline ("2 semanas", "Mensual recurrente"). */
  timeline?: string;
  /** Step-by-step of how the engagement runs. */
  process?: Array<{ title: string; body: string }>;
  /** Concrete results the client takes home. */
  outcomes?: string[];
  /** Who this is best suited for. */
  idealFor?: string;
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
    timeline: 'Mensual recurrente · alta inmediata',
    idealFor: 'Empresas que ya tienen agentes o automatizaciones en producción y necesitan que sigan funcionando bien.',
    process: [
      { title: 'Setup inicial', body: 'Conectamos tus agentes a nuestros dashboards de observabilidad y configuramos alertas según tus SLAs.' },
      { title: 'Monitoreo continuo', body: 'Trackeo en vivo de latencia, costos LLM, error rate y comportamiento. Detectamos regresiones antes que tu equipo.' },
      { title: 'Tuning mensual', body: 'Iteramos prompts, modelos y configuración según data real para mantener calidad y bajar costos.' },
      { title: 'Reporte ejecutivo', body: 'Cada mes te entregamos un informe con métricas, ahorros, problemas resueltos y próximas mejoras.' },
    ],
    outcomes: [
      'Uptime > 99.5% de tus agentes en producción',
      'Costos LLM bajo control (ahorro promedio 30-40%)',
      'Detección proactiva de drift y regresiones',
      'Reporte mensual con métricas clave para tu reporte directivo',
    ],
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
    timeline: 'Mensual recurrente · mínimo 3 meses',
    idealFor: 'Startups Seed/Serie A con equipo dev de 5–25 personas sin liderazgo técnico senior.',
    process: [
      { title: 'Onboarding (semana 1)', body: 'Entrevistas con founders, equipo dev y stakeholders. Auditoría rápida de stack, proceso y deuda técnica.' },
      { title: 'Roadmap y prioridades', body: 'Definimos el roadmap a 3-6 meses con KPIs medibles. Alineamos a la estrategia comercial.' },
      { title: 'Ejecución continua', body: 'Code reviews, ceremonias ágiles, decisiones de arquitectura, hiring técnico y office hours del equipo.' },
      { title: 'Reporte mensual a fundadores', body: 'Te entregamos health del equipo, velocidad de delivery, riesgos y próximos pasos.' },
    ],
    outcomes: [
      'Roadmap técnico claro con KPIs trimestrales',
      'Equipo dev alineado y con mejor velocidad de delivery',
      'Decisiones de arquitectura basadas en data, no intuición',
      'Hiring técnico de calidad sin pagar fees de recruiter',
    ],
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
    timeline: 'Mensual recurrente · alta inmediata',
    idealFor: 'Empresas con apps o productos en producción que no pueden permitirse downtime ni vulnerabilidades sin atender.',
    process: [
      { title: 'Onboarding', body: 'Documentamos tu stack, canales de soporte (Slack/email/portal) y prioridades de respuesta.' },
      { title: 'Soporte reactivo', body: 'Recibimos issues por canal preferido. P1 < 4 h, P2 < 24 h, P3 < 72 h.' },
      { title: 'Mantenimiento proactivo', body: 'Updates de dependencias, parches de seguridad y monitoreo de infra. Sin que tengas que pedirlo.' },
      { title: 'Bolsa dev mensual', body: 'Tenés 10 h de desarrollo incluidas para nuevos features o mejoras menores.' },
    ],
    outcomes: [
      'SLA de respuesta P1 < 4 horas garantizado',
      'Sin vulnerabilidades de seguridad acumuladas',
      'Mejoras menores sin facturar extra',
      'Tranquilidad operativa: no sos vos quien resuelve el bug a las 2am',
    ],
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
    timeline: 'Mensual recurrente · resultados en 3-6 meses',
    idealFor: 'Empresas con 10+ empleados que quieren que su equipo use IA en su día a día sin depender de Aios para cada caso.',
    process: [
      { title: 'Assessment inicial', body: 'Identificamos roles, niveles de skill y casos de uso prioritarios para tu equipo.' },
      { title: 'Workshops mensuales', body: 'Sesiones hands-on de 2 h sobre casos reales — prompting, herramientas, integraciones, automatizaciones.' },
      { title: 'Office hours semanales', body: 'Tu equipo trae preguntas concretas, las resolvemos juntos en vivo.' },
      { title: 'Biblioteca interna', body: 'Docs, templates de prompts, casos de uso documentados — accesibles 24/7 para el equipo.' },
    ],
    outcomes: [
      'Equipo autosuficiente para casos de uso recurrentes con IA',
      'Templates de prompts y workflows internos documentados',
      'NPS interno alto: el equipo siente que aprende y avanza',
      'Reducción de tickets a Aios del 40-60% mes a mes',
    ],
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
    timeline: 'Mensual recurrente · primer informe a las 3 semanas',
    idealFor: 'Empresas con agentes críticos para revenue donde la calidad no se puede degradar entre releases.',
    process: [
      { title: 'Baseline', body: 'Definimos métricas y baseline de calidad: accuracy, latencia, satisfacción de usuario, costo por interacción.' },
      { title: 'Sampling y revisión', body: 'Cada mes analizamos una muestra estadística de interacciones reales contra el baseline.' },
      { title: 'Reporte y priorización', body: 'Te entregamos un informe ejecutivo con drift detectado, regresiones y mejoras prioritarias.' },
      { title: 'Patches aprobados', body: 'Aplicamos los fixes que aprobás directamente sobre el agente, sin que tengas que asignar dev time.' },
    ],
    outcomes: [
      'Calidad de agentes medida y trackeada en el tiempo',
      'Drift detectado y corregido antes de impactar usuarios',
      'Informe ejecutivo mensual para tu reporte',
      'Confianza para iterar sin miedo a romper lo que funciona',
    ],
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
    timeline: '2 semanas',
    idealFor: 'Empresas que sienten que la IA puede ayudarlos pero no saben por dónde empezar.',
    process: [
      { title: 'Semana 1 · Discovery', body: 'Entrevistas con tu equipo, mapeo de procesos, identificación de cuellos de botella y datos disponibles.' },
      { title: 'Análisis y priorización', body: 'Identificamos 3 oportunidades concretas, estimamos ROI e impacto, priorizamos por feasibility.' },
      { title: 'Semana 2 · Prototipo', body: 'Sobre el caso de mayor ROI, construimos un prototipo funcional que podés mostrar a tu equipo.' },
      { title: 'Roadmap y handoff', body: 'Te entregamos un documento con análisis, plan de implementación a 6 meses y el prototipo funcionando.' },
    ],
    outcomes: [
      'Documento ejecutivo con 3 oportunidades priorizadas',
      'Prototipo funcional del caso de mayor ROI',
      'Roadmap claro de qué construir primero y por qué',
      'Estimaciones honestas de esfuerzo y costos',
    ],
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
    timeline: '5–8 semanas',
    idealFor: 'Empresas con un proceso operativo claro y repetitivo que consume horas y bloquea escala.',
    process: [
      { title: 'Discovery y diseño', body: 'Definimos el caso de uso exacto, herramientas a las que el agente accede y reglas de decisión.' },
      { title: 'Build iterativo', body: 'Construimos en sprints semanales con demos en vivo sobre tu data real, no en mocks.' },
      { title: 'Deploy controlado', body: 'Salida progresiva: shadow mode → 10% del tráfico → 100%. Con kill switch siempre disponible.' },
      { title: 'Handover y docs', body: 'Te entregamos código, infraestructura, panel de supervisión y un runbook técnico para tu equipo.' },
    ],
    outcomes: [
      'Agente en producción ejecutando tu workflow',
      'Panel de supervisión con métricas en vivo',
      'Documentación técnica completa para tu equipo',
      'Ahorro promedio de 15-30 h/semana en el proceso automatizado',
    ],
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
    timeline: '3–5 semanas',
    idealFor: 'Empresas con procesos manuales entre apps que consumen horas semanales del equipo.',
    process: [
      { title: 'Mapeo de procesos', body: 'Documentamos el flow actual paso a paso e identificamos triggers, datos y outputs.' },
      { title: 'Diseño técnico', body: 'Elegimos las herramientas (n8n, Zapier, Make o custom) según complejidad y volumen.' },
      { title: 'Build y testing', body: 'Construimos el flow, lo testeamos contra escenarios reales y casos edge.' },
      { title: 'Deploy y training', body: 'Lanzamos a producción con monitoreo y entrenamos a tu equipo para que lo mantenga.' },
    ],
    outcomes: [
      'Proceso automatizado funcionando 24/7',
      'Documentación completa del flow',
      'Ahorro de 10-40 h/semana según complejidad',
      'Tu equipo entrenado para hacer ajustes menores',
    ],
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
    timeline: '8–12 semanas',
    idealFor: 'Empresas que quieren productos custom con IA generativa como feature core, no agregado.',
    process: [
      { title: 'Discovery & UX', body: 'Definimos usuarios, jobs-to-be-done y diseñamos UX para que la IA se sienta natural, no agregada.' },
      { title: 'Arquitectura técnica', body: 'Elegimos modelos, RAG strategy, infraestructura y stack según tus requisitos de privacidad y volumen.' },
      { title: 'Build iterativo', body: 'Demos semanales sobre tu data real. Iteramos con feedback continuo de tus stakeholders.' },
      { title: 'Deploy + observabilidad', body: 'Lanzamiento progresivo con tracking de calidad, costos y satisfacción del usuario en vivo.' },
    ],
    outcomes: [
      'App funcionando en producción con tu marca',
      'Stack productivo y escalable a más usuarios',
      'Observabilidad completa de calidad y costos',
      'Equipo capacitado para iterar el producto',
    ],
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
    timeline: '8–14 semanas',
    idealFor: 'Founders con product-market signal que necesitan un equipo técnico senior sin esperar a contratarlo.',
    process: [
      { title: 'Product discovery', body: 'Workshops con founders + research de usuarios para definir scope mínimo viable.' },
      { title: 'Diseño & arquitectura', body: 'UX/UI + arquitectura técnica que pueda escalar de 10 a 10k usuarios sin reescribir.' },
      { title: 'Build en sprints', body: 'Sprints semanales con demos. Tu prioridad guía la próxima iteración.' },
      { title: 'Launch + handover', body: 'Salida a producción, onboarding de usuarios iniciales, handover técnico o continuación bajo retainer.' },
    ],
    outcomes: [
      'MVP funcional en producción',
      'Stack moderno escalable (Next.js, Supabase, Vercel)',
      'Panel admin + billing + observabilidad incluidos',
      'Roadmap a 6 meses para post-launch',
    ],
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
    timeline: '3–6 semanas',
    idealFor: 'Empresas que necesitan presencia digital seria — no template genérico — con conversión como métrica clave.',
    process: [
      { title: 'Estrategia & wireframes', body: 'Research de usuarios, definición de jobs-to-be-done por sección y wireframes en baja.' },
      { title: 'Diseño visual', body: 'Diseño en alta basado en tu brand. Iteramos hasta encontrar el lenguaje visual correcto.' },
      { title: 'Build', body: 'Desarrollo con Next.js o Shopify según el caso, optimizado para velocidad y SEO desde el día uno.' },
      { title: 'Launch + optimización', body: 'Lanzamiento, configuración de analytics y primer round de optimización post-data.' },
    ],
    outcomes: [
      'Sitio en producción con performance score > 95',
      'SEO técnico configurado y trackeado',
      'CMS para que tu equipo edite sin tocar código',
      'Setup completo de analytics y conversion tracking',
    ],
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
    timeline: '3 semanas',
    idealFor: 'Empresas medianas/grandes que necesitan claridad estratégica antes de comprometer presupuesto a un build.',
    process: [
      { title: 'Entrevistas stakeholders', body: 'Conversaciones 1:1 con founders, equipo dev, ops, sales y operaciones para entender el contexto completo.' },
      { title: 'Auditoría técnica', body: 'Review del stack actual, deuda técnica, capacidad del equipo y bottlenecks de infraestructura.' },
      { title: 'Definición de KPIs', body: 'Identificamos métricas que importan y los thresholds que justificarían inversión.' },
      { title: 'Plan a 6-12 meses', body: 'Documento ejecutivo con prioridades, esfuerzo estimado, riesgos y dependencias.' },
    ],
    outcomes: [
      'Plan técnico documentado para 6-12 meses',
      'KPIs medibles para trackear progreso',
      'Estimaciones de esfuerzo y costo realistas',
      'Mapa de riesgos y dependencias críticas',
    ],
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
    timeline: '4 semanas',
    idealFor: 'Equipos que saben exactamente qué necesitan pero no tienen ancho de banda para ejecutarlo ya.',
    process: [
      { title: 'Kickoff', body: 'Validamos el scope, alineamos expectativas y definimos criterios de "done" antes de empezar.' },
      { title: 'Semanas 1-3 · Build', body: 'Sprints semanales con demo en vivo. Tu feedback guía la siguiente iteración.' },
      { title: 'Semana 4 · Polish & deploy', body: 'Refinamiento, testing y deploy a producción con tu equipo presente.' },
      { title: 'Documentación + handoff', body: 'Te dejamos código documentado y un walkthrough en video para tu equipo.' },
    ],
    outcomes: [
      'Feature/integración funcionando en producción',
      'Documentación técnica completa',
      'Walkthrough en video para tu equipo',
      'Deadline cumplido, scope cumplido, sin sorpresas',
    ],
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
