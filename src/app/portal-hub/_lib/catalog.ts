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
    title: 'Mantenimiento de IA',
    tagline: 'Soluciones IA funcionando siempre',
    description:
      'Vigilamos y ajustamos tus soluciones IA en marcha para que sigan dando resultados, mes a mes.',
    monthlyPrice: 1800,
    deliverables: [
      'Vigilancia 24/7',
      'Ajustes continuos',
      'Control de gastos',
      'Informe mensual',
      'Alertas de degradación',
      'Optimización de prompts',
      'Reporte ejecutivo trimestral',
    ],
    accent: '#5e6ad2',
    timeline: 'Mensual · alta inmediata',
    idealFor:
      'Empresas con soluciones de IA o automatizaciones en marcha que necesitan que sigan funcionando sin sorpresas.',
    process: [
      { title: 'Puesta en marcha', body: 'Conectamos tus soluciones a nuestro sistema de control y definimos qué tiene que estar bien.' },
      { title: 'Vigilancia continua', body: 'Detectamos problemas antes que tu equipo. Si algo empieza a degradarse, lo corregimos.' },
      { title: 'Mejoras mensuales', body: 'Cada mes ajustamos y refinamos para que funcione mejor y cueste menos.' },
      { title: 'Informe ejecutivo', body: 'Te entregamos un resumen mensual con qué cambió, qué se ahorró y qué viene.' },
    ],
    outcomes: [
      'Tus soluciones funcionando más del 99% del tiempo',
      'Costos bajo control (ahorro promedio 30-40%)',
      'Problemas detectados antes de afectar a tus clientes',
      'Resumen mensual con métricas para tu reporte directivo',
    ],
  },
  {
    unit: 'cto_fractional',
    kind: 'subscription',
    title: 'Dirección técnica part-time',
    tagline: 'Liderazgo tech sin contratar full-time',
    description:
      'Una dirección técnica senior 3 a 5 días por semana para definir el plan y acompañar al equipo.',
    monthlyPrice: 4800,
    deliverables: [
      'Plan trimestral',
      'Acompañamiento técnico',
      'Selección de talento',
      'Reporte mensual',
      'Roadmap a 6 meses',
      'Reviews de arquitectura',
      'Decisiones técnicas con respaldo',
    ],
    accent: '#9b7ae0',
    timeline: 'Mensual · mínimo 3 meses',
    idealFor:
      'Empresas con equipo de tecnología que necesitan dirección estratégica sin pagar un sueldo de director full-time.',
    process: [
      { title: 'Diagnóstico (primera semana)', body: 'Conversaciones con fundadores, equipo y referentes. Entendemos contexto, problemas y oportunidades.' },
      { title: 'Plan y prioridades', body: 'Definimos un plan a 3-6 meses con metas claras alineadas a la estrategia comercial.' },
      { title: 'Ejecución día a día', body: 'Acompañamos al equipo, tomamos decisiones técnicas, ayudamos a seleccionar proveedores y talento.' },
      { title: 'Reporte mensual', body: 'Resumen ejecutivo para fundadores: avance del equipo, riesgos, qué viene.' },
    ],
    outcomes: [
      'Plan tecnológico claro con metas medibles cada trimestre',
      'Equipo más rápido y alineado con el negocio',
      'Decisiones basadas en datos, no en intuición',
      'Mejores incorporaciones técnicas sin pagar comisiones de selección',
    ],
  },
  {
    unit: 'support_sla',
    kind: 'subscription',
    title: 'Soporte garantizado',
    tagline: 'Respuesta rápida y app al día',
    description:
      'Respondemos en menos de 4 horas, mantenemos todo seguro y dejamos 10 horas mensuales para mejoras.',
    monthlyPrice: 1200,
    deliverables: [
      'Respuesta < 4 h',
      'Updates de seguridad',
      '10 h mejoras/mes',
      'Atención prioritaria',
      'On-call en urgencias',
      'Documentación viva',
      'Reporte mensual de uso',
    ],
    accent: '#eb5757',
    timeline: 'Mensual · alta inmediata',
    idealFor:
      'Empresas con aplicaciones en producción que no se pueden permitir caídas ni problemas de seguridad.',
    process: [
      { title: 'Puesta en marcha', body: 'Documentamos tu aplicación, definimos canales de contacto y prioridades de respuesta.' },
      { title: 'Atención reactiva', body: 'Si algo se rompe, respondemos. Urgente en menos de 4 horas, importante en menos de 24.' },
      { title: 'Mantenimiento preventivo', body: 'Aplicamos actualizaciones de seguridad y mantenemos todo al día sin que tengas que pedirlo.' },
      { title: 'Mejoras mensuales', body: 'Tenés 10 horas mensuales para nuevas funciones o ajustes que necesites.' },
    ],
    outcomes: [
      'Respuesta urgente garantizada en menos de 4 horas',
      'Aplicación siempre segura y al día',
      'Mejoras menores incluidas, sin facturar aparte',
      'Tranquilidad operativa: no sos vos quien resuelve un problema de madrugada',
    ],
  },
  {
    unit: 'team_training',
    kind: 'subscription',
    title: 'Capacitación del equipo',
    tagline: 'Tu equipo dominando IA',
    description:
      'Sesiones prácticas mensuales y atención semanal para que tu equipo use IA en su día a día.',
    monthlyPrice: 1500,
    deliverables: [
      'Sesiones mensuales',
      'Atención semanal',
      'Biblioteca interna',
      'Soporte continuo',
      'Casos prácticos a medida',
      'Certificación interna',
      'Métricas de adopción',
    ],
    accent: '#f2994a',
    timeline: 'Mensual · resultados en 3-6 meses',
    idealFor:
      'Empresas con 10+ empleados que quieren que su equipo se vuelva autónomo con IA sin depender de proveedores externos para cada caso.',
    process: [
      { title: 'Diagnóstico inicial', body: 'Identificamos roles, niveles y los casos de uso prioritarios para tu equipo.' },
      { title: 'Sesiones prácticas', body: 'Encuentros mensuales de 2 horas sobre casos reales del día a día — nada de teoría abstracta.' },
      { title: 'Atención semanal', body: 'Tu equipo trae preguntas concretas, las resolvemos juntos en tiempo real.' },
      { title: 'Biblioteca interna', body: 'Guías, plantillas y casos documentados — disponibles 24/7 para que consulten cuando lo necesiten.' },
    ],
    outcomes: [
      'Equipo autónomo para los casos recurrentes con IA',
      'Procesos internos documentados con plantillas listas para usar',
      'Equipo más motivado: siente que aprende y avanza',
      'Menos dependencia de proveedores externos (ahorro 40-60% en consultas)',
    ],
  },
  {
    unit: 'quality_audit',
    kind: 'subscription',
    title: 'Revisión mensual de calidad',
    tagline: 'Auditoría continua de tus soluciones',
    description:
      'Cada mes revisamos tu IA en producción y te entregamos un informe con desvíos y prioridades.',
    monthlyPrice: 1200,
    deliverables: [
      'Análisis mensual',
      'Detección de desvíos',
      'Informe ejecutivo',
      'Mejoras aplicadas',
      'Benchmarks vs industria',
      'Alertas en caídas de calidad',
      'Roadmap de mejoras',
    ],
    accent: '#4ea1f3',
    timeline: 'Mensual · primer informe a las 3 semanas',
    idealFor:
      'Empresas con soluciones IA críticas para sus ventas u operación donde la calidad no puede bajar entre actualizaciones.',
    process: [
      { title: 'Niveles esperados', body: 'Definimos qué métricas miden la calidad y cuáles son los niveles aceptables para tu operación.' },
      { title: 'Análisis mensual', body: 'Revisamos una muestra real de interacciones contra los niveles establecidos.' },
      { title: 'Informe ejecutivo', body: 'Resumen mensual con desvíos detectados y las mejoras más prioritarias.' },
      { title: 'Mejoras aplicadas', body: 'Aplicamos los ajustes que aprobás directamente sobre la solución — sin que tu equipo dedique tiempo.' },
    ],
    outcomes: [
      'Calidad medida y seguida en el tiempo',
      'Problemas corregidos antes de afectar a tus usuarios',
      'Informe ejecutivo mensual para tu reporte',
      'Tranquilidad para iterar sin miedo a romper lo que funciona',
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
    title: 'Diagnóstico de IA',
    tagline: 'Dónde la IA te da más resultados',
    description:
      'Auditamos tu operación, priorizamos 3 oportunidades y entregamos una versión funcional en 2 semanas.',
    monthlyPrice: null,
    deliverables: [
      'Auditoría operativa',
      '3 oportunidades',
      'Versión funcional',
      'Plan a 6 meses',
      'Estimación de retorno',
      'Mapa de riesgos',
      'Presentación ejecutiva',
    ],
    accent: '#4cb782',
    timeline: '2 semanas',
    idealFor:
      'Empresas que sienten que la IA puede ayudarlas pero no saben por dónde empezar ni qué esperar.',
    process: [
      { title: 'Semana 1 · Descubrimiento', body: 'Entrevistas con tu equipo, mapeo de procesos, identificación de oportunidades y datos disponibles.' },
      { title: 'Análisis y priorización', body: 'Identificamos 3 oportunidades concretas, estimamos retorno e impacto, priorizamos por viabilidad.' },
      { title: 'Semana 2 · Versión funcional', body: 'Sobre la oportunidad de mayor retorno construimos una versión real que podés mostrar a tu equipo.' },
      { title: 'Plan y entrega', body: 'Te entregamos análisis, plan a 6 meses y la versión funcionando.' },
    ],
    outcomes: [
      'Documento ejecutivo con 3 oportunidades priorizadas',
      'Versión funcionando sobre tu caso de mayor impacto',
      'Plan claro de qué hacer primero y por qué',
      'Estimaciones realistas de esfuerzo y costos',
    ],
  },
  {
    unit: 'agents',
    kind: 'project',
    title: 'Asistente inteligente a medida',
    tagline: 'Un trabajador IA para tu operación',
    description:
      'Diseñamos y dejamos en marcha un asistente que ejecuta tareas reales de tu operación, 24/7.',
    monthlyPrice: null,
    deliverables: [
      'Diseño a medida',
      'Conexión a sistemas',
      'Panel de control',
      'Capacitación al equipo',
      'Pruebas con datos reales',
      'Monitoreo 24/7',
      'Soporte 30 días post-launch',
    ],
    accent: '#5e6ad2',
    timeline: '5–8 semanas',
    idealFor:
      'Empresas con un proceso operativo claro y repetitivo que consume horas y bloquea el crecimiento.',
    process: [
      { title: 'Diagnóstico y diseño', body: 'Definimos exactamente qué hace el asistente, a qué información accede y cómo toma decisiones.' },
      { title: 'Construcción por etapas', body: 'Construimos en bloques semanales con demostraciones en vivo sobre tu información real.' },
      { title: 'Puesta en marcha gradual', body: 'Sale a producción en etapas: primero observa, después atiende un 10% y luego el 100%. Siempre con freno disponible.' },
      { title: 'Entrega y capacitación', body: 'Te entregamos todo funcionando, un panel de control y una guía para tu equipo.' },
    ],
    outcomes: [
      'Asistente trabajando 24/7 sobre tu operación',
      'Panel de control con métricas en tiempo real',
      'Guía completa para que tu equipo lo administre',
      'Ahorro promedio de 15-30 horas semanales en el proceso automatizado',
    ],
  },
  {
    unit: 'automations',
    kind: 'project',
    title: 'Automatización de procesos',
    tagline: 'Tus sistemas conectados sin trabajo manual',
    description:
      'Automatizamos procesos repetitivos entre tus sistemas. Tu equipo deja de copiar y pegar entre apps.',
    monthlyPrice: null,
    deliverables: [
      'Mapeo de procesos',
      'Implementación',
      'Documentación',
      'Capacitación al equipo',
      'Tests automatizados',
      'Alertas en errores',
      'Backups y rollback',
    ],
    accent: '#f2994a',
    timeline: '3–5 semanas',
    idealFor:
      'Empresas con procesos manuales entre aplicaciones que consumen horas semanales del equipo.',
    process: [
      { title: 'Mapeo del proceso actual', body: 'Documentamos cómo se hace hoy paso a paso e identificamos los puntos clave.' },
      { title: 'Diseño técnico', body: 'Definimos cómo automatizarlo según la complejidad y el volumen de tu operación.' },
      { title: 'Construcción y pruebas', body: 'Implementamos el flujo y lo probamos contra casos reales, incluso los más raros.' },
      { title: 'Puesta en marcha', body: 'Sale a producción con seguimiento y capacitamos a tu equipo para ajustes simples.' },
    ],
    outcomes: [
      'Proceso funcionando 24/7 sin intervención manual',
      'Documentación completa del flujo automatizado',
      'Ahorro de 10-40 horas semanales según complejidad',
      'Equipo capacitado para ajustes menores',
    ],
  },
  {
    unit: 'ai_apps',
    kind: 'project',
    title: 'Aplicación con IA a medida',
    tagline: 'Productos digitales potenciados por IA',
    description:
      'Construimos apps a medida donde la IA es protagonista — asistentes, generación de docs, recomendaciones.',
    monthlyPrice: null,
    deliverables: [
      'Diseño y arquitectura',
      'Experiencia (UX)',
      'Desarrollo completo',
      'Puesta en producción',
      'Streaming responses',
      'Observabilidad de costos',
      'Roadmap a 6 meses',
    ],
    accent: '#9b7ae0',
    timeline: '8–12 semanas',
    idealFor:
      'Empresas que quieren productos digitales propios donde la IA sea un diferencial real, no un agregado.',
    process: [
      { title: 'Descubrimiento y diseño', body: 'Definimos quién usa la aplicación, qué problema resuelve y diseñamos una experiencia donde la IA se sienta natural.' },
      { title: 'Diseño técnico', body: 'Elegimos las tecnologías más adecuadas según tus necesidades de privacidad y volumen.' },
      { title: 'Construcción por etapas', body: 'Demostraciones semanales con tu información real. Iteramos con feedback continuo.' },
      { title: 'Puesta en marcha', body: 'Lanzamiento gradual con seguimiento de calidad, costos y satisfacción de usuarios.' },
    ],
    outcomes: [
      'Aplicación funcionando en producción con tu marca',
      'Lista para escalar a más usuarios sin reescribir',
      'Seguimiento completo de calidad y costos',
      'Equipo capacitado para iterar el producto',
    ],
  },
  {
    unit: 'products',
    kind: 'project',
    title: 'Plataforma digital a medida',
    tagline: 'De idea a producto en 2-3 meses',
    description:
      'Construimos tu producto digital completo — base, facturación y panel admin. Listo para escalar.',
    monthlyPrice: null,
    deliverables: [
      'Arquitectura',
      'Producto funcional',
      'Panel admin',
      'Plan a 6 meses',
      'Auth + billing integrados',
      'CI/CD configurado',
      'Métricas y analytics',
    ],
    accent: '#eb5757',
    timeline: '8–14 semanas',
    idealFor:
      'Fundadores con clientes interesados que necesitan un equipo técnico senior para construir su producto sin demorar meses en contratarlo.',
    process: [
      { title: 'Definición del producto', body: 'Talleres con fundadores y entrevistas con usuarios para definir el alcance mínimo viable.' },
      { title: 'Diseño y arquitectura', body: 'Diseñamos la experiencia y la base técnica para que pueda crecer de 10 a 10.000 usuarios sin reconstruirse.' },
      { title: 'Construcción por etapas', body: 'Avances semanales con demostraciones. Tu prioridad guía la próxima entrega.' },
      { title: 'Lanzamiento', body: 'Salida a producción, primeros usuarios y continuamos bajo soporte si lo necesitás.' },
    ],
    outcomes: [
      'Producto funcional en producción',
      'Base técnica moderna y escalable',
      'Panel de administración, facturación y métricas incluidos',
      'Plan a 6 meses para después del lanzamiento',
    ],
  },
  {
    unit: 'web',
    kind: 'project',
    title: 'Sitio web o tienda online',
    tagline: 'Sitios y tiendas que convierten',
    description:
      'Sitios web de alta conversión y tiendas online optimizadas. Velocidad, posicionamiento y resultados.',
    monthlyPrice: null,
    deliverables: [
      'Diseño',
      'Desarrollo',
      'Posicionamiento SEO',
      'Velocidad optimizada',
      'Gestor de contenidos',
      'Conversión optimizada',
      'Analytics configurado',
    ],
    accent: '#4ea1f3',
    timeline: '3–6 semanas',
    idealFor:
      'Empresas que necesitan una presencia digital seria con foco en captar clientes — no una plantilla genérica.',
    process: [
      { title: 'Estrategia y diseño preliminar', body: 'Investigación de usuarios y diseño de secciones según objetivos de negocio.' },
      { title: 'Diseño visual', body: 'Diseño final basado en tu identidad de marca. Iteramos hasta encontrar el lenguaje correcto.' },
      { title: 'Construcción', body: 'Desarrollo optimizado para velocidad y aparecer bien en Google desde el día uno.' },
      { title: 'Lanzamiento', body: 'Salida a producción, configuración de medición y primer round de ajustes con datos reales.' },
    ],
    outcomes: [
      'Sitio en producción con velocidad excepcional',
      'Posicionamiento en buscadores configurado y medido',
      'Gestor de contenidos para que tu equipo edite sin tocar código',
      'Sistema de seguimiento de conversiones listo',
    ],
  },
  {
    unit: 'discovery',
    kind: 'project',
    title: 'Diagnóstico estratégico',
    tagline: 'Plan claro antes de invertir',
    description:
      '3 semanas de entrevistas y análisis para entregarte un plan a 6-12 meses con estimaciones reales.',
    monthlyPrice: null,
    deliverables: [
      'Entrevistas a referentes',
      'Análisis de situación',
      'Metas medibles',
      'Plan 6-12 meses',
      'Mapa de stakeholders',
      'Casos comparables',
      'Resumen ejecutivo',
    ],
    accent: '#9b7ae0',
    timeline: '3 semanas',
    idealFor:
      'Empresas medianas y grandes que necesitan claridad estratégica antes de comprometer presupuesto a un proyecto importante.',
    process: [
      { title: 'Entrevistas con referentes', body: 'Conversaciones uno a uno con fundadores, equipo, ventas y operaciones para entender el contexto completo.' },
      { title: 'Análisis de la situación actual', body: 'Revisión de lo que hay hoy, identificación de cuellos de botella y oportunidades.' },
      { title: 'Definición de objetivos', body: 'Identificamos las métricas que importan y los niveles que justificarían invertir.' },
      { title: 'Plan a 6-12 meses', body: 'Documento ejecutivo con prioridades, esfuerzo estimado, riesgos y dependencias.' },
    ],
    outcomes: [
      'Plan estratégico documentado para 6-12 meses',
      'Metas medibles para seguir el avance',
      'Estimaciones realistas de esfuerzo y costo',
      'Mapa de riesgos y dependencias críticas',
    ],
  },
  {
    unit: 'sprint',
    kind: 'project',
    title: 'Implementación rápida acotada',
    tagline: 'Una mejora puntual en un mes',
    description:
      'Para cuando sabés qué necesitás pero no tenés tiempo. Alcance fijo, plazo fijo, sin sorpresas.',
    monthlyPrice: null,
    deliverables: [
      'Alcance acotado',
      '4 semanas',
      'Avances semanales',
      'Documentación',
      'Demos en vivo',
      'Video explicativo',
      'Plan post-sprint',
    ],
    accent: '#f2a93b',
    timeline: '4 semanas',
    idealFor:
      'Empresas que saben exactamente qué necesitan pero no tienen el equipo o el tiempo para ejecutarlo ya.',
    process: [
      { title: 'Arranque', body: 'Validamos el alcance, alineamos expectativas y definimos qué significa "listo".' },
      { title: 'Semanas 1-3 · Construcción', body: 'Avances semanales con demostraciones en vivo. Tu feedback guía la próxima entrega.' },
      { title: 'Semana 4 · Ajustes finales', body: 'Refinamiento, pruebas y puesta en marcha con tu equipo presente.' },
      { title: 'Entrega y traspaso', body: 'Te dejamos todo funcionando, documentación clara y un video explicativo para tu equipo.' },
    ],
    outcomes: [
      'Funcionalidad o integración funcionando en producción',
      'Documentación clara para tu equipo',
      'Video explicativo para nuevos integrantes',
      'Plazo cumplido, alcance cumplido, sin sorpresas',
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
