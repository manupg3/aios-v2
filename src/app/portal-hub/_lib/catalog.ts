import type { ServiceUnit } from '../../admin-hub/_lib/types';

export type CatalogItem = {
  unit: ServiceUnit;
  title: string;
  tagline: string;
  description: string;
  startingPrice: number;
  cycle: 'one_off' | 'monthly';
  deliverables: string[];
  accent: string;
};

export const catalog: CatalogItem[] = [
  {
    unit: 'agents',
    title: 'Agentes inteligentes',
    tagline: 'Asistentes autónomos para tareas operativas',
    description: 'Agentes que ejecutan workflows de varios pasos, conectan tus sistemas y toman decisiones bajo reglas que vos definís.',
    startingPrice: 4800,
    cycle: 'monthly',
    deliverables: ['Diseño del agente', 'Integraciones', 'Panel de supervisión', 'Soporte 30 días'],
    accent: '#5e6ad2',
  },
  {
    unit: 'automations',
    title: 'Automatizaciones',
    tagline: 'Flujos sin código entre tus apps',
    description: 'Automatizamos los procesos repetitivos del día a día — facturación, onboarding, alertas, reportes. Tu equipo deja de copiar y pegar.',
    startingPrice: 1800,
    cycle: 'monthly',
    deliverables: ['Mapa de procesos', 'Implementación', 'Documentación', 'Mantenimiento'],
    accent: '#f2994a',
  },
  {
    unit: 'ai_apps',
    title: 'Apps con IA',
    tagline: 'Productos internos potenciados por LLMs',
    description: 'Construimos apps a medida con IA generativa para que tu equipo o tus clientes resuelvan tareas más rápido y mejor.',
    startingPrice: 24000,
    cycle: 'one_off',
    deliverables: ['Discovery', 'Diseño UX', 'Desarrollo', 'Deploy + observabilidad'],
    accent: '#9b7ae0',
  },
  {
    unit: 'products',
    title: 'Productos SaaS',
    tagline: 'Plataformas multi-tenant a medida',
    description: 'Diseñamos y construimos productos digitales completos — backend, frontend, billing, panel admin. Listos para escalar.',
    startingPrice: 36000,
    cycle: 'one_off',
    deliverables: ['Arquitectura', 'MVP en 12 sem.', 'Stack productivo', 'Roadmap a 6 meses'],
    accent: '#eb5757',
  },
  {
    unit: 'consulting',
    title: 'Consultoría',
    tagline: 'Diagnóstico, estrategia y CTO fraccional',
    description: 'Acompañamos decisiones técnicas — desde un diagnóstico inicial hasta un CTO fraccional dedicado a tu equipo.',
    startingPrice: 5800,
    cycle: 'one_off',
    deliverables: ['Auditoría', 'Roadmap', 'Training equipo', 'Acompañamiento'],
    accent: '#4cb782',
  },
  {
    unit: 'web',
    title: 'Web & Mobile',
    tagline: 'Landings, eCommerce y apps móviles',
    description: 'Sitios web rápidos, tiendas online optimizadas para conversión y apps móviles que tus usuarios usan de verdad.',
    startingPrice: 8500,
    cycle: 'one_off',
    deliverables: ['Diseño', 'Desarrollo', 'SEO técnico', 'Performance'],
    accent: '#4ea1f3',
  },
];

export function getCatalogItem(unit: ServiceUnit) {
  return catalog.find((c) => c.unit === unit);
}
