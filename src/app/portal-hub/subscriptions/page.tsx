import Link from 'next/link';
import s from '../portal-hub.module.css';
import { getMyProfile, getMySubscriptions, getMyInvoices } from '@/lib/db/portal';
import { getCatalogItem } from '../_lib/catalog';
import { fmtDate, fmtMoney } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';

export default async function SubscriptionsPage() {
  const [profile, subscriptions, invoices] = await Promise.all([
    getMyProfile(),
    getMySubscriptions(),
    getMyInvoices(),
  ]);

  const activeSubs = subscriptions.filter((sub) => sub.status === 'active');
  const monthlyServices = activeSubs
    .map((sub) => getCatalogItem(sub.unit))
    .filter(
      (c): c is NonNullable<typeof c> =>
        !!c && c.kind === 'subscription' && c.monthlyPrice !== null,
    );
  const monthlyTotal = monthlyServices.reduce((a, c) => a + (c.monthlyPrice ?? 0), 0);

  const planName =
    monthlyServices.length === 0
      ? 'Sin plan activo'
      : monthlyServices.length > 1
        ? 'Plan Growth'
        : 'Plan Essentials';

  const billingHistory = invoices
    .filter((i) => i.status === 'paid')
    .slice(0, 4)
    .map((i) => ({
      id: i.id,
      period: i.concept,
      amount: Number(i.amount),
      date: i.paid_at ?? i.issued_at,
    }));

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Suscripciones</h1>
            <p className={s.pageSub}>Gestioná tu plan y servicios recurrentes</p>
          </div>
          {monthlyServices.length > 0 && (
            <div className={s.pageHeadActions}>
              <Link href="/catalog" className={`${s.btn} ${s.btnPrimary}`}>Cambiar plan</Link>
            </div>
          )}
        </header>
      </Reveal>

      {monthlyServices.length === 0 ? (
        <Reveal variant="fadeUp" delay={1}>
          <div
            style={{
              border: '1px dashed var(--border)',
              borderRadius: 12,
              padding: '40px 20px',
              textAlign: 'center',
              color: 'var(--text-3)',
              background: 'var(--surface)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>
              Sin suscripciones activas
            </div>
            <p style={{ fontSize: 13, maxWidth: 460, margin: '0 auto 16px' }}>
              Cuando tengas servicios mensuales con Aios, los vas a ver acá junto a tu plan y el próximo cargo.
            </p>
            <Link href="/catalog" className={`${s.btn} ${s.btnPrimary}`}>
              Ver planes disponibles
            </Link>
          </div>
        </Reveal>
      ) : (
        <div className={s.planSplit}>
          <Reveal variant="scaleIn" delay={1}>
            <div className={s.planCard}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <span className={s.planEyebrow}>Plan actual</span>
                <h2 className={s.planName}>{planName}</h2>
                <div>
                  <span className={s.planPrice}>{fmtMoney(monthlyTotal)}</span>
                  <span className={s.planCycle}>/ mes</span>
                </div>
                <ul className={s.planBenefits}>
                  {monthlyServices.map((cat) => (
                    <li key={cat.unit} className={s.planBenefit}>
                      <span className={s.planBenefitCheck}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>
                        <strong style={{ color: 'var(--text)' }}>{cat.title}</strong>
                        <span className={s.muted}> · {cat.tagline}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <div className={s.planAside}>
            <Reveal variant="fadeUp" delay={2}>
              <div className={s.planSideCard}>
                <div className={s.planSideLabel}>Próximo cargo</div>
                <div className={s.planSideValue}>{fmtMoney(monthlyTotal)}</div>
                <div className={s.planSideMeta}>
                  {profile?.next_renewal ? `El ${fmtDate(profile.next_renewal)}` : 'Fecha por confirmar'}
                </div>
              </div>
            </Reveal>
            <Reveal variant="fadeUp" delay={3}>
              <div className={s.planSideCard}>
                <div className={s.planSideLabel}>Renovación</div>
                <div className={s.planSideValue}>
                  {profile?.next_renewal ? fmtDate(profile.next_renewal) : '—'}
                </div>
                <div className={s.planSideMeta}>Se renueva automáticamente</div>
              </div>
            </Reveal>
            <Reveal variant="fadeUp" delay={4}>
              <div className={s.planSideCard}>
                <div className={s.planSideLabel}>Cliente desde</div>
                <div className={s.planSideValue}>
                  {profile?.started_at ? fmtDate(profile.started_at) : '—'}
                </div>
                <div className={s.planSideMeta}>Cuenta activa</div>
              </div>
            </Reveal>
          </div>
        </div>
      )}

      {billingHistory.length > 0 && (
        <Reveal variant="fadeUp" delay={5}>
          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Historial de facturación</h2>
                <span className={s.panelSub}>Últimos pagos</span>
              </div>
              <Link href="/billing" className={s.btnGhost} style={{ fontSize: 12 }}>Ver todas →</Link>
            </div>
            <div className={s.panelBody}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Concepto</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                    <th className={s.tableNum}>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {billingHistory.map((b) => (
                    <tr key={b.id}>
                      <td>{b.period}</td>
                      <td className={s.muted}>{fmtDate(b.date)}</td>
                      <td><StatusPill status="paid" /></td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(b.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}
