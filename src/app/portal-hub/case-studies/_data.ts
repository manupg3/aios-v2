export type Industry =
  | 'real-estate'
  | 'e-commerce'
  | 'salud'
  | 'finanzas'
  | 'marketing'
  | 'saas'
  | 'educacion'
  | 'logistica';

export type CaseService =
  | 'agents'
  | 'automations'
  | 'web'
  | 'products'
  | 'ai_apps'
  | 'consulting';

export type CaseStudy = {
  slug: string;
  title: string;
  industry: Industry;
  service: CaseService;
  problem: string;
  solution: string;
  /** Business-friendly capabilities of the solution. Replaces the prior tech stack. */
  capabilities: string[];
  outcomes: Array<{ label: string; value: string }>;
  timelineWeeks: number;
  accent: string;
};

export const INDUSTRY_LABEL: Record<Industry, string> = {
  'real-estate': 'Real estate',
  'e-commerce': 'E-commerce',
  salud: 'Salud',
  finanzas: 'Finanzas',
  marketing: 'Marketing',
  saas: 'SaaS',
  educacion: 'Educación',
  logistica: 'Logística',
};

const SERVICE_LABEL: Record<CaseService, string> = {
  agents: 'Asistente inteligente',
  automations: 'Automatización',
  web: 'Sitio web',
  products: 'Plataforma a medida',
  ai_apps: 'Aplicación con IA',
  consulting: 'Dirección técnica',
};

// ─── Real estate ─────────────────────────────────────────────────────
const REAL_ESTATE: CaseStudy[] = [
  {
    slug: 'real-estate-lead-qualifier',
    title: 'Asistente 24/7 que califica leads y agenda visitas',
    industry: 'real-estate',
    service: 'agents',
    problem:
      'El equipo de ventas perdía consultas fuera de horario y dedicaba 3 h diarias a calificar interesados que no convertían.',
    solution:
      'Un asistente conectado a WhatsApp y al sistema de gestión que califica al lead, propone visitas según disponibilidad y deja el resumen para el equipo comercial.',
    capabilities: ['Atención por WhatsApp', 'Calificación automática', 'Agenda de visitas', 'Resumen al equipo'],
    outcomes: [
      { label: 'Leads calificados / mes', value: '+312%' },
      { label: 'Tiempo a primera respuesta', value: '2 s' },
      { label: 'Horas / semana liberadas', value: '14 h' },
    ],
    timelineWeeks: 5,
    accent: '#5e6ad2',
  },
  {
    slug: 'real-estate-listings-sync',
    title: 'Carga automática en 6 portales inmobiliarios',
    industry: 'real-estate',
    service: 'automations',
    problem:
      'Cargar cada propiedad nueva en los principales portales llevaba 90 minutos y se hacía con errores que afectaban la visibilidad.',
    solution:
      'Una vez que una propiedad se da de alta en el sistema interno, se publica automáticamente en todos los portales con descripciones, fotos y precios consistentes.',
    capabilities: ['Sincronización multi-portal', 'Imágenes optimizadas', 'Detección de duplicados', 'Reporte de visibilidad'],
    outcomes: [
      { label: 'Tiempo de publicación', value: '< 3 min' },
      { label: 'Propiedades publicadas / mes', value: '+220%' },
      { label: 'Errores de carga', value: '-94%' },
    ],
    timelineWeeks: 4,
    accent: '#5e6ad2',
  },
  {
    slug: 'real-estate-tenant-portal',
    title: 'Portal de inquilinos con pagos y reclamos',
    industry: 'real-estate',
    service: 'products',
    problem:
      'La administración recibía reclamos por mail, WhatsApp y teléfono — imposible priorizar y demoras de hasta 10 días para resolver.',
    solution:
      'Plataforma propia donde los inquilinos pagan, reportan problemas con fotos y siguen el estado de sus reclamos en tiempo real.',
    capabilities: ['Pagos online', 'Tickets con fotos', 'Estado en vivo', 'Recordatorios automáticos'],
    outcomes: [
      { label: 'Tiempo de resolución', value: '-72%' },
      { label: 'Pagos al día', value: '93%' },
      { label: 'Llamados al call center', value: '-58%' },
    ],
    timelineWeeks: 10,
    accent: '#5e6ad2',
  },
];

// ─── E-commerce ──────────────────────────────────────────────────────
const ECOMMERCE: CaseStudy[] = [
  {
    slug: 'ecommerce-restock-automation',
    title: 'Reposición automática de stock en 4 marketplaces',
    industry: 'e-commerce',
    service: 'automations',
    problem:
      'Faltantes constantes en los marketplaces porque la carga manual de inventario tardaba 6 h y se hacía 2 veces por semana.',
    solution:
      'Un flujo que consolida el stock real del depósito, aplica reglas de prioridad por margen y actualiza precios y disponibilidad en todos los canales.',
    capabilities: ['Consolidación de stock', 'Reglas por margen', 'Sync multi-canal', 'Alertas de stock crítico'],
    outcomes: [
      { label: 'Faltantes mensuales', value: '-83%' },
      { label: 'Tiempo de actualización', value: '< 4 min' },
      { label: 'Horas / mes liberadas', value: '52 h' },
    ],
    timelineWeeks: 4,
    accent: '#4cb782',
  },
  {
    slug: 'ecommerce-post-sale-agent',
    title: 'Asistente de post-venta que responde 24/7',
    industry: 'e-commerce',
    service: 'agents',
    problem:
      'El 60% de las consultas de post-venta eran sobre el mismo tema (tracking, cambios, devoluciones) y saturaban al equipo de atención.',
    solution:
      'Un asistente con acceso al sistema de envíos y devoluciones que resuelve consultas comunes y deriva al equipo solo los casos complejos.',
    capabilities: ['Consulta de envíos', 'Gestión de cambios', 'Solicitud de devoluciones', 'Escalado inteligente'],
    outcomes: [
      { label: 'Consultas resueltas por IA', value: '76%' },
      { label: 'Tiempo de respuesta', value: '< 30 s' },
      { label: 'Tickets escalados', value: '-68%' },
    ],
    timelineWeeks: 6,
    accent: '#4cb782',
  },
  {
    slug: 'ecommerce-product-recommender',
    title: 'Recomendador inteligente para subir el ticket promedio',
    industry: 'e-commerce',
    service: 'ai_apps',
    problem:
      'Las recomendaciones del e-commerce eran genéricas y no aumentaban el carrito promedio — el equipo no tenía tiempo de armar bundles manuales.',
    solution:
      'Un sistema de recomendación que aprende de cada compra y muestra productos complementarios reales en cada paso del flujo de compra.',
    capabilities: ['Recomendaciones por usuario', 'Bundles automáticos', 'Test A/B continuo', 'Reporte de impacto'],
    outcomes: [
      { label: 'Ticket promedio', value: '+27%' },
      { label: 'Conversión a checkout', value: '+18%' },
      { label: 'Productos por orden', value: '+1.4' },
    ],
    timelineWeeks: 7,
    accent: '#4cb782',
  },
];

// ─── Salud ───────────────────────────────────────────────────────────
const SALUD: CaseStudy[] = [
  {
    slug: 'health-clinic-portal',
    title: 'Portal de pacientes con historia clínica unificada',
    industry: 'salud',
    service: 'products',
    problem:
      'Pacientes recibían recetas y estudios por mail; secretaría dedicaba 5 h diarias a buscar documentos previos para los médicos.',
    solution:
      'Plataforma con accesos por rol (paciente, médico, secretaría), historia clínica digital, turnos online y recetas firmadas. Integrada al sistema de facturación.',
    capabilities: ['Historia clínica digital', 'Turnos online', 'Recetas firmadas', 'Facturación integrada'],
    outcomes: [
      { label: 'Tiempo de admisión', value: '-68%' },
      { label: 'Turnos online', value: '74%' },
      { label: 'NPS pacientes', value: '+38 pts' },
    ],
    timelineWeeks: 10,
    accent: '#eb5757',
  },
  {
    slug: 'health-triage-agent',
    title: 'Triage inteligente para consultorios',
    industry: 'salud',
    service: 'agents',
    problem:
      'Pacientes llamaban para sacar turno sin saber con qué especialista — derivaciones equivocadas y citas innecesarias.',
    solution:
      'Un asistente que recibe la consulta del paciente, hace las preguntas correctas y deriva a la especialidad adecuada con prioridad sugerida.',
    capabilities: ['Atención por WhatsApp', 'Derivación por especialidad', 'Sugerencia de urgencia', 'Resumen para el médico'],
    outcomes: [
      { label: 'Derivaciones correctas', value: '91%' },
      { label: 'Tiempo en call center', value: '-54%' },
      { label: 'No-shows', value: '-31%' },
    ],
    timelineWeeks: 6,
    accent: '#eb5757',
  },
  {
    slug: 'health-orders-automation',
    title: 'Automatización de pedidos a laboratorios externos',
    industry: 'salud',
    service: 'automations',
    problem:
      'Cada estudio externo se cargaba a mano en 3 sistemas distintos, con demoras y errores que retrasaban diagnósticos.',
    solution:
      'Pedidos generados en una sola pantalla que se envían automáticamente al laboratorio, suben al sistema interno y notifican al paciente.',
    capabilities: ['Pedido único', 'Sync con laboratorios', 'Notificaciones al paciente', 'Reportes para auditoría'],
    outcomes: [
      { label: 'Tiempo de carga / pedido', value: '-87%' },
      { label: 'Errores por pedido', value: '-92%' },
      { label: 'Pedidos / día por médico', value: '+38%' },
    ],
    timelineWeeks: 5,
    accent: '#eb5757',
  },
];

// ─── Finanzas ────────────────────────────────────────────────────────
const FINANZAS: CaseStudy[] = [
  {
    slug: 'fintech-credit-scoring',
    title: 'Análisis crediticio asistido con explicaciones claras',
    industry: 'finanzas',
    service: 'ai_apps',
    problem:
      'Originar un crédito tardaba 3 días por solicitud y la mora era del 28% porque las reglas no contemplaban variables blandas.',
    solution:
      'Una aplicación donde el oficial sube la documentación y un modelo de IA entrega un score con la justificación citando la fuente.',
    capabilities: ['Análisis automático', 'Score explicable', 'Detección de inconsistencias', 'Auditoría completa'],
    outcomes: [
      { label: 'Tiempo de aprobación', value: '< 6 h' },
      { label: 'Mora a 30 días', value: '-41%' },
      { label: 'Volumen mensual', value: '+180%' },
    ],
    timelineWeeks: 12,
    accent: '#4ea1f3',
  },
  {
    slug: 'fintech-account-agent',
    title: 'Asistente de cuentas que entiende contexto',
    industry: 'finanzas',
    service: 'agents',
    problem:
      'Clientes hacían las mismas 8 preguntas al call center (saldo, movimientos, límites, claves) y atención no daba abasto.',
    solution:
      'Un asistente integrado al banco que reconoce al cliente, responde con datos en tiempo real y deriva al humano solo cuando es necesario.',
    capabilities: ['Identificación segura', 'Consulta de movimientos', 'Gestión de claves', 'Derivación humana'],
    outcomes: [
      { label: 'Consultas resueltas sin humano', value: '82%' },
      { label: 'Tiempo de espera promedio', value: '< 15 s' },
      { label: 'Satisfacción cliente', value: '+31 pts' },
    ],
    timelineWeeks: 7,
    accent: '#4ea1f3',
  },
  {
    slug: 'fintech-reconciliation',
    title: 'Conciliación bancaria automática multi-cuenta',
    industry: 'finanzas',
    service: 'automations',
    problem:
      'Conciliación manual contra extractos de 5 bancos consumía 2 personas full-time y se cerraba siempre con días de atraso.',
    solution:
      'Un proceso que descarga, normaliza y matchea los movimientos contra el sistema interno todos los días, marcando solo lo que requiere revisión.',
    capabilities: ['Descarga automática', 'Match inteligente', 'Detección de diferencias', 'Reporte diario'],
    outcomes: [
      { label: 'Tiempo de conciliación', value: '-94%' },
      { label: 'Operaciones revisadas / día', value: '+650%' },
      { label: 'Cierre contable', value: 'Día 3' },
    ],
    timelineWeeks: 5,
    accent: '#4ea1f3',
  },
];

// ─── Marketing ───────────────────────────────────────────────────────
const MARKETING: CaseStudy[] = [
  {
    slug: 'agency-ops-fractional-cto',
    title: 'Dirección técnica part-time para agencia en escala',
    industry: 'marketing',
    service: 'consulting',
    problem:
      'Agencia con 22 clientes activos sin liderazgo técnico — proyectos atrasados, calidad inconsistente y rotación alta.',
    solution:
      'Acompañamiento de 12 h/semana definiendo el plan, mejorando procesos, ayudando con incorporaciones y dando soporte estratégico a fundadores.',
    capabilities: ['Plan trimestral', 'Procesos de calidad', 'Selección de talento', 'Reporte a fundadores'],
    outcomes: [
      { label: 'Proyectos entregados a tiempo', value: '94%' },
      { label: 'Rotación equipo', value: '-60%' },
      { label: 'Margen por proyecto', value: '+22 pts' },
    ],
    timelineWeeks: 24,
    accent: '#9b7ae0',
  },
  {
    slug: 'agency-content-generator',
    title: 'Generador de contenido para campañas multi-canal',
    industry: 'marketing',
    service: 'ai_apps',
    problem:
      'El equipo creativo tardaba 3 días por campaña en armar copies para Google, Meta y mailing — y los resultados eran inconsistentes.',
    solution:
      'Una herramienta que toma el brief y genera variantes de copy alineadas a la marca, listas para A/B testing en cada canal.',
    capabilities: ['Brief unificado', 'Variantes por canal', 'Tono de marca', 'Aprobación con un click'],
    outcomes: [
      { label: 'Tiempo por campaña', value: '-78%' },
      { label: 'Variantes generadas', value: '×8' },
      { label: 'CTR promedio', value: '+24%' },
    ],
    timelineWeeks: 6,
    accent: '#9b7ae0',
  },
  {
    slug: 'agency-reporting-automation',
    title: 'Reportes de campañas listos cada lunes 9 AM',
    industry: 'marketing',
    service: 'automations',
    problem:
      'Cada lunes el equipo invertía 4 h por cliente armando reportes manuales en Slides — escasa profundidad y a veces con errores.',
    solution:
      'Un proceso que consolida data de Google, Meta, TikTok y la CRM del cliente y genera el reporte automáticamente con insights y recomendaciones.',
    capabilities: ['Consolidación multi-plataforma', 'Insights automáticos', 'Branding del cliente', 'Entrega programada'],
    outcomes: [
      { label: 'Tiempo por reporte', value: '-92%' },
      { label: 'Reportes con errores', value: '0%' },
      { label: 'Clientes con reporte semanal', value: '100%' },
    ],
    timelineWeeks: 4,
    accent: '#9b7ae0',
  },
];

// ─── SaaS ────────────────────────────────────────────────────────────
const SAAS: CaseStudy[] = [
  {
    slug: 'saas-landing-conversion',
    title: 'Landing de alta conversión para SaaS B2B',
    industry: 'saas',
    service: 'web',
    problem:
      'Landing genérica heredada de una plantilla: 0.9% de conversión y costo de adquisición subiendo trimestre a trimestre.',
    solution:
      'Rediseño centrado en problemas concretos del comprador, secciones por vertical y formularios reducidos. Testeo A/B en hero y CTAs.',
    capabilities: ['Diseño por vertical', 'Testeo A/B continuo', 'Velocidad excepcional', 'Conversiones medidas'],
    outcomes: [
      { label: 'Conversión visita → demo', value: '4.7%' },
      { label: 'Costo de adquisición', value: '-32%' },
      { label: 'Tiempo de carga', value: '0.9 s' },
    ],
    timelineWeeks: 3,
    accent: '#f2a93b',
  },
  {
    slug: 'saas-churn-agent',
    title: 'Asistente in-app que reduce el churn',
    industry: 'saas',
    service: 'agents',
    problem:
      'Usuarios cancelaban sin contactar al equipo de éxito porque no encontraban respuestas a sus dudas o problemas operativos.',
    solution:
      'Un asistente dentro de la app que detecta señales de fricción (errores, sesiones cortas) y ofrece ayuda contextual antes de la cancelación.',
    capabilities: ['Detección de fricción', 'Respuesta contextual', 'Derivación a éxito', 'Reporte de causas'],
    outcomes: [
      { label: 'Churn mensual', value: '-29%' },
      { label: 'Ticket promedio resuelto', value: '< 2 min' },
      { label: 'Save-rate del equipo', value: '+44%' },
    ],
    timelineWeeks: 6,
    accent: '#f2a93b',
  },
  {
    slug: 'saas-admin-portal',
    title: 'Portal admin multi-tenant para equipos de Operaciones',
    industry: 'saas',
    service: 'products',
    problem:
      'El equipo de éxito necesitaba acceder a la cuenta de cada cliente para resolver incidentes y debía pedir capturas y datos por chat.',
    solution:
      'Panel admin con vista por tenant, herramientas de soporte, simulación de sesión y registro de auditoría de cada acción.',
    capabilities: ['Vista por cliente', 'Simulación de sesión', 'Auditoría completa', 'Acciones de soporte'],
    outcomes: [
      { label: 'Tiempo de resolución', value: '-66%' },
      { label: 'Incidentes / agente / día', value: '+180%' },
      { label: 'Errores operativos', value: '-71%' },
    ],
    timelineWeeks: 8,
    accent: '#f2a93b',
  },
];

// ─── Educación ───────────────────────────────────────────────────────
const EDUCACION: CaseStudy[] = [
  {
    slug: 'edtech-tutor-agent',
    title: 'Tutor inteligente que acompaña al alumno',
    industry: 'educacion',
    service: 'agents',
    problem:
      'Tasa de finalización por debajo del 14% — los alumnos abandonaban en los módulos teóricos sin ayuda inmediata.',
    solution:
      'Un tutor conversacional con contexto del curso, ejercicios adaptativos y reportes semanales para el alumno y el instructor.',
    capabilities: ['Contexto del curso', 'Ejercicios adaptativos', 'Reportes semanales', 'Alertas al instructor'],
    outcomes: [
      { label: 'Tasa de finalización', value: '47%' },
      { label: 'Tiempo en plataforma', value: '+96%' },
      { label: 'NPS alumno', value: '+29 pts' },
    ],
    timelineWeeks: 8,
    accent: '#f2994a',
  },
  {
    slug: 'edtech-courses-platform',
    title: 'Plataforma de cursos online con pagos y certificados',
    industry: 'educacion',
    service: 'products',
    problem:
      'La institución vendía cursos por Hotmart y armaba certificados a mano — escala mala y mala experiencia para el alumno.',
    solution:
      'Plataforma propia con login, pagos, contenido protegido, certificados automáticos y panel de analítica por curso.',
    capabilities: ['Login + pagos', 'Contenido protegido', 'Certificados automáticos', 'Analítica por curso'],
    outcomes: [
      { label: 'Margen por curso', value: '+38 pts' },
      { label: 'Tiempo de emisión cert.', value: '< 30 s' },
      { label: 'Cursos activos simultáneos', value: '×6' },
    ],
    timelineWeeks: 9,
    accent: '#f2994a',
  },
  {
    slug: 'edtech-assignment-grader',
    title: 'Corrección automática de trabajos con feedback',
    industry: 'educacion',
    service: 'ai_apps',
    problem:
      'Los profesores tardaban semanas en devolver feedback de cada trabajo — los alumnos perdían el contexto antes de aprender del error.',
    solution:
      'Sistema que corrige trabajos según criterios definidos por el docente y devuelve feedback claro al alumno en minutos.',
    capabilities: ['Criterios por docente', 'Feedback al alumno', 'Detección de copia', 'Revisión humana opcional'],
    outcomes: [
      { label: 'Tiempo de devolución', value: '< 5 min' },
      { label: 'Trabajos corregidos / mes', value: '×15' },
      { label: 'Satisfacción alumno', value: '+43 pts' },
    ],
    timelineWeeks: 7,
    accent: '#f2994a',
  },
];

// ─── Logística ───────────────────────────────────────────────────────
const LOGISTICA: CaseStudy[] = [
  {
    slug: 'logistics-route-optimizer',
    title: 'Optimización de rutas para flota de última milla',
    industry: 'logistica',
    service: 'automations',
    problem:
      'Asignación de rutas manual con planillas: 18% de entregas reasignadas y costos de combustible por encima del promedio.',
    solution:
      'Un motor que toma las órdenes del día, las restricciones (horario, peso, vehículo) y devuelve la mejor ruta para cada repartidor.',
    capabilities: ['Optimización diaria', 'Restricciones reales', 'App del repartidor', 'Reportes de costos'],
    outcomes: [
      { label: 'Entregas por turno', value: '+34%' },
      { label: 'Costo / entrega', value: '-21%' },
      { label: 'Reasignaciones', value: '-72%' },
    ],
    timelineWeeks: 6,
    accent: '#3aa6a6',
  },
  {
    slug: 'logistics-tracking-agent',
    title: 'Asistente de tracking que descongestiona atención',
    industry: 'logistica',
    service: 'agents',
    problem:
      'El 70% de las llamadas al call center eran para saber dónde estaba un envío — el equipo no daba abasto.',
    solution:
      'Un asistente por WhatsApp y web que identifica al cliente, ubica el envío y proactivamente avisa cuando se demora.',
    capabilities: ['Tracking por WhatsApp', 'Avisos proactivos', 'Reclamos guiados', 'Soporte multi-idioma'],
    outcomes: [
      { label: 'Llamadas al call center', value: '-71%' },
      { label: 'Tiempo de respuesta', value: '< 5 s' },
      { label: 'Reclamos resueltos por IA', value: '64%' },
    ],
    timelineWeeks: 5,
    accent: '#3aa6a6',
  },
  {
    slug: 'logistics-shipping-platform',
    title: 'Plataforma propia de gestión de envíos',
    industry: 'logistica',
    service: 'products',
    problem:
      'La empresa coordinaba envíos con planillas y mails. Los clientes corporativos pedían un portal para ver y gestionar todo.',
    solution:
      'Plataforma multi-tenant donde el cliente carga envíos, ve estados en vivo, descarga facturación y obtiene reportes operativos.',
    capabilities: ['Carga masiva', 'Estado en vivo', 'Facturación integrada', 'Reportes operativos'],
    outcomes: [
      { label: 'Clientes corporativos', value: '+220%' },
      { label: 'Carga manual interna', value: '-89%' },
      { label: 'NPS corporativo', value: '+41 pts' },
    ],
    timelineWeeks: 10,
    accent: '#3aa6a6',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  ...REAL_ESTATE,
  ...ECOMMERCE,
  ...SALUD,
  ...FINANZAS,
  ...MARKETING,
  ...SAAS,
  ...EDUCACION,
  ...LOGISTICA,
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function serviceLabel(s: CaseService) {
  return SERVICE_LABEL[s];
}

export function industryLabel(i: Industry) {
  return INDUSTRY_LABEL[i];
}
