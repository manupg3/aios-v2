import Link from 'next/link';
import s from '../portal-hub.module.css';
import { getMyInvoices } from '@/lib/db/portal';
import { fmtDate, fmtMoney } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';

type BillingTab = 'billing' | 'payment-methods';

export default async function PortalBillingPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string; invoice?: string }>;
}) {
  const params = await searchParams;
  const activeTab: BillingTab = params?.tab === 'payment-methods' ? 'payment-methods' : 'billing';
  const selectedInvoiceId = params?.invoice ?? null;
  const invoices = await getMyInvoices();
  const pending = invoices.filter((i) => i.status === 'sent' || i.status === 'overdue');
  const paid = invoices.filter((i) => i.status === 'paid');
  const totalPaid = paid.reduce((a, i) => a + Number(i.amount), 0);
  const totalPending = pending.reduce((a, i) => a + Number(i.amount), 0);

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Facturación</h1>
            <p className={s.pageSub}>
              {invoices.length === 0
                ? 'Sin facturas todavía'
                : `${invoices.length} facturas · ${paid.length} pagadas · ${pending.length} pendientes`}
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div className={s.segmentTabs} role="tablist" aria-label="Facturación">
          <Link
            href="/billing"
            className={`${s.segmentTab} ${activeTab === 'billing' ? s.segmentTabActive : ''}`}
            role="tab"
            aria-selected={activeTab === 'billing'}
          >
            Facturación
          </Link>
          <Link
            href="/billing?tab=payment-methods"
            className={`${s.segmentTab} ${activeTab === 'payment-methods' ? s.segmentTabActive : ''}`}
            role="tab"
            aria-selected={activeTab === 'payment-methods'}
          >
            Medios de pago
          </Link>
        </div>
      </Reveal>

      {activeTab === 'payment-methods' ? (
        <PaymentMethodsTab />
      ) : invoices.length === 0 ? (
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
              Sin facturas todavía
            </div>
            <p style={{ fontSize: 13, maxWidth: 460, margin: '0 auto' }}>
              Cuando emitamos una factura a tu nombre, va a aparecer acá con el detalle y la opción de pago.
            </p>
          </div>
        </Reveal>
      ) : (
        <>
          <section className={s.kpiGrid}>
            {[
              { label: 'Total pagado', value: fmtMoney(totalPaid), meta: `${paid.length} facturas` },
              { label: 'Pendiente', value: fmtMoney(totalPending), meta: `${pending.length} sin pagar` },
              {
                label: 'Próximo vencimiento',
                value: pending[0] ? fmtDate(pending[0].due_at) : '—',
                meta: pending[0]?.number ?? 'Sin pendientes',
              },
              {
                label: 'Última pagada',
                value: paid[0] ? fmtMoney(Number(paid[0].amount)) : '—',
                meta: paid[0]?.paid_at ? fmtDate(paid[0].paid_at) : 'Aún sin pagos',
              },
            ].map((k, i) => (
              <Reveal key={k.label} variant="fadeUp" delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className={s.kpiCard}>
                  <span className={s.kpiLabel}>{k.label}</span>
                  <span className={s.kpiValue}>{k.value}</span>
                  <span className={s.kpiMeta}>{k.meta}</span>
                </div>
              </Reveal>
            ))}
          </section>

          {pending.length > 0 && (
            <Reveal variant="fadeUp" delay={5}>
              <div style={{ marginBottom: 8 }}>
                <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 10px' }}>Por pagar</h2>
              </div>
              <div className={s.invoiceCardRow}>
                {pending.map((i, idx) => (
                  <Reveal key={i.id} variant="scaleIn" delay={(6 + Math.min(idx, 2)) as 6 | 7 | 8}>
                    <div className={`${s.invoiceCard} ${selectedInvoiceId === i.id ? s.invoiceCardActive : ''}`}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span className={s.invoiceCardNum}>{i.number}</span>
                        <StatusPill status={i.status} />
                      </div>
                      <span className={s.invoiceCardAmount}>{fmtMoney(Number(i.amount), i.currency)}</span>
                      <span className={s.invoiceCardConcept}>{i.concept}</span>
                      <div className={s.invoiceCardFoot}>
                        <span className={s.muted} style={{ fontSize: 11 }}>Vence {fmtDate(i.due_at)}</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal variant="fadeUp" delay={6}>
            <div className={s.panel}>
              <div className={s.panelHead}>
                <div>
                  <h2 className={s.panelTitle}>Historial completo</h2>
                  <span className={s.panelSub}>Todas tus facturas</span>
                </div>
              </div>
              <div className={s.panelBody}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>Factura</th>
                      <th>Concepto</th>
                      <th>Emisión</th>
                      <th>Vencimiento</th>
                      <th>Estado</th>
                      <th className={s.tableNum}>Monto</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((inv) => (
                      <tr key={inv.id} className={selectedInvoiceId === inv.id ? s.tableRowActive : undefined}>
                        <td>{inv.number}</td>
                        <td className={s.muted}>{inv.concept}</td>
                        <td className={s.muted}>{fmtDate(inv.issued_at)}</td>
                        <td className={s.muted}>{fmtDate(inv.due_at)}</td>
                        <td><StatusPill status={inv.status} /></td>
                        <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(Number(inv.amount), inv.currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </>
      )}
    </>
  );
}

function PaymentMethodsTab() {
  const methods = [
    {
      id: 'mercado-pago',
      name: 'Mercado Pago',
      meta: 'Tarjetas locales, dinero en cuenta y pagos en Argentina.',
      status: 'Disponible',
      accent: '#00a6ff',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 11c1.5-1.5 3-1.5 4.5 0l1 1c1.5 1.5 3 1.5 4.5 0" />
          <path d="M3 9.5C5.5 5 18.5 5 21 9.5" />
          <path d="M5 14c2.5 4 11.5 4 14 0" />
        </svg>
      ),
    },
    {
      id: 'stripe',
      name: 'Stripe',
      meta: 'Tarjetas internacionales, suscripciones y pagos en USD.',
      status: 'Disponible',
      accent: '#635bff',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18" />
          <path d="M7 15h4" />
        </svg>
      ),
    },
  ];

  return (
    <Reveal variant="fadeUp" delay={2}>
      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Medios de pago</h2>
            <span className={s.panelSub}>Elegí qué procesadores querés usar para tus pagos</span>
          </div>
        </div>
        <div className={s.paymentMethodGrid}>
          {methods.map((method) => (
            <label key={method.id} className={s.paymentMethodCard}>
              <input type="checkbox" name="payment-method" value={method.id} defaultChecked />
              <span className={s.paymentMethodIcon} style={{ background: method.accent }}>
                {method.icon}
              </span>
              <span className={s.paymentMethodBody}>
                <span className={s.paymentMethodName}>{method.name}</span>
                <span className={s.paymentMethodMeta}>{method.meta}</span>
              </span>
              <span className={s.paymentMethodStatus}>{method.status}</span>
            </label>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
