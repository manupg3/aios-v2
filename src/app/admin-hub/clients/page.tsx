import Link from 'next/link';
import s from '../admin-hub.module.css';
import { listAdminClients, ACCOUNT_STATUS_LABEL } from '@/lib/db/admin-hub';
import { profileDisplayName, type AccountStatus } from '@/lib/db/types';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';

const FILTERS: Array<{ key: 'all' | AccountStatus; label: string }> = [
  { key: 'all', label: 'Todos' },
  { key: 'active', label: 'Activos' },
  { key: 'lead', label: 'Leads' },
  { key: 'paused', label: 'Pausados' },
  { key: 'churned', label: 'Baja' },
];

type SP = { status?: string };

export default async function ClientsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const params = await searchParams;
  const status = params.status ?? 'all';
  const clients = await listAdminClients();
  const filtered =
    status === 'all'
      ? clients
      : clients.filter(({ profile }) => profile.account_status === status);

  const counts: Record<string, number> = {
    all: clients.length,
    active: clients.filter(({ profile }) => profile.account_status === 'active').length,
    lead: clients.filter(({ profile }) => profile.account_status === 'lead').length,
    paused: clients.filter(({ profile }) => profile.account_status === 'paused').length,
    churned: clients.filter(({ profile }) => profile.account_status === 'churned').length,
  };

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Clientes</h1>
          <p className={s.pageSub}>
            {clients.length} perfiles reales · {counts.active} activos · {counts.lead} leads
          </p>
        </div>
      </header>

      <div className={s.filterBar}>
        {FILTERS.map((f) => (
          <Link
            key={f.key}
            href={f.key === 'all' ? '/clients' : `/clients?status=${f.key}`}
            className={`${s.filterChip} ${status === f.key ? s.filterChipActive : ''}`}
          >
            {f.label}
            <span className={s.filterCount}>{counts[f.key] ?? 0}</span>
          </Link>
        ))}
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Empresa · rubro</th>
              <th>Servicios</th>
              <th>Estado</th>
              <th className={s.tableNum}>Proyectos</th>
              <th className={s.tableNum}>Facturado</th>
              <th>Alta</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ profile, subscriptions, projects, invoices }) => {
              const activeSubscriptions = subscriptions.filter((sub) => sub.status === 'active');
              const openProjects = projects.filter((project) => project.status !== 'shipped');
              const billed = invoices
                .filter((invoice) => invoice.status !== 'void')
                .reduce((sum, invoice) => sum + Number(invoice.amount), 0);

              return (
                <tr key={profile.id}>
                  <td>
                    <Link href={`/clients/${profile.id}`} className={s.tableRowLink}>
                      {profileDisplayName(profile)}
                      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                        {profile.contact_email ?? 'Sin email'}
                      </div>
                    </Link>
                  </td>
                  <td>
                    <div>{profile.company_name ?? '—'}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                      {profile.industry ?? '—'}
                    </div>
                  </td>
                  <td>
                    <div className={s.servicesList}>
                      {activeSubscriptions.length === 0 && <span className={s.muted}>—</span>}
                      {activeSubscriptions.slice(0, 3).map((sub) => (
                        <span key={sub.id} className={s.tag}>{SERVICE_LABEL[sub.unit]}</span>
                      ))}
                      {activeSubscriptions.length > 3 && (
                        <span className={s.tag}>+{activeSubscriptions.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <StatusPill
                      status={profile.account_status}
                      label={ACCOUNT_STATUS_LABEL[profile.account_status]}
                    />
                  </td>
                  <td className={`${s.tableNum} ${s.numFont}`}>
                    {openProjects.length}
                    {projects.length !== openProjects.length && <span className={s.muted}> / {projects.length}</span>}
                  </td>
                  <td className={`${s.tableNum} ${s.numFont}`}>
                    {billed > 0 ? fmtMoney(billed) : <span className={s.muted}>—</span>}
                  </td>
                  <td className={s.muted}>{fmtDate(profile.created_at)}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className={s.empty}>Sin perfiles en este estado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
