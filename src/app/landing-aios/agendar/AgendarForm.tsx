'use client';

import { useActionState, useMemo, useState } from 'react';
import s from '../landing-aios.module.css';
import { submitBooking, type SubmitBookingState } from './actions';
import type { AvailableSlot } from '@/lib/db/bookings';

type Props = {
  slots: AvailableSlot[];
  tz: string;
};

const INDUSTRIES: Array<{ value: string; label: string }> = [
  { value: '', label: 'Elegí tu rubro' },
  { value: 'real-estate', label: 'Real estate' },
  { value: 'e-commerce', label: 'E-commerce' },
  { value: 'salud', label: 'Salud' },
  { value: 'finanzas', label: 'Finanzas' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'saas', label: 'SaaS' },
  { value: 'educacion', label: 'Educación' },
  { value: 'logistica', label: 'Logística' },
  { value: 'otra', label: 'Otra' },
];

const dayFmt = new Intl.DateTimeFormat('es-AR', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});

const fullDayFmt = new Intl.DateTimeFormat('es-AR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

const timeFmt = new Intl.DateTimeFormat('es-AR', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function ymdInTz(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

const INITIAL: SubmitBookingState = { status: 'idle' };

export function AgendarForm({ slots, tz }: Props) {
  const [state, formAction, pending] = useActionState(submitBooking, INITIAL);
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  const grouped = useMemo(() => {
    const map = new Map<string, AvailableSlot[]>();
    for (const slot of slots) {
      const day = ymdInTz(new Date(slot.start), tz);
      const arr = map.get(day) ?? [];
      arr.push(slot);
      map.set(day, arr);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [slots, tz]);

  const [activeDay, setActiveDay] = useState<string>(() => grouped[0]?.[0] ?? '');

  if (state.status === 'success') {
    const start = new Date(state.booking.startAt);
    return (
      <section
        style={{
          background: '#fff',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 32,
          textAlign: 'center',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            margin: '0 auto 16px',
            borderRadius: '50%',
            background: 'rgba(76, 183, 130, 0.15)',
            color: '#4cb782',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>¡Listo! Tu llamada está reservada.</h2>
        <p style={{ fontSize: 14, color: 'var(--text-2)', margin: '0 0 18px', lineHeight: 1.55 }}>
          Te confirmamos a <strong>{state.booking.clientEmail}</strong> con los datos de la videollamada.
        </p>
        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            gap: 4,
            padding: '14px 18px',
            background: 'var(--surface, #f5f5f3)',
            borderRadius: 12,
            fontSize: 14,
            color: 'var(--text)',
          }}
        >
          <span style={{ fontWeight: 600 }}>{fullDayFmt.format(start)}</span>
          <span>{timeFmt.format(start)} · {tz.replace(/_/g, ' ')}</span>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>con {state.booking.teamMemberName}</span>
        </div>
        <p style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 20, lineHeight: 1.55 }}>
          Mientras tanto, podés crear tu cuenta gratis en{' '}
          <a href="/portal-hub/signup" style={{ color: 'var(--text)', textDecoration: 'underline' }}>
            tu portal Aios
          </a>{' '}
          — vas a encontrar la calculadora de ROI y los case studies de tu rubro.
        </p>
      </section>
    );
  }

  return (
    <form
      action={formAction}
      style={{
        display: 'grid',
        gap: 24,
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: 16,
        padding: 28,
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
      }}
    >
      <section>
        <h2 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 6px', color: 'var(--text)' }}>
          1. Elegí un día
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 14px' }}>
          Horarios en {tz.replace(/_/g, ' ')} · L-V 10:00-18:00
        </p>
        {grouped.length === 0 ? (
          <div
            style={{
              padding: 24,
              border: '1px dashed var(--border)',
              borderRadius: 12,
              textAlign: 'center',
              fontSize: 13,
              color: 'var(--text-3)',
            }}
          >
            No hay horarios disponibles en las próximas dos semanas. Escribinos a{' '}
            <a href="mailto:hola@aios.studio">hola@aios.studio</a> y te buscamos uno.
          </div>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                gap: 8,
                overflowX: 'auto',
                paddingBottom: 4,
                marginBottom: 16,
              }}
            >
              {grouped.map(([day, daySlots]) => {
                const active = day === activeDay;
                const sample = new Date(daySlots[0].start);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setActiveDay(day)}
                    aria-pressed={active}
                    style={{
                      flex: '0 0 auto',
                      padding: '10px 14px',
                      border: '1px solid ' + (active ? 'var(--text)' : 'var(--border)'),
                      background: active ? 'var(--text)' : '#fff',
                      color: active ? '#fff' : 'var(--text)',
                      borderRadius: 10,
                      fontSize: 12.5,
                      fontWeight: 500,
                      cursor: 'pointer',
                      textTransform: 'capitalize',
                      transition: 'background 80ms, border-color 80ms',
                    }}
                  >
                    {dayFmt.format(sample)} · {daySlots.length}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                gap: 8,
              }}
            >
              {(grouped.find(([d]) => d === activeDay)?.[1] ?? []).map((slot) => {
                const start = new Date(slot.start);
                const value = `${slot.start}|${slot.end}`;
                const active = selectedSlot === value;
                return (
                  <label
                    key={value}
                    style={{
                      padding: '10px 12px',
                      border: '1px solid ' + (active ? 'var(--text)' : 'var(--border)'),
                      borderRadius: 10,
                      textAlign: 'center',
                      fontSize: 13,
                      cursor: 'pointer',
                      background: active ? 'var(--text)' : '#fff',
                      color: active ? '#fff' : 'var(--text)',
                      transition: 'background 80ms, border-color 80ms',
                    }}
                  >
                    <input
                      type="radio"
                      name="slot"
                      value={value}
                      checked={active}
                      onChange={() => setSelectedSlot(value)}
                      style={{ display: 'none' }}
                    />
                    {timeFmt.format(start)}
                  </label>
                );
              })}
            </div>
          </>
        )}
      </section>

      <section>
        <h2 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 14px', color: 'var(--text)' }}>
          2. Contanos un poco sobre vos
        </h2>

        <div className={s.formRow} style={{ marginBottom: 12 }}>
          <div className={s.formField}>
            <label className={s.formLabel} htmlFor="clientName">Nombre y apellido</label>
            <input
              id="clientName"
              name="clientName"
              type="text"
              required
              autoComplete="name"
              className={s.formInput}
              placeholder="María García"
            />
          </div>
          <div className={s.formField}>
            <label className={s.formLabel} htmlFor="clientEmail">Email</label>
            <input
              id="clientEmail"
              name="clientEmail"
              type="email"
              required
              autoComplete="email"
              className={s.formInput}
              placeholder="vos@empresa.com"
            />
          </div>
        </div>

        <div className={s.formRow} style={{ marginBottom: 12 }}>
          <div className={s.formField}>
            <label className={s.formLabel} htmlFor="company">Empresa</label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              className={s.formInput}
              placeholder="Nombre de tu empresa"
            />
          </div>
          <div className={s.formField}>
            <label className={s.formLabel} htmlFor="industry">Rubro</label>
            <select id="industry" name="industry" className={s.formInput} defaultValue="">
              {INDUSTRIES.map((it) => (
                <option key={it.value} value={it.value}>{it.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={s.formField}>
          <label className={s.formLabel} htmlFor="problem">¿Qué problema te trae?</label>
          <textarea
            id="problem"
            name="problem"
            className={s.formInput}
            placeholder="En 1-2 frases — para llegar preparados a la call"
            rows={3}
            maxLength={500}
          />
        </div>
      </section>

      {/* Hidden fields parsed from selectedSlot */}
      <input type="hidden" name="startAt" value={selectedSlot.split('|')[0] ?? ''} />
      <input type="hidden" name="endAt" value={selectedSlot.split('|')[1] ?? ''} />

      {state.status === 'error' && (
        <div
          role="alert"
          style={{
            padding: 12,
            border: '1px solid #f0c2c2',
            background: '#fdf2f2',
            color: '#b94646',
            borderRadius: 10,
            fontSize: 13,
          }}
        >
          {state.message}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <p style={{ fontSize: 12, color: 'var(--text-3)', margin: 0, lineHeight: 1.5 }}>
          {selectedSlot ? (
            <>Vas a reservar el <strong>{fullDayFmt.format(new Date(selectedSlot.split('|')[0]))}</strong> a las {timeFmt.format(new Date(selectedSlot.split('|')[0]))}.</>
          ) : (
            <>Elegí un horario para continuar.</>
          )}
        </p>
        <button
          type="submit"
          disabled={!selectedSlot || pending}
          className={`${s.btn} ${s.btnPrimary}`}
          style={{
            padding: '12px 22px',
            fontSize: 14,
            opacity: !selectedSlot || pending ? 0.5 : 1,
            cursor: !selectedSlot || pending ? 'not-allowed' : 'pointer',
          }}
        >
          {pending ? 'Reservando…' : 'Confirmar reserva'}
        </button>
      </div>
    </form>
  );
}
