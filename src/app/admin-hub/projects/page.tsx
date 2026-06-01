import Link from 'next/link';
import s from '../admin-hub.module.css';
import { projects, clients } from '../_lib/mock-data';
import { fmtMoney, fmtShortDate, SERVICE_LABEL } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';

const FILTERS = [
  { key: 'all',         label: 'Todos' },
  { key: 'in_progress', label: 'En curso' },
  { key: 'review',      label: 'Revisión' },
  { key: 'discovery',   label: 'Discovery' },
  { key: 'on_hold',     label: 'En espera' },
  { key: 'shipped',     label: 'Entregados' },
];

type SP = { status?: string; client?: string };

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const params = await searchParams;
  const status = params.status ?? 'all';
  const clientId = params.client;

  let filtered = projects;
  if (clientId) filtered = filtered.filter((p) => p.clientId === clientId);
  if (status !== 'all') filtered = filtered.filter((p) => p.status === status);

  const baseList = clientId ? projects.filter((p) => p.clientId === clientId) : projects;
  const counts: Record<string, number> = {
    all: baseList.length,
    ...Object.fromEntries(FILTERS.slice(1).map((f) => [f.key, baseList.filter((p) => p.status === f.key).length])),
  };

  const clientName = clientId ? clients.find(c => c.id === clientId)?.name : null;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Proyectos</h1>
          <p className={s.pageSub}>
            {clientName ? `Filtrando por ${clientName}` : `${projects.length} proyectos · ${counts.in_progress ?? 0} en curso`}
          </p>
        </div>
        <div className={s.pageHeadActions}>
          {clientId && (
            <Link href="/admin-hub/projects" className={s.btn}>Limpiar filtro</Link>
          )}
          <button className={s.btn}>Tablero kanban</button>
          <button className={`${s.btn} ${s.btnPrimary}`}>+ Nuevo proyecto</button>
        </div>
      </header>

      <div className={s.filterBar}>
        {FILTERS.map((f) => {
          const href = f.key === 'all'
            ? (clientId ? `/admin-hub/projects?client=${clientId}` : '/admin-hub/projects')
            : (clientId ? `/admin-hub/projects?client=${clientId}&status=${f.key}` : `/admin-hub/projects?status=${f.key}`);
          return (
            <Link
              key={f.key}
              href={href}
              className={`${s.filterChip} ${status === f.key ? s.filterChipActive : ''}`}
            >
              {f.label}
              <span className={s.filterCount}>{counts[f.key] ?? 0}</span>
            </Link>
          );
        })}
        <span className={s.filterSpacer} />
        <button className={s.btn}>Ordenar: vencimiento ↑</button>
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Proyecto</th>
              <th>Cliente</th>
              <th>Unidad</th>
              <th>Estado</th>
              <th>Health</th>
              <th className={s.tableNum}>Avance</th>
              <th className={s.tableNum}>Presupuesto</th>
              <th>Entrega</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const client = clients.find((c) => c.id === p.clientId);
              const spentPct = p.budget > 0 ? Math.round((p.spent / p.budget) * 100) : 0;
              return (
                <tr key={p.id}>
                  <td>
                    <Link href={`/admin-hub/projects/${p.id}`} className={s.tableRowLink}>
                      {p.name}
                    </Link>
                  </td>
                  <td>
                    <Link href={`/admin-hub/clients/${p.clientId}`} className={s.linkText}>
                      {client?.name ?? '—'}
                    </Link>
                  </td>
                  <td>{SERVICE_LABEL[p.unit]}</td>
                  <td><StatusPill status={p.status} /></td>
                  <td><StatusPill status={p.health} /></td>
                  <td className={s.tableNum}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span className={s.numFont}>{p.progress}%</span>
                      <div className={s.progress}>
                        <div
                          className={`${s.progressFill} ${
                            p.health === 'on_track' ? s.progressFillGreen :
                            p.health === 'at_risk' ? s.progressFillAmber : s.progressFillRed
                          }`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className={`${s.tableNum} ${s.numFont}`}>
                    {fmtMoney(p.budget)}
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
                      {spentPct}% consumido
                    </div>
                  </td>
                  <td className={s.muted}>{fmtShortDate(p.dueAt)}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={8} className={s.empty}>Sin proyectos para este filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
