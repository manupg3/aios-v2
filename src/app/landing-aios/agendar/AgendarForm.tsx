'use client';

import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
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
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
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
          <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>
            ¡Listo! Tu llamada está reservada.
          </h2>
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
              marginTop: 6,
            }}
          >
            <span style={{ fontWeight: 600 }}>{fullDayFmt.format(start)}</span>
            <span>{timeFmt.format(start)} · {tz.replace(/_/g, ' ')}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>con {state.booking.teamMemberName}</span>
          </div>
        </div>

        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 22,
            background: 'linear-gradient(135deg, rgba(94, 106, 210, 0.04) 0%, rgba(76, 183, 130, 0.04) 100%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '3px 8px',
                background: 'var(--text)',
                color: '#fff',
                borderRadius: 4,
              }}
            >
              Próximo paso
            </span>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>
              Ya te creamos tu cuenta gratis en el portal Aios
            </h3>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: '0 0 14px', lineHeight: 1.55 }}>
            {state.booking.emailSent ? (
              <>
                Te mandamos las credenciales a{' '}
                <strong>{state.booking.clientEmail}</strong>. Revisá tu bandeja (y promociones por
                las dudas) y entrá al portal con esos datos.
              </>
            ) : (
              <>
                Tu cuenta queda lista para <strong>{state.booking.clientEmail}</strong>. Anotá la
                contraseña temporal de acá abajo — te la dejamos disponible un único momento.
              </>
            )}
          </p>

          {state.booking.initialPassword && (
            <CredentialsBlock
              email={state.booking.clientEmail}
              password={state.booking.initialPassword}
              emailSent={state.booking.emailSent}
            />
          )}

          <a
            href={state.booking.loginUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--text)',
              color: '#fff',
              padding: '11px 20px',
              borderRadius: 10,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 600,
              marginBottom: 18,
            }}
          >
            Entrar al portal
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--text-3)',
                }}
              >
                Lo que vas a encontrar adentro
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '2px 7px',
                  background: 'rgba(76, 183, 130, 0.15)',
                  color: '#4cb782',
                  borderRadius: 999,
                }}
              >
                100% gratis
              </span>
            </div>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 10,
              }}
            >
              {[
                {
                  title: 'Calculadora de ROI',
                  body: '6 casos reales por rubro. Ajustá variables y mirá ahorro y payback en vivo.',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M8 16l3-3 2 2 3-4" />
                      <circle cx="8" cy="8" r="1" />
                      <circle cx="16" cy="8" r="1" />
                    </svg>
                  ),
                },
                {
                  title: 'Case studies',
                  body: 'Problema, solución y métricas de proyectos reales. Filtrá por industria.',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                      <polyline points="14 3 14 8 19 8" />
                      <line x1="8" y1="13" x2="16" y2="13" />
                      <line x1="8" y1="17" x2="13" y2="17" />
                    </svg>
                  ),
                },
                {
                  title: 'Tu consultoría',
                  body: 'La call que agendaste queda en tu panel con contexto y resumen pos-call.',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <li
                  key={item.title}
                  style={{
                    background: '#fff',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: 'rgba(76, 183, 130, 0.12)',
                      color: '#4cb782',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </span>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.5 }}>
                    {item.body}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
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
          1. Elegí día y horario
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 14px' }}>
          {tz.replace(/_/g, ' ')} · L-V 10:00-18:00
        </p>

        {grouped.length === 0 ? (
          <div
            style={{
              padding: 20,
              border: '1px dashed var(--border)',
              borderRadius: 10,
              textAlign: 'center',
              fontSize: 13,
              color: 'var(--text-3)',
            }}
          >
            No hay horarios en las próximas dos semanas. Escribinos a{' '}
            <a href="mailto:hola@aios.studio">hola@aios.studio</a>.
          </div>
        ) : (
          <SlotSelector
            grouped={grouped}
            activeDay={activeDay}
            setActiveDay={setActiveDay}
            selectedSlot={selectedSlot}
            setSelectedSlot={setSelectedSlot}
          />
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

type SlotSelectorProps = {
  grouped: Array<[string, AvailableSlot[]]>;
  activeDay: string;
  setActiveDay: (d: string) => void;
  selectedSlot: string;
  setSelectedSlot: (v: string) => void;
};

function SlotSelector({
  grouped,
  activeDay,
  setActiveDay,
  selectedSlot,
  setSelectedSlot,
}: SlotSelectorProps) {
  const [openMenu, setOpenMenu] = useState<'day' | 'time' | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [openMenu]);

  const dayEntry = grouped.find(([d]) => d === activeDay) ?? grouped[0];
  const daySample = dayEntry ? new Date(dayEntry[1][0].start) : null;
  const slotsForDay = dayEntry?.[1] ?? [];
  const selectedDate = selectedSlot ? new Date(selectedSlot.split('|')[0]) : null;

  return (
    <div
      ref={wrapperRef}
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, position: 'relative' }}
    >
      <Trigger
        label="Día"
        value={daySample ? dayFmt.format(daySample) : 'Elegí día'}
        open={openMenu === 'day'}
        onClick={() => setOpenMenu(openMenu === 'day' ? null : 'day')}
      />
      <Trigger
        label="Horario"
        value={selectedDate ? timeFmt.format(selectedDate) : 'Elegí horario'}
        muted={!selectedDate}
        open={openMenu === 'time'}
        onClick={() => setOpenMenu(openMenu === 'time' ? null : 'time')}
      />

      {openMenu === 'day' && (
        <Popover>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
              gap: 6,
            }}
          >
            {grouped.map(([day, daySlots]) => {
              const active = day === activeDay;
              const sample = new Date(daySlots[0].start);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    setActiveDay(day);
                    setSelectedSlot('');
                    setOpenMenu('time');
                  }}
                  style={{
                    padding: '9px 10px',
                    border: '1px solid ' + (active ? 'var(--text)' : 'var(--border)'),
                    background: active ? 'var(--text)' : '#fff',
                    color: active ? '#fff' : 'var(--text)',
                    borderRadius: 8,
                    fontSize: 12.5,
                    fontWeight: 500,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    textAlign: 'left',
                  }}
                >
                  <div>{dayFmt.format(sample)}</div>
                  <div style={{ fontSize: 10.5, opacity: 0.7, marginTop: 1 }}>
                    {daySlots.length} {daySlots.length === 1 ? 'slot' : 'slots'}
                  </div>
                </button>
              );
            })}
          </div>
        </Popover>
      )}

      {openMenu === 'time' && (
        <Popover>
          {slotsForDay.length === 0 ? (
            <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: 0, padding: '4px 2px' }}>
              Elegí primero un día para ver los horarios.
            </p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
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
                    onClick={() => {
                      setSelectedSlot(value);
                      setOpenMenu(null);
                    }}
                    style={{
                      padding: '8px 10px',
                      border: '1px solid ' + (active ? 'var(--text)' : 'var(--border)'),
                      background: active ? 'var(--text)' : '#fff',
                      color: active ? '#fff' : 'var(--text)',
                      borderRadius: 8,
                      fontSize: 12.5,
                      cursor: 'pointer',
                    }}
                  >
                    {timeFmt.format(start)}
                  </button>
                );
              })}
            </div>
          )}
        </Popover>
      )}
    </div>
  );
}

function Trigger({
  label,
  value,
  muted,
  open,
  onClick,
}: {
  label: string;
  value: string;
  muted?: boolean;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        padding: '11px 14px',
        background: '#fff',
        border: '1px solid ' + (open ? 'var(--text)' : 'var(--border)'),
        borderRadius: 10,
        cursor: 'pointer',
        fontSize: 13,
        textAlign: 'left',
        boxShadow: open ? '0 0 0 3px rgba(10,10,10,0.06)' : 'none',
        transition: 'border-color 120ms, box-shadow 120ms',
      }}
    >
      <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <span style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-3)', fontWeight: 600 }}>
          {label}
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: muted ? 'var(--text-3)' : 'var(--text)',
            textTransform: 'capitalize',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {value}
        </span>
      </span>
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          color: 'var(--text-3)',
          transform: open ? 'rotate(180deg)' : 'none',
          transition: 'transform 120ms',
          flexShrink: 0,
        }}
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  );
}

function Popover({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="dialog"
      style={{
        position: 'absolute',
        top: 'calc(100% + 6px)',
        left: 0,
        right: 0,
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: 12,
        boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        padding: 12,
        zIndex: 20,
        maxHeight: 280,
        overflowY: 'auto',
      }}
    >
      {children}
    </div>
  );
}

function CredentialsBlock({
  email,
  password,
  emailSent,
}: {
  email: string;
  password: string;
  emailSent: boolean;
}) {
  const [copied, setCopied] = useState<'email' | 'password' | null>(null);

  const copy = (value: string, key: 'email' | 'password') => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1500);
    });
  };

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: 10,
        marginBottom: 16,
        overflow: 'hidden',
      }}
    >
      <CredentialRow label="Email" value={email} copied={copied === 'email'} onCopy={() => copy(email, 'email')} />
      <div style={{ height: 1, background: 'var(--border)' }} />
      <CredentialRow
        label="Contraseña temporal"
        value={password}
        mono
        copied={copied === 'password'}
        onCopy={() => copy(password, 'password')}
      />
      {!emailSent && (
        <div
          style={{
            padding: '8px 14px',
            background: 'rgba(242, 169, 59, 0.10)',
            borderTop: '1px solid var(--border)',
            fontSize: 11.5,
            color: 'var(--text-3)',
          }}
        >
          No pudimos enviar el mail (ver consola). Copiá la contraseña ahora — esta pantalla no se vuelve a mostrar.
        </div>
      )}
    </div>
  );
}

function CredentialRow({
  label,
  value,
  mono,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  mono?: boolean;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-3)' }}>
          {label}
        </div>
        <div
          style={{
            fontSize: 14,
            color: 'var(--text)',
            marginTop: 1,
            fontFamily: mono ? "'SF Mono', Menlo, Consolas, monospace" : undefined,
            letterSpacing: mono ? '0.02em' : undefined,
            wordBreak: 'break-all',
          }}
        >
          {value}
        </div>
      </div>
      <button
        type="button"
        onClick={onCopy}
        style={{
          padding: '6px 10px',
          fontSize: 11.5,
          background: copied ? 'rgba(76, 183, 130, 0.18)' : '#fff',
          color: copied ? '#4cb782' : 'var(--text-2)',
          border: '1px solid var(--border)',
          borderRadius: 6,
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        {copied ? 'Copiado' : 'Copiar'}
      </button>
    </div>
  );
}
