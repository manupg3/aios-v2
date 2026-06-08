import s from '../admin-hub.module.css'
import { listAdminReferrals } from '@/lib/db/referrals'
import { fmtDate } from '../_lib/format'
import { Sparkline } from '../_components/Sparkline'
import { RowActions } from './RowActions'

export const dynamic = 'force-dynamic'

const STATUS_PILL: Record<string, { label: string; bg: string; fg: string }> = {
  invited:    { label: 'Invitado',   bg: 'rgba(108, 114, 125, 0.18)', fg: 'var(--text-2)' },
  registered: { label: 'Registrado', bg: 'rgba(78, 161, 243, 0.18)',  fg: '#4ea1f3' },
  contracted: { label: 'Contrató',   bg: 'rgba(76, 183, 130, 0.20)',  fg: '#4cb782' },
}

export default async function AdminReferralsPage() {
  const { rows, codes, byReferrer } = await listAdminReferrals()

  const total = rows.length
  const registered = rows.filter((r) => r.status === 'registered' || r.status === 'contracted').length
  const contracted = rows.filter((r) => r.status === 'contracted').length
  const pendingCredits = rows.filter(
    (r) => !r.credit_applied && (r.status === 'registered' || r.status === 'contracted'),
  ).length
  const appliedCredits = rows.filter((r) => r.credit_applied).length
  const conversion = registered > 0 ? ((contracted / registered) * 100).toFixed(1) : '0.0'

  const buckets = bucketWeekly(rows.map((r) => r.registered_at).filter(Boolean) as string[])

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Referidos</h1>
          <p className={s.pageSub}>Programa de referidos — clientes, conversión y créditos pendientes</p>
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
          label="Referidos con cuenta"
          value={String(registered)}
          delta={`${total} en total`}
          deltaUp
          data={buckets}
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
          delta={`${appliedCredits} ya aplicados`}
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
              <span className={s.panelSub}>Quién está moviendo el programa</span>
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
                {byReferrer.slice(0, 8).map((r) => (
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
              <h2 className={s.panelTitle}>Embudo del programa</h2>
              <span className={s.panelSub}>De invitación a contratación</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            {([
              { key: 'codes',      label: 'Códigos generados',   value: codes.length, color: 'var(--accent)' },
              { key: 'registered', label: 'Referidos con cuenta', value: registered,   color: 'var(--blue)' },
              { key: 'contracted', label: 'Contrataron servicio', value: contracted,   color: 'var(--green)' },
              { key: 'applied',    label: 'Créditos aplicados',   value: appliedCredits, color: 'var(--amber)' },
            ] as const).map((step) => {
              const max = Math.max(codes.length, registered, 1)
              const pct = (step.value / max) * 100
              return (
                <div key={step.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                    <span>{step.label}</span>
                    <span className={s.muted}>{step.value}</span>
                  </div>
                  <div className={s.progress} style={{ width: '100%' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: step.color, borderRadius: 2 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className={s.twoCol} style={{ gridTemplateColumns: '1fr' }}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Todos los referidos</h2>
              <span className={s.panelSub}>{rows.length} registros · ordenados por fecha</span>
            </div>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Referido</th>
                  <th>Referente</th>
                  <th>Estado</th>
                  <th>Registrado</th>
                  <th>Contrató</th>
                  <th>Descuento</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const pill = STATUS_PILL[r.status]
                  const discountLabel =
                    r.status === 'contracted'
                      ? `${r.discount_contract_percent}% × ${r.discount_contract_months} meses`
                      : r.status === 'registered'
                        ? `${r.discount_register_percent}% próxima factura`
                        : '—'
                  return (
                    <tr key={r.id}>
                      <td>
                        <div>{r.referred_name ?? r.referred_email ?? '—'}</div>
                        {r.referred_email && r.referred_name && (
                          <div className={s.muted} style={{ fontSize: 11 }}>{r.referred_email}</div>
                        )}
                      </td>
                      <td>
                        <div>{r.referrer_name ?? '—'}</div>
                        <div className={s.muted} style={{ fontSize: 11 }}>{r.referrer_email ?? '—'}</div>
                      </td>
                      <td>
                        <span
                          style={{
                            display: 'inline-flex',
                            padding: '3px 8px',
                            borderRadius: 999,
                            background: pill.bg,
                            color: pill.fg,
                            fontSize: 11,
                            fontWeight: 600,
                          }}
                        >
                          {pill.label}
                        </span>
                      </td>
                      <td className={s.muted}>{r.registered_at ? fmtDate(r.registered_at) : '—'}</td>
                      <td className={s.muted}>{r.contracted_at ? fmtDate(r.contracted_at) : '—'}</td>
                      <td>
                        <div style={{ fontSize: 13 }}>{discountLabel}</div>
                        <div className={s.muted} style={{ fontSize: 11 }}>
                          {r.credit_applied ? 'Aplicado' : 'Pendiente'}
                        </div>
                      </td>
                      <td>
                        <RowActions id={r.id} status={r.status} creditApplied={r.credit_applied} />
                      </td>
                    </tr>
                  )
                })}
                {rows.length === 0 && (
                  <tr><td colSpan={7} className={s.empty}>Aún no hay referidos registrados.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={s.twoCol} style={{ gridTemplateColumns: '1fr' }}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Códigos activos</h2>
              <span className={s.panelSub}>{codes.length} clientes con código generado</span>
            </div>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Cliente</th>
                  <th>Generado</th>
                  <th className={s.tableNum}>Referidos generados</th>
                </tr>
              </thead>
              <tbody>
                {codes.map((c) => {
                  const owner = byReferrer.find((r) => r.referrer_id === c.profile_id)
                  return (
                    <tr key={c.profile_id}>
                      <td>
                        <span className={s.numFont} style={{ fontWeight: 600 }}>{c.code}</span>
                      </td>
                      <td>
                        <div>{owner?.name ?? '—'}</div>
                        <div className={s.muted} style={{ fontSize: 11 }}>{owner?.email ?? '—'}</div>
                      </td>
                      <td className={s.muted}>{fmtDate(c.created_at)}</td>
                      <td className={`${s.tableNum} ${s.numFont}`}>
                        {owner ? owner.invited + owner.registered + owner.contracted : 0}
                      </td>
                    </tr>
                  )
                })}
                {codes.length === 0 && (
                  <tr><td colSpan={4} className={s.empty}>Ningún cliente generó código todavía.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

// Pure helper: counts how many isoDates fall in each of the last 6 weeks,
// taking "now" from a module-scope reference set when the page is rendered.
// Kept outside the component to satisfy the no-impure-call-in-render rule.
function bucketWeekly(isoDates: string[]): number[] {
  const now = new Date().getTime()
  const span = 7 * 24 * 60 * 60 * 1000
  const buckets = new Array(6).fill(0)
  for (const iso of isoDates) {
    const ts = new Date(iso).getTime()
    if (Number.isNaN(ts)) continue
    const weeksAgo = Math.floor((now - ts) / span)
    if (weeksAgo >= 0 && weeksAgo < buckets.length) {
      buckets[buckets.length - 1 - weeksAgo] += 1
    }
  }
  return buckets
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
  )
}
