'use client';

import { useActionState, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import s from '../../portal-hub.module.css';
import { bookConsultingSlot, type BookConsultingState } from '../actions';
import { useTheme } from '../../_components/ThemeShell';
import type { AvailableSlot } from '@/lib/db/bookings';

type Props = {
  slots: AvailableSlot[];
  tz: string;
  triggerLabel?: string;
  triggerClassName?: string;
  clientName: string;
  clientEmail: string;
};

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

const INITIAL: BookConsultingState = { status: 'idle' };

export function BookConsultingDrawer({
  slots,
  tz,
  triggerLabel = 'Agendar consultoría',
  triggerClassName,
  clientName,
  clientEmail,
}: Props) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(bookConsultingSlot, INITIAL);
  const [selectedSlot, setSelectedSlot] = useState('');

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !pending) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, pending]);

  const close = () => {
    if (pending) return;
    setOpen(false);
  };

  const slotsForDay = grouped.find(([d]) => d === activeDay)?.[1] ?? [];

  const drawer = open ? (
    <div className={s.themeScope} data-theme={theme}>
      <div className={s.drawerOverlay} onClick={close} aria-hidden="true" />
          <aside
            className={s.drawerPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Agendar consultoría gratuita"
            style={{ width: 460 }}
          >
            <div className={s.drawerHead}>
              <div>
                <h2 className={s.drawerTitle}>Agendar consultoría</h2>
                <div className={s.drawerSub}>
                  {tz.replace(/_/g, ' ')} · 45–60 min · gratis
                </div>
              </div>
              <button
                type="button"
                className={s.drawerClose}
                onClick={close}
                aria-label="Cerrar"
                disabled={pending}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className={s.drawerBody} style={{ padding: '18px 20px' }}>
              {state.status === 'success' ? (
                <SuccessView booking={state.booking} tz={tz} onClose={close} />
              ) : (
                <form
                  action={formAction}
                  id="book-consulting-form"
                  style={{ display: 'grid', gap: 18 }}
                >
                  <section>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-3)',
                        marginBottom: 10,
                      }}
                    >
                      1. Elegí el día
                    </div>
                    {grouped.length === 0 ? (
                      <EmptySlots />
                    ) : (
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(98px, 1fr))',
                          gap: 6,
                        }}
                      >
                        {grouped.map(([day, daySlots]) => {
                          const sample = new Date(daySlots[0].start);
                          const active = day === activeDay;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => {
                                setActiveDay(day);
                                setSelectedSlot('');
                              }}
                              style={{
                                padding: '10px 10px',
                                border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                                background: active ? 'var(--accent)' : 'var(--surface-2)',
                                color: active ? '#fff' : 'var(--text)',
                                borderRadius: 8,
                                fontSize: 12.5,
                                fontWeight: 500,
                                cursor: 'pointer',
                                textAlign: 'left',
                                textTransform: 'capitalize',
                                transition: 'background 80ms, border-color 80ms',
                              }}
                            >
                              <div>{dayFmt.format(sample)}</div>
                              <div style={{ fontSize: 10.5, opacity: 0.75, marginTop: 1 }}>
                                {daySlots.length} {daySlots.length === 1 ? 'slot' : 'slots'}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </section>

                  {grouped.length > 0 && (
                    <section>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: 'var(--text-3)',
                          marginBottom: 10,
                        }}
                      >
                        2. Elegí el horario
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))',
                          gap: 6,
                        }}
                      >
                        {slotsForDay.map((slot) => {
                          const start = new Date(slot.start);
                          const value = `${slot.start}|${slot.end}`;
                          const active = selectedSlot === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setSelectedSlot(value)}
                              style={{
                                padding: '9px 6px',
                                border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                                background: active ? 'var(--accent)' : 'var(--surface-2)',
                                color: active ? '#fff' : 'var(--text)',
                                borderRadius: 8,
                                fontSize: 12.5,
                                fontWeight: 500,
                                cursor: 'pointer',
                                transition: 'background 80ms, border-color 80ms',
                              }}
                            >
                              {timeFmt.format(start)}
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  )}

                  <section
                    style={{
                      padding: 12,
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: 'var(--text-3)',
                        marginBottom: 4,
                      }}
                    >
                      Reservás como
                    </div>
                    <div style={{ fontSize: 13.5, color: 'var(--text)', fontWeight: 500 }}>
                      {clientName}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{clientEmail}</div>
                  </section>

                  <section>
                    <label
                      htmlFor="problem"
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-3)',
                        marginBottom: 8,
                        display: 'block',
                      }}
                    >
                      3. ¿Qué te trae? <span style={{ textTransform: 'none', color: 'var(--text-3)', fontWeight: 400 }}>(opcional)</span>
                    </label>
                    <textarea
                      id="problem"
                      name="problem"
                      rows={3}
                      maxLength={500}
                      placeholder="En 1-2 frases — para llegar preparados a la call"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                        background: 'var(--surface-2)',
                        color: 'var(--text)',
                        fontSize: 13,
                        fontFamily: 'inherit',
                        resize: 'vertical',
                        minHeight: 70,
                      }}
                    />
                  </section>

                  <input type="hidden" name="startAt" value={selectedSlot.split('|')[0] ?? ''} />
                  <input type="hidden" name="endAt" value={selectedSlot.split('|')[1] ?? ''} />

                  {state.status === 'error' && (
                    <div
                      role="alert"
                      style={{
                        padding: '10px 12px',
                        background: 'rgba(220, 60, 60, 0.10)',
                        border: '1px solid rgba(220, 60, 60, 0.30)',
                        borderRadius: 8,
                        fontSize: 12.5,
                        color: '#dc4040',
                      }}
                    >
                      {state.message}
                    </div>
                  )}
                </form>
              )}
            </div>

            {state.status !== 'success' && (
              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  padding: '14px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-3)',
                    margin: 0,
                    lineHeight: 1.5,
                    minHeight: 18,
                  }}
                >
                  {selectedSlot ? (
                    <>
                      Vas a reservar el{' '}
                      <strong style={{ color: 'var(--text-2)' }}>
                        {fullDayFmt.format(new Date(selectedSlot.split('|')[0]))}
                      </strong>{' '}
                      a las {timeFmt.format(new Date(selectedSlot.split('|')[0]))}.
                    </>
                  ) : (
                    <>Elegí un día y horario para continuar.</>
                  )}
                </p>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={close}
                    disabled={pending}
                    className={`${s.btn} ${s.btnGhost}`}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    form="book-consulting-form"
                    disabled={!selectedSlot || pending}
                    className={`${s.btn} ${s.btnPrimary}`}
                  >
                    {pending ? 'Reservando…' : 'Confirmar reserva'}
                  </button>
                </div>
              </div>
            )}
      </aside>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={triggerClassName ?? `${s.btn} ${s.btnPrimary} ${s.btnLg}`}
      >
        {triggerLabel}
      </button>
      {drawer && typeof document !== 'undefined' ? createPortal(drawer, document.body) : null}
    </>
  );
}

function EmptySlots() {
  return (
    <div
      style={{
        padding: 16,
        border: '1px dashed var(--border)',
        borderRadius: 10,
        textAlign: 'center',
        fontSize: 12.5,
        color: 'var(--text-3)',
      }}
    >
      No hay horarios en las próximas dos semanas. Escribinos a{' '}
      <a href="mailto:hola@aios.studio" style={{ color: 'var(--text-2)' }}>
        hola@aios.studio
      </a>
      .
    </div>
  );
}

function SuccessView({
  booking,
  tz,
  onClose,
}: {
  booking: { id: string; startAt: string; endAt: string; teamMemberName: string };
  tz: string;
  onClose: () => void;
}) {
  const start = new Date(booking.startAt);
  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 52,
            height: 52,
            margin: '4px auto 12px',
            borderRadius: '50%',
            background: 'rgba(76, 183, 130, 0.15)',
            color: '#4cb782',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 style={{ fontSize: 17, fontWeight: 600, margin: '0 0 6px', letterSpacing: '-0.01em' }}>
          ¡Listo! Tu llamada está reservada
        </h3>
        <p style={{ fontSize: 13, color: 'var(--text-2)', margin: 0, lineHeight: 1.55 }}>
          Te mandamos los detalles por email. Si necesitás reprogramar, escribinos.
        </p>
      </div>

      <div
        style={{
          padding: 14,
          border: '1px solid var(--border)',
          borderRadius: 10,
          background: 'var(--surface-2)',
          display: 'grid',
          gap: 4,
        }}
      >
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>
          {fullDayFmt.format(start)}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-2)' }}>
          {timeFmt.format(start)} · {tz.replace(/_/g, ' ')}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
          con {booking.teamMemberName}
        </div>
      </div>

      <button type="button" onClick={onClose} className={`${s.btn} ${s.btnPrimary}`}>
        Cerrar
      </button>
    </div>
  );
}
