'use client';

import { useActionState, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import s from '../landing-aios.module.css';
import { catalog, type CatalogItem } from '@/app/portal-hub/_lib/catalog';
import type { ServiceUnit } from '@/lib/db/types';
import type { AvailableSlot } from '@/lib/db/bookings';
import { submitBooking, type SubmitBookingState } from '../agendar/actions';
import {
  fetchUpcomingSlots,
  submitKnownRequest,
  type KnownRequestState,
} from './actions';

export type RequestModalMode = 'project' | 'subscription' | null;
type Tab = 'know' | 'schedule';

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

const projects = catalog.filter((c) => c.kind === 'project');
const subscriptions = catalog.filter((c) => c.kind === 'subscription');

const fmtMoney = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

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

const BOOKING_TZ = 'America/Argentina/Buenos_Aires';

function ymdInTz(date: Date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BOOKING_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function RequestModal({
  mode,
  onClose,
}: {
  mode: RequestModalMode;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>('know');

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [mode, onClose]);

  if (!mode || typeof document === 'undefined') return null;

  const title =
    mode === 'project' ? 'Pedir presupuesto de un proyecto' : 'Suscribirme a un plan mensual';
  const subtitle =
    mode === 'project'
      ? 'Contanos qué necesitás o agendá una reunión para definirlo juntos.'
      : 'Elegí el plan que mejor encaje o agendá una reunión para que te asesoremos.';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(8, 9, 10, 0.62)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        zIndex: 1000,
        padding: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 760,
          maxHeight: '92vh',
          background: '#ffffff',
          border: '1px solid var(--border)',
          borderRadius: 16,
          display: 'flex',
          flexDirection: 'column',
          boxShadow:
            '0 24px 80px -16px rgba(8,9,10,0.40), 0 1px 0 rgba(255,255,255,0.6) inset',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px 16px',
            borderBottom: '1px solid var(--border)',
            background: '#fafaf6',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 18,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--text-3)',
                  marginBottom: 6,
                }}
              >
                {mode === 'project' ? 'Presupuesto' : 'Suscripción'}
              </span>
              <h2
                id="request-modal-title"
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  margin: 0,
                  letterSpacing: '-0.02em',
                  color: 'var(--text)',
                  lineHeight: 1.2,
                }}
              >
                {title}
              </h2>
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--text-2)',
                  margin: '6px 0 0',
                  lineHeight: 1.5,
                }}
              >
                {subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                border: '1px solid var(--border)',
                background: '#fff',
                cursor: 'pointer',
                color: 'var(--text-3)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'background 80ms, color 80ms, border-color 80ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--text)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = 'var(--text)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.color = 'var(--text-3)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Segmented tabs — Linear style */}
          <div
            role="tablist"
            aria-label="Modo de solicitud"
            style={{
              display: 'inline-flex',
              padding: 4,
              gap: 4,
              background: 'rgba(10, 10, 10, 0.06)',
              borderRadius: 10,
            }}
          >
            <TabPill
              active={tab === 'know'}
              onClick={() => setTab('know')}
              label={mode === 'project' ? 'Sé lo que quiero' : 'Elegir plan'}
              icon={
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              }
            />
            <TabPill
              active={tab === 'schedule'}
              onClick={() => setTab('schedule')}
              label="Agendar reunión"
              icon={
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Body */}
        <div
          style={{
            overflowY: 'auto',
            padding: '22px 24px 24px',
            flex: 1,
            background: '#fff',
          }}
        >
          {tab === 'know' ? <KnowTab mode={mode} /> : <ScheduleTab mode={mode} />}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function TabPill({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '8px 14px',
        border: 'none',
        background: active ? '#ffffff' : 'transparent',
        color: active ? 'var(--text)' : 'var(--text-3)',
        fontSize: 13,
        fontWeight: active ? 600 : 500,
        cursor: 'pointer',
        borderRadius: 7,
        letterSpacing: '-0.005em',
        boxShadow: active
          ? '0 1px 2px rgba(10,10,10,0.08), 0 0 0 1px rgba(10,10,10,0.04)'
          : 'none',
        transition: 'background 120ms, color 120ms, box-shadow 120ms',
      }}
    >
      {icon}
      {label}
    </button>
  );
}

// ─── Know-it tab ────────────────────────────────────────────────────

function KnowTab({ mode }: { mode: NonNullable<RequestModalMode> }) {
  const items = mode === 'project' ? projects : subscriptions;
  const [step, setStep] = useState<1 | 2>(1);
  const [selected, setSelected] = useState<ServiceUnit | ''>('');
  const [state, setState] = useState<KnownRequestState>({ status: 'idle' });
  const [pending, setPending] = useState(false);

  if (state.status === 'success') {
    return <RequestSuccess state={state} />;
  }

  const selectedItem = selected ? items.find((it) => it.unit === selected) : undefined;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selected) {
      setState({ status: 'error', message: mode === 'project' ? 'Elegí un tipo de proyecto.' : 'Elegí un plan.' });
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setState({ status: 'idle' });
    const result = await submitKnownRequest({
      unit: selected,
      type: mode === 'project' ? 'quote' : 'subscribe',
      clientName: String(data.get('clientName') ?? ''),
      clientEmail: String(data.get('clientEmail') ?? ''),
      company: String(data.get('company') ?? '') || undefined,
      industry: String(data.get('industry') ?? '') || undefined,
      notes: String(data.get('notes') ?? '') || undefined,
    });
    setPending(false);
    setState(result);
  };

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {/* Step indicator */}
      <StepIndicator
        current={step}
        labels={[
          mode === 'project' ? 'Tipo de proyecto' : 'Elegir plan',
          'Tus datos',
        ]}
        onJump={(target) => {
          if (target === 1) setStep(1);
          if (target === 2 && selected) setStep(2);
        }}
      />

      {step === 1 ? (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
            }}
          >
            {items.map((it) => (
              <CatalogChoice
                key={it.unit}
                item={it}
                active={selected === it.unit}
                onClick={() => setSelected(it.unit)}
              />
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              paddingTop: 6,
            }}
          >
            <p style={{ fontSize: 11.5, color: 'var(--text-3)', margin: 0 }}>
              {selectedItem
                ? `Elegiste · ${selectedItem.title}`
                : mode === 'project'
                ? 'Elegí un tipo para continuar.'
                : 'Elegí un plan para continuar.'}
            </p>
            <button
              type="button"
              disabled={!selected}
              onClick={() => setStep(2)}
              className={`${s.btn} ${s.btnPrimary}`}
              style={{
                padding: '11px 22px',
                fontSize: 13.5,
                opacity: selected ? 1 : 0.45,
                cursor: selected ? 'pointer' : 'not-allowed',
              }}
            >
              Continuar →
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 16 }}>
          {selectedItem && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                border: `1.5px solid ${SELECTED_ACCENT}`,
                background: SELECTED_BG,
                borderRadius: 10,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '3px 8px',
                  background: SELECTED_ACCENT,
                  color: '#fff',
                  borderRadius: 999,
                  flexShrink: 0,
                }}
              >
                Elegido
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                  {selectedItem.title}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1 }}>
                  {selectedItem.kind === 'subscription' && selectedItem.monthlyPrice !== null
                    ? `${fmtMoney.format(selectedItem.monthlyPrice)} /mes`
                    : selectedItem.timeline ?? ''}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: SELECTED_ACCENT,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: 0,
                  flexShrink: 0,
                }}
              >
                Cambiar
              </button>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Input name="clientName" label="Nombre y apellido" required placeholder="María García" autoComplete="name" />
            <Input name="clientEmail" label="Email" type="email" required placeholder="vos@empresa.com" autoComplete="email" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Input name="company" label="Empresa" placeholder="Nombre de tu empresa" autoComplete="organization" />
            <SelectField name="industry" label="Rubro">
              {INDUSTRIES.map((it) => (
                <option key={it.value} value={it.value}>{it.label}</option>
              ))}
            </SelectField>
          </div>
          <div>
            <Label htmlFor="notes">
              {mode === 'project'
                ? 'Qué problema querés resolver'
                : 'Cualquier detalle que sume (opcional)'}
            </Label>
            <textarea
              id="notes"
              name="notes"
              placeholder={
                mode === 'project'
                  ? 'En 1-2 frases — el equipo lo usa para preparar el presupuesto.'
                  : 'Por ejemplo: arrancamos el mes que viene, somos 12 personas, etc.'
              }
              rows={3}
              maxLength={500}
              style={textareaStyle}
            />
          </div>

          {state.status === 'error' && <div style={errorBoxStyle}>{state.message}</div>}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              paddingTop: 6,
            }}
          >
            <button
              type="button"
              onClick={() => setStep(1)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-3)',
                fontSize: 12.5,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              ← Volver a elegir
            </button>
            <button
              type="submit"
              disabled={pending}
              className={`${s.btn} ${s.btnPrimary}`}
              style={{
                padding: '11px 22px',
                fontSize: 13.5,
                opacity: pending ? 0.6 : 1,
                cursor: pending ? 'wait' : 'pointer',
              }}
            >
              {pending
                ? 'Enviando…'
                : mode === 'project'
                ? 'Pedir presupuesto'
                : 'Solicitar suscripción'}
            </button>
          </div>

          <p style={{ fontSize: 11.5, color: 'var(--text-3)', margin: 0, textAlign: 'center' }}>
            Te creamos cuenta gratis en el portal Aios al enviar. Recibís acceso por mail.
          </p>
        </form>
      )}
    </div>
  );
}

function StepIndicator({
  current,
  labels,
  onJump,
}: {
  current: 1 | 2;
  labels: [string, string];
  onJump: (step: 1 | 2) => void;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 4 }}>
      {[1, 2].map((n) => {
        const active = current === (n as 1 | 2);
        const done = current > (n as 1 | 2);
        const reachable = n === 1 || done || active;
        return (
          <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              disabled={!reachable}
              onClick={() => onJump(n as 1 | 2)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 12px 5px 5px',
                border: 'none',
                background: 'transparent',
                cursor: reachable ? 'pointer' : 'default',
                color: active ? 'var(--text)' : 'var(--text-3)',
                fontSize: 12.5,
                fontWeight: active ? 600 : 500,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: active
                    ? SELECTED_ACCENT
                    : done
                    ? 'var(--text)'
                    : '#fff',
                  border: active
                    ? `2px solid ${SELECTED_ACCENT}`
                    : done
                    ? 'none'
                    : '1px solid var(--border)',
                  color: active || done ? '#fff' : 'var(--text-3)',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {done ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  n
                )}
              </span>
              {labels[n - 1]}
            </button>
            {n === 1 && (
              <span
                style={{
                  width: 28,
                  height: 1,
                  background: done ? 'var(--text)' : 'var(--border)',
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

const SELECTED_ACCENT = '#5e6ad2';
const SELECTED_BG = 'rgba(94, 106, 210, 0.08)';
const SELECTED_RING = '0 0 0 4px rgba(94, 106, 210, 0.18)';

function CatalogChoice({
  item,
  active,
  onClick,
}: {
  item: CatalogItem;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        position: 'relative',
        textAlign: 'left',
        padding: '14px 14px 12px',
        paddingRight: 36,
        borderRadius: 12,
        border: active ? `2px solid ${SELECTED_ACCENT}` : '1px solid var(--border)',
        background: active ? SELECTED_BG : '#fff',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        boxShadow: active
          ? `${SELECTED_RING}, 0 10px 24px -10px rgba(94,106,210,0.35)`
          : '0 1px 2px rgba(10,10,10,0.03)',
        transform: active ? 'translateY(-2px)' : 'translateY(0)',
        transition:
          'background 140ms, border-color 140ms, box-shadow 140ms, transform 140ms',
        // Lock card height: title row + 2-line tagline + meta row.
        minHeight: 118,
        // Cancel native button outline because we paint our own focus ring.
        outline: 'none',
      }}
    >
      <span
        style={{
          fontSize: 13.5,
          fontWeight: 600,
          color: active ? SELECTED_ACCENT : 'var(--text)',
          letterSpacing: '-0.005em',
          lineHeight: 1.3,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '2.6em',
        }}
      >
        {item.title}
      </span>
      <span
        style={{
          fontSize: 11.5,
          color: 'var(--text-3)',
          lineHeight: 1.45,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '3.3em',
        }}
      >
        {item.tagline}
      </span>
      <span
        style={{
          marginTop: 'auto',
          paddingTop: 8,
          fontSize: 11.5,
          fontWeight: 600,
          color: active ? SELECTED_ACCENT : 'var(--text-2)',
          letterSpacing: '-0.005em',
          minHeight: '1.4em',
        }}
      >
        {item.kind === 'subscription' && item.monthlyPrice !== null
          ? `${fmtMoney.format(item.monthlyPrice)} /mes`
          : item.timeline ?? ''}
      </span>

      {/* Selection circle, top-right. Always rendered so the layout doesn't
          shift when toggling state; goes from empty outline to filled accent. */}
      <span
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: active ? SELECTED_ACCENT : '#fff',
          border: active ? `2px solid ${SELECTED_ACCENT}` : '1.5px solid var(--border)',
          color: '#fff',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 140ms, border-color 140ms',
          boxShadow: active ? '0 0 0 3px rgba(94,106,210,0.25)' : 'none',
        }}
        aria-hidden="true"
      >
        {active && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>
    </button>
  );
}

// ─── Schedule tab ───────────────────────────────────────────────────

function ScheduleTab({ mode }: { mode: NonNullable<RequestModalMode> }) {
  // Defaults: slots=null → loading, then either AvailableSlot[] (data) or
  // []. Avoids a setLoadingSlots(true) inside the effect, which the React
  // Compiler lint rule flags.
  const [slots, setSlots] = useState<AvailableSlot[] | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [activeDay, setActiveDay] = useState<string>('');
  const [bookingState, formAction, pending] = useActionState<SubmitBookingState, FormData>(
    submitBooking,
    { status: 'idle' },
  );

  useEffect(() => {
    let cancelled = false;
    fetchUpcomingSlots()
      .then((data) => {
        if (cancelled) return;
        setSlots(data);
        setActiveDay(data.length > 0 ? ymdInTz(new Date(data[0].start)) : '');
      })
      .catch((err) => {
        console.error('[ScheduleTab] fetchUpcomingSlots:', err);
        if (!cancelled) setSlots([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadingSlots = slots === null;

  if (bookingState.status === 'success') {
    return <RequestSuccess state={bookingState} />;
  }

  if (loadingSlots) {
    return <p style={{ fontSize: 13, color: 'var(--text-3)', margin: 0 }}>Buscando horarios disponibles…</p>;
  }

  if (!slots || slots.length === 0) {
    return (
      <div style={emptyBoxStyle}>
        No hay horarios disponibles en las próximas 2 semanas. Escribinos a{' '}
        <a href="mailto:hola@aios.studio">hola@aios.studio</a> y coordinamos por fuera.
      </div>
    );
  }

  const grouped = new Map<string, AvailableSlot[]>();
  for (const slot of slots) {
    const day = ymdInTz(new Date(slot.start));
    const arr = grouped.get(day) ?? [];
    arr.push(slot);
    grouped.set(day, arr);
  }
  const groupedEntries = Array.from(grouped.entries()).sort(([a], [b]) => a.localeCompare(b));
  const daySlots = grouped.get(activeDay) ?? [];

  return (
    <form action={formAction} style={{ display: 'grid', gap: 16 }}>
      <Section title="Elegí día y horario">
        <p style={{ fontSize: 12, color: 'var(--text-3)', margin: '0 0 10px' }}>
          {mode === 'project'
            ? 'Llamada de 1 hora para entender tu proyecto y armar un presupuesto.'
            : 'Llamada de 1 hora para que te asesoremos sobre el plan ideal.'}{' '}
          Horarios en Argentina · L-V 10:00-18:00.
        </p>
        <div
          style={{
            display: 'flex',
            gap: 6,
            overflowX: 'auto',
            paddingBottom: 4,
            marginBottom: 10,
          }}
        >
          {groupedEntries.map(([day, ds]) => {
            const active = activeDay === day;
            const sample = new Date(ds[0].start);
            return (
              <button
                key={day}
                type="button"
                onClick={() => setActiveDay(day)}
                aria-pressed={active}
                style={{
                  flex: '0 0 auto',
                  padding: '8px 13px',
                  border: active ? '1.5px solid var(--text)' : '1px solid var(--border)',
                  background: active ? 'var(--text)' : '#fff',
                  color: active ? '#fff' : 'var(--text-2)',
                  borderRadius: 8,
                  fontSize: 12.5,
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  letterSpacing: '-0.005em',
                  transition: 'background 100ms, color 100ms, border-color 100ms',
                }}
              >
                {dayFmt.format(sample)} · {ds.length}
              </button>
            );
          })}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
            gap: 6,
          }}
        >
          {daySlots.map((slot) => {
            const start = new Date(slot.start);
            const value = `${slot.start}|${slot.end}`;
            const active = selectedSlot === value;
            return (
              <label
                key={value}
                style={{
                  padding: '9px 8px',
                  border: active ? '1.5px solid var(--text)' : '1px solid var(--border)',
                  borderRadius: 8,
                  textAlign: 'center',
                  fontSize: 12.5,
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  background: active ? 'var(--text)' : '#fff',
                  color: active ? '#fff' : 'var(--text-2)',
                  letterSpacing: '-0.005em',
                  transition: 'background 100ms, color 100ms, border-color 100ms',
                }}
              >
                <input
                  type="radio"
                  name="slot-selector"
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
      </Section>

      <Section title="Datos de contacto">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Input name="clientName" label="Nombre y apellido" required placeholder="María García" autoComplete="name" />
          <Input name="clientEmail" label="Email" type="email" required placeholder="vos@empresa.com" autoComplete="email" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
          <Input name="company" label="Empresa" placeholder="Nombre de tu empresa" autoComplete="organization" />
          <SelectField name="industry" label="Rubro">
            {INDUSTRIES.map((it) => (
              <option key={it.value} value={it.value}>{it.label}</option>
            ))}
          </SelectField>
        </div>
        <div style={{ marginTop: 10 }}>
          <Label htmlFor="problem">¿Qué problema te trae?</Label>
          <textarea
            id="problem"
            name="problem"
            placeholder="En 1-2 frases — para llegar preparados a la call"
            rows={3}
            maxLength={500}
            style={textareaStyle}
          />
        </div>
      </Section>

      <input type="hidden" name="startAt" value={selectedSlot.split('|')[0] ?? ''} />
      <input type="hidden" name="endAt" value={selectedSlot.split('|')[1] ?? ''} />

      {bookingState.status === 'error' && (
        <div style={errorBoxStyle}>{bookingState.message}</div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <p style={{ fontSize: 11.5, color: 'var(--text-3)', margin: 0, maxWidth: 320 }}>
          {selectedSlot ? (
            <>
              Vas a reservar el{' '}
              <strong>{fullDayFmt.format(new Date(selectedSlot.split('|')[0]))}</strong> a las{' '}
              {timeFmt.format(new Date(selectedSlot.split('|')[0]))}.
            </>
          ) : (
            'Elegí un horario para confirmar.'
          )}
        </p>
        <button
          type="submit"
          disabled={!selectedSlot || pending}
          className={`${s.btn} ${s.btnPrimary}`}
          style={{
            padding: '11px 22px',
            fontSize: 13.5,
            opacity: !selectedSlot || pending ? 0.5 : 1,
            cursor: !selectedSlot || pending ? 'not-allowed' : 'pointer',
          }}
        >
          {pending ? 'Reservando…' : 'Confirmar reunión'}
        </button>
      </div>
    </form>
  );
}

// ─── Success state ──────────────────────────────────────────────────

type SuccessState =
  | (KnownRequestState & { status: 'success' })
  | (SubmitBookingState & { status: 'success' });

function isBookingSuccess(
  state: SuccessState,
): state is SubmitBookingState & { status: 'success' } {
  return 'booking' in state;
}

function RequestSuccess({ state }: { state: SuccessState }) {
  const email = isBookingSuccess(state) ? state.booking.clientEmail : state.clientEmail;
  const accountCreated = isBookingSuccess(state)
    ? state.booking.accountCreated
    : state.accountCreated;
  const initialPassword = isBookingSuccess(state)
    ? state.booking.initialPassword
    : state.initialPassword;
  const emailSent = isBookingSuccess(state) ? state.booking.emailSent : state.emailSent;
  const loginUrl = isBookingSuccess(state) ? state.booking.loginUrl : state.loginUrl;

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(76,183,130,0.15)',
            color: '#3a9269',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>
            {isBookingSuccess(state) ? '¡Reunión reservada!' : '¡Solicitud enviada!'}
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)' }}>
            Te confirmamos a <strong>{email}</strong>. {isBookingSuccess(state) ? 'Te esperamos en la call.' : 'El equipo te contacta dentro de las 24 h.'}
          </p>
        </div>
      </div>

      {accountCreated && initialPassword && (
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: 14,
            background: '#fafaf6',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 6 }}>
            Tu acceso al portal Aios
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 8 }}>
            {emailSent ? (
              <>Te mandamos las credenciales a {email}. Revisá tu bandeja (y promociones por las dudas).</>
            ) : (
              <>Anotá la contraseña temporal de acá abajo. No la vamos a volver a mostrar.</>
            )}
          </div>
          <div style={{ fontSize: 13, display: 'grid', gap: 4 }}>
            <span><strong>Email:</strong> {email}</span>
            <span><strong>Contraseña:</strong> <span style={{ fontFamily: 'monospace' }}>{initialPassword}</span></span>
          </div>
        </div>
      )}

      <a
        href={loginUrl}
        target="_blank"
        rel="noreferrer"
        className={`${s.btn} ${s.btnPrimary}`}
        style={{ justifyContent: 'center', padding: '11px 22px', fontSize: 13.5 }}
      >
        Entrar al portal →
      </a>
    </div>
  );
}

// ─── Form atoms ─────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <div
        style={{
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--text-3)',
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      {children}
    </section>
  );
}

function Label({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: 'var(--text-3)',
      }}
    >
      {children}
    </label>
  );
}

function Input({
  name,
  label,
  ...rest
}: {
  name: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `req-${name}`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Label htmlFor={id}>{label}</Label>
      <input id={id} name={name} {...rest} style={inputStyle} />
    </div>
  );
}

function SelectField({
  name,
  label,
  children,
}: {
  name: string;
  label: string;
  children: React.ReactNode;
}) {
  const id = `req-${name}`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Label htmlFor={id}>{label}</Label>
      <select id={id} name={name} style={inputStyle} defaultValue="">
        {children}
      </select>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: '#ffffff',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '9px 12px',
  fontSize: 13,
  color: 'var(--text)',
  fontFamily: 'inherit',
  outline: 'none',
  letterSpacing: '-0.003em',
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: 'vertical',
  minHeight: 72,
  width: '100%',
  display: 'block',
  lineHeight: 1.5,
};

const errorBoxStyle: React.CSSProperties = {
  padding: '10px 12px',
  border: '1px solid rgba(235, 87, 87, 0.30)',
  background: 'rgba(235, 87, 87, 0.06)',
  color: '#b94646',
  borderRadius: 8,
  fontSize: 12.5,
};

const emptyBoxStyle: React.CSSProperties = {
  padding: 20,
  border: '1px dashed var(--border)',
  borderRadius: 10,
  textAlign: 'center',
  fontSize: 13,
  color: 'var(--text-3)',
};
