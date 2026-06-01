import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from '../../admin-hub.module.css';
import { getProject, getClient, invoicesByProject } from '../../_lib/mock-data';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../../_lib/format';
import { StatusPill } from '../../_components/StatusPill';

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();
  const client = getClient(project.clientId);
  const invs = invoicesByProject(project.id);

  const spentPct = project.budget > 0 ? Math.round((project.spent / project.budget) * 100) : 0;
  const remaining = project.budget - project.spent;
  const daysLeft = Math.ceil((new Date(project.dueAt).getTime() - new Date('2026-05-31').getTime()) / (1000 * 60 * 60 * 24));

  const stages: Array<{ key: typeof project.status; label: string }> = [
    { key: 'discovery',   label: 'Discovery' },
    { key: 'in_progress', label: 'En curso' },
    { key: 'review',      label: 'Revisión' },
    { key: 'shipped',     label: 'Entregado' },
  ];
  const stageIdx = stages.findIndex(s => s.key === project.status);

  return (
    <>
      <div className={s.detailHead}>
        <div className={s.detailAvatar} style={{ background: 'linear-gradient(135deg, var(--blue) 0%, var(--accent) 100%)' }}>
          {project.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}
        </div>
        <div className={s.detailHeadInfo}>
          <h1 className={s.detailTitle}>{project.name}</h1>
          <div className={s.detailMeta}>
            <Link href={`/admin-hub/clients/${project.clientId}`} className={s.linkText}>
              {client?.name}
            </Link>
            <span className={s.detailMetaDot} />
            <span>{SERVICE_LABEL[project.unit]}</span>
            <span className={s.detailMetaDot} />
            <StatusPill status={project.status} />
            <span className={s.detailMetaDot} />
            <StatusPill status={project.health} />
          </div>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Cambiar estado</button>
          <button className={`${s.btn} ${s.btnPrimary}`}>Agregar nota</button>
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
          <div className={s.statValue}>{fmtMoney(project.budget)}</div>
          <div className={s.muted} style={{ fontSize: 12, marginTop: 4 }}>
            {fmtMoney(project.spent)} consumidos · {spentPct}%
          </div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Restante</div>
          <div className={s.statValue} style={{ color: remaining > 0 ? 'var(--green)' : 'var(--pink)' }}>
            {fmtMoney(remaining)}
          </div>
          <div className={s.muted} style={{ fontSize: 12, marginTop: 4 }}>
            {daysLeft > 0 ? `${daysLeft} días para entrega` : 'Vencido'}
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
                {stages.map((st, i) => {
                  const reached = stageIdx >= 0 && i <= stageIdx;
                  const active = stageIdx === i;
                  return (
                    <div
                      key={st.key}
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
                        Etapa {i + 1}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 500, marginTop: 4 }}>{st.label}</div>
                    </div>
                  );
                })}
              </div>
              {project.status === 'on_hold' && (
                <p className={s.muted} style={{ marginTop: 14, fontSize: 12 }}>
                  El proyecto está pausado. El pipeline se reanuda cuando cambies el estado.
                </p>
              )}
            </div>
          </div>

          <div className={s.panel}>
            <div className={s.panelHead}>
              <h2 className={s.panelTitle}>Descripción</h2>
            </div>
            <div className={s.panelBodyPadded}>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>
                {project.description}
              </p>
            </div>
          </div>

          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Facturación asociada</h2>
                <span className={s.panelSub}>{invs.length} facturas</span>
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
                  {invs.map((i) => (
                    <tr key={i.id}>
                      <td>{i.number}</td>
                      <td className={s.muted}>{i.concept}</td>
                      <td><StatusPill status={i.status} /></td>
                      <td className={s.muted}>{fmtDate(i.dueAt)}</td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(i.amount, i.currency)}</td>
                    </tr>
                  ))}
                  {invs.length === 0 && <tr><td colSpan={5} className={s.empty}>Sin facturas todavía.</td></tr>}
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
                <Link href={`/admin-hub/clients/${project.clientId}`} className={s.linkText}>{client?.name}</Link>
              </span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Unidad de servicio</span>
              <span className={s.fieldValue}>{SERVICE_LABEL[project.unit]}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Responsable</span>
              <span className={s.fieldValue}>{project.owner}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Inicio</span>
              <span className={s.fieldValue}>{fmtDate(project.startedAt)}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Entrega</span>
              <span className={s.fieldValue}>{fmtDate(project.dueAt)}</span>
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
