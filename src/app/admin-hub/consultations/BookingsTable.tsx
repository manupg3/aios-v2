'use client';

import { useMemo, useState, useTransition } from 'react';
import s from '../admin-hub.module.css';
import type { BookingWithMember, Booking } from '@/lib/db/bookings';
import { changeBookingStatus } from './actions';

type FilterKey = 'all' | 'upcoming' | 'past' | 'completed' | 'cancelled';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'Todas' },
  { key: 'upcoming', label: 'Próximas' },
  { key: 'past', label: 'Pasadas sin cerrar' },
  { key: 'completed', label: 'Completadas' },
  { key: 'cancelled', label: 'Canceladas' },
];

const STATUS_LABEL: Record<Booking['status'], string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada',
  no_show: 'No-show',
};

const STATUS_COLOR: Record<Booking['status'], string> = {
  pending: 'var(--amber, #f2a93b)',
  confirmed: 'var(--accent, #5e6ad2)',
  completed: 'var(--green, #4cb782)',
  cancelled: 'var(--text-3)',
  no_show: 'var(--pink, #eb5757)',
};

const dateFmt = new Intl.DateTimeFormat('es-AR', {
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function classifyForFilter(b: BookingWithMember, now: number): FilterKey {
  if (b.status === 'completed') return 'completed';
  if (b.status === 'cancelled' || b.status === 'no_show') return 'cancelled';
  if (new Date(b.start_at).getTime() < now) return 'past';
  return 'upcoming';
}

export function BookingsTable({ bookings }: { bookings: BookingWithMember[] }) {
  const [filter, setFilter] = useState<FilterKey>('upcoming');
  const [open, setOpen] = useState<string | null>(null);

  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();

  const buckets = useMemo(() => {
    const map: Record<FilterKey, BookingWithMember[]> = {
      all: bookings,
      upcoming: [],
      past: [],
      completed: [],
      cancelled: [],
    };
    for (const b of bookings) {
      map[classifyForFilter(b, now)].push(b);
    }
    return map;
  }, [bookings, now]);

  const rows = filter === 'all' ? bookings : buckets[filter];

  return (
    <>
      <div className={s.filterBar}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`${s.filterChip} ${filter === f.key ? s.filterChipActive : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className={s.filterCount}>{(buckets[f.key] ?? bookings).length}</span>
          </button>
        ))}
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Empresa · rubro</th>
              <th>Cuándo</th>
              <th>Atiende</th>
              <th>Estado</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 28, color: 'var(--text-3)' }}>
                  No hay reservas en este filtro.
                </td>
              </tr>
            ) : (
              rows.map((b) => (
                <BookingRow
                  key={b.id}
                  booking={b}
                  open={open === b.id}
                  onToggle={() => setOpen(open === b.id ? null : b.id)}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function BookingRow({
  booking,
  open,
  onToggle,
}: {
  booking: BookingWithMember;
  open: boolean;
  onToggle: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [err, setErr] = useState<string | null>(null);

  const action = (status: Booking['status']) => {
    setErr(null);
    startTransition(async () => {
      const result = await changeBookingStatus(booking.id, status);
      if (!result.ok) setErr(result.error);
    });
  };

  return (
    <>
      <tr onClick={onToggle} style={{ cursor: 'pointer' }}>
        <td>
          <div style={{ fontWeight: 500 }}>{booking.client_name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{booking.client_email}</div>
        </td>
        <td>
          <div style={{ fontSize: 12.5 }}>{booking.company ?? '—'}</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{booking.industry ?? '—'}</div>
        </td>
        <td>
          <div style={{ fontSize: 12.5 }}>{dateFmt.format(new Date(booking.start_at))}</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
            {Math.round((new Date(booking.end_at).getTime() - new Date(booking.start_at).getTime()) / 60_000)} min
          </div>
        </td>
        <td>
          <div style={{ fontSize: 12.5 }}>{booking.team_member_name ?? '—'}</div>
        </td>
        <td>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              padding: '3px 10px',
              borderRadius: 999,
              background: `color-mix(in oklab, ${STATUS_COLOR[booking.status]} 15%, transparent)`,
              color: STATUS_COLOR[booking.status],
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: STATUS_COLOR[booking.status],
              }}
            />
            {STATUS_LABEL[booking.status]}
          </span>
        </td>
        <td style={{ textAlign: 'right' }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
            {open ? '▴ cerrar' : '▾ acciones'}
          </span>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={6} style={{ background: 'var(--surface-2, #f5f5f3)', padding: '14px 18px' }}>
            {booking.problem && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 4 }}>
                  Problema que trae
                </div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                  {booking.problem}
                </p>
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {booking.status !== 'completed' && (
                <button
                  className={s.btn}
                  disabled={pending}
                  onClick={() => action('completed')}
                  style={{ background: 'var(--green, #4cb782)', color: 'white', borderColor: 'transparent' }}
                >
                  Marcar completada
                </button>
              )}
              {booking.status !== 'no_show' && (
                <button
                  className={s.btn}
                  disabled={pending}
                  onClick={() => action('no_show')}
                >
                  No-show
                </button>
              )}
              {booking.status !== 'cancelled' && (
                <button
                  className={s.btn}
                  disabled={pending}
                  onClick={() => action('cancelled')}
                >
                  Cancelar
                </button>
              )}
              {(booking.status === 'cancelled' || booking.status === 'no_show') && (
                <button
                  className={s.btn}
                  disabled={pending}
                  onClick={() => action('confirmed')}
                >
                  Reabrir
                </button>
              )}
            </div>
            {err && (
              <p style={{ marginTop: 10, fontSize: 12, color: 'var(--pink, #eb5757)' }}>{err}</p>
            )}
          </td>
        </tr>
      )}
    </>
  );
}
