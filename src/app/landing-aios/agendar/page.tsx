import s from '../landing-aios.module.css';
import { getAvailableSlots, BOOKING_TZ } from '@/lib/db/bookings';
import { AgendarForm } from './AgendarForm';

export const metadata = {
  title: 'Aios · Agendá tu consultoría gratuita',
  description:
    'Reservá una llamada de 1 hora con el equipo de Aios. Sin costo, sin tarjeta, sin pitch comercial.',
};

const DAYS_AHEAD = 14;

export default async function AgendarPage() {
  const now = new Date();
  // Start tomorrow morning so users don't see slots that already passed.
  const from = new Date(now);
  from.setUTCHours(0, 0, 0, 0);
  from.setUTCDate(from.getUTCDate() + 1);
  const to = new Date(from);
  to.setUTCDate(to.getUTCDate() + DAYS_AHEAD);

  const slots = await getAvailableSlots(from, to, 60);

  return (
    <main className={s.section} style={{ paddingTop: 64, paddingBottom: 96 }}>
      <div className={s.container} style={{ maxWidth: 880 }}>
        <header style={{ marginBottom: 28, textAlign: 'center' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: 11,
              padding: '4px 12px',
              background: 'rgba(76, 183, 130, 0.15)',
              color: '#4cb782',
              borderRadius: 999,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontWeight: 600,
              marginBottom: 14,
            }}
          >
            Gratis · sin tarjeta
          </span>
          <h1 style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
            Agendá tu consultoría
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text-2)', maxWidth: 560, margin: '0 auto', lineHeight: 1.55 }}>
            Una hora con el equipo de Aios. Revisamos tu operación, identificamos 2-3
            oportunidades concretas y te dejamos un resumen escrito. Sin pitch comercial.
          </p>
        </header>

        <AgendarForm slots={slots} tz={BOOKING_TZ} />
      </div>
    </main>
  );
}
