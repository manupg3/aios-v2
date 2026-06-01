import type { Metadata } from 'next';
import s from './admin-hub.module.css';
import { Sidebar } from './_components/Sidebar';
import { Topbar } from './_components/Topbar';
import {
  clients,
  projects,
  invoices,
  notifications,
  defaultConsultations,
  activeProjectsCount,
} from './_lib/mock-data';

export const metadata: Metadata = {
  title: 'Aios · Admin Hub',
  description: 'Gestión interna de clientes, proyectos, facturación y comunicaciones.',
};

export default function AdminHubLayout({ children }: { children: React.ReactNode }) {
  const consultationsPending = clients
    .filter((c) => c.status !== 'churned')
    .filter((c) => {
      const cur = defaultConsultations[c.id];
      return !cur || cur.status !== 'completed';
    }).length;

  const counts = {
    clients: clients.filter((c) => c.status === 'active').length,
    projects: activeProjectsCount(),
    billing: invoices.filter((i) => i.status === 'sent' || i.status === 'overdue').length,
    consultations: consultationsPending,
    notifications: notifications.filter((n) => n.status === 'draft' || n.status === 'scheduled').length,
  };

  return (
    <div className={s.root}>
      <div className={s.shell}>
        <Sidebar counts={counts} />
        <div className={s.main}>
          <Topbar />
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </div>
  );
}
