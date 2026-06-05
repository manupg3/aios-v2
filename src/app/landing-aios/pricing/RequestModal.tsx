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

// ─── Public API ────────────────────────────────────────────────────

export type RequestModalMode = 'project' | 'subscription' | null;

// ─── Tokens ────────────────────────────────────────────────────────

const ACCENT = '#5e6ad2';
const ACCENT_DARK = '#4a55b8';
const ACCENT_SOFT = 'rgba(94, 106, 210, 0.10)';
const ACCENT_RING = '0 0 0 4px rgba(94, 106, 210, 0.18)';
const GREEN = '#3a9269';
const GREEN_SOFT = 'rgba(76, 183, 130, 0.15)';
const AMBER = '#b47a1d';
const AMBER_SOFT = 'rgba(242, 169, 59, 0.15)';
const BORDER = '#e6e6e3';
const TEXT = '#0c0d10';
const TEXT_2 = '#3a3a36';
const TEXT_3 = '#6f7689';
const SURFACE = '#fafaf6';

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

// Highlighted catalog units — show a 'Más solicitado' or 'Recomendado' badge.
const POPULAR_UNITS: Record<string, string> = {
  ai_audit: 'Más solicitado',
  ai_ops: 'Más contratado',
};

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

// ─── Modal root ────────────────────────────────────────────────────

export function RequestModal({
  mode,
  onClose,
}: {
  mode: RequestModalMode;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>('know');
  const [step, setStep] = useState<1 | 2>(1);
  const [selected, setSelected] = useState<ServiceUnit | ''>('');
  const [knownState, setKnownState] = useState<KnownRequestState>({ status: 'idle' });
  const [pending, setPending] = useState(false);

  // Scheduling state lives at the modal level so the footer can drive the
  // submit while the form fields live inside the body.
  const [slots, setSlots] = useState<AvailableSlot[] | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [activeDay, setActiveDay] = useState<string>('');
  const [bookingState, formAction, bookingPending] = useActionState<SubmitBookingState, FormData>(
    submitBooking,
    { status: 'idle' },
  );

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

  useEffect(() => {
    if (tab !== 'schedule' || slots !== null) return;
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
  }, [tab, slots]);

  if (!mode || typeof document === 'undefined') return null;

  const isProject = mode === 'project';
  const items = isProject ? projects : subscriptions;
  const selectedItem = selected ? items.find((it) => it.unit === selected) : undefined;
  const knowSuccess = knownState.status === 'success';
  const bookingSuccess = bookingState.status === 'success';
  const success = knowSuccess || bookingSuccess;

  const submitKnown = async (form: FormData) => {
    if (!selected) {
      setKnownState({ status: 'error', message: isProject ? 'Elegí un tipo de proyecto.' : 'Elegí un plan.' });
      return;
    }
    setPending(true);
    setKnownState({ status: 'idle' });
    const result = await submitKnownRequest({
      unit: selected,
      type: isProject ? 'quote' : 'subscribe',
      clientName: String(form.get('clientName') ?? ''),
      clientEmail: String(form.get('clientEmail') ?? ''),
      company: String(form.get('company') ?? '') || undefined,
      industry: String(form.get('industry') ?? '') || undefined,
      notes: String(form.get('notes') ?? '') || undefined,
    });
    setPending(false);
    setKnownState(result);
  };

  return createPortal(
    <>
      <style>{`
        @keyframes aiosModalIn {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes aiosBackdropIn { from { opacity: 0; } to { opacity: 1; } }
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
            maxWidth: 1040,
            maxHeight: '92vh',
            background: '#ffffff',
            borderRadius: 16,
            border: '1px solid rgba(10, 10, 10, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 32px 80px -16px rgba(10, 12, 24, 0.45)',
            overflow: 'hidden',
            animation: 'aiosModalIn 240ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* ─── HEADER ─── */}
          <Header
            mode={mode}
            tab={tab}
            onTabChange={(t) => {
              setTab(t);
            }}
            step={step}
            onClose={onClose}
            knowItemCount={items.length}
            success={success}
          />

          {/* ─── BODY ─── */}
          <div
            style={{
              overflowY: 'auto',
              padding: '24px 32px 24px',
              flex: 1,
              background: '#ffffff',
            }}
          >
            {success ? (
              <RequestSuccess
                state={
                  knowSuccess
                    ? (knownState as KnownRequestState & { status: 'success' })
                    : (bookingState as SubmitBookingState & { status: 'success' })
                }
              />
            ) : tab === 'know' ? (
              step === 1 ? (
                <Step1Selection
                  items={items}
                  selected={selected}
                  onSelect={setSelected}
                />
              ) : (
                <Step2Form
                  selectedItem={selectedItem}
                  mode={mode}
                  onChangeSelected={() => setStep(1)}
                  errorMessage={knownState.status === 'error' ? knownState.message : null}
                />
              )
            ) : (
              <ScheduleBody
                mode={mode}
                slots={slots}
                activeDay={activeDay}
                onDayChange={setActiveDay}
                selectedSlot={selectedSlot}
                onSelectSlot={setSelectedSlot}
                errorMessage={bookingState.status === 'error' ? bookingState.message : null}
                formAction={formAction}
              />
            )}
          </div>

          {/* ─── FOOTER ─── */}
          {!success && (
            <Footer
              tab={tab}
              step={step}
              mode={mode}
              selectedItem={selectedItem}
              selectedSlot={selectedSlot}
              pending={pending || bookingPending}
              onContinue={() => setStep(2)}
              onBack={() => setStep(1)}
              onSubmitKnown={submitKnown}
            />
          )}
        </div>
      </div>
    </>,
    document.body,
  );
}

// ─── Header ────────────────────────────────────────────────────────

function Header({
  mode,
  tab,
  onTabChange,
  step,
  onClose,
  knowItemCount,
  success,
}: {
  mode: NonNullable<RequestModalMode>;
  tab: Tab;
  onTabChange: (t: Tab) => void;
  step: 1 | 2;
  onClose: () => void;
  knowItemCount: number;
  success: boolean;
}) {
  const isProject = mode === 'project';
  const eyebrow = isProject ? 'Presupuesto' : 'Suscripción';
  const title = isProject ? 'Pedir presupuesto de un proyecto' : 'Activar una suscripción';
  const subtitle = isProject
    ? 'Contanos qué necesitás. Presupuesto en menos de 48 horas, sin compromiso.'
    : 'Elegí el plan que mejor encaje. Alta inmediata, baja cuando quieras.';

  return (
    <header
      style={{
        padding: '24px 32px 18px',
        background: SURFACE,
        borderBottom: `1px solid ${BORDER}`,
        position: 'relative',
      }}
    >
      {/* Top row of badges + close */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <Pill color={ACCENT} variant="solid" icon={isProject ? <FolderIcon /> : <RepeatIcon />}>
            {eyebrow}
          </Pill>
          {!success && tab === 'know' && (
            <Pill color={TEXT} variant="outline">
              Paso {step} de 2
            </Pill>
          )}
          {!success && tab === 'schedule' && (
            <Pill color={GREEN} variant="soft" icon={<ClockIcon />}>
              Llamada de 1 hora
            </Pill>
          )}
          {success && (
            <Pill color={GREEN} variant="solid" icon={<CheckIcon />}>
              Listo
            </Pill>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          style={{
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
          <CloseIcon />
        </button>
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
          maxWidth: 620,
        }}
      >
        {subtitle}
      </p>

      <SegmentedTabs
        tab={tab}
        onChange={onTabChange}
        knowLabel={isProject ? 'Sé lo que quiero' : 'Elegir plan'}
        knowCount={knowItemCount}
      />
    </header>
  );
}

// ─── Tabs ──────────────────────────────────────────────────────────

function SegmentedTabs({
  tab,
  onChange,
  knowLabel,
  knowCount,
}: {
  tab: Tab;
  onChange: (t: Tab) => void;
  knowLabel: string;
  knowCount: number;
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
        borderRadius: 11,
      }}
    >
      <SegmentedTab
        active={tab === 'know'}
        onClick={() => onChange('know')}
        label={knowLabel}
        badge={knowCount}
        icon={<ListIcon />}
      />
      <SegmentedTab
        active={tab === 'schedule'}
        onClick={() => onChange('schedule')}
        label="Agendar reunión"
        icon={<CalendarIcon />}
      />
    </div>
  );
}

function SegmentedTab({
  active,
  onClick,
  label,
  icon,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
  badge?: number;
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
        padding: '9px 14px',
        border: 'none',
        background: active
          ? `linear-gradient(135deg, ${ACCENT} 0%, ${ACCENT_DARK} 100%)`
          : 'transparent',
        color: active ? '#fff' : TEXT_2,
        fontSize: 13,
        fontWeight: active ? 600 : 500,
        cursor: 'pointer',
        borderRadius: 8,
        letterSpacing: '-0.005em',
        transition: 'background 160ms, color 160ms',
        boxShadow: active ? '0 4px 14px -4px rgba(94,106,210,0.45)' : 'none',
      }}
    >
      <span style={{ display: 'inline-flex', opacity: active ? 1 : 0.8 }}>{icon}</span>
      {label}
      {badge !== undefined && (
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            padding: '1px 7px',
            borderRadius: 999,
            background: active ? 'rgba(255,255,255,0.22)' : 'rgba(10,10,10,0.06)',
            color: active ? '#fff' : TEXT_3,
            letterSpacing: '0.03em',
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

// ─── Step indicator ────────────────────────────────────────────────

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
        gap: 14,
        marginBottom: 22,
      }}
    >
      {([1, 2] as const).map((n) => {
        const active = current === n;
        const done = current > n;
        const reachable = n === 1 || done || active;
        return (
          <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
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
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: active
                    ? `linear-gradient(135deg, ${ACCENT} 0%, ${ACCENT_DARK} 100%)`
                    : done
                    ? GREEN
                    : '#fff',
                  border: active || done ? 'none' : `1.5px solid ${BORDER}`,
                  color: active || done ? '#fff' : TEXT_3,
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: active ? ACCENT_RING : 'none',
                  transition: 'background 160ms, box-shadow 160ms',
                }}
              >
                {done ? <SmallCheckIcon /> : n}
              </span>
              {labels[n - 1]}
            </button>
            {n === 1 && (
              <span style={{ width: 42, height: 1, background: done ? GREEN : BORDER }} />
            )}
          </span>
        );
      })}
    </div>
  );
}

// ─── Step 1: catalog ───────────────────────────────────────────────

function Step1Selection({
  items,
  selected,
  onSelect,
}: {
  items: CatalogItem[];
  selected: ServiceUnit | '';
  onSelect: (u: ServiceUnit) => void;
}) {
  return (
    <div>
      <StepIndicator current={1} labels={['Elegí qué necesitás', 'Tus datos']} onJump={() => {}} />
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
    </div>
  );
}

// ─── Step 2: form ──────────────────────────────────────────────────

function Step2Form({
  selectedItem,
  mode,
  onChangeSelected,
  errorMessage,
}: {
  selectedItem: CatalogItem | undefined;
  mode: NonNullable<RequestModalMode>;
  onChangeSelected: () => void;
  errorMessage: string | null;
}) {
  return (
    <div>
      <StepIndicator current={2} labels={['Elegí qué necesitás', 'Tus datos']} onJump={onChangeSelected} />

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
              width: 38,
              height: 38,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${ACCENT} 0%, ${ACCENT_DARK} 100%)`,
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px -4px rgba(94,106,210,0.45)',
            }}
          >
            <CheckIcon />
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
              SERVICIO ELEGIDO
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: TEXT, letterSpacing: '-0.005em' }}>
              {selectedItem.title}
            </div>
            <div style={{ fontSize: 12, color: TEXT_3, marginTop: 2 }}>
              {selectedItem.kind === 'subscription' && selectedItem.monthlyPrice !== null
                ? `${moneyFmt.format(selectedItem.monthlyPrice)} / mes`
                : selectedItem.timeline ?? ''}
            </div>
          </div>
          <button
            type="button"
            onClick={onChangeSelected}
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
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            Cambiar
          </button>
        </div>
      )}

      <form id="know-form">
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
        {errorMessage && <div style={{ ...errorBoxStyle, marginTop: 14 }}>{errorMessage}</div>}
      </form>
    </div>
  );
}

// ─── Schedule body ─────────────────────────────────────────────────

function ScheduleBody({
  mode,
  slots,
  activeDay,
  onDayChange,
  selectedSlot,
  onSelectSlot,
  errorMessage,
  formAction,
}: {
  mode: NonNullable<RequestModalMode>;
  slots: AvailableSlot[] | null;
  activeDay: string;
  onDayChange: (d: string) => void;
  selectedSlot: string;
  onSelectSlot: (v: string) => void;
  errorMessage: string | null;
  formAction: (form: FormData) => void;
}) {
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
    <form id="schedule-form" action={formAction}>
      <SectionHeader
        title="Elegí día y horario"
        sub={
          mode === 'project'
            ? 'Llamada de 1 hora para entender tu proyecto. Después armamos el presupuesto.'
            : 'Llamada de 1 hora para que te asesoremos sobre el plan ideal.'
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
              onClick={() => onDayChange(day)}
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
                background: active
                  ? `linear-gradient(135deg, ${ACCENT} 0%, ${ACCENT_DARK} 100%)`
                  : '#fff',
                color: active ? '#fff' : TEXT_2,
                borderRadius: 9,
                textAlign: 'center',
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                letterSpacing: '-0.005em',
                boxShadow: active ? ACCENT_RING : 'none',
                transition: 'background 160ms, color 160ms, border-color 160ms, box-shadow 160ms',
              }}
            >
              <input
                type="radio"
                name="slot-selector"
                value={value}
                checked={active}
                onChange={() => onSelectSlot(value)}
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

      {errorMessage && <div style={{ ...errorBoxStyle, marginTop: 14 }}>{errorMessage}</div>}
    </form>
  );
}

// ─── Footer ────────────────────────────────────────────────────────

function Footer({
  tab,
  step,
  mode,
  selectedItem,
  selectedSlot,
  pending,
  onContinue,
  onBack,
  onSubmitKnown,
}: {
  tab: Tab;
  step: 1 | 2;
  mode: NonNullable<RequestModalMode>;
  selectedItem: CatalogItem | undefined;
  selectedSlot: string;
  pending: boolean;
  onContinue: () => void;
  onBack: () => void;
  onSubmitKnown: (form: FormData) => void | Promise<void>;
}) {
  const isProject = mode === 'project';

  let helper: React.ReactNode = null;
  let actions: React.ReactNode = null;

  if (tab === 'know') {
    if (step === 1) {
      helper = selectedItem ? (
        <HelperLine icon={<SparkleIcon />} accent>
          Elegiste <strong style={{ color: TEXT }}>{selectedItem.title}</strong>
        </HelperLine>
      ) : (
        <HelperLine icon={<HandIcon />}>
          Elegí una opción para continuar.
        </HelperLine>
      );
      actions = (
        <PrimaryButton onClick={onContinue} disabled={!selectedItem}>
          Continuar
          <ArrowIcon />
        </PrimaryButton>
      );
    } else {
      helper = (
        <HelperLine icon={<LockIcon />}>
          Te creamos cuenta gratis en el portal Aios al enviar.
        </HelperLine>
      );
      actions = (
        <>
          <GhostButton onClick={onBack}>
            <ArrowIcon flip />
            Atrás
          </GhostButton>
          <PrimaryButton
            disabled={pending}
            onClick={() => {
              const form = document.getElementById('know-form') as HTMLFormElement | null;
              if (!form) return;
              const data = new FormData(form);
              if (!form.reportValidity()) return;
              onSubmitKnown(data);
            }}
          >
            {pending ? 'Enviando…' : isProject ? 'Pedir presupuesto' : 'Solicitar suscripción'}
            {!pending && <ArrowIcon />}
          </PrimaryButton>
        </>
      );
    }
  } else {
    helper = selectedSlot ? (
      <HelperLine icon={<CalendarIcon />} accent>
        <strong style={{ color: TEXT, textTransform: 'capitalize' }}>
          {fullDayFmt.format(new Date(selectedSlot.split('|')[0]))}
        </strong>{' '}
        · {timeFmt.format(new Date(selectedSlot.split('|')[0]))} (ART)
      </HelperLine>
    ) : (
      <HelperLine icon={<HandIcon />}>Elegí un horario para confirmar.</HelperLine>
    );
    actions = (
      <PrimaryButton
        disabled={!selectedSlot || pending}
        onClick={() => {
          const form = document.getElementById('schedule-form') as HTMLFormElement | null;
          if (!form) return;
          if (!form.reportValidity()) return;
          form.requestSubmit();
        }}
      >
        {pending ? 'Reservando…' : 'Confirmar reunión'}
        {!pending && <ArrowIcon />}
      </PrimaryButton>
    );
  }

  return (
    <footer
      style={{
        background: SURFACE,
        borderTop: `1px solid ${BORDER}`,
        padding: '14px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        flexShrink: 0,
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
        {helper}
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>{actions}</span>
    </footer>
  );
}

function HelperLine({
  icon,
  accent,
  children,
}: {
  icon: React.ReactNode;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        color: accent ? ACCENT : TEXT_3,
        maxWidth: 460,
        fontSize: 12.5,
        lineHeight: 1.5,
      }}
    >
      <span style={{ display: 'inline-flex' }}>{icon}</span>
      <span>{children}</span>
    </span>
  );
}

// ─── Catalog choice card ───────────────────────────────────────────

function CatalogChoice({
  item,
  active,
  onClick,
}: {
  item: CatalogItem;
  active: boolean;
  onClick: () => void;
}) {
  const popularLabel = POPULAR_UNITS[item.unit];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        position: 'relative',
        textAlign: 'left',
        padding: '16px 16px 14px',
        paddingRight: 42,
        borderRadius: 14,
        border: active ? `2px solid ${ACCENT}` : `1px solid ${BORDER}`,
        background: active ? ACCENT_SOFT : '#fff',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        boxShadow: active
          ? `${ACCENT_RING}, 0 12px 28px -12px rgba(94,106,210,0.35)`
          : '0 1px 2px rgba(10,10,10,0.03)',
        transform: active ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'background 160ms, border-color 160ms, box-shadow 160ms, transform 160ms',
        minHeight: 168,
        outline: 'none',
      }}
      onMouseEnter={(e) => {
        if (active) return;
        e.currentTarget.style.borderColor = 'rgba(10,10,10,0.18)';
        e.currentTarget.style.boxShadow = '0 6px 14px -6px rgba(10,10,10,0.10)';
      }}
      onMouseLeave={(e) => {
        if (active) return;
        e.currentTarget.style.borderColor = BORDER;
        e.currentTarget.style.boxShadow = '0 1px 2px rgba(10,10,10,0.03)';
      }}
    >
      {/* Top row: gradient icon + popular badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 9,
            background: `linear-gradient(135deg, ${item.accent} 0%, ${ACCENT} 100%)`,
            display: 'inline-block',
            flexShrink: 0,
            boxShadow: '0 4px 10px -4px rgba(10,10,10,0.18)',
          }}
        />
        {popularLabel && (
          <span
            style={{
              fontSize: 9.5,
              fontWeight: 700,
              padding: '3px 7px',
              borderRadius: 999,
              background: AMBER_SOFT,
              color: AMBER,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            {popularLabel}
          </span>
        )}
      </div>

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

      {/* Bottom meta strip with badge */}
      <span
        style={{
          marginTop: 'auto',
          paddingTop: 10,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 6,
            background: active ? ACCENT : 'rgba(10,10,10,0.06)',
            color: active ? '#fff' : TEXT_2,
            letterSpacing: '-0.005em',
          }}
        >
          {item.kind === 'subscription' && item.monthlyPrice !== null
            ? `${moneyFmt.format(item.monthlyPrice)} /mes`
            : item.timeline ?? 'Presupuestar'}
        </span>
      </span>

      {/* Selection circle */}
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
        {active && <SmallCheckIcon />}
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
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: GREEN_SOFT,
            color: GREEN,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <CheckIcon size={22} />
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
            background: SURFACE,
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

// ─── Buttons ────────────────────────────────────────────────────────

function PrimaryButton({
  onClick,
  disabled,
  children,
}: {
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '11px 22px',
        background: disabled
          ? 'rgba(10,10,10,0.30)'
          : `linear-gradient(135deg, ${ACCENT} 0%, ${ACCENT_DARK} 100%)`,
        color: '#fff',
        border: 'none',
        borderRadius: 10,
        fontSize: 13.5,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        letterSpacing: '-0.005em',
        transition: 'opacity 120ms',
        opacity: disabled ? 0.7 : 1,
        boxShadow: disabled ? 'none' : '0 4px 14px -4px rgba(94,106,210,0.55)',
      }}
    >
      {children}
    </button>
  );
}

function GhostButton({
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

// ─── Pills ─────────────────────────────────────────────────────────

function Pill({
  color,
  variant,
  icon,
  children,
}: {
  color: string;
  variant: 'solid' | 'soft' | 'outline';
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const styles: React.CSSProperties = (() => {
    if (variant === 'solid') {
      return {
        background: `linear-gradient(135deg, ${color} 0%, ${shade(color)} 100%)`,
        color: '#fff',
        border: 'none',
        boxShadow: `0 4px 10px -4px ${color}80`,
      };
    }
    if (variant === 'soft') {
      return {
        background: hexAlpha(color, 0.14),
        color,
        border: 'none',
      };
    }
    return {
      background: '#fff',
      color: color,
      border: `1px solid ${hexAlpha(color, 0.3)}`,
    };
  })();
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: icon ? '4px 9px 4px 6px' : '4px 9px',
        borderRadius: 999,
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        ...styles,
      }}
    >
      {icon && <span style={{ display: 'inline-flex' }}>{icon}</span>}
      {children}
    </span>
  );
}

function hexAlpha(hex: string, a: number) {
  // Accept named accent + greens we use here.
  if (hex === ACCENT) return `rgba(94,106,210,${a})`;
  if (hex === GREEN) return `rgba(76,183,130,${a})`;
  if (hex === TEXT) return `rgba(10,10,10,${a})`;
  if (hex === AMBER) return `rgba(242,169,59,${a})`;
  return hex;
}

function shade(hex: string): string {
  if (hex === ACCENT) return ACCENT_DARK;
  if (hex === GREEN) return '#2f7d59';
  if (hex === TEXT) return '#000';
  if (hex === AMBER) return '#946018';
  return hex;
}

// ─── Form atoms ────────────────────────────────────────────────────

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: TEXT, letterSpacing: '-0.005em' }}>
        {title}
      </div>
      {sub && <p style={{ fontSize: 12, color: TEXT_3, margin: '4px 0 0', lineHeight: 1.5 }}>{sub}</p>}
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

// ─── Icons ─────────────────────────────────────────────────────────

function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function SmallCheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
function ListIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}
function FolderIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function RepeatIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function ArrowIcon({ flip }: { flip?: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: flip ? 'rotate(180deg)' : undefined }}
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
function SparkleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    </svg>
  );
}
function HandIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
