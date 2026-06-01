import type { Metadata } from 'next';
import s from './portal-hub.module.css';
import { ThemeShell } from './_components/ThemeShell';
import { Sidebar } from './_components/Sidebar';
import { Topbar } from './_components/Topbar';
import { getCurrentClient, incomingUpdates, incomingNotifications } from './_lib/current-client';

export const metadata: Metadata = {
  title: 'Aios · Portal',
  description: 'Tu espacio en Aios: servicios contratados, suscripciones y facturación.',
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const client = getCurrentClient();

  return (
    <ThemeShell>
      <div className={s.shell}>
        <Sidebar clientName={client.name} clientEmail={client.contactEmail} />
        <div className={s.main}>
          <Topbar updates={incomingUpdates} notifications={incomingNotifications} />
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </ThemeShell>
  );
}
