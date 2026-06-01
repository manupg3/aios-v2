import Link from 'next/link';
import s from '../portal-hub.module.css';
import { getCurrentClient } from '../_lib/current-client';
import { getCatalogItem } from '../_lib/catalog';
import { fmtDate, fmtMoney, SERVICE_LABEL } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';

export default function SubscriptionsPage() {
  const client = getCurrentClient();
  const monthlyServices = client.servicesContracted
    .map((u) => getCatalogItem(u))
    .filter((c): c is NonNullable<typeof c> => !!c && c.cycle === 'monthly');
  const monthlyTotal = monthlyServices.reduce((a, c) => a + c.startingPrice, 0);

  const nextChargeDate = '2026-06-14';
  const planName = monthlyServices.length > 1 ? 'Plan Growth' : 'Plan Essentials';

  const billingHistory = [
    { period: 'Mayo 2026', amount: client.mrr, status: 'paid', date: '2026-05-14' },
    { period: 'Abril 2026', amount: client.mrr, status: 'paid', date: '2026-04-14' },
    { period: 'Marzo 2026', amount: client.mrr, status: 'paid', date: '2026-03-14' },
    { period: 'Febrero 2026', amount: client.mrr - 800, status: 'paid', date: '2026-02-14' },
  ];

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Suscripciones</h1>
            <p className={s.pageSub}>Gestioná tu plan y servicios recurrentes</p>
          </div>
          <div className={s.pageHeadActions}>
            <button className={s.btn}>Cancelar suscripción</button>
            <button className={`${s.btn} ${s.btnPrimary}`}>Cambiar plan</button>
          </div>
        </header>
      </Reveal>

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
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    <span>
                      <strong style={{ color: 'var(--text)' }}>{cat.title}</strong>
                      <span className={s.muted}> · {cat.tagline}</span>
                    </span>
                  </li>
                ))}
                <li className={s.planBenefit}>
                  <span className={s.planBenefitCheck}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  <span>Soporte prioritario por Slack</span>
                </li>
                <li className={s.planBenefit}>
                  <span className={s.planBenefitCheck}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  <span>Reunión semanal de seguimiento</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className={s.planAside}>
          <Reveal variant="fadeUp" delay={2}>
            <div className={s.planSideCard}>
              <div className={s.planSideLabel}>Próximo cargo</div>
              <div className={s.planSideValue}>{fmtMoney(monthlyTotal)}</div>
              <div className={s.planSideMeta}>El {fmtDate(nextChargeDate)} · Visa terminada en •• 4521</div>
            </div>
          </Reveal>
          <Reveal variant="fadeUp" delay={3}>
            <div className={s.planSideCard}>
              <div className={s.planSideLabel}>Renovación</div>
              <div className={s.planSideValue}>
                {client.nextRenewal ? fmtDate(client.nextRenewal) : '—'}
              </div>
              <div className={s.planSideMeta}>Se renueva automáticamente</div>
            </div>
          </Reveal>
          <Reveal variant="fadeUp" delay={4}>
            <div className={s.planSideCard}>
              <div className={s.planSideLabel}>Cliente desde</div>
              <div className={s.planSideValue}>{fmtDate(client.startedAt)}</div>
              <div className={s.planSideMeta}>15 meses con Aios</div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal variant="fadeUp" delay={5}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Historial de facturación</h2>
              <span className={s.panelSub}>Últimos 4 meses</span>
            </div>
            <Link href="/portal-hub/billing" className={s.btnGhost} style={{ fontSize: 12 }}>Ver todas →</Link>
          </div>
          <div className={s.panelBody}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Período</th>
                  <th>Fecha de cargo</th>
                  <th>Método</th>
                  <th>Estado</th>
                  <th className={s.tableNum}>Monto</th>
                </tr>
              </thead>
              <tbody>
                {billingHistory.map((b) => (
                  <tr key={b.period}>
                    <td>{b.period}</td>
                    <td className={s.muted}>{fmtDate(b.date)}</td>
                    <td className={s.muted}>Visa •• 4521</td>
                    <td><StatusPill status={b.status} /></td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(b.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </>
  );
}
