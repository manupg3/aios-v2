import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import s from './admin-hub.module.css';
import { Sidebar } from './_components/Sidebar';
import { Topbar } from './_components/Topbar';
import { listAllBookings } from '@/lib/db/bookings';
import { countAdminInbox, listAdminSearchItems } from '@/lib/db/admin-hub';
import { createClient } from '@/lib/supabase/server';
import { isAdminUser } from '@/lib/auth/admin';

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? '').join('') || 'A';
}

export const metadata: Metadata = {
  title: 'Aios · Admin Hub',
  description: 'Gestión interna de clientes, proyectos, facturación y comunicaciones.',
};

const AUTH_PATHS = [
  '/admin-hub/login',
  '/admin-hub/signup',
  '/admin-hub/forgot-password',
  '/admin-hub/reset-password',
  '/admin-hub/auth',
];

export default async function AdminHubLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const internalPath = h.get('x-pathname') ?? '';
  const isAuth = AUTH_PATHS.some((p) => internalPath === p || internalPath.startsWith(p + '/'));

  if (isAuth) {
    return <div className={s.root}>{children}</div>;
  }

  const [bookings, inbox, searchItems] = await Promise.all([
    listAllBookings(),
    countAdminInbox(),
    listAdminSearchItems(),
  ]);
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const consultationsPending = bookings.filter(
    (b) =>
      (b.status === 'confirmed' || b.status === 'pending') &&
      new Date(b.start_at).getTime() >= now,
  ).length;

  const counts = {
    clients: inbox.clients,
    leads: inbox.profileLeads + inbox.contactLeads,
    requests: inbox.requests,
    projects: inbox.activeProjects,
    billing: inbox.openInvoices,
    consultations: consultationsPending,
    notifications: 0,
  };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!isAdminUser(user)) {
    // The proxy already forces auth on hub.aioshq.cloud; this catches the case
    // where a non-admin portal user happens to land on an admin URL.
    redirect('/login');
  }
  const displayName =
    (user?.user_metadata?.name as string | undefined) ?? user?.email?.split('@')[0] ?? 'Admin';
  const sidebarUser = user
    ? { name: displayName, email: user.email ?? '', initials: initialsOf(displayName) }
    : undefined;

  return (
    <div className={s.root}>
      <div className={s.shell}>
        <Sidebar counts={counts} user={sidebarUser} />
        <div className={s.main}>
          <Topbar items={searchItems} />
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </div>
  );
}
