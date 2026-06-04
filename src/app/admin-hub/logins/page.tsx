import s from '../admin-hub.module.css';
import { listClientLogins } from '@/lib/db/logins';
import { LoginsTable } from './LoginsTable';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Aios · Admin · Logins' };

export default async function AdminLoginsPage() {
  const logins = await listClientLogins(500);

  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const last24h = logins.filter((l) => now - new Date(l.created_at).getTime() <= 24 * 60 * 60_000);
  const last7d = logins.filter((l) => now - new Date(l.created_at).getTime() <= 7 * 24 * 60 * 60_000);
  const failures = logins.filter((l) => !l.success);
  const uniqueUsers = new Set(logins.filter((l) => l.user_id).map((l) => l.user_id)).size;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Logins de clientes</h1>
          <p className={s.pageSub}>
            Cada vez que un cliente entra al portal queda registrado acá — éxitos, fallidos, IP y user agent.
          </p>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Últimas 24 h</span>
          <span className={s.kpiValue}>{last24h.length}</span>
          <span className={s.kpiDelta}>
            {last24h.filter((l) => l.success).length} ok · {last24h.filter((l) => !l.success).length} falló
          </span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Últimos 7 días</span>
          <span className={s.kpiValue}>{last7d.length}</span>
          <span className={s.kpiDelta}>entradas totales</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Clientes únicos</span>
          <span className={s.kpiValue}>{uniqueUsers}</span>
          <span className={s.kpiDelta}>al menos un login</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Fallidos</span>
          <span className={s.kpiValue}>{failures.length}</span>
          <span className={s.kpiDelta}>histórico mostrado</span>
        </div>
      </section>

      <LoginsTable logins={logins} />
    </>
  );
}
