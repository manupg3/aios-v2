import s from '../admin-hub.module.css';
import { listAdminClients } from '@/lib/db/admin-hub';

export const dynamic = 'force-dynamic';

export default async function NotificationsPage() {
  const clients = await listAdminClients();
  const activeClients = clients.filter(({ profile }) => profile.account_status === 'active').length;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Notificaciones</h1>
          <p className={s.pageSub}>
            Bandeja preparada para mensajes reales · {activeClients} clientes activos disponibles
          </p>
        </div>
      </header>

      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Historial real</h2>
            <span className={s.panelSub}>No hay notificaciones registradas todavía.</span>
          </div>
        </div>
        <div className={s.empty}>
          Cuando exista una tabla real de notificaciones, este historial se va a alimentar desde Supabase.
        </div>
      </div>
    </>
  );
}
