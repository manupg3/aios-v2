import s from '../admin-hub.module.css';
import { clients, projects, invoices, totalMRR, activeClientsCount } from '../_lib/mock-data';
import { fmtMoney, SERVICE_LABEL } from '../_lib/format';
import { Sparkline } from '../_components/Sparkline';

const MONTHS = ['Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr', 'May'];

const MRR_HIST = [3200, 3400, 3800, 4200, 5000, 5800, 6400, 7100, 7900, totalMRR()];
const REV_HIST = [9800, 11200, 13400, 12800, 15600, 18200, 19400, 22800, 24100, 27200];
const CLI_HIST = [3, 3, 4, 4, 4, 5, 5, 5, 6, activeClientsCount()];

const REVENUE_BY_UNIT = (() => {
  const totals: Record<string, number> = {};
  for (const inv of invoices.filter(i => i.status === 'paid')) {
    const p = projects.find(p => p.id === inv.projectId);
    if (!p) continue;
    totals[p.unit] = (totals[p.unit] ?? 0) + inv.amount;
  }
  return Object.entries(totals)
    .map(([k, v]) => ({ unit: k, value: v }))
    .sort((a, b) => b.value - a.value);
})();

const UNIT_COLORS: Record<string, string> = {
  ai_apps: '#5e6ad2',
  agents: '#9b7ae0',
  web: '#4ea1f3',
  consulting: '#4cb782',
  automations: '#f2994a',
  products: '#eb5757',
};

export default function AnalyticsPage() {
  const paid = invoices.filter(i => i.status === 'paid');
  const totalRev = paid.reduce((a, i) => a + i.amount, 0);
  const avgInvoice = Math.round(totalRev / paid.length);
  const churn = clients.filter(c => c.status === 'churned').length;
  const churnRate = ((churn / clients.length) * 100).toFixed(1);

  const totalRevenueByUnit = REVENUE_BY_UNIT.reduce((a, r) => a + r.value, 0);

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Analíticas</h1>
          <p className={s.pageSub}>Últimos 10 meses · datos del estudio</p>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Últ. 3 meses</button>
          <button className={`${s.btn} ${s.btnPrimary}`}>Últ. 10 meses</button>
          <button className={s.btn}>YTD</button>
          <button className={s.btn}>Exportar PDF</button>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <KpiCard label="MRR actual" value={fmtMoney(totalMRR())} delta="+12.7% trimestral" deltaUp data={MRR_HIST} color="var(--green)" />
        <KpiCard label="Ingreso total" value={fmtMoney(totalRev)} delta="+8.4%" deltaUp data={REV_HIST} color="var(--accent)" />
        <KpiCard label="Ticket promedio" value={fmtMoney(avgInvoice)} delta="+3.1%" deltaUp data={[5400, 5600, 6100, 5900, 6400, 6800, 7200, 7800, 8200, avgInvoice]} color="var(--blue)" />
        <KpiCard label="Churn rate" value={`${churnRate}%`} delta="-0.4 pp" deltaUp={false} data={[12, 13, 13, 14, 13, 13, 13, 13, 12.5, parseFloat(churnRate)]} color="var(--amber)" />
      </section>

      <section className={s.analyticsGrid}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Evolución de MRR</h2>
              <span className={s.panelSub}>Suscripción mensual recurrente</span>
            </div>
          </div>
          <div style={{ padding: '18px 18px 0' }}>
            <BarChart values={MRR_HIST} labels={MONTHS} color="var(--green)" valueFormat={(v) => fmtMoney(v)} />
          </div>
          <div className={s.legend}>
            <div className={s.legendItem}>
              <span className={s.legendDot} style={{ background: 'var(--green)' }} />
              MRR mensual
            </div>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Ingresos facturados</h2>
              <span className={s.panelSub}>Total cobrado por mes</span>
            </div>
          </div>
          <div style={{ padding: '18px 18px 0' }}>
            <BarChart values={REV_HIST} labels={MONTHS} color="var(--accent)" valueFormat={(v) => fmtMoney(v)} />
          </div>
          <div className={s.legend}>
            <div className={s.legendItem}>
              <span className={s.legendDot} style={{ background: 'var(--accent)' }} />
              Cobros mensuales
            </div>
          </div>
        </div>
      </section>

      <section className={s.analyticsGrid}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Mix de ingresos por unidad</h2>
              <span className={s.panelSub}>Distribución de cobros (histórico)</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            <div style={{
              display: 'flex',
              height: 12,
              borderRadius: 4,
              overflow: 'hidden',
              marginBottom: 16,
              border: '1px solid var(--border)',
            }}>
              {REVENUE_BY_UNIT.map((r) => (
                <div
                  key={r.unit}
                  style={{
                    width: `${(r.value / totalRevenueByUnit) * 100}%`,
                    background: UNIT_COLORS[r.unit] ?? 'var(--text-3)',
                  }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {REVENUE_BY_UNIT.map((r) => {
                const pct = ((r.value / totalRevenueByUnit) * 100).toFixed(1);
                return (
                  <div key={r.unit} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className={s.legendDot} style={{ background: UNIT_COLORS[r.unit], width: 10, height: 10 }} />
                    <span style={{ fontSize: 13, flex: 1 }}>{SERVICE_LABEL[r.unit]}</span>
                    <span className={`${s.numFont} ${s.muted}`} style={{ fontSize: 12 }}>{pct}%</span>
                    <span className={s.numFont} style={{ fontSize: 13, width: 100, textAlign: 'right' }}>
                      {fmtMoney(r.value)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Crecimiento de cartera</h2>
              <span className={s.panelSub}>Clientes activos por mes</span>
            </div>
          </div>
          <div style={{ padding: '18px 18px 0' }}>
            <BarChart values={CLI_HIST} labels={MONTHS} color="var(--purple)" valueFormat={(v) => String(v)} />
          </div>
          <div className={s.legend}>
            <div className={s.legendItem}>
              <span className={s.legendDot} style={{ background: 'var(--purple)' }} />
              Clientes activos
            </div>
          </div>
        </div>
      </section>

      <section className={s.twoCol}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Top clientes por LTV</h2>
              <span className={s.panelSub}>Valor acumulado histórico</span>
            </div>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Industria</th>
                  <th className={s.tableNum}>MRR</th>
                  <th className={s.tableNum}>LTV</th>
                </tr>
              </thead>
              <tbody>
                {[...clients].sort((a, b) => b.ltv - a.ltv).slice(0, 6).map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td className={s.muted}>{c.industry}</td>
                    <td className={`${s.tableNum} ${s.numFont}`}>
                      {c.mrr > 0 ? fmtMoney(c.mrr) : <span className={s.muted}>—</span>}
                    </td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(c.ltv)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Salud del pipeline</h2>
              <span className={s.panelSub}>Proyectos por health</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            {([
              { key: 'on_track', label: 'En tiempo', color: 'var(--green)' },
              { key: 'at_risk',  label: 'En riesgo', color: 'var(--amber)' },
              { key: 'off_track', label: 'Fuera de plan', color: 'var(--pink)' },
            ] as const).map((h) => {
              const list = projects.filter(p => p.health === h.key && p.status !== 'shipped');
              const total = projects.filter(p => p.status !== 'shipped').length || 1;
              const pct = (list.length / total) * 100;
              return (
                <div key={h.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                    <span>{h.label}</span>
                    <span className={s.muted}>{list.length} proyectos · {pct.toFixed(0)}%</span>
                  </div>
                  <div className={s.progress} style={{ width: '100%' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: h.color, borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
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
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: deltaUp ? 'none' : 'rotate(180deg)' }}>
          <path d="m6 9 6-6 6 6"/><path d="M12 3v18"/>
        </svg>
        {delta}
      </span>
      <Sparkline data={data} color={color} />
    </div>
  );
}

function BarChart({
  values, labels, color, valueFormat,
}: {
  values: number[]; labels: string[]; color: string; valueFormat: (v: number) => string;
}) {
  const w = 520;
  const h = 180;
  const padL = 4;
  const padB = 26;
  const padT = 10;
  const innerW = w - padL;
  const innerH = h - padB - padT;
  const max = Math.max(...values);
  const barW = innerW / values.length;
  const gap = barW * 0.25;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={s.chart} preserveAspectRatio="none">
      {/* gridlines */}
      {[0.25, 0.5, 0.75, 1].map((p, i) => (
        <line
          key={i}
          x1={padL}
          x2={w}
          y1={padT + innerH * (1 - p)}
          y2={padT + innerH * (1 - p)}
          stroke="var(--border)"
          strokeWidth="1"
        />
      ))}
      {/* bars */}
      {values.map((v, i) => {
        const bh = (v / max) * innerH;
        const x = padL + i * barW + gap / 2;
        const y = padT + (innerH - bh);
        const isLast = i === values.length - 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW - gap}
              height={bh}
              rx={2}
              fill={color}
              opacity={isLast ? 1 : 0.55}
            />
            <text
              x={x + (barW - gap) / 2}
              y={h - 8}
              textAnchor="middle"
              fill="var(--text-3)"
              fontSize="10"
              fontFamily="inherit"
            >
              {labels[i]}
            </text>
          </g>
        );
      })}
      {/* last value label */}
      <text
        x={padL + (values.length - 1) * barW + (barW - gap) / 2 + gap / 2}
        y={padT + (innerH - (values[values.length - 1] / max) * innerH) - 6}
        textAnchor="middle"
        fill="var(--text)"
        fontSize="10"
        fontWeight="600"
      >
        {valueFormat(values[values.length - 1])}
      </text>
    </svg>
  );
}
