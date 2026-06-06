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
  {
    unit: 'ai_cost_optim',
    kind: 'subscription',
    title: 'Optimización de costos de IA',
    tagline: 'Reducimos lo que pagás por LLMs y APIs',
    description:
      'Revisamos prompts, modelos y caching para reducir tu gasto en IA sin perder calidad.',
    monthlyPrice: 900,
    deliverables: [
      'Análisis mensual de uso',
      'Reescritura de prompts costosos',
      'Caching de respuestas',
      'Routing por costo / calidad',
      'Selección de modelo por caso',
      'Comparativas de proveedores',
      'Reporte ejecutivo con ahorros',
    ],
    accent: '#f2a93b',
    timeline: 'Mensual · ahorro promedio 35%',
    idealFor:
      'Empresas con soluciones IA en producción que ven crecer la factura mes a mes y quieren controlarla.',
    process: [
      { title: 'Baseline', body: 'Mapeamos uso y costo actual por flujo, modelo y feature.' },
      { title: 'Optimización', body: 'Reescribimos los prompts más costosos y movemos lo simple a modelos baratos.' },
      { title: 'Caching y routing', body: 'Cacheamos respuestas comunes y enrutamos por costo / calidad.' },
      { title: 'Reporte mensual', body: 'Resumen con ahorros, qué cambió y qué viene para el mes siguiente.' },
    ],
    outcomes: [
      'Ahorro promedio del 30-50% en facturación de IA',
      'Calidad medida y mantenida',
      'Documentación de prompts y patrones',
      'Reporte ejecutivo mensual',
    ],
  },
  {
    unit: 'ai_monitoring',
    kind: 'subscription',
    title: 'Monitoreo continuo de IA',
    tagline: 'Alertas en cuanto la calidad baja',
    description:
      'Monitoreamos calidad, latencia y costos de tus soluciones IA en producción con alertas en tiempo real.',
    monthlyPrice: 1100,
    deliverables: [
      'Dashboard de calidad',
      'Alertas en tiempo real',
      'Detección de drift',
      'Tracking de latencia',
      'Tracking de costos por feature',
      'Logs estructurados de eventos',
      'Reporte ejecutivo mensual',
    ],
    accent: '#4ea1f3',
    timeline: 'Mensual · alertas en tiempo real',
    idealFor:
      'Empresas con IA en producción que necesitan saber al instante cuando algo se degrada.',
    process: [
      { title: 'Instrumentación', body: 'Conectamos tu solución a nuestro sistema de monitoreo y métricas.' },
      { title: 'Definición de umbrales', body: 'Acordamos qué nivel de calidad, latencia y costo es aceptable.' },
      { title: 'Alertas y dashboard', body: 'Configuramos alertas en tu canal preferido y un dashboard en vivo.' },
      { title: 'Revisión continua', body: 'Cada mes ajustamos umbrales y refinamos métricas según uso real.' },
    ],
    outcomes: [
      'Problemas detectados antes que tus usuarios',
      'Tiempo de respuesta a incidentes < 1 h',
      'Dashboard ejecutivo en vivo',
      'Histórico para análisis de tendencias',
    ],
  },
  {
    unit: 'cto_advisor',
    kind: 'subscription',
    title: 'Asesoría técnica ejecutiva',
    tagline: 'Decisiones tech con respaldo senior',
    description:
      'Asesoramiento técnico semanal para fundadores y CTOs sin contratar un advisor full-time.',
    monthlyPrice: 2400,
    deliverables: [
      'Reunión semanal de 1 h',
      'Reviews de arquitectura',
      'Acompañamiento en decisiones clave',
      'Reviews de PRs estratégicos',
      'Selección de stack y vendors',
      'Roadmap a 6 meses',
      'Reporte mensual ejecutivo',
    ],
    accent: '#9b7ae0',
    timeline: 'Mensual · 4–8 h por semana',
    idealFor:
      'Fundadores y CTOs que necesitan un sparring partner senior para decisiones técnicas críticas.',
    process: [
      { title: 'Contexto inicial', body: 'Entendemos el negocio, equipo y stack actual en 1-2 sesiones intensivas.' },
      { title: 'Cadencia semanal', body: 'Reuniones de 1 hora para alinear, revisar avances y resolver bloqueos.' },
      { title: 'Acompañamiento en decisiones', body: 'Cuando aparece algo crítico, sumamos horas extra para revisar a fondo.' },
      { title: 'Reporte mensual', body: 'Resumen ejecutivo de qué cambió, qué viene y qué riesgos están en el radar.' },
    ],
    outcomes: [
      'Decisiones técnicas con respaldo y trazabilidad',
      'Riesgos identificados antes de impactar',
      'Roadmap claro a 6 meses',
      'Costo predecible vs un advisor con equity',
    ],
  },
  {
    unit: 'team_workshops',
    kind: 'subscription',
    title: 'Workshops mensuales de IA',
    tagline: 'Sesiones prácticas para tu equipo',
    description:
      'Workshops mensuales de 3 horas sobre casos reales de tu operación. Tu equipo aplica IA en vivo.',
    monthlyPrice: 1300,
    deliverables: [
      'Workshop mensual de 3 h',
      'Casos prácticos a medida',
      'Grupos de hasta 15 personas',
      'Material descargable',
      'Atención post-workshop',
      'Biblioteca creciente de casos',
      'Métricas de adopción',
    ],
    accent: '#f2994a',
    timeline: 'Mensual · grupos de hasta 15',
    idealFor:
      'Empresas con equipos de 10+ personas que quieren que IA se vuelva parte del día a día.',
    process: [
      { title: 'Diseño del programa', body: 'Definimos los casos prioritarios y armamos el plan de 6 meses.' },
      { title: 'Workshop mensual', body: 'Sesión de 3 horas práctica con casos reales que ya usan en tu operación.' },
      { title: 'Atención post-workshop', body: 'Quincena de seguimiento para resolver dudas y consolidar lo aprendido.' },
      { title: 'Revisión y ajuste', body: 'Cada trimestre revisamos métricas de adopción y ajustamos el programa.' },
    ],
    outcomes: [
      'Equipo aplicando IA en casos reales',
      'Adopción medible mes a mes',
      'Biblioteca interna de casos resueltos',
      'Menos dependencia de proveedores externos',
    ],
  },
  {
    unit: 'support_premium',
    kind: 'subscription',
    title: 'Soporte premium 24/7',
    tagline: 'Cobertura fuera de horarios y feriados',
    description:
      'Respuesta garantizada en menos de 1 hora, 24/7 los 365 días, con on-call para urgencias reales.',
    monthlyPrice: 3200,
    deliverables: [
      'Respuesta < 1 h, 24/7',
      'On-call con escalamiento',
      'Cobertura feriados y fines de semana',
      'Canal dedicado',
      '20 h mejoras/mes',
      'Postmortems de incidentes',
      'Reporte mensual de SLAs',
    ],
    accent: '#eb5757',
    timeline: 'Mensual · respuesta < 1 h',
    idealFor:
      'Aplicaciones críticas donde una caída de 1 hora ya tiene impacto medible en el negocio.',
    process: [
      { title: 'Puesta en marcha', body: 'Documentamos la aplicación, definimos canales y armamos el plan de escalamiento.' },
      { title: 'Cobertura activa', body: 'Equipo on-call rotando 24/7 con respuesta garantizada en menos de 1 hora.' },
      { title: 'Mejoras incluidas', body: '20 horas mensuales para mejoras menores sin facturar aparte.' },
      { title: 'Postmortem y mejora', body: 'Cada incidente termina en un postmortem con acciones concretas para que no vuelva.' },
    ],
    outcomes: [
      'Tiempo de respuesta garantizado por contrato',
      'Disponibilidad post-launch > 99.9%',
      'Incidentes documentados con acciones',
      'Cobertura nocturna y feriados sin recargos',
    ],
  },
  {
    unit: 'maint_updates',
    kind: 'subscription',
    title: 'Mantenimiento de plataformas',
    tagline: 'Actualizaciones y parches al día',
    description:
      'Mantenemos dependencias, parches de seguridad y compatibilidad al día para que tu plataforma envejezca bien.',
    monthlyPrice: 800,
    deliverables: [
      'Updates de dependencias',
      'Parches de seguridad',
      'Compatibilidad con nuevas versiones',
      'Revisión de logs y errores',
      'Optimización de performance',
      'Backup verificado',
      'Reporte mensual',
    ],
    accent: '#4cb782',
    timeline: 'Mensual · sin cargas operativas',
    idealFor:
      'Plataformas en producción que funcionan bien y necesitan envejecer prolijamente sin que tu equipo se ocupe.',
    process: [
      { title: 'Diagnóstico inicial', body: 'Revisión del stack, dependencias y deuda técnica acumulada.' },
      { title: 'Plan mensual', body: 'Cada mes elegimos las actualizaciones de mayor impacto y menor riesgo.' },
      { title: 'Aplicación controlada', body: 'Actualizaciones probadas en staging, deploy con ventana acordada.' },
      { title: 'Reporte', body: 'Qué actualizamos, qué pendiente y qué viene el próximo mes.' },
    ],
    outcomes: [
      'Stack siempre soportado y seguro',
      'Sin sorpresas en auditorías',
      'Performance estable o mejor',
      'Tu equipo libre de tareas tediosas',
    ],
  },
  {
    unit: 'security_audit',
    kind: 'subscription',
    title: 'Auditoría de seguridad continua',
    tagline: 'Vulnerabilidades detectadas antes que aparezcan',
    description:
      'Auditamos seguridad de tu plataforma todos los meses: dependencias, permisos, datos y APIs.',
    monthlyPrice: 1400,
    deliverables: [
      'Scan mensual de dependencias',
      'Revisión de permisos y roles',
      'Tests de penetración acotados',
      'Revisión de exposición de APIs',
      'Auditoría de datos sensibles',
      'Plan de remediación priorizado',
      'Reporte ejecutivo para compliance',
    ],
    accent: '#5e6ad2',
    timeline: 'Mensual · primer reporte a las 3 semanas',
    idealFor:
      'Plataformas con datos sensibles o exposición regulatoria que necesitan seguridad como práctica continua.',
    process: [
      { title: 'Baseline de seguridad', body: 'Inventario de superficies, accesos, dependencias y datos sensibles.' },
      { title: 'Scan mensual', body: 'Scan automatizado + revisión manual de hallazgos críticos.' },
      { title: 'Remediación priorizada', body: 'Plan de mitigación ordenado por impacto y costo de implementación.' },
      { title: 'Reporte ejecutivo', body: 'Resumen mensual apto para auditorías y reportes a directorio.' },
    ],
    outcomes: [
      'Vulnerabilidades críticas detectadas y mitigadas',
      'Compliance con marcos comunes (SOC2, ISO)',
      'Reporte mensual listo para auditorías',
      'Cultura de seguridad sin frenar el equipo',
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
  {
    unit: 'ecommerce',
    kind: 'project',
    title: 'Tienda online (e-commerce)',
    tagline: 'Catálogo, checkout y pagos integrados',
    description:
      'Tienda online completa con catálogo, carrito, checkout, pagos y panel de gestión. Lista para vender.',
    monthlyPrice: null,
    deliverables: [
      'Diseño y catálogo',
      'Carrito y checkout',
      'Pagos integrados',
      'Panel de gestión',
      'Envíos y stock',
      'SEO + analytics',
      '30 días de soporte post-launch',
    ],
    accent: '#eb5757',
    timeline: '6–10 semanas',
    idealFor:
      'Marcas que quieren vender online en serio: producto curado, marca cuidada y operación que escala.',
    process: [
      { title: 'Estrategia y diseño', body: 'Definimos catálogo, flujo de compra y diseño visual basado en tu marca.' },
      { title: 'Construcción', body: 'Tienda completa con pagos, envíos, stock y gestión integrados.' },
      { title: 'Pruebas y carga', body: 'Cargamos productos reales, probamos el flujo completo y entrenamos a tu equipo.' },
      { title: 'Lanzamiento', body: 'Salida a producción con monitoreo activo y primer round de ajustes.' },
    ],
    outcomes: [
      'Tienda en producción con velocidad excepcional',
      'Catálogo cargado y testeado con compras reales',
      'Tu equipo administrando la tienda sin código',
      'SEO, analytics y conversion tracking listos',
    ],
  },
  {
    unit: 'crm_erp',
    kind: 'project',
    title: 'CRM o ERP a medida',
    tagline: 'Gestión interna sin atarte a un SaaS',
    description:
      'Sistema interno a medida para que tu equipo gestione clientes, operaciones y datos sin depender de un SaaS genérico.',
    monthlyPrice: null,
    deliverables: [
      'Modelo de datos a medida',
      'Permisos y roles',
      'Integración con tus sistemas',
      'Reportes y dashboards',
      'Migración de datos existentes',
      'Capacitación al equipo',
      'Documentación viva',
    ],
    accent: '#5e6ad2',
    timeline: '10–14 semanas',
    idealFor:
      'Empresas que necesitan procesos internos a medida y se sienten limitadas por un CRM o ERP genérico.',
    process: [
      { title: 'Mapeo de procesos', body: 'Documentamos los flujos de tu equipo y dónde está el dolor real.' },
      { title: 'Diseño y arquitectura', body: 'Modelo de datos, permisos e integraciones diseñados para tu caso.' },
      { title: 'Construcción por módulos', body: 'Cada módulo se entrega y entra a uso en cuanto está listo.' },
      { title: 'Migración y traspaso', body: 'Migramos los datos existentes, entrenamos al equipo y dejamos documentación.' },
    ],
    outcomes: [
      'Sistema interno funcionando con tu operación real',
      'Datos migrados y validados',
      'Equipo capacitado y autónomo',
      'Independencia de SaaS de terceros',
    ],
  },
  {
    unit: 'workshop',
    kind: 'project',
    title: 'Workshop de descubrimiento',
    tagline: 'Alineá producto + negocio en una semana',
    description:
      'Una semana intensiva con tu equipo para alinear visión, alcance y plan de ejecución antes de invertir en construir.',
    monthlyPrice: null,
    deliverables: [
      'Sesiones diarias con equipo',
      'Mapeo de stakeholders',
      'Definición de MVP',
      'Prototipo navegable',
      'Estimaciones de tiempo y costo',
      'Plan a 6 meses',
      'Resumen ejecutivo',
    ],
    accent: '#f2994a',
    timeline: '1 semana',
    idealFor:
      'Empresas con una idea o iniciativa estratégica que necesitan alinear al equipo antes de comprometer presupuesto.',
    process: [
      { title: 'Día 1 · Contexto', body: 'Entrevistas con fundadores y stakeholders para entender el contexto completo.' },
      { title: 'Día 2-3 · Definición', body: 'Sesiones de trabajo para definir alcance, prioridades y métricas de éxito.' },
      { title: 'Día 4 · Prototipo', body: 'Construimos un prototipo navegable que todos puedan ver y discutir.' },
      { title: 'Día 5 · Plan', body: 'Documento ejecutivo con plan a 6 meses, estimaciones y riesgos.' },
    ],
    outcomes: [
      'Equipo alineado sobre el qué y el por qué',
      'Prototipo navegable para mostrar',
      'Plan ejecutivo con estimaciones realistas',
      'Decisión informada de seguir o no',
    ],
  },
  {
    unit: 'roadmap',
    kind: 'project',
    title: 'Roadmap de producto',
    tagline: 'Plan a 6 meses validado con datos',
    description:
      'Análisis de tu producto, usuarios y métricas para entregar un roadmap priorizado a 6 meses con todo el respaldo.',
    monthlyPrice: null,
    deliverables: [
      'Análisis de métricas existentes',
      'Entrevistas a usuarios',
      'Mapa competitivo',
      'Roadmap priorizado por valor / esfuerzo',
      'Hipótesis con criterios de validación',
      'Estimaciones de esfuerzo',
      'Plan trimestral concreto',
    ],
    accent: '#9b7ae0',
    timeline: '3 semanas',
    idealFor:
      'Equipos de producto que necesitan claridad sobre dónde invertir el próximo semestre con respaldo en datos.',
    process: [
      { title: 'Análisis de datos', body: 'Revisamos métricas existentes, funnels y comportamiento de usuarios.' },
      { title: 'Entrevistas y mapa', body: 'Conversaciones con usuarios + análisis de competidores directos e indirectos.' },
      { title: 'Priorización', body: 'Armamos el roadmap usando valor esperado y esfuerzo estimado de cada iniciativa.' },
      { title: 'Plan ejecutivo', body: 'Documento con roadmap a 6 meses, hipótesis a validar y plan trimestral concreto.' },
    ],
    outcomes: [
      'Roadmap priorizado y respaldado con datos',
      'Hipótesis claras de qué validar primero',
      'Estimaciones realistas de esfuerzo',
      'Plan trimestral para empezar mañana',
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
