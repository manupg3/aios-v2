import Link from 'next/link';
import s from '../admin-hub.module.css';
import { listAdminInvoices } from '@/lib/db/admin-hub';
import { profileDisplayName, type InvoiceStatus } from '@/lib/db/types';
import { fmtMoney, fmtDate } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';

export const dynamic = 'force-dynamic';

const FILTERS: Array<{ key: 'all' | InvoiceStatus; label: string }> = [
  { key: 'all', label: 'Todas' },
  { key: 'draft', label: 'Borrador' },
  { key: 'sent', label: 'Enviadas' },
  { key: 'paid', label: 'Pagadas' },
  { key: 'overdue', label: 'Vencidas' },
  { key: 'void', label: 'Anuladas' },
];

type SP = { status?: string; client?: string };

export default async function BillingPage({ searchParams }: { searchParams: Promise<SP> }) {
  const params = await searchParams;
  const status = params.status ?? 'all';
  const clientId = params.client;
  const invoices = await listAdminInvoices();

  let filtered = invoices;
  if (clientId) filtered = filtered.filter(({ profile }) => profile.id === clientId);
  if (status !== 'all') filtered = filtered.filter(({ invoice }) => invoice.status === status);

  const baseList = clientId ? invoices.filter(({ profile }) => profile.id === clientId) : invoices;
  const counts: Record<string, number> = {
    all: baseList.length,
    ...Object.fromEntries(FILTERS.slice(1).map((filter) => [
      filter.key,
      baseList.filter(({ invoice }) => invoice.status === filter.key).length,
    ])),
  };

  const totalPaid = invoices.filter(({ invoice }) => invoice.status === 'paid').reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const totalOutstanding = invoices
    .filter(({ invoice }) => invoice.status === 'sent' || invoice.status === 'overdue')
    .reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const totalOverdue = invoices.filter(({ invoice }) => invoice.status === 'overdue').reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const totalDraft = invoices.filter(({ invoice }) => invoice.status === 'draft').reduce((sum, { invoice }) => sum + invoice.amount, 0);

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Facturación</h1>
          <p className={s.pageSub}>{invoices.length} facturas reales registradas</p>
        </div>
        <div className={s.pageHeadActions}>
          {clientId && <Link href="/billing" className={s.btn}>Limpiar filtro</Link>}
        </div>
      </header>

      <section className={s.kpiGrid}>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Cobrado total</span>
          <span className={s.kpiValue}>{fmtMoney(totalPaid)}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>histórico</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Pendiente</span>
          <span className={s.kpiValue}>{fmtMoney(totalOutstanding)}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>{counts.sent ?? 0} enviadas</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Vencido</span>
          <span className={s.kpiValue} style={{ color: 'var(--pink)' }}>{fmtMoney(totalOverdue)}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaDown}`}>{counts.overdue ?? 0} facturas</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>En borrador</span>
          <span className={s.kpiValue}>{fmtMoney(totalDraft)}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>{counts.draft ?? 0} sin emitir</span>
        </div>
      </section>

      <div className={s.filterBar}>
        {FILTERS.map((filter) => {
          const href = filter.key === 'all'
            ? (clientId ? `/billing?client=${clientId}` : '/billing')
            : (clientId ? `/billing?client=${clientId}&status=${filter.key}` : `/billing?status=${filter.key}`);
          return (
            <Link
              key={filter.key}
              href={href}
              className={`${s.filterChip} ${status === filter.key ? s.filterChipActive : ''}`}
            >
              {filter.label}
              <span className={s.filterCount}>{counts[filter.key] ?? 0}</span>
            </Link>
          );
        })}
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Factura</th>
              <th>Cliente</th>
              <th>Concepto</th>
              <th>Estado</th>
              <th>Emisión</th>
              <th>Vencimiento</th>
              <th className={s.tableNum}>Monto</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ invoice, profile }) => (
              <tr key={invoice.id}>
                <td>{invoice.number}</td>
                <td>
                  <Link href={`/clients/${profile.id}`} className={s.linkText}>
                    {profileDisplayName(profile)}
                  </Link>
                </td>
                <td className={s.muted} style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {invoice.concept}
                </td>
                <td><StatusPill status={invoice.status} /></td>
                <td className={s.muted}>{fmtDate(invoice.issued_at)}</td>
                <td className={s.muted}>{fmtDate(invoice.due_at)}</td>
                <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(invoice.amount, invoice.currency)}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className={s.empty}>Sin facturas para este filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
