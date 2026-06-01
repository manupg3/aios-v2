import Link from 'next/link';
import s from '../admin-hub.module.css';
import { clients, projectsByClient, invoicesByClient } from '../_lib/mock-data';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';

const FILTERS = [
  { key: 'all',     label: 'Todos' },
  { key: 'active',  label: 'Activos' },
  { key: 'paused',  label: 'Pausados' },
  { key: 'lead',    label: 'Leads' },
  { key: 'churned', label: 'Baja' },
];

type SP = { status?: string };

export default async function ClientsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const params = await searchParams;
  const status = params.status ?? 'all';

  const filtered = status === 'all' ? clients : clients.filter((c) => c.status === status);

  const counts: Record<string, number> = {
    all: clients.length,
    ...Object.fromEntries(FILTERS.slice(1).map((f) => [f.key, clients.filter((c) => c.status === f.key).length])),
  };

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Clientes</h1>
          <p className={s.pageSub}>{clients.length} clientes registrados · {counts.active} activos</p>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Importar CSV</button>
          <button className={`${s.btn} ${s.btnPrimary}`}>+ Nuevo cliente</button>
        </div>
      </header>

      <div className={s.filterBar}>
        {FILTERS.map((f) => (
          <Link
            key={f.key}
            href={f.key === 'all' ? '/admin-hub/clients' : `/admin-hub/clients?status=${f.key}`}
            className={`${s.filterChip} ${status === f.key ? s.filterChipActive : ''}`}
          >
            {f.label}
            <span className={s.filterCount}>{counts[f.key] ?? 0}</span>
          </Link>
        ))}
        <span className={s.filterSpacer} />
        <button className={s.btn}>Ordenar: MRR ↓</button>
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Industria</th>
              <th>Servicios</th>
              <th>Estado</th>
              <th className={s.tableNum}>Proyectos</th>
              <th className={s.tableNum}>MRR</th>
              <th>Renovación</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const prjs = projectsByClient(c.id);
              const open = prjs.filter((p) => p.status !== 'shipped').length;
              return (
                <tr key={c.id}>
                  <td>
                    <Link href={`/admin-hub/clients/${c.id}`} className={s.tableRowLink}>
                      {c.name}
                      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                        {c.contactName} · {c.contactEmail}
                      </div>
                    </Link>
                  </td>
                  <td>{c.industry}</td>
                  <td>
                    <div className={s.servicesList}>
                      {c.servicesContracted.length === 0 && <span className={s.muted}>—</span>}
                      {c.servicesContracted.slice(0, 3).map((u) => (
                        <span key={u} className={s.tag}>{SERVICE_LABEL[u]}</span>
                      ))}
                      {c.servicesContracted.length > 3 && (
                        <span className={s.tag}>+{c.servicesContracted.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td><StatusPill status={c.status} /></td>
                  <td className={`${s.tableNum} ${s.numFont}`}>
                    {open}{prjs.length !== open && <span className={s.muted}> / {prjs.length}</span>}
                  </td>
                  <td className={`${s.tableNum} ${s.numFont}`}>{c.mrr > 0 ? fmtMoney(c.mrr) : <span className={s.muted}>—</span>}</td>
                  <td className={s.muted}>{c.nextRenewal ? fmtDate(c.nextRenewal) : '—'}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className={s.empty}>Sin clientes en este estado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
