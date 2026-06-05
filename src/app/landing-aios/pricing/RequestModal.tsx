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

// ─── Public API ─────────────────────────────────────────────────────

export type RequestModalMode = 'project' | 'subscription' | null;

// ─── Tokens ─────────────────────────────────────────────────────────

const ACCENT = '#5e6ad2';
const ACCENT_SOFT = 'rgba(94, 106, 210, 0.10)';
const ACCENT_RING = '0 0 0 4px rgba(94, 106, 210, 0.18)';
const BORDER = 'var(--border)';
const TEXT = 'var(--text)';
const TEXT_2 = 'var(--text-2)';
const TEXT_3 = 'var(--text-3)';

const INDUSTRIES = [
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
] as const;

const projects = catalog.filter((c) => c.kind === 'project');
const subscriptions = catalog.filter((c) => c.kind === 'subscription');

const moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const dayFmt = new Intl.DateTimeFormat('es-AR', { weekday: 'short', day: 'numeric', month: 'short' });
const fullDayFmt = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
const timeFmt = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const BOOKING_TZ = 'America/Argentina/Buenos_Aires';

function ymdInTz(date: Date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: BOOKING_TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

type Tab = 'know' | 'schedule';

// ─── Root ───────────────────────────────────────────────────────────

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

  const isProject = mode === 'project';
  const eyebrow = isProject ? 'PRESUPUESTO' : 'SUSCRIPCIÓN';
  const title = isProject ? 'Pedir presupuesto de un proyecto' : 'Activar una suscripción';
  const subtitle = isProject
    ? 'Contanos qué necesitás. Te mandamos presupuesto en menos de 48 horas.'
    : 'Elegí el plan que mejor encaje con tu operación. Alta inmediata, sin permanencia.';

  return createPortal(
    <>
      <style>{`
        @keyframes aiosModalIn {
          from { opacity: 0; transform: translateY(8px) scale(0.985); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes aiosBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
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
          background: 'rgba(8, 9, 12, 0.55)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          zIndex: 1000,
          padding: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'aiosBackdropIn 200ms ease-out',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 980,
            maxHeight: '92vh',
            background: '#ffffff',
            borderRadius: 18,
            border: '1px solid rgba(10, 10, 10, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow:
              '0 32px 80px -16px rgba(10, 12, 24, 0.40), 0 1px 0 rgba(255,255,255,0.6) inset',
            overflow: 'hidden',
            animation: 'aiosModalIn 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* ─── Header ─── */}
          <header
            style={{
              padding: '26px 32px 22px',
              background: '#fafaf6',
              borderBottom: `1px solid ${BORDER}`,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 32,
                height: 32,
                borderRadius: 8,
                border: `1px solid ${BORDER}`,
                background: '#fff',
                cursor: 'pointer',
                color: TEXT_3,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 120ms, color 120ms, border-color 120ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = TEXT;
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = TEXT;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.color = TEXT_3;
                e.currentTarget.style.borderColor = BORDER;
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.10em',
                color: ACCENT,
                marginBottom: 8,
              }}
            >
              {eyebrow}
            </div>
            <h2
              id="request-modal-title"
              style={{
                fontSize: 26,
                fontWeight: 600,
                margin: 0,
                letterSpacing: '-0.025em',
                color: TEXT,
                lineHeight: 1.15,
                paddingRight: 40,
              }}
            >
              {title}
            </h2>
            <p
              style={{
                fontSize: 14,
                color: TEXT_2,
                margin: '8px 0 18px',
                lineHeight: 1.55,
                maxWidth: 580,
              }}
            >
              {subtitle}
            </p>

            <SegmentedTabs
              tab={tab}
              onChange={setTab}
              knowLabel={isProject ? 'Sé lo que quiero' : 'Elegir plan'}
            />
          </header>

          {/* ─── Body ─── */}
          <div
            style={{
              overflowY: 'auto',
              padding: '28px 32px 32px',
              flex: 1,
              background: '#ffffff',
            }}
          >
            {tab === 'know' ? <KnowTab mode={mode} /> : <ScheduleTab mode={mode} />}
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
}

// ─── Segmented tabs ─────────────────────────────────────────────────

function SegmentedTabs({
  tab,
  onChange,
  knowLabel,
}: {
  tab: Tab;
  onChange: (t: Tab) => void;
  knowLabel: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        display: 'inline-flex',
        padding: 4,
        gap: 4,
        background: '#fff',
        border: `1px solid ${BORDER}`,
        borderRadius: 10,
      }}
    >
      <SegmentedTab
        active={tab === 'know'}
        onClick={() => onChange('know')}
        label={knowLabel}
        icon={
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        }
      />
      <SegmentedTab
        active={tab === 'schedule'}
        onClick={() => onChange('schedule')}
        label="Agendar reunión"
        icon={
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        }
      />
    </div>
  );
}

function SegmentedTab({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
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
        gap: 8,
        padding: '9px 16px',
        border: 'none',
        background: active ? TEXT : 'transparent',
        color: active ? '#fff' : TEXT_3,
        fontSize: 13,
        fontWeight: active ? 600 : 500,
        cursor: 'pointer',
        borderRadius: 7,
        letterSpacing: '-0.01em',
        transition: 'background 140ms, color 140ms',
      }}
    >
      {icon}
      {label}
    </button>
  );
}

// ─── Step indicator ─────────────────────────────────────────────────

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
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
      }}
    >
      {([1, 2] as const).map((n) => {
        const active = current === n;
        const done = current > n;
        const reachable = n === 1 || done || active;
        return (
          <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              disabled={!reachable}
              onClick={() => onJump(n)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: 0,
                background: 'transparent',
                border: 'none',
                cursor: reachable ? 'pointer' : 'default',
                color: active ? TEXT : done ? TEXT_2 : TEXT_3,
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                letterSpacing: '-0.005em',
              }}
            >
              <span
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  background: active ? ACCENT : done ? TEXT : '#fff',
                  border: active ? 'none' : done ? 'none' : `1.5px solid ${BORDER}`,
                  color: active || done ? '#fff' : TEXT_3,
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: active ? ACCENT_RING : 'none',
                  transition: 'background 140ms, box-shadow 140ms',
                }}
              >
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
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
                  width: 36,
                  height: 1,
                  background: done ? TEXT : BORDER,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

// ─── Know tab (2 steps) ─────────────────────────────────────────────

function KnowTab({ mode }: { mode: NonNullable<RequestModalMode> }) {
  const items = mode === 'project' ? projects : subscriptions;
  const [step, setStep] = useState<1 | 2>(1);
  const [selected, setSelected] = useState<ServiceUnit | ''>('');
  const [state, setState] = useState<KnownRequestState>({ status: 'idle' });
  const [pending, setPending] = useState(false);

  if (state.status === 'success') return <RequestSuccess state={state} />;

  const selectedItem = selected ? items.find((it) => it.unit === selected) : undefined;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selected) {
      setState({ status: 'error', message: mode === 'project' ? 'Elegí un tipo de proyecto.' : 'Elegí un plan.' });
      return;
    }
    const data = new FormData(e.currentTarget);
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
    <div>
      <StepIndicator
        current={step}
        labels={[mode === 'project' ? 'Tipo de proyecto' : 'Elegir plan', 'Tus datos']}
        onJump={(t) => {
          if (t === 1) setStep(1);
          if (t === 2 && selected) setStep(2);
        }}
      />

      {step === 1 ? (
        <Step1Selection
          items={items}
          selected={selected}
          onSelect={setSelected}
          onNext={() => setStep(2)}
        />
      ) : (
        <Step2Form
          selectedItem={selectedItem}
          onBack={() => setStep(1)}
          onSubmit={onSubmit}
          mode={mode}
          pending={pending}
          error={state.status === 'error' ? state.message : null}
        />
      )}
    </div>
  );
}

// ─── Step 1: catalog selection ──────────────────────────────────────

function Step1Selection({
  items,
  selected,
  onSelect,
  onNext,
}: {
  items: CatalogItem[];
  selected: ServiceUnit | '';
  onSelect: (u: ServiceUnit) => void;
  onNext: () => void;
}) {
  const selectedItem = selected ? items.find((it) => it.unit === selected) : undefined;
  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
        }}
      >
        {items.map((it) => (
          <CatalogChoice
            key={it.unit}
            item={it}
            active={selected === it.unit}
            onClick={() => onSelect(it.unit)}
          />
        ))}
      </div>

      <FooterBar
        helper={
          selectedItem ? (
            <>
              Elegiste{' '}
              <strong style={{ color: TEXT }}>{selectedItem.title}</strong>
            </>
          ) : (
            'Elegí una opción para continuar.'
          )
        }
        primary={
          <PrimaryButton onClick={onNext} disabled={!selected}>
            Continuar
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </PrimaryButton>
        }
      />
    </div>
  );
}

// ─── Step 2: contact form ───────────────────────────────────────────

function Step2Form({
  selectedItem,
  onBack,
  onSubmit,
  mode,
  pending,
  error,
}: {
  selectedItem: CatalogItem | undefined;
  onBack: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  mode: NonNullable<RequestModalMode>;
  pending: boolean;
  error: string | null;
}) {
  return (
    <form onSubmit={onSubmit}>
      {selectedItem && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 16px',
            background: ACCENT_SOFT,
            border: `1.5px solid ${ACCENT}`,
            borderRadius: 12,
            marginBottom: 22,
          }}
        >
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: ACCENT,
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: ACCENT,
                marginBottom: 2,
              }}
            >
              ELEGIDO
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: TEXT, letterSpacing: '-0.005em' }}>
              {selectedItem.title}
            </div>
            <div style={{ fontSize: 12, color: TEXT_3, marginTop: 1 }}>
              {selectedItem.kind === 'subscription' && selectedItem.monthlyPrice !== null
                ? `${moneyFmt.format(selectedItem.monthlyPrice)} / mes`
                : selectedItem.timeline ?? ''}
            </div>
          </div>
          <button
            type="button"
            onClick={onBack}
            style={{
              background: '#fff',
              border: `1px solid ${ACCENT}`,
              color: ACCENT,
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              padding: '7px 12px',
              borderRadius: 8,
              flexShrink: 0,
            }}
          >
            Cambiar
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <Input name="clientName" label="Nombre y apellido" required placeholder="María García" autoComplete="name" />
        <Input name="clientEmail" label="Email" type="email" required placeholder="vos@empresa.com" autoComplete="email" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <Input name="company" label="Empresa" placeholder="Nombre de tu empresa" autoComplete="organization" />
        <SelectField name="industry" label="Rubro">
          {INDUSTRIES.map((it) => (
            <option key={it.value} value={it.value}>
              {it.label}
            </option>
          ))}
        </SelectField>
      </div>
      <div>
        <Label htmlFor="notes">
          {mode === 'project' ? 'Qué problema querés resolver' : 'Cualquier detalle que sume (opcional)'}
        </Label>
        <textarea
          id="notes"
          name="notes"
          placeholder={
            mode === 'project'
              ? 'En 1-2 frases — lo usamos para preparar tu presupuesto.'
              : 'Por ejemplo: arrancamos el mes que viene, somos 12 personas.'
          }
          rows={3}
          maxLength={500}
          style={textareaStyle}
        />
      </div>

      {error && <div style={{ ...errorBoxStyle, marginTop: 14 }}>{error}</div>}

      <FooterBar
        helper="Te creamos cuenta gratis en el portal Aios. Acceso por mail."
        secondary={
          <BackButton onClick={onBack}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Atrás
          </BackButton>
        }
        primary={
          <PrimaryButton type="submit" disabled={pending}>
            {pending ? 'Enviando…' : mode === 'project' ? 'Pedir presupuesto' : 'Solicitar suscripción'}
          </PrimaryButton>
        }
      />
    </form>
  );
}

// ─── Schedule tab ───────────────────────────────────────────────────

function ScheduleTab({ mode }: { mode: NonNullable<RequestModalMode> }) {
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

  if (bookingState.status === 'success') return <RequestSuccess state={bookingState} />;

  if (slots === null) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center', fontSize: 13, color: TEXT_3 }}>
        Buscando horarios disponibles…
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div style={emptyBoxStyle}>
        No hay horarios en las próximas 2 semanas. Escribinos a{' '}
        <a href="mailto:hola@aios.studio" style={{ color: TEXT, fontWeight: 600 }}>hola@aios.studio</a>{' '}
        y coordinamos por fuera.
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
    <form action={formAction}>
      <SectionHeader
        title="Elegí día y horario"
        sub={
          mode === 'project'
            ? 'Llamada de 1 hora para entender tu proyecto. La usamos para armar el presupuesto.'
            : 'Llamada de 1 hora con el equipo. Te asesoramos para elegir el plan ideal.'
        }
      />

      <div
        style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          paddingBottom: 4,
          marginBottom: 14,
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
                padding: '10px 14px',
                border: active ? `1.5px solid ${TEXT}` : `1px solid ${BORDER}`,
                background: active ? TEXT : '#fff',
                color: active ? '#fff' : TEXT_2,
                borderRadius: 9,
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                textTransform: 'capitalize',
                letterSpacing: '-0.005em',
                transition: 'background 120ms, color 120ms, border-color 120ms',
              }}
            >
              {dayFmt.format(sample)} <span style={{ opacity: 0.6 }}>· {ds.length}</span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(86px, 1fr))',
          gap: 8,
          marginBottom: 24,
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
                padding: '11px 8px',
                border: active ? `2px solid ${ACCENT}` : `1px solid ${BORDER}`,
                background: active ? ACCENT : '#fff',
                color: active ? '#fff' : TEXT_2,
                borderRadius: 9,
                textAlign: 'center',
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                letterSpacing: '-0.005em',
                boxShadow: active ? ACCENT_RING : 'none',
                transition: 'background 120ms, color 120ms, border-color 120ms, box-shadow 120ms',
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

      <SectionHeader title="Datos de contacto" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <Input name="clientName" label="Nombre y apellido" required placeholder="María García" autoComplete="name" />
        <Input name="clientEmail" label="Email" type="email" required placeholder="vos@empresa.com" autoComplete="email" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <Input name="company" label="Empresa" placeholder="Nombre de tu empresa" autoComplete="organization" />
        <SelectField name="industry" label="Rubro">
          {INDUSTRIES.map((it) => (
            <option key={it.value} value={it.value}>
              {it.label}
            </option>
          ))}
        </SelectField>
      </div>
      <div>
        <Label htmlFor="problem">¿Qué problema te trae?</Label>
        <textarea
          id="problem"
          name="problem"
          placeholder="En 1-2 frases — para llegar preparados a la call."
          rows={3}
          maxLength={500}
          style={textareaStyle}
        />
      </div>

      <input type="hidden" name="startAt" value={selectedSlot.split('|')[0] ?? ''} />
      <input type="hidden" name="endAt" value={selectedSlot.split('|')[1] ?? ''} />

      {bookingState.status === 'error' && (
        <div style={{ ...errorBoxStyle, marginTop: 14 }}>{bookingState.message}</div>
      )}

      <FooterBar
        helper={
          selectedSlot ? (
            <>
              <strong style={{ color: TEXT, textTransform: 'capitalize' }}>
                {fullDayFmt.format(new Date(selectedSlot.split('|')[0]))}
              </strong>{' '}
              · {timeFmt.format(new Date(selectedSlot.split('|')[0]))} (ART)
            </>
          ) : (
            'Elegí un horario para confirmar.'
          )
        }
        primary={
          <PrimaryButton type="submit" disabled={!selectedSlot || pending}>
            {pending ? 'Reservando…' : 'Confirmar reunión'}
          </PrimaryButton>
        }
      />
    </form>
  );
}

// ─── Catalog choice card ────────────────────────────────────────────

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
        padding: '18px 18px 16px',
        paddingRight: 40,
        borderRadius: 14,
        border: active ? `2px solid ${ACCENT}` : `1px solid ${BORDER}`,
        background: active ? ACCENT_SOFT : '#fff',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        boxShadow: active
          ? `${ACCENT_RING}, 0 12px 28px -12px rgba(94,106,210,0.35)`
          : '0 1px 2px rgba(10,10,10,0.03)',
        transform: active ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'background 160ms, border-color 160ms, box-shadow 160ms, transform 160ms',
        minHeight: 132,
        outline: 'none',
      }}
      onMouseEnter={(e) => {
        if (active) return;
        e.currentTarget.style.borderColor = 'rgba(10,10,10,0.20)';
        e.currentTarget.style.boxShadow = '0 4px 12px -4px rgba(10,10,10,0.08)';
      }}
      onMouseLeave={(e) => {
        if (active) return;
        e.currentTarget.style.borderColor = BORDER;
        e.currentTarget.style.boxShadow = '0 1px 2px rgba(10,10,10,0.03)';
      }}
    >
      <span
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: active ? ACCENT : TEXT,
          letterSpacing: '-0.01em',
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
          fontSize: 12,
          color: TEXT_3,
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '3em',
        }}
      >
        {item.tagline}
      </span>
      <span
        style={{
          marginTop: 'auto',
          paddingTop: 10,
          fontSize: 12,
          fontWeight: 600,
          color: active ? ACCENT : TEXT_2,
          letterSpacing: '-0.005em',
        }}
      >
        {item.kind === 'subscription' && item.monthlyPrice !== null
          ? `${moneyFmt.format(item.monthlyPrice)} /mes`
          : item.timeline ?? ''}
      </span>

      <span
        style={{
          position: 'absolute',
          top: 14,
          right: 14,
          width: 22,
          height: 22,
          borderRadius: '50%',
          background: active ? ACCENT : '#fff',
          border: active ? `2px solid ${ACCENT}` : `1.5px solid ${BORDER}`,
          color: '#fff',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 160ms, border-color 160ms',
          boxShadow: active ? '0 0 0 3px rgba(94,106,210,0.25)' : 'none',
        }}
        aria-hidden="true"
      >
        {active && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>
    </button>
  );
}

// ─── Success ────────────────────────────────────────────────────────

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
  const accountCreated = isBookingSuccess(state) ? state.booking.accountCreated : state.accountCreated;
  const initialPassword = isBookingSuccess(state) ? state.booking.initialPassword : state.initialPassword;
  const emailSent = isBookingSuccess(state) ? state.booking.emailSent : state.emailSent;
  const loginUrl = isBookingSuccess(state) ? state.booking.loginUrl : state.loginUrl;

  return (
    <div style={{ display: 'grid', gap: 22, paddingTop: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'rgba(76,183,130,0.15)',
            color: '#3a9269',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <div>
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em' }}>
            {isBookingSuccess(state) ? '¡Reunión reservada!' : '¡Solicitud enviada!'}
          </div>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: TEXT_3, lineHeight: 1.5 }}>
            Te confirmamos a <strong>{email}</strong>.{' '}
            {isBookingSuccess(state)
              ? 'Te esperamos en la call.'
              : 'El equipo te contacta dentro de las 24 h.'}
          </p>
        </div>
      </div>

      {accountCreated && initialPassword && (
        <div
          style={{
            border: `1px solid ${BORDER}`,
            borderRadius: 12,
            padding: 16,
            background: '#fafaf6',
          }}
        >
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: TEXT_3,
              marginBottom: 8,
            }}
          >
            Tu acceso al portal Aios
          </div>
          <div style={{ fontSize: 13, color: TEXT_2, marginBottom: 10, lineHeight: 1.55 }}>
            {emailSent
              ? `Te mandamos las credenciales a ${email}. Revisá tu bandeja (y promociones por las dudas).`
              : 'Anotá la contraseña temporal de acá abajo. No la vamos a volver a mostrar.'}
          </div>
          <div style={{ fontSize: 13, display: 'grid', gap: 6 }}>
            <span><strong>Email:</strong> {email}</span>
            <span>
              <strong>Contraseña:</strong>{' '}
              <span style={{ fontFamily: 'monospace', letterSpacing: '0.02em' }}>{initialPassword}</span>
            </span>
          </div>
        </div>
      )}

      <a
        href={loginUrl}
        target="_blank"
        rel="noreferrer"
        className={`${s.btn} ${s.btnPrimary}`}
        style={{ justifyContent: 'center', padding: '12px 22px', fontSize: 13.5 }}
      >
        Entrar al portal →
      </a>
    </div>
  );
}

// ─── Footer bar ─────────────────────────────────────────────────────

function FooterBar({
  helper,
  secondary,
  primary,
}: {
  helper: React.ReactNode;
  secondary?: React.ReactNode;
  primary: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        paddingTop: 22,
        marginTop: 22,
        borderTop: `1px solid ${BORDER}`,
      }}
    >
      <span style={{ fontSize: 12.5, color: TEXT_3, maxWidth: 380 }}>{helper}</span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        {secondary}
        {primary}
      </span>
    </div>
  );
}

function PrimaryButton({
  type = 'button',
  onClick,
  disabled,
  children,
}: {
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '11px 22px',
        background: disabled ? 'rgba(10,10,10,0.35)' : TEXT,
        color: '#fff',
        border: 'none',
        borderRadius: 10,
        fontSize: 13.5,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        letterSpacing: '-0.005em',
        transition: 'background 120ms, opacity 120ms',
        opacity: disabled ? 0.7 : 1,
      }}
    >
      {children}
    </button>
  );
}

function BackButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '11px 16px',
        background: '#fff',
        color: TEXT_2,
        border: `1px solid ${BORDER}`,
        borderRadius: 10,
        fontSize: 13,
        fontWeight: 500,
        cursor: 'pointer',
        letterSpacing: '-0.005em',
      }}
    >
      {children}
    </button>
  );
}

// ─── Form atoms ─────────────────────────────────────────────────────

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: TEXT, letterSpacing: '-0.005em' }}>
        {title}
      </div>
      {sub && (
        <p style={{ fontSize: 12, color: TEXT_3, margin: '4px 0 0', lineHeight: 1.5 }}>{sub}</p>
      )}
    </div>
  );
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: TEXT_3,
        display: 'block',
        marginBottom: 6,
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
}: { name: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `req-${name}`;
  return (
    <div>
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
    <div>
      <Label htmlFor={id}>{label}</Label>
      <select id={id} name={name} style={inputStyle} defaultValue="">
        {children}
      </select>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: '#ffffff',
  border: `1px solid ${BORDER}`,
  borderRadius: 9,
  padding: '11px 13px',
  fontSize: 13.5,
  color: TEXT,
  fontFamily: 'inherit',
  outline: 'none',
  letterSpacing: '-0.003em',
  width: '100%',
  boxSizing: 'border-box',
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: 'vertical',
  minHeight: 80,
  display: 'block',
  lineHeight: 1.55,
};

const errorBoxStyle: React.CSSProperties = {
  padding: '12px 14px',
  border: '1px solid rgba(235, 87, 87, 0.30)',
  background: 'rgba(235, 87, 87, 0.06)',
  color: '#b94646',
  borderRadius: 10,
  fontSize: 13,
};

const emptyBoxStyle: React.CSSProperties = {
  padding: 24,
  border: `1px dashed ${BORDER}`,
  borderRadius: 12,
  textAlign: 'center',
  fontSize: 13,
  color: TEXT_3,
  lineHeight: 1.55,
};
