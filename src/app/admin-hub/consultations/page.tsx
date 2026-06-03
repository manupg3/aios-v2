import s from '../admin-hub.module.css';
import { listAllBookings } from '@/lib/db/bookings';
import { BookingsTable } from './BookingsTable';

export const dynamic = 'force-dynamic';

export default async function AdminBookingsPage() {
  const bookings = await listAllBookings();
  // Server component evaluated per request — the impurity is the desired
  // behaviour (we *want* a fresh "now" on every render).
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();

  const counts = {
    upcoming: bookings.filter(
      (b) => (b.status === 'confirmed' || b.status === 'pending') && new Date(b.start_at).getTime() >= now,
    ).length,
    past: bookings.filter(
      (b) => (b.status === 'confirmed' || b.status === 'pending') && new Date(b.start_at).getTime() < now,
    ).length,
    completed: bookings.filter((b) => b.status === 'completed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Consultorías agendadas</h1>
          <p className={s.pageSub}>
            Leads que reservaron desde <code>/agendar</code>. Marcá no-show, completá o cancelá desde acá.
          </p>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Próximas</span>
          <span className={s.kpiValue}>{counts.upcoming}</span>
          <span className={s.kpiDelta}>en agenda</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Pasadas sin cerrar</span>
          <span className={s.kpiValue}>{counts.past}</span>
          <span className={s.kpiDelta}>completar o marcar no-show</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Completadas</span>
          <span className={s.kpiValue}>{counts.completed}</span>
          <span className={s.kpiDelta}>histórico</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Canceladas</span>
          <span className={s.kpiValue}>{counts.cancelled}</span>
          <span className={s.kpiDelta}>incluye no-shows</span>
        </div>
      </section>

      <BookingsTable bookings={bookings} />
    </>
  );
}
