import Link from 'next/link';
import s from './admin-hub.module.css';
import { listAdminClients, listContactLeads, listServiceRequests } from '@/lib/db/admin-hub';
import { profileDisplayName } from '@/lib/db/types';
import { fmtMoney, fmtDate, SERVICE_LABEL } from './_lib/format';
import { StatusPill } from './_components/StatusPill';
import { Sparkline } from './_components/Sparkline';

export const dynamic = 'force-dynamic';

export default async function OverviewPage() {
  const [clients, contactLeads, serviceRequests] = await Promise.all([
    listAdminClients(),
    listContactLeads(),
    listServiceRequests(),
  ]);

  const projects = clients.flatMap(({ profile, projects: profileProjects }) =>
    profileProjects.map((project) => ({ project, profile })),
  );
  const invoices = clients.flatMap(({ profile, invoices: profileInvoices }) =>
    profileInvoices.map((invoice) => ({ invoice, profile })),
  );
  const activeClients = clients.filter(({ profile }) => profile.account_status === 'active').length;
  const activeProjects = projects.filter(({ project }) => project.status !== 'shipped').length;
  const outstanding = invoices
    .filter(({ invoice }) => invoice.status === 'sent' || invoice.status === 'overdue')
    .reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const paid = invoices
    .filter(({ invoice }) => invoice.status === 'paid')
    .reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const openLeads = clients.filter(({ profile }) => profile.account_status === 'lead').length + contactLeads.length;
  const newRequests = serviceRequests.filter((request) => request.status === 'new').length;

  const topProjects = projects
    .filter(({ project }) => project.status !== 'shipped')
    .sort((a, b) => (b.project.budget ?? 0) - (a.project.budget ?? 0))
    .slice(0, 5);

  const upcomingInvoices = invoices
    .filter(({ invoice }) => invoice.status === 'sent' || invoice.status === 'overdue')
    .sort((a, b) => new Date(a.invoice.due_at).getTime() - new Date(b.invoice.due_at).getTime())
    .slice(0, 4);

  const recentActivity = [
    ...serviceRequests.map((request) => ({
      id: request.id,
      at: request.created_at,
      kind: 'request',
      summary: `${request.type === 'quote' ? 'Presupuesto' : 'Suscripción'}: ${SERVICE_LABEL[request.unit] ?? request.unit}`,
      href: '/requests',
    })),
    ...contactLeads.map((lead) => ({
      id: lead.id,
      at: lead.created_at,
      kind: 'lead',
      summary: `Lead: ${lead.name}`,
      href: '/leads',
    })),
    ...invoices.map(({ invoice, profile }) => ({
      id: invoice.id,
      at: invoice.created_at,
      kind: 'invoice',
      summary: `Factura ${invoice.number} · ${profileDisplayName(profile)}`,
      href: '/billing',
    })),
  ]
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 6);

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Overview</h1>
          <p className={s.pageSub}>Resumen real del Hub · clientes, proyectos, leads y solicitudes</p>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <KpiCard label="Clientes activos" value={String(activeClients)} delta={`${openLeads} leads`} deltaUp data={[0, activeClients, activeClients]} color="var(--accent)" />
        <KpiCard label="Proyectos activos" value={String(activeProjects)} delta={`${projects.length} totales`} deltaUp data={[0, activeProjects, activeProjects]} color="var(--blue)" />
        <KpiCard label="Por cobrar" value={fmtMoney(outstanding)} delta={`${upcomingInvoices.length} abiertas`} deltaUp={false} data={[0, outstanding / 1000, outstanding / 1000]} color="var(--amber)" />
        <KpiCard label="Solicitudes nuevas" value={String(newRequests)} delta={`${serviceRequests.length} totales`} deltaUp data={[0, newRequests, newRequests]} color="var(--purple)" />
      </section>

      <section className={s.twoCol}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Proyectos prioritarios</h2>
              <span className={s.panelSub}>Por presupuesto comprometido</span>
            </div>
            <Link href="/projects" className={s.btnGhost} style={{ fontSize: 12 }}>Ver todos →</Link>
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
                {topProjects.map(({ project, profile }) => (
                  <tr key={project.id}>
                    <td>
                      <Link href={`/projects/${project.id}`} className={s.tableRowLink}>
                        {project.name}
                        <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                          {SERVICE_LABEL[project.unit] ?? project.unit}
                        </div>
                      </Link>
                    </td>
                    <td>{profileDisplayName(profile)}</td>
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
                  </tr>
                ))}
                {topProjects.length === 0 && (
                  <tr><td colSpan={5} className={s.empty}>Sin proyectos activos.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Actividad reciente</h2>
              <span className={s.panelSub}>Leads, solicitudes y facturación</span>
            </div>
          </div>
          <div className={s.feed}>
            {recentActivity.map((event) => (
              <Link key={`${event.kind}-${event.id}`} href={event.href} className={s.feedItem}>
                <span
                  className={`${s.feedDot} ${
                    event.kind === 'invoice' ? s.feedDotPaid :
                    event.kind === 'request' ? s.feedDotSent : s.feedDotSigned
                  }`}
                />
                <div className={s.feedBody}>
                  <div className={s.feedSummary}>{event.summary}</div>
                  <div className={s.feedMeta}>{fmtDate(event.at)}</div>
                </div>
              </Link>
            ))}
            {recentActivity.length === 0 && <div className={s.drawerEmpty}>Sin actividad real todavía.</div>}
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
            <Link href="/billing" className={s.btnGhost} style={{ fontSize: 12 }}>Ver facturación →</Link>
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
                {upcomingInvoices.map(({ invoice, profile }) => (
                  <tr key={invoice.id}>
                    <td>{invoice.number}</td>
                    <td>{profileDisplayName(profile)}</td>
                    <td className={s.muted}>{fmtDate(invoice.due_at)}</td>
                    <td><StatusPill status={invoice.status} /></td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(invoice.amount, invoice.currency)}</td>
                  </tr>
                ))}
                {upcomingInvoices.length === 0 && (
                  <tr><td colSpan={5} className={s.empty}>Sin facturas pendientes.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Ingresos</h2>
              <span className={s.panelSub}>Facturación registrada</span>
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
                <div className={s.statValue}>{fmtMoney(invoices.filter(({ invoice }) => invoice.status !== 'void').reduce((sum, { invoice }) => sum + invoice.amount, 0))}</div>
              </div>
              <div className={s.statBlock}>
                <div className={s.statLabel}>Vencidas</div>
                <div className={s.statValue} style={{ color: 'var(--pink)' }}>
                  {fmtMoney(invoices.filter(({ invoice }) => invoice.status === 'overdue').reduce((sum, { invoice }) => sum + invoice.amount, 0))}
                </div>
              </div>
            </div>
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
      <div>
        <span className={s.kpiLabel}>{label}</span>
        <span className={s.kpiValue}>{value}</span>
        <span className={`${s.kpiDelta} ${deltaUp ? s.kpiDeltaUp : s.kpiDeltaDown}`}>
          {delta}
        </span>
      </div>
      <Sparkline data={data} color={color} />
    </div>
  );
}
