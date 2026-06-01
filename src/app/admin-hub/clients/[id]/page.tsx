import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from '../../admin-hub.module.css';
import {
  getClient,
  projectsByClient,
  invoicesByClient,
} from '../../_lib/mock-data';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../../_lib/format';
import { StatusPill } from '../../_components/StatusPill';

export default async function ClientDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = getClient(id);
  if (!client) notFound();

  const prjs = projectsByClient(client.id);
  const invs = invoicesByClient(client.id);
  const totalBudget = prjs.reduce((a, p) => a + p.budget, 0);
  const totalSpent = prjs.reduce((a, p) => a + p.spent, 0);
  const totalPaid = invs.filter(i => i.status === 'paid').reduce((a, i) => a + i.amount, 0);
  const totalOutstanding = invs.filter(i => i.status === 'sent' || i.status === 'overdue').reduce((a, i) => a + i.amount, 0);
  const initials = client.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <>
      <div className={s.detailHead}>
        <div className={s.detailAvatar}>{initials}</div>
        <div className={s.detailHeadInfo}>
          <h1 className={s.detailTitle}>{client.name}</h1>
          <div className={s.detailMeta}>
            <span>{client.industry}</span>
            <span className={s.detailMetaDot} />
            <StatusPill status={client.status} />
            <span className={s.detailMetaDot} />
            <span>Cliente desde {fmtDate(client.startedAt)}</span>
          </div>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Editar</button>
          <Link href="/admin-hub/notifications" className={`${s.btn} ${s.btnPrimary}`}>Notificar</Link>
        </div>
      </div>

      <div className={s.detailStats}>
        <div className={s.statBlock}>
          <div className={s.statLabel}>MRR</div>
          <div className={s.statValue}>{client.mrr > 0 ? fmtMoney(client.mrr) : '—'}</div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>LTV</div>
          <div className={s.statValue}>{fmtMoney(client.ltv)}</div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Cobrado</div>
          <div className={s.statValue}>{fmtMoney(totalPaid)}</div>
        </div>
      </div>

      <div className={s.detailGrid}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Proyectos</h2>
                <span className={s.panelSub}>{prjs.length} totales · {prjs.filter(p => p.status !== 'shipped').length} activos</span>
              </div>
              <Link href={`/admin-hub/projects?client=${client.id}`} className={s.btnGhost} style={{ fontSize: 12 }}>Ver todos →</Link>
            </div>
            <div className={s.panelBody}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Proyecto</th>
                    <th>Unidad</th>
                    <th>Estado</th>
                    <th className={s.tableNum}>Avance</th>
                    <th className={s.tableNum}>Presupuesto</th>
                  </tr>
                </thead>
                <tbody>
                  {prjs.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <Link href={`/admin-hub/projects/${p.id}`} className={s.tableRowLink}>
                          {p.name}
                        </Link>
                      </td>
                      <td>{SERVICE_LABEL[p.unit]}</td>
                      <td><StatusPill status={p.status} /></td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{p.progress}%</td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(p.budget)}</td>
                    </tr>
                  ))}
                  {prjs.length === 0 && <tr><td colSpan={5} className={s.empty}>Sin proyectos todavía.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Facturación</h2>
                <span className={s.panelSub}>{fmtMoney(totalPaid)} cobrados · {fmtMoney(totalOutstanding)} pendientes</span>
              </div>
              <Link href={`/admin-hub/billing?client=${client.id}`} className={s.btnGhost} style={{ fontSize: 12 }}>Ver todas →</Link>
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
                  {invs.length === 0 && <tr><td colSpan={5} className={s.empty}>Sin facturas registradas.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <h2 className={s.panelTitle}>Datos del cliente</h2>
          </div>
          <div className={s.panelBodyPadded}>
            <div className={s.field}>
              <span className={s.fieldLabel}>Contacto principal</span>
              <span className={s.fieldValue}>{client.contactName}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Email</span>
              <span className={s.fieldValue}>{client.contactEmail}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Industria</span>
              <span className={s.fieldValue}>{client.industry}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Servicios contratados</span>
              <span className={s.fieldValue}>
                <div className={s.servicesList}>
                  {client.servicesContracted.length === 0
                    ? <span className={s.muted}>—</span>
                    : client.servicesContracted.map((u) => <span key={u} className={s.tag}>{SERVICE_LABEL[u]}</span>)}
                </div>
              </span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Inicio</span>
              <span className={s.fieldValue}>{fmtDate(client.startedAt)}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Próxima renovación</span>
              <span className={s.fieldValue}>{client.nextRenewal ? fmtDate(client.nextRenewal) : <span className={s.muted}>—</span>}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Presupuesto comprometido</span>
              <span className={s.fieldValue}>{fmtMoney(totalBudget)} <span className={s.muted}>· consumido {fmtMoney(totalSpent)}</span></span>
            </div>
            {client.notes && (
              <div className={s.field}>
                <span className={s.fieldLabel}>Notas</span>
                <span className={s.fieldValue} style={{ lineHeight: 1.5 }}>{client.notes}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
