import Link from 'next/link';
import s from '../admin-hub.module.css';
import { invoices, clients } from '../_lib/mock-data';
import { fmtMoney, fmtDate } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';

const FILTERS = [
  { key: 'all',     label: 'Todas' },
  { key: 'draft',   label: 'Borrador' },
  { key: 'sent',    label: 'Enviadas' },
  { key: 'paid',    label: 'Pagadas' },
  { key: 'overdue', label: 'Vencidas' },
  { key: 'void',    label: 'Anuladas' },
];

type SP = { status?: string; client?: string };

export default async function BillingPage({ searchParams }: { searchParams: Promise<SP> }) {
  const params = await searchParams;
  const status = params.status ?? 'all';
  const clientId = params.client;

  let filtered = invoices;
  if (clientId) filtered = filtered.filter((i) => i.clientId === clientId);
  if (status !== 'all') filtered = filtered.filter((i) => i.status === status);

  const baseList = clientId ? invoices.filter((i) => i.clientId === clientId) : invoices;
  const counts: Record<string, number> = {
    all: baseList.length,
    ...Object.fromEntries(FILTERS.slice(1).map((f) => [f.key, baseList.filter((i) => i.status === f.key).length])),
  };

  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((a,i)=>a+i.amount,0);
  const totalOutstanding = invoices.filter(i => i.status === 'sent' || i.status === 'overdue').reduce((a,i)=>a+i.amount,0);
  const totalOverdue = invoices.filter(i => i.status === 'overdue').reduce((a,i)=>a+i.amount,0);
  const totalDraft = invoices.filter(i => i.status === 'draft').reduce((a,i)=>a+i.amount,0);

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Facturación</h1>
          <p className={s.pageSub}>{invoices.length} facturas registradas · todas en USD</p>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Exportar mes</button>
          <button className={`${s.btn} ${s.btnPrimary}`}>+ Nueva factura</button>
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
        {FILTERS.map((f) => {
          const href = f.key === 'all'
            ? (clientId ? `/admin-hub/billing?client=${clientId}` : '/admin-hub/billing')
            : (clientId ? `/admin-hub/billing?client=${clientId}&status=${f.key}` : `/admin-hub/billing?status=${f.key}`);
          return (
            <Link
              key={f.key}
              href={href}
              className={`${s.filterChip} ${status === f.key ? s.filterChipActive : ''}`}
            >
              {f.label}
              <span className={s.filterCount}>{counts[f.key] ?? 0}</span>
            </Link>
          );
        })}
        <span className={s.filterSpacer} />
        {clientId && (
          <Link href="/admin-hub/billing" className={s.btn}>Limpiar filtro</Link>
        )}
        <button className={s.btn}>Ordenar: emisión ↓</button>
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
            {filtered.map((i) => {
              const client = clients.find((c) => c.id === i.clientId);
              return (
                <tr key={i.id}>
                  <td>{i.number}</td>
                  <td>
                    <Link href={`/admin-hub/clients/${i.clientId}`} className={s.linkText}>
                      {client?.name ?? '—'}
                    </Link>
                  </td>
                  <td className={s.muted} style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {i.concept}
                  </td>
                  <td><StatusPill status={i.status} /></td>
                  <td className={s.muted}>{fmtDate(i.issuedAt)}</td>
                  <td className={s.muted}>{fmtDate(i.dueAt)}</td>
                  <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(i.amount, i.currency)}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className={s.empty}>Sin facturas para este filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
