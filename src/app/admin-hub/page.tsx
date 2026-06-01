import Link from 'next/link';
import s from './admin-hub.module.css';
import {
  activity,
  clients,
  projects,
  invoices,
  totalMRR,
  activeClientsCount,
  activeProjectsCount,
  outstandingAmount,
  paidThisMonth,
} from './_lib/mock-data';
import { fmtMoney, fmtRelative, SERVICE_LABEL } from './_lib/format';
import { StatusPill } from './_components/StatusPill';
import { Sparkline } from './_components/Sparkline';

export default function OverviewPage() {
  const mrr = totalMRR();
  const activeClients = activeClientsCount();
  const activeProjects = activeProjectsCount();
  const outstanding = outstandingAmount();
  const paid = paidThisMonth();

  const topProjects = projects
    .filter((p) => p.status !== 'shipped')
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 5);

  const recentActivity = activity.slice(0, 6);

  const upcomingInvoices = invoices
    .filter((i) => i.status === 'sent' || i.status === 'overdue')
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime())
    .slice(0, 4);

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Overview</h1>
          <p className={s.pageSub}>Resumen del estudio · semana del 26/05 al 01/06 de 2026</p>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Exportar</button>
          <button className={`${s.btn} ${s.btnPrimary}`}>+ Nuevo cliente</button>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <KpiCard label="MRR" value={fmtMoney(mrr)} delta="+8.2%" deltaUp data={[3200, 3400, 3800, 4200, 5000, 5800, 6400, 7100, 7900, mrr/3.6]} color="var(--green)" />
        <KpiCard label="Clientes activos" value={String(activeClients)} delta="+2 este mes" deltaUp data={[3, 3, 4, 4, 4, 5, 5, 5, 6, activeClients]} color="var(--accent)" />
        <KpiCard label="Proyectos en curso" value={String(activeProjects)} delta="+1 semana" deltaUp data={[4, 5, 5, 6, 6, 6, 7, 7, 8, activeProjects]} color="var(--blue)" />
        <KpiCard label="Por cobrar" value={fmtMoney(outstanding)} delta="1 vencida" deltaUp={false} data={[4800, 5200, 6400, 8000, 9200, 11000, 13400, 16800, 19200, outstanding/1000]} color="var(--amber)" />
      </section>

      <section className={s.twoCol}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Proyectos prioritarios</h2>
              <span className={s.panelSub}>Por presupuesto comprometido</span>
            </div>
            <Link href="/admin-hub/projects" className={s.btnGhost} style={{ fontSize: 12 }}>Ver todos →</Link>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Proyecto</th>
                  <th>Cliente</th>
                  <th>Estado</th>
                  <th>Health</th>
                  <th className={s.tableNum}>Avance</th>
                </tr>
              </thead>
              <tbody>
                {topProjects.map((p) => {
                  const client = clients.find((c) => c.id === p.clientId);
                  return (
                    <tr key={p.id}>
                      <td>
                        <Link href={`/admin-hub/projects/${p.id}`} className={s.tableRowLink}>
                          {p.name}
                          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                            {SERVICE_LABEL[p.unit]}
                          </div>
                        </Link>
                      </td>
                      <td>{client?.name ?? '—'}</td>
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
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Actividad reciente</h2>
              <span className={s.panelSub}>Últimos eventos del estudio</span>
            </div>
          </div>
          <div className={s.feed}>
            {recentActivity.map((ev) => (
              <div key={ev.id} className={s.feedItem}>
                <span
                  className={`${s.feedDot} ${
                    ev.kind === 'invoice_paid' ? s.feedDotPaid :
                    ev.kind === 'project_shipped' ? s.feedDotShipped :
                    ev.kind === 'notification_sent' ? s.feedDotSent :
                    ev.kind === 'client_signed' ? s.feedDotSigned : s.feedDotUpdate
                  }`}
                />
                <div className={s.feedBody}>
                  <div className={s.feedSummary}>{ev.summary}</div>
                  <div className={s.feedMeta}>{fmtRelative(ev.at)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.twoCol}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Facturas por cobrar</h2>
              <span className={s.panelSub}>Pendientes y vencidas</span>
            </div>
            <Link href="/admin-hub/billing" className={s.btnGhost} style={{ fontSize: 12 }}>Ver facturación →</Link>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Factura</th>
                  <th>Cliente</th>
                  <th>Vencimiento</th>
                  <th>Estado</th>
                  <th className={s.tableNum}>Monto</th>
                </tr>
              </thead>
              <tbody>
                {upcomingInvoices.map((i) => {
                  const client = clients.find((c) => c.id === i.clientId);
                  return (
                    <tr key={i.id}>
                      <td>{i.number}</td>
                      <td>{client?.name ?? '—'}</td>
                      <td className={s.muted}>{new Date(i.dueAt).toLocaleDateString('es-AR', { day: '2-digit', month: 'short' })}</td>
                      <td><StatusPill status={i.status} /></td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(i.amount, i.currency)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Mes en curso</h2>
              <span className={s.panelSub}>Mayo 2026</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            <div className={s.detailStats}>
              <div className={s.statBlock}>
                <div className={s.statLabel}>Cobrado</div>
                <div className={s.statValue}>{fmtMoney(paid)}</div>
              </div>
              <div className={s.statBlock}>
                <div className={s.statLabel}>Facturado</div>
                <div className={s.statValue}>{fmtMoney(invoices.filter(i => i.issuedAt.startsWith('2026-05')).reduce((a,i)=>a+i.amount,0))}</div>
              </div>
              <div className={s.statBlock}>
                <div className={s.statLabel}>Vencidas</div>
                <div className={s.statValue} style={{ color: 'var(--pink)' }}>
                  {fmtMoney(invoices.filter(i => i.status === 'overdue').reduce((a,i)=>a+i.amount,0))}
                </div>
              </div>
            </div>
            <p className={s.muted} style={{ fontSize: 12, marginTop: 14 }}>
              Vas <strong style={{ color: 'var(--text)' }}>+12% vs abril</strong>. La mayor parte viene de Ola Finanzas y el cierre del hito 3 de Brava.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function KpiCard({
  label,
  value,
  delta,
  deltaUp,
  data,
  color,
}: {
  label: string;
  value: string;
  delta: string;
  deltaUp: boolean;
  data: number[];
  color: string;
}) {
  return (
    <div className={s.kpiCard}>
      <span className={s.kpiLabel}>{label}</span>
      <span className={s.kpiValue}>{value}</span>
      <span className={`${s.kpiDelta} ${deltaUp ? s.kpiDeltaUp : s.kpiDeltaDown}`}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: deltaUp ? 'none' : 'rotate(180deg)' }}>
          <path d="m6 9 6-6 6 6"/><path d="M12 3v18"/>
        </svg>
        {delta}
      </span>
      <Sparkline data={data} color={color} />
    </div>
  );
}
