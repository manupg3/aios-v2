import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import s from './portal-hub.module.css';
import { ThemeShell } from './_components/ThemeShell';
import { Sidebar } from './_components/Sidebar';
import { Topbar } from './_components/Topbar';
import { getMyInvoices, getMyProfile, getMyProjects, getMyServiceRequests, getMySubscriptions } from '@/lib/db/portal';
import { profileDisplayName } from '@/lib/db/types';
import type { Notification } from '../admin-hub/_lib/types';
import { SERVICE_LABEL, STATUS_LABEL } from '../admin-hub/_lib/format';

export const metadata: Metadata = {
  title: 'Aios · Portal',
  description: 'Tu espacio en Aios: servicios contratados, suscripciones y facturación.',
};

const AUTH_PATHS = [
  '/portal-hub/login',
  '/portal-hub/signup',
  '/portal-hub/forgot-password',
  '/portal-hub/reset-password',
  '/portal-hub/auth',
];
const ONBOARDING_PATH = '/portal-hub/onboarding';
const ONBOARDING_BYPASS_PATHS = ['/portal-hub/reset-password'];

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const internalPath = h.get('x-pathname') ?? '';
  const isAuth = AUTH_PATHS.some((p) => internalPath === p || internalPath.startsWith(p + '/'));

  if (isAuth) {
    return <ThemeShell>{children}</ThemeShell>;
  }

  const profile = await getMyProfile();

  const onboardingBypass = ONBOARDING_BYPASS_PATHS.some(
    (p) => internalPath === p || internalPath.startsWith(p + '/'),
  );
  if (
    profile &&
    !profile.onboarding_completed_at &&
    internalPath !== ONBOARDING_PATH &&
    !onboardingBypass
  ) {
    redirect('/onboarding');
  }

  if (internalPath === ONBOARDING_PATH) {
    return <ThemeShell>{children}</ThemeShell>;
  }

  const [requests, projects, subscriptions, invoices] = await Promise.all([
    getMyServiceRequests(),
    getMyProjects(),
    getMySubscriptions(),
    getMyInvoices(),
  ]);

  const projectUpdates = projects
    .filter((project) => project.status !== 'shipped' && project.status !== 'on_hold')
    .map((project): Notification => ({
      id: `project-${project.id}`,
      title: project.name,
      body: `${SERVICE_LABEL[project.unit] ?? project.unit}: ${project.progress}% · ${STATUS_LABEL[project.status] ?? project.status}`,
      kind: 'project_update',
      entityId: project.id,
      serviceUnit: project.unit,
      audience: 'client',
      clientId: project.profile_id,
      channel: 'in_app',
      status: 'sent',
      createdAt: project.created_at,
      sentAt: project.created_at,
    }));

  const subscriptionUpdates = subscriptions
    .filter((subscription) => subscription.status === 'active')
    .map((subscription): Notification => ({
      id: `subscription-${subscription.id}`,
      title: SERVICE_LABEL[subscription.unit] ?? subscription.unit,
      body: 'Suscripción activa',
      kind: 'subscription_active',
      entityId: subscription.id,
      serviceUnit: subscription.unit,
      audience: 'client',
      clientId: subscription.profile_id,
      channel: 'in_app',
      status: 'sent',
      createdAt: subscription.created_at,
      sentAt: subscription.started_at,
    }));

  const portalUpdates = [...projectUpdates, ...subscriptionUpdates]
    .sort((a, b) => new Date(b.sentAt ?? b.createdAt).getTime() - new Date(a.sentAt ?? a.createdAt).getTime())
    .slice(0, 8);

  const requestNotifications = requests
    .filter((request) =>
      !!request.last_admin_action_at &&
      (!!request.quote_file_url || !!request.admin_message || !!request.meeting_url),
    )
    .map((request): Notification => ({
      id: `service-request-${request.id}`,
      title: 'Respuesta a tu solicitud',
      body: `${SERVICE_LABEL[request.unit] ?? request.unit}: ${
        request.quote_file_url
          ? 'presupuesto disponible'
          : request.meeting_url
            ? 'reunión propuesta'
            : 'mensaje del equipo Aios'
      }`,
      kind: 'request_response',
      entityId: request.id,
      serviceUnit: request.unit,
      audience: 'client',
      clientId: request.profile_id ?? undefined,
      channel: 'in_app',
      status: 'sent',
      createdAt: request.created_at,
      sentAt: request.last_admin_action_at ?? request.updated_at,
    }));

  const billingNotifications = invoices
    .filter((invoice) => invoice.status === 'overdue' || invoice.status === 'sent')
    .map((invoice): Notification => ({
      id: `invoice-${invoice.id}`,
      title: invoice.status === 'overdue' ? 'Pago vencido' : 'Factura pendiente',
      body: `${invoice.number}: ${invoice.concept}`,
      kind: invoice.status === 'overdue' ? 'billing_overdue' : 'billing_invoice',
      entityId: invoice.id,
      audience: 'client',
      clientId: invoice.profile_id,
      channel: 'in_app',
      status: 'sent',
      createdAt: invoice.created_at,
      sentAt: invoice.status === 'overdue' ? invoice.due_at : invoice.issued_at,
    }));

  const notifications = [...requestNotifications, ...billingNotifications]
    .sort((a, b) => new Date(b.sentAt ?? b.createdAt).getTime() - new Date(a.sentAt ?? a.createdAt).getTime())
    .slice(0, 10);

  const displayName = profile ? profileDisplayName(profile) : 'Cliente';
  const displayEmail = profile?.contact_email ?? '';

  return (
    <ThemeShell>
      <div className={s.shell}>
        <Sidebar clientName={displayName} clientEmail={displayEmail} />
        <div className={s.main}>
          <Topbar updates={portalUpdates} notifications={notifications} />
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </ThemeShell>
  );
}
