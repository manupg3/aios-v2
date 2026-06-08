import { headers } from 'next/headers'
import s from '../portal-hub.module.css'
import { Reveal } from '../_components/Reveal'
import { getMyReferralCode, getMyReferrals } from '@/lib/db/referrals'
import { fmtDate } from '../../admin-hub/_lib/format'
import { ReferralShare } from './ReferralShare'
import { ActivateButton } from './ActivateButton'

export const metadata = { title: 'Aios · Portal · Referidos' }

const STATUS_PILL: Record<string, { label: string; bg: string; fg: string }> = {
  invited:    { label: 'Invitado',    bg: 'rgba(108, 114, 125, 0.18)', fg: 'var(--text-2)' },
  registered: { label: 'Registrado',  bg: 'rgba(78, 161, 243, 0.18)',  fg: '#4ea1f3' },
  contracted: { label: 'Contrató',    bg: 'rgba(76, 183, 130, 0.20)',  fg: '#4cb782' },
}

export default async function ReferralsPage() {
  const code = await getMyReferralCode()

  if (!code) {
    return <ReferralsLanding />
  }

  const referrals = await getMyReferrals()

  const h = await headers()
  const host = h.get('host') ?? 'app.aioshq.cloud'
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https')
  const fallbackUrl = `${proto}://${host}/signup?ref=${code.code}`

  const registered = referrals.filter((r) => r.status === 'registered' || r.status === 'contracted')
  const contracted = referrals.filter((r) => r.status === 'contracted')
  const pendingRegisterCredits = referrals.filter(
    (r) => (r.status === 'registered' || r.status === 'contracted') && !r.credit_applied,
  ).length
  const pendingContractCredits = referrals.filter(
    (r) => r.status === 'contracted' && !r.credit_applied,
  ).length

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Referidos</h1>
            <p className={s.pageSub}>Compartí Aios y sumá descuentos en tus próximas facturas.</p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <section className={s.heroCard} style={{ display: 'block' }}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)' }} />
              Programa de referidos
            </span>
            <h2 className={s.heroTitle}>Invitá clientes y bajá tu factura</h2>
            <p className={s.heroSub}>
              Cada referido que se registra te da un <strong>10% de descuento</strong> en tu próxima factura.
              Si además contrata cualquier servicio, el descuento sube a un <strong>50% por 2 meses</strong>.
            </p>
            <div style={{ marginTop: 18 }}>
              <ReferralShare code={code.code} fallbackUrl={fallbackUrl} />
            </div>
          </div>
        </section>
      </Reveal>

      <section className={s.kpiGrid} style={{ marginTop: 24 }}>
        {[
          { label: 'Invitados con cuenta', value: String(registered.length), meta: 'Se registraron con tu link' },
          { label: 'Contrataron servicios', value: String(contracted.length), meta: 'Pasaron a clientes activos' },
          { label: 'Créditos 10% pendientes', value: String(pendingRegisterCredits), meta: 'Se aplican en tu próxima factura' },
          { label: 'Créditos 50% × 2 meses', value: String(pendingContractCredits), meta: 'Por contrataciones nuevas' },
        ].map((k, i) => (
          <Reveal key={k.label} variant="fadeUp" delay={(i + 2) as 1 | 2 | 3 | 4}>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{k.label}</span>
              <span className={s.kpiValue}>{k.value}</span>
              <span className={s.kpiMeta}>{k.meta}</span>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal variant="fadeUp" delay={5}>
        <div style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 15, margin: '0 0 14px', fontWeight: 600 }}>Cómo funciona</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {[
              {
                step: '1',
                title: 'Compartís tu link',
                body: 'Pasale el link único a colegas, equipos o clientes que podrían sumarse a Aios.',
              },
              {
                step: '2',
                title: 'Se registran',
                body: 'Cuando crean su cuenta con tu link, sumás un crédito del 10% para tu próxima factura.',
              },
              {
                step: '3',
                title: 'Contratan un servicio',
                body: 'Si además contratan un proyecto o suscripción, el crédito sube a 50% durante 2 meses.',
              },
            ].map((step) => (
              <div
                key={step.step}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: 16,
                  display: 'grid',
                  gridTemplateColumns: '28px 1fr',
                  gap: 12,
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-2)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {step.step}
                </span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                    {step.title}
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.55 }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={6}>
        <div className={s.panel} style={{ marginTop: 24 }}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Tus referidos</h2>
              <span className={s.panelSub}>
                {referrals.length === 0 ? 'Todavía no invitaste a nadie' : `${referrals.length} en total`}
              </span>
            </div>
          </div>
          <div className={s.panelBody}>
            {referrals.length === 0 ? (
              <div
                style={{
                  padding: '32px 16px',
                  textAlign: 'center',
                  color: 'var(--text-3)',
                  fontSize: 13,
                }}
              >
                Cuando alguien se registre con tu link, lo vas a ver acá con su estado y el crédito asociado.
              </div>
            ) : (
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Contacto</th>
                    <th>Estado</th>
                    <th>Registrado</th>
                    <th>Contrató</th>
                    <th>Crédito</th>
                  </tr>
                </thead>
                <tbody>
                  {referrals.map((r) => {
                    const pill = STATUS_PILL[r.status]
                    const credit =
                      r.status === 'contracted'
                        ? `${r.discount_contract_percent}% × ${r.discount_contract_months} meses`
                        : r.status === 'registered'
                          ? `${r.discount_register_percent}% próxima factura`
                          : '—'
                    const creditMeta = r.credit_applied ? 'Aplicado' : 'Pendiente'
                    return (
                      <tr key={r.id}>
                        <td>{r.referred_email ?? '—'}</td>
                        <td>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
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
                        <td className={s.muted}>
                          {r.registered_at ? fmtDate(r.registered_at) : '—'}
                        </td>
                        <td className={s.muted}>
                          {r.contracted_at ? fmtDate(r.contracted_at) : '—'}
                        </td>
                        <td>
                          <div style={{ fontSize: 13, color: 'var(--text)' }}>{credit}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{creditMeta}</div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </Reveal>
    </>
  )
}

function ReferralsLanding() {
  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Referidos</h1>
            <p className={s.pageSub}>Activá tu programa de referidos y empezá a sumar descuentos.</p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <section className={s.heroCard} style={{ display: 'block' }}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--amber)' }} />
              Sin activar
            </span>
            <h2 className={s.heroTitle}>Invitá clientes y bajá tu factura</h2>
            <p className={s.heroSub}>
              Cuando actives el programa generamos tu link único de referidos. Cada persona que se registra con tu link
              te da un <strong>10% de descuento</strong> en la próxima factura. Si esa persona contrata cualquier
              servicio, el descuento sube a un <strong>50% por 2 meses</strong>.
            </p>
            <div style={{ marginTop: 18 }}>
              <ActivateButton />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal variant="fadeUp" delay={2}>
        <div style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 15, margin: '0 0 14px', fontWeight: 600 }}>Cómo funciona</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {[
              {
                step: '1',
                title: 'Activás el programa',
                body: 'Tocás “Activar referidos” y generamos un link único asociado a tu cuenta.',
              },
              {
                step: '2',
                title: 'Compartís tu link',
                body: 'Lo pasás a colegas, equipos o clientes que podrían sumarse a Aios. Cuando se registran, sumás un crédito del 10%.',
              },
              {
                step: '3',
                title: 'Contratan un servicio',
                body: 'Si además contratan un proyecto o suscripción, el crédito sube a 50% durante 2 meses.',
              },
            ].map((step) => (
              <div
                key={step.step}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: 16,
                  display: 'grid',
                  gridTemplateColumns: '28px 1fr',
                  gap: 12,
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-2)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {step.step}
                </span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                    {step.title}
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.55 }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={3}>
        <div style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 15, margin: '0 0 14px', fontWeight: 600 }}>Preguntas frecuentes</h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {[
              {
                q: '¿Quién puede usar mi link?',
                a: 'Cualquier persona que no tenga cuenta en Aios. Si ya es cliente, el referido no se contabiliza.',
              },
              {
                q: '¿Cuándo se aplican los créditos?',
                a: 'Los descuentos se aplican sobre tus próximas facturas. El equipo de Aios los acredita una vez que verifica el registro o la contratación.',
              },
              {
                q: '¿Hay un tope de referidos?',
                a: 'No. Podés referir todas las cuentas que quieras y cada una suma su propio crédito.',
              },
            ].map((item) => (
              <div
                key={item.q}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '12px 14px',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                  {item.q}
                </div>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.55 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  )
}
