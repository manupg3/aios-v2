import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from '../../admin-hub.module.css';
import { getAdminProject } from '@/lib/db/admin-hub';
import { profileDisplayName, type ProjectStatus } from '@/lib/db/types';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../../_lib/format';
import { StatusPill } from '../../_components/StatusPill';

export const dynamic = 'force-dynamic';

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await getAdminProject(id);
  if (!record) notFound();

  const { project, profile, invoices } = record;
  const clientName = profileDisplayName(profile);
  const budget = project.budget ?? 0;
  const spentPct = budget > 0 ? Math.round((project.spent / budget) * 100) : 0;
  const remaining = budget - project.spent;
  const daysLeft = project.due_at
    ? Math.ceil((new Date(project.due_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null;

  const stages: Array<{ key: ProjectStatus; label: string }> = [
    { key: 'discovery', label: 'Discovery' },
    { key: 'in_progress', label: 'En curso' },
    { key: 'review', label: 'Revisión' },
    { key: 'shipped', label: 'Entregado' },
  ];
  const stageIdx = stages.findIndex((stage) => stage.key === project.status);

  return (
    <>
      <div className={s.detailHead}>
        <div className={s.detailAvatar} style={{ background: 'linear-gradient(135deg, var(--blue) 0%, var(--accent) 100%)' }}>
          {project.name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase()}
        </div>
        <div className={s.detailHeadInfo}>
          <h1 className={s.detailTitle}>{project.name}</h1>
          <div className={s.detailMeta}>
            <Link href={`/clients/${profile.id}`} className={s.linkText}>
              {clientName}
            </Link>
            <span className={s.detailMetaDot} />
            <span>{SERVICE_LABEL[project.unit] ?? project.unit}</span>
            <span className={s.detailMetaDot} />
            <StatusPill status={project.status} />
            <span className={s.detailMetaDot} />
            <StatusPill status={project.health} />
          </div>
        </div>
        <div className={s.pageHeadActions}>
          <Link href="/projects" className={s.btn}>Volver</Link>
          <Link href={`/billing?client=${profile.id}`} className={`${s.btn} ${s.btnPrimary}`}>Ver facturación</Link>
        </div>
      </div>

      <div className={s.detailStats}>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Avance</div>
          <div className={s.statValue}>{project.progress}%</div>
          <div className={s.progress} style={{ width: '100%', marginTop: 8 }}>
            <div
              className={`${s.progressFill} ${
                project.health === 'on_track' ? s.progressFillGreen :
                project.health === 'at_risk' ? s.progressFillAmber : s.progressFillRed
              }`}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Presupuesto</div>
          <div className={s.statValue}>{project.budget === null ? '—' : fmtMoney(project.budget)}</div>
          <div className={s.muted} style={{ fontSize: 12, marginTop: 4 }}>
            {fmtMoney(project.spent)} consumidos{project.budget !== null ? ` · ${spentPct}%` : ''}
          </div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Restante</div>
          <div className={s.statValue} style={{ color: remaining >= 0 ? 'var(--green)' : 'var(--pink)' }}>
            {project.budget === null ? '—' : fmtMoney(remaining)}
          </div>
          <div className={s.muted} style={{ fontSize: 12, marginTop: 4 }}>
            {daysLeft === null ? 'Sin fecha' : daysLeft > 0 ? `${daysLeft} días para entrega` : 'Vencido'}
          </div>
        </div>
      </div>

      <div className={s.detailGrid}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className={s.panel}>
            <div className={s.panelHead}>
              <h2 className={s.panelTitle}>Pipeline</h2>
            </div>
            <div className={s.panelBodyPadded}>
              <div style={{ display: 'flex', gap: 6 }}>
                {stages.map((stage, index) => {
                  const reached = stageIdx >= 0 && index <= stageIdx;
                  const active = stageIdx === index;
                  return (
                    <div
                      key={stage.key}
                      style={{
                        flex: 1,
                        padding: '10px 12px',
                        borderRadius: 6,
                        border: '1px solid var(--border)',
                        background: active ? 'var(--surface-3)' : 'var(--surface-2)',
                        opacity: reached ? 1 : 0.45,
                      }}
                    >
                      <div style={{ fontSize: 10, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Etapa {index + 1}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 500, marginTop: 4 }}>{stage.label}</div>
                    </div>
                  );
                })}
              </div>
              {project.status === 'on_hold' && (
                <p className={s.muted} style={{ marginTop: 14, fontSize: 12 }}>
                  El proyecto está pausado. El pipeline se reanuda cuando cambie el estado.
                </p>
              )}
            </div>
          </div>

          <div className={s.panel}>
            <div className={s.panelHead}>
              <h2 className={s.panelTitle}>Descripción</h2>
            </div>
            <div className={s.panelBodyPadded}>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>
                {project.description ?? 'Sin descripción cargada.'}
              </p>
            </div>
          </div>

          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Facturación asociada</h2>
                <span className={s.panelSub}>{invoices.length} facturas</span>
              </div>
            </div>
            <div className={s.panelBody}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Factura</th>
                    <th>Concepto</th>
                    <th>Estado</th>
                    <th>Vencimiento</th>
                    <th className={s.tableNum}>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id}>
                      <td>{invoice.number}</td>
                      <td className={s.muted}>{invoice.concept}</td>
                      <td><StatusPill status={invoice.status} /></td>
                      <td className={s.muted}>{fmtDate(invoice.due_at)}</td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(invoice.amount, invoice.currency)}</td>
                    </tr>
                  ))}
                  {invoices.length === 0 && <tr><td colSpan={5} className={s.empty}>Sin facturas todavía.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <h2 className={s.panelTitle}>Detalle</h2>
          </div>
          <div className={s.panelBodyPadded}>
            <div className={s.field}>
              <span className={s.fieldLabel}>Cliente</span>
              <span className={s.fieldValue}>
                <Link href={`/clients/${profile.id}`} className={s.linkText}>{clientName}</Link>
              </span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Unidad de servicio</span>
              <span className={s.fieldValue}>{SERVICE_LABEL[project.unit] ?? project.unit}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Responsable</span>
              <span className={s.fieldValue}>{project.owner ?? '—'}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Inicio</span>
              <span className={s.fieldValue}>{fmtDate(project.started_at)}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Entrega</span>
              <span className={s.fieldValue}>{project.due_at ? fmtDate(project.due_at) : '—'}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Estado</span>
              <span className={s.fieldValue}><StatusPill status={project.status} /></span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Health</span>
              <span className={s.fieldValue}><StatusPill status={project.health} /></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
