import Link from 'next/link';
import s from '../admin-hub.module.css';
import { notifications, clients } from '../_lib/mock-data';
import { fmtDate, fmtRelative } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Composer } from './Composer';

export default function NotificationsPage() {
  const sent      = notifications.filter((n) => n.status === 'sent').length;
  const scheduled = notifications.filter((n) => n.status === 'scheduled').length;
  const drafts    = notifications.filter((n) => n.status === 'draft').length;
  const failed    = notifications.filter((n) => n.status === 'failed').length;

  const history = [...notifications].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Notificaciones</h1>
          <p className={s.pageSub}>
            Mensajes hacia el portal de clientes · {sent} enviadas · {scheduled} agendadas · {drafts} borradores
          </p>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Plantillas</button>
        </div>
      </header>

      <section style={{ marginBottom: 24 }}>
        <Composer clients={clients} />
      </section>

      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Historial</h2>
            <span className={s.panelSub}>
              {notifications.length} totales · {failed} con error
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className={s.filterChip}>Todas</button>
            <button className={s.filterChip}>Enviadas</button>
            <button className={s.filterChip}>Agendadas</button>
            <button className={s.filterChip}>Errores</button>
          </div>
        </div>
        <div className={s.panelBody}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Notificación</th>
                <th>Destinatario</th>
                <th>Canal</th>
                <th>Estado</th>
                <th>Creada</th>
                <th className={s.tableNum}>Apertura</th>
              </tr>
            </thead>
            <tbody>
              {history.map((n) => {
                const client = n.clientId ? clients.find(c => c.id === n.clientId) : null;
                return (
                  <tr key={n.id}>
                    <td>
                      {n.title}
                      <div style={{
                        fontSize: 11, color: 'var(--text-3)', marginTop: 2,
                        maxWidth: 360, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {n.body}
                      </div>
                    </td>
                    <td>
                      {n.audience === 'all'
                        ? <span className={s.tag}>Todos</span>
                        : client
                          ? <Link href={`/admin-hub/clients/${client.id}`} className={s.linkText}>{client.name}</Link>
                          : <span className={s.muted}>—</span>}
                    </td>
                    <td className={s.muted}>{n.channel === 'in_app' ? 'In-app' : 'Email'}</td>
                    <td><StatusPill status={n.status} /></td>
                    <td className={s.muted}>{fmtRelative(n.createdAt)}</td>
                    <td className={`${s.tableNum} ${s.numFont}`}>
                      {n.openRate !== undefined
                        ? `${Math.round(n.openRate * 100)}%`
                        : n.status === 'scheduled'
                          ? <span className={s.muted}>{fmtDate(n.scheduledAt!)}</span>
                          : <span className={s.muted}>—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
