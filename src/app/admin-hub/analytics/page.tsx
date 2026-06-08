import s from '../admin-hub.module.css';
import { listAdminClients } from '@/lib/db/admin-hub';
import { listAdminReferrals } from '@/lib/db/referrals';
import { profileDisplayName } from '@/lib/db/types';
import { fmtDate, fmtMoney, SERVICE_LABEL } from '../_lib/format';
import { Sparkline } from '../_components/Sparkline';

export const dynamic = 'force-dynamic';

const UNIT_COLORS: Record<string, string> = {
  ai_apps: '#5e6ad2',
  agents: '#9b7ae0',
  web: '#4ea1f3',
  consulting: '#4cb782',
  automations: '#f2994a',
  products: '#eb5757',
};

export default async function AnalyticsPage() {
  const [clients, referralStats] = await Promise.all([
    listAdminClients(),
    listAdminReferrals(),
  ]);
  const projects = clients.flatMap(({ profile, projects }) =>
    projects.map((project) => ({ project, profile })),
  );
  const invoices = clients.flatMap(({ profile, invoices }) =>
    invoices.map((invoice) => ({ invoice, profile })),
  );

  const paid = invoices.filter(({ invoice }) => invoice.status === 'paid');
  const totalRevenue = paid.reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const avgInvoice = paid.length > 0 ? Math.round(totalRevenue / paid.length) : 0;
  const activeClients = clients.filter(({ profile }) => profile.account_status === 'active').length;
  const churnedClients = clients.filter(({ profile }) => profile.account_status === 'churned').length;
  const churnRate = clients.length > 0 ? ((churnedClients / clients.length) * 100).toFixed(1) : '0.0';

  const revenueByUnit = new Map<string, number>();
  for (const { invoice } of paid) {
    const project = projects.find(({ project }) => project.id === invoice.project_id)?.project;
    if (!project) continue;
    revenueByUnit.set(project.unit, (revenueByUnit.get(project.unit) ?? 0) + invoice.amount);
  }
  const revenueRows = Array.from(revenueByUnit.entries())
    .map(([unit, value]) => ({ unit, value }))
    .sort((a, b) => b.value - a.value);
  const totalRevenueByUnit = revenueRows.reduce((sum, row) => sum + row.value, 0);

  const ltvRows = clients
    .map(({ profile, invoices }) => ({
      profile,
      ltv: invoices.filter((invoice) => invoice.status === 'paid').reduce((sum, invoice) => sum + invoice.amount, 0),
    }))
    .sort((a, b) => b.ltv - a.ltv)
    .slice(0, 6);

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Analíticas</h1>
          <p className={s.pageSub}>Datos reales del Hub · sin series simuladas</p>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <KpiCard label="Clientes activos" value={String(activeClients)} delta={`${clients.length} perfiles cliente`} deltaUp data={[0, activeClients, activeClients]} color="var(--accent)" />
        <KpiCard label="Ingreso cobrado" value={fmtMoney(totalRevenue)} delta={`${paid.length} facturas pagadas`} deltaUp data={[0, totalRevenue / 1000, totalRevenue / 1000]} color="var(--green)" />
        <KpiCard label="Ticket promedio" value={fmtMoney(avgInvoice)} delta="facturas pagadas" deltaUp data={[0, avgInvoice / 1000, avgInvoice / 1000]} color="var(--blue)" />
        <KpiCard label="Churn rate" value={`${churnRate}%`} delta={`${churnedClients} bajas`} deltaUp={false} data={[0, Number(churnRate), Number(churnRate)]} color="var(--amber)" />
      </section>

      <section className={s.analyticsGrid}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Mix de ingresos por unidad</h2>
              <span className={s.panelSub}>Cobros históricos reales por proyecto asociado</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            {revenueRows.length > 0 ? (
              <>
                <div style={{
                  display: 'flex',
                  height: 12,
                  borderRadius: 4,
                  overflow: 'hidden',
                  marginBottom: 16,
                  border: '1px solid var(--border)',
                }}>
                  {revenueRows.map((row) => (
                    <div
                      key={row.unit}
                      style={{
                        width: `${totalRevenueByUnit > 0 ? (row.value / totalRevenueByUnit) * 100 : 0}%`,
                        background: UNIT_COLORS[row.unit] ?? 'var(--text-3)',
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {revenueRows.map((row) => {
                    const pct = totalRevenueByUnit > 0 ? ((row.value / totalRevenueByUnit) * 100).toFixed(1) : '0.0';
                    return (
                      <div key={row.unit} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className={s.legendDot} style={{ background: UNIT_COLORS[row.unit] ?? 'var(--text-3)', width: 10, height: 10 }} />
                        <span style={{ fontSize: 13, flex: 1 }}>{SERVICE_LABEL[row.unit] ?? row.unit}</span>
                        <span className={`${s.numFont} ${s.muted}`} style={{ fontSize: 12 }}>{pct}%</span>
                        <span className={s.numFont} style={{ fontSize: 13, width: 100, textAlign: 'right' }}>
                          {fmtMoney(row.value)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className={s.empty}>Sin facturas pagadas asociadas a proyectos.</div>
            )}
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Salud del pipeline</h2>
              <span className={s.panelSub}>Proyectos activos por health</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            {([
              { key: 'on_track', label: 'En tiempo', color: 'var(--green)' },
              { key: 'at_risk', label: 'En riesgo', color: 'var(--amber)' },
              { key: 'off_track', label: 'Fuera de plan', color: 'var(--pink)' },
            ] as const).map((health) => {
              const list = projects.filter(({ project }) => project.health === health.key && project.status !== 'shipped');
              const total = projects.filter(({ project }) => project.status !== 'shipped').length || 1;
              const pct = (list.length / total) * 100;
              return (
                <div key={health.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                    <span>{health.label}</span>
                    <span className={s.muted}>{list.length} proyectos · {pct.toFixed(0)}%</span>
                  </div>
                  <div className={s.progress} style={{ width: '100%' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: health.color, borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ReferralsSection stats={referralStats} />

      <section className={s.twoCol}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Top clientes por LTV</h2>
              <span className={s.panelSub}>Cobros pagados acumulados</span>
            </div>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Industria</th>
                  <th className={s.tableNum}>LTV</th>
                </tr>
              </thead>
              <tbody>
                {ltvRows.map(({ profile, ltv }) => (
                  <tr key={profile.id}>
                    <td>{profileDisplayName(profile)}</td>
                    <td className={s.muted}>{profile.industry ?? '—'}</td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{ltv > 0 ? fmtMoney(ltv) : <span className={s.muted}>—</span>}</td>
                  </tr>
                ))}
                {ltvRows.length === 0 && (
                  <tr><td colSpan={3} className={s.empty}>Sin clientes reales para analizar.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

function KpiCard({
  label, value, delta, deltaUp, data, color,
}: {
  label: string; value: string; delta: string; deltaUp: boolean; data: number[]; color: string;
}) {
  return (
    <div className={s.kpiCard}>
      <span className={s.kpiLabel}>{label}</span>
      <span className={s.kpiValue}>{value}</span>
      <span className={`${s.kpiDelta} ${deltaUp ? s.kpiDeltaUp : s.kpiDeltaDown}`}>
        {delta}
      </span>
      <Sparkline data={data} color={color} />
    </div>
  );
}

const REFERRAL_STATUS_LABEL: Record<string, { label: string; color: string }> = {
  invited:    { label: 'Invitado',   color: 'var(--text-3)' },
  registered: { label: 'Registrado', color: 'var(--blue)' },
  contracted: { label: 'Contrató',   color: 'var(--green)' },
};

function ReferralsSection({ stats }: { stats: Awaited<ReturnType<typeof listAdminReferrals>> }) {
  const { rows, codes, byReferrer } = stats;
  const total = rows.length;
  const registered = rows.filter((r) => r.status === 'registered' || r.status === 'contracted').length;
  const contracted = rows.filter((r) => r.status === 'contracted').length;
  const pendingCredits = rows.filter(
    (r) => !r.credit_applied && (r.status === 'registered' || r.status === 'contracted'),
  ).length;
  const conversion = registered > 0 ? ((contracted / registered) * 100).toFixed(1) : '0.0';
  const recent = rows.slice(0, 8);

  return (
    <>
      <header className={s.pageHead} style={{ marginTop: 32 }}>
        <div>
          <h2 className={s.pageTitle} style={{ fontSize: 18 }}>Programa de referidos</h2>
          <p className={s.pageSub}>Códigos generados · referidos en cada etapa · créditos pendientes</p>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <KpiCard
          label="Códigos generados"
          value={String(codes.length)}
          delta={`${byReferrer.length} clientes invitaron`}
          deltaUp
          data={[0, codes.length, codes.length]}
          color="var(--accent)"
        />
        <KpiCard
          label="Referidos registrados"
          value={String(registered)}
          delta={`${total} en total`}
          deltaUp
          data={[0, registered, registered]}
          color="var(--blue)"
        />
        <KpiCard
          label="Conversión a contratación"
          value={`${conversion}%`}
          delta={`${contracted} contrataron`}
          deltaUp={contracted > 0}
          data={[0, Number(conversion), Number(conversion)]}
          color="var(--green)"
        />
        <KpiCard
          label="Créditos pendientes"
          value={String(pendingCredits)}
          delta="Por aplicar en facturas"
          deltaUp={pendingCredits === 0}
          data={[0, pendingCredits, pendingCredits]}
          color="var(--amber)"
        />
      </section>

      <section className={s.twoCol}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Top referrers</h2>
              <span className={s.panelSub}>Clientes que más usuarios convirtieron</span>
            </div>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th className={s.tableNum}>Registrados</th>
                  <th className={s.tableNum}>Contrataron</th>
                  <th className={s.tableNum}>Créditos</th>
                </tr>
              </thead>
              <tbody>
                {byReferrer.slice(0, 6).map((r) => (
                  <tr key={r.referrer_id}>
                    <td>
                      <div>{r.name}</div>
                      <div className={s.muted} style={{ fontSize: 11 }}>{r.email ?? '—'}</div>
                    </td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{r.registered + r.contracted}</td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{r.contracted}</td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{r.credits_pending}</td>
                  </tr>
                ))}
                {byReferrer.length === 0 && (
                  <tr><td colSpan={4} className={s.empty}>Nadie refirió todavía.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Referidos recientes</h2>
              <span className={s.panelSub}>Últimos 8 movimientos</span>
            </div>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Referido</th>
                  <th>Referente</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => {
                  const pill = REFERRAL_STATUS_LABEL[r.status];
                  const when = r.contracted_at ?? r.registered_at ?? r.created_at;
                  return (
                    <tr key={r.id}>
                      <td>
                        <div>{r.referred_name ?? r.referred_email ?? '—'}</div>
                        {r.referred_email && r.referred_name && (
                          <div className={s.muted} style={{ fontSize: 11 }}>{r.referred_email}</div>
                        )}
                      </td>
                      <td className={s.muted}>{r.referrer_name ?? '—'}</td>
                      <td>
                        <span style={{ color: pill.color, fontSize: 12, fontWeight: 600 }}>{pill.label}</span>
                      </td>
                      <td className={s.muted}>{fmtDate(when)}</td>
                    </tr>
                  );
                })}
                {recent.length === 0 && (
                  <tr><td colSpan={4} className={s.empty}>Aún no hay referidos.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
