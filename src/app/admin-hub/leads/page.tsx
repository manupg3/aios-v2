import s from '../admin-hub.module.css';
import { listContactLeads } from '@/lib/db/admin-hub';
import { fmtDate } from '../_lib/format';

export const dynamic = 'force-dynamic';

export default async function LeadsPage() {
  const leads = await listContactLeads();

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Leads</h1>
          <p className={s.pageSub}>
            Contactos reales capturados desde formularios públicos · {leads.length} en bandeja
          </p>
        </div>
      </header>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Lead</th>
              <th>Empresa · rol</th>
              <th>Presupuesto</th>
              <th>Mensaje</th>
              <th>Fuente</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{lead.name}</div>
                  <a href={`mailto:${lead.email}`} className={s.tableRowLink} style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                    {lead.email}
                  </a>
                </td>
                <td>
                  <div>{lead.company ?? '—'}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{lead.role ?? '—'}</div>
                </td>
                <td>{lead.budget ?? '—'}</td>
                <td style={{ maxWidth: 420 }}>
                  <p style={{ margin: 0, color: 'var(--text-2)', lineHeight: 1.45 }}>{lead.message}</p>
                </td>
                <td><span className={s.tag}>{lead.source}</span></td>
                <td className={s.muted}>{fmtDate(lead.created_at)}</td>
              </tr>
            ))}
            {leads.length === 0 && (
              <tr><td colSpan={6} className={s.empty}>Todavía no hay leads de contacto.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
