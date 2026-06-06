import s from '../admin-hub.module.css';
import { listServiceRequests } from '@/lib/db/admin-hub';
import { RequestsTable } from './RequestsTable';

export const dynamic = 'force-dynamic';

export default async function RequestsPage() {
  const requests = await listServiceRequests();
  const pending = requests.filter((request) => request.status === 'new').length;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Solicitudes</h1>
          <p className={s.pageSub}>
            Pedidos reales de presupuesto y suscripción enviados desde Catálogo Aios · {pending} nuevas
          </p>
        </div>
      </header>

      <RequestsTable requests={requests} />
    </>
  );
}
