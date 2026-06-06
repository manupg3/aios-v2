import Link from 'next/link';
import s from '../admin-hub.module.css';
import { listAdminProjects } from '@/lib/db/admin-hub';
import { profileDisplayName, type ProjectStatus } from '@/lib/db/types';
import { fmtMoney, fmtShortDate, SERVICE_LABEL } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';

export const dynamic = 'force-dynamic';

const FILTERS: Array<{ key: 'all' | ProjectStatus; label: string }> = [
  { key: 'all', label: 'Todos' },
  { key: 'in_progress', label: 'En curso' },
  { key: 'review', label: 'Revisión' },
  { key: 'discovery', label: 'Discovery' },
  { key: 'on_hold', label: 'En espera' },
  { key: 'shipped', label: 'Entregados' },
];

type SP = { status?: string; client?: string };

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const params = await searchParams;
  const status = params.status ?? 'all';
  const clientId = params.client;
  const projects = await listAdminProjects();

  let filtered = projects;
  if (clientId) filtered = filtered.filter(({ profile }) => profile.id === clientId);
  if (status !== 'all') filtered = filtered.filter(({ project }) => project.status === status);

  const baseList = clientId ? projects.filter(({ profile }) => profile.id === clientId) : projects;
  const counts: Record<string, number> = {
    all: baseList.length,
    ...Object.fromEntries(FILTERS.slice(1).map((filter) => [
      filter.key,
      baseList.filter(({ project }) => project.status === filter.key).length,
    ])),
  };
  const clientName = clientId
    ? profileDisplayName(projects.find(({ profile }) => profile.id === clientId)?.profile ?? {
        first_name: null,
        last_name: null,
        company_name: null,
        contact_email: null,
      })
    : null;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Proyectos</h1>
          <p className={s.pageSub}>
            {clientName ? `Filtrando por ${clientName}` : `${projects.length} proyectos reales · ${counts.in_progress ?? 0} en curso`}
          </p>
        </div>
        <div className={s.pageHeadActions}>
          {clientId && <Link href="/projects" className={s.btn}>Limpiar filtro</Link>}
        </div>
      </header>

      <div className={s.filterBar}>
        {FILTERS.map((filter) => {
          const href = filter.key === 'all'
            ? (clientId ? `/projects?client=${clientId}` : '/projects')
            : (clientId ? `/projects?client=${clientId}&status=${filter.key}` : `/projects?status=${filter.key}`);
          return (
            <Link
              key={filter.key}
              href={href}
              className={`${s.filterChip} ${status === filter.key ? s.filterChipActive : ''}`}
            >
              {filter.label}
              <span className={s.filterCount}>{counts[filter.key] ?? 0}</span>
            </Link>
          );
        })}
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
            {filtered.map(({ project, profile }) => {
              const spentPct = project.budget && project.budget > 0
                ? Math.round((project.spent / project.budget) * 100)
                : 0;
              return (
                <tr key={project.id}>
                  <td>
                    <Link href={`/projects/${project.id}`} className={s.tableRowLink}>
                      {project.name}
                    </Link>
                  </td>
                  <td>
                    <Link href={`/clients/${profile.id}`} className={s.linkText}>
                      {profileDisplayName(profile)}
                    </Link>
                  </td>
                  <td>{SERVICE_LABEL[project.unit] ?? project.unit}</td>
                  <td><StatusPill status={project.status} /></td>
                  <td><StatusPill status={project.health} /></td>
                  <td className={s.tableNum}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span className={s.numFont}>{project.progress}%</span>
                      <div className={s.progress}>
                        <div
                          className={`${s.progressFill} ${
                            project.health === 'on_track' ? s.progressFillGreen :
                            project.health === 'at_risk' ? s.progressFillAmber : s.progressFillRed
                          }`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className={`${s.tableNum} ${s.numFont}`}>
                    {project.budget === null ? <span className={s.muted}>—</span> : fmtMoney(project.budget)}
                    {project.budget !== null && (
                      <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
                        {spentPct}% consumido
                      </div>
                    )}
                  </td>
                  <td className={s.muted}>{project.due_at ? fmtShortDate(project.due_at) : '—'}</td>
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
