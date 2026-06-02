import type { Metadata } from 'next';
import { headers } from 'next/headers';
import s from './portal-hub.module.css';
import { ThemeShell } from './_components/ThemeShell';
import { Sidebar } from './_components/Sidebar';
import { Topbar } from './_components/Topbar';
import { getCurrentClient, incomingUpdates, incomingNotifications } from './_lib/current-client';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Aios · Portal',
  description: 'Tu espacio en Aios: servicios contratados, suscripciones y facturación.',
};

const AUTH_PATHS = ['/portal-hub/login', '/portal-hub/signup', '/portal-hub/auth'];

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const internalPath = h.get('x-pathname') ?? '';
  const isAuth = AUTH_PATHS.some((p) => internalPath === p || internalPath.startsWith(p + '/'));

  if (isAuth) {
    return <ThemeShell>{children}</ThemeShell>;
  }

  const client = getCurrentClient();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const sidebarName =
    (user?.user_metadata?.name as string | undefined) ?? user?.email?.split('@')[0] ?? client.name;
  const sidebarEmail = user?.email ?? client.contactEmail;

  return (
    <ThemeShell>
      <div className={s.shell}>
        <Sidebar clientName={sidebarName} clientEmail={sidebarEmail} />
        <div className={s.main}>
          <Topbar updates={incomingUpdates} notifications={incomingNotifications} />
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </ThemeShell>
  );
}
