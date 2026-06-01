import s from '../portal-hub.module.css';
import { getCurrentClient, getCurrentInvoices } from '../_lib/current-client';
import { fmtDate, fmtMoney } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';

export default function PortalBillingPage() {
  const client = getCurrentClient();
  const invoices = getCurrentInvoices();
  const pending = invoices.filter((i) => i.status === 'sent' || i.status === 'overdue');
  const paid    = invoices.filter((i) => i.status === 'paid');
  const totalPaid = paid.reduce((a, i) => a + i.amount, 0);
  const totalPending = pending.reduce((a, i) => a + i.amount, 0);

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Facturación</h1>
            <p className={s.pageSub}>
              {invoices.length} facturas · {paid.length} pagadas · {pending.length} pendientes
            </p>
          </div>
          <div className={s.pageHeadActions}>
            <button className={s.btn}>Descargar todas</button>
            <button className={`${s.btn} ${s.btnPrimary}`}>Métodos de pago</button>
          </div>
        </header>
      </Reveal>

      <section className={s.kpiGrid}>
        {[
          { label: 'Total pagado', value: fmtMoney(totalPaid), meta: `${paid.length} facturas` },
          { label: 'Pendiente', value: fmtMoney(totalPending), meta: `${pending.length} sin pagar` },
          { label: 'Próximo vencimiento', value: pending[0] ? fmtDate(pending[0].dueAt) : '—', meta: pending[0]?.number ?? 'Sin pendientes' },
          { label: 'Promedio mensual', value: fmtMoney(client.mrr), meta: 'Suscripción base' },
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
                <div className={s.invoiceCard}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span className={s.invoiceCardNum}>{i.number}</span>
                    <StatusPill status={i.status} />
                  </div>
                  <span className={s.invoiceCardAmount}>{fmtMoney(i.amount, i.currency)}</span>
                  <span className={s.invoiceCardConcept}>{i.concept}</span>
                  <div className={s.invoiceCardFoot}>
                    <span className={s.muted} style={{ fontSize: 11 }}>Vence {fmtDate(i.dueAt)}</span>
                    <button className={`${s.btn} ${s.btnPrimary}`}>Pagar ahora</button>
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
            <div style={{ display: 'flex', gap: 6 }}>
              <button className={`${s.filterChip} ${s.filterChipActive}`}>Todas</button>
              <button className={s.filterChip}>Pagadas</button>
              <button className={s.filterChip}>Pendientes</button>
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
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td>{inv.number}</td>
                    <td className={s.muted}>{inv.concept}</td>
                    <td className={s.muted}>{fmtDate(inv.issuedAt)}</td>
                    <td className={s.muted}>{fmtDate(inv.dueAt)}</td>
                    <td><StatusPill status={inv.status} /></td>
                    <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(inv.amount, inv.currency)}</td>
                    <td className={s.tableNum}>
                      <button className={s.btnGhost} style={{ padding: '2px 6px', fontSize: 12 }}>PDF</button>
                    </td>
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
