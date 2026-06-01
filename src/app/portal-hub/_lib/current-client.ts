import {
  clients,
  projectsByClient,
  invoicesByClient,
} from '../../admin-hub/_lib/mock-data';
import type { Notification } from '../../admin-hub/_lib/types';

export const CURRENT_CLIENT_ID = 'cli_001';

export function getCurrentClient() {
  const c = clients.find((x) => x.id === CURRENT_CLIENT_ID);
  if (!c) throw new Error('Mock current client not found');
  return c;
}

export function getCurrentProjects() {
  return projectsByClient(CURRENT_CLIENT_ID);
}

export function getCurrentInvoices() {
  return invoicesByClient(CURRENT_CLIENT_ID);
}

// "Actualizaciones" — mensajes de Aios sobre los proyectos del cliente
// (hitos, entregables, facturas emitidas, reuniones).
export const incomingUpdates: Notification[] = [
  {
    id: 'upd_001',
    title: 'Nuevo hito disponible para revisión',
    body: 'Subimos el avance del Hito 3 de "Agente de soporte WhatsApp". Está listo para que lo valides cuando puedas.',
    audience: 'client',
    clientId: CURRENT_CLIENT_ID,
    channel: 'in_app',
    status: 'sent',
    createdAt: '2026-05-28T10:14:00Z',
    sentAt: '2026-05-28T10:15:00Z',
  },
  {
    id: 'upd_002',
    title: 'Factura A-0151 emitida',
    body: 'Generamos la factura del Hito 3 de "Agente de soporte WhatsApp". Vencimiento 09/06.',
    audience: 'client',
    clientId: CURRENT_CLIENT_ID,
    channel: 'in_app',
    status: 'sent',
    createdAt: '2026-05-25T11:00:00Z',
    sentAt: '2026-05-25T11:00:00Z',
  },
  {
    id: 'upd_003',
    title: 'Reunión semanal confirmada',
    body: 'Confirmamos la reunión del miércoles 4/6 a las 11:00. Agenda compartida.',
    audience: 'client',
    clientId: CURRENT_CLIENT_ID,
    channel: 'in_app',
    status: 'sent',
    createdAt: '2026-05-22T16:30:00Z',
    sentAt: '2026-05-22T16:30:00Z',
  },
];

// "Notificaciones" — alertas del sistema y novedades del producto
export const incomingNotifications: Notification[] = [
  {
    id: 'ntf_001',
    title: 'Recordatorio · Factura A-0151',
    body: 'La factura A-0151 por US$ 4.800 vence en 8 días. Podés pagarla desde el portal.',
    audience: 'client',
    clientId: CURRENT_CLIENT_ID,
    channel: 'in_app',
    status: 'sent',
    createdAt: '2026-05-31T08:00:00Z',
    sentAt: '2026-05-31T08:00:00Z',
  },
  {
    id: 'ntf_002',
    title: 'Nueva función · Reportes en PDF',
    body: 'Ahora podés descargar el reporte mensual de tus servicios en PDF desde la sección de facturación.',
    audience: 'all',
    channel: 'in_app',
    status: 'sent',
    createdAt: '2026-05-29T12:00:00Z',
    sentAt: '2026-05-29T12:00:00Z',
  },
  {
    id: 'ntf_003',
    title: 'Mantenimiento programado',
    body: 'El portal estará en mantenimiento el domingo 7/6 entre las 02:00 y 04:00 GMT-3.',
    audience: 'all',
    channel: 'in_app',
    status: 'sent',
    createdAt: '2026-05-30T18:22:00Z',
    sentAt: '2026-05-30T18:22:00Z',
  },
];
