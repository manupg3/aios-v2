import { Suspense } from 'react';
import s from '../portal-hub.module.css';
import { getMyServiceRequests } from '@/lib/db/portal';
import { SERVICE_LABEL } from '../../admin-hub/_lib/format';
import { RequestsClient } from './RequestsClient';

export const dynamic = 'force-dynamic';

export default async function RequestsPage() {
  const requests = await getMyServiceRequests();
  const quotes = requests.filter((request) => request.type === 'quote').length;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Solicitudes</h1>
          <p className={s.pageSub}>
            Presupuestos y suscripciones que pediste desde Catálogo Aios · {quotes} presupuestos
          </p>
        </div>
      </header>

      <Suspense fallback={null}>
        <RequestsClient requests={requests} serviceLabels={SERVICE_LABEL} />
      </Suspense>
    </>
  );
}
