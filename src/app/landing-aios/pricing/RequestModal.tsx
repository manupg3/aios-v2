'use client';

import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
import s from '../landing-aios.module.css';
import { catalog, type CatalogItem } from '@/app/portal-hub/_lib/catalog';
import type { ServiceUnit } from '@/lib/db/types';
import type { AvailableSlot } from '@/lib/db/bookings';
import { submitBooking, type SubmitBookingState } from '../agendar/actions';
import { useT } from '../_lib/i18n';
import {
  fetchUpcomingSlots,
  submitKnownRequest,
  type KnownRequestState,
} from './actions';

// ─── Public API ────────────────────────────────────────────────────

export type RequestPanelMode = 'project' | 'subscription' | 'scale';
// Kept for backward compatibility with the previous modal export.
export type RequestModalMode = RequestPanelMode | null;

// ─── Tokens ────────────────────────────────────────────────────────

// Monochrome page palette — no violet, no green badges. The only highlight
// colors are the dark text colour and a tinted neutral surface for the
// selected/active states.
const TEXT = '#0c0d10';
const TEXT_2 = '#3a3a36';
const TEXT_3 = '#6f7689';
const BORDER = '#e6e6e3';
const SURFACE = '#fafaf6';
const SELECTED_RING = '0 0 0 4px rgba(10, 10, 10, 0.06)';
// Error stays in a muted brick tone so people see what went wrong.
const ERROR = '#b94646';

const INDUSTRY_OPTIONS = [
  { value: '', key: 'request.industry.placeholder' },
  { value: 'real-estate', key: 'request.industry.realEstate' },
  { value: 'e-commerce', key: 'request.industry.ecommerce' },
  { value: 'salud', key: 'request.industry.health' },
  { value: 'finanzas', key: 'request.industry.finance' },
  { value: 'marketing', key: 'request.industry.marketing' },
  { value: 'saas', key: 'request.industry.saas' },
  { value: 'educacion', key: 'request.industry.education' },
  { value: 'logistica', key: 'request.industry.logistics' },
  { value: 'otra', key: 'request.industry.other' },
] as const;

const projects = catalog.filter((c) => c.kind === 'project');
const subscriptions = catalog.filter((c) => c.kind === 'subscription');

// Highlighted catalog units — show a 'Más solicitado' or 'Recomendado' badge.
const POPULAR_UNITS: Record<string, string> = {};

// Catalog categories — tabs shown above the slider in step 1.
// Each `cards` entry maps to an underlying ServiceUnit but can override the
// title/tagline/timeline so we can showcase a specific use-case (e.g. a
// custom "Tienda online" card backed by the generic `web` unit) without
// repeating literal catalog items across categories.
type CategoryId = string;
type ShowcaseCard = {
  id: string;
  unit: ServiceUnit;
  /**
   * Optional i18n key prefix for showcase variants. When set, the card uses
   * `<showKey>.title`, `<showKey>.tagline` and `<showKey>.timeline` instead of
   * the base catalog item's strings.
   */
  showKey?: string;
};
type CategoryGroup = {
  id: CategoryId;
  labelKey: string;
  cards: ShowcaseCard[];
};
const PROJECT_CATEGORIES: CategoryGroup[] = [
  {
    id: 'web',
    labelKey: 'request.cat.web',
    cards: [
      { id: 'web', unit: 'web' },
      { id: 'ecommerce', unit: 'ecommerce' },
      { id: 'products', unit: 'products' },
      { id: 'crm_erp', unit: 'crm_erp' },
    ],
  },
  {
    id: 'ai',
    labelKey: 'request.cat.ai',
    cards: [
      { id: 'ai_audit', unit: 'ai_audit' },
      { id: 'agents', unit: 'agents' },
      { id: 'automations', unit: 'automations' },
      { id: 'ai_apps', unit: 'ai_apps' },
    ],
  },
  {
    id: 'strategy',
    labelKey: 'request.cat.strategy',
    cards: [
      { id: 'discovery', unit: 'discovery' },
      { id: 'workshop', unit: 'workshop' },
      { id: 'roadmap', unit: 'roadmap' },
      { id: 'sprint', unit: 'sprint' },
    ],
  },
];

const SUBSCRIPTION_CATEGORIES: CategoryGroup[] = [
  {
    id: 'ai-ops',
    labelKey: 'request.cat.aiOps',
    cards: [
      { id: 'ai_ops', unit: 'ai_ops' },
      { id: 'ai_monitoring', unit: 'ai_monitoring' },
      { id: 'ai_cost_optim', unit: 'ai_cost_optim' },
      { id: 'quality_audit', unit: 'quality_audit' },
    ],
  },
  {
    id: 'team',
    labelKey: 'request.cat.team',
    cards: [
      { id: 'cto_fractional', unit: 'cto_fractional' },
      { id: 'cto_advisor', unit: 'cto_advisor' },
      { id: 'team_training', unit: 'team_training' },
      { id: 'team_workshops', unit: 'team_workshops' },
    ],
  },
  {
    id: 'support',
    labelKey: 'request.cat.support',
    cards: [
      { id: 'support_sla', unit: 'support_sla' },
      { id: 'support_premium', unit: 'support_premium' },
      { id: 'maint_updates', unit: 'maint_updates' },
      { id: 'security_audit', unit: 'security_audit' },
    ],
  },
];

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

// ─── Inline panel root ─────────────────────────────────────────────

export function RequestPanel({
  mode,
  onBack,
}: {
  mode: RequestPanelMode;
  onBack: () => void;
}) {
  const t = useT();
  const isProject = mode === 'project';
  const isKnownCatalog = mode === 'project' || mode === 'subscription';

  // Schedule is the default landing tab — the catalog ("know") is opt-in.
  const [tab, setTab] = useState<Tab>('schedule');
  const [step, setStep] = useState<1 | 2>(1);
  const [selected, setSelected] = useState<ServiceUnit | ''>('');
  // The slider shows multiple showcase cards that can share the same
  // underlying ServiceUnit. We track which card is highlighted by its id so
  // a click on a sibling card doesn't visually look "already selected".
  const [selectedCardId, setSelectedCardId] = useState<string>('');
  const [knownState, setKnownState] = useState<KnownRequestState>({ status: 'idle' });
  const [pending, setPending] = useState(false);

  const [slots, setSlots] = useState<AvailableSlot[] | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [activeDay, setActiveDay] = useState<string>('');
  const [bookingState, formAction, bookingPending] = useActionState<SubmitBookingState, FormData>(
    submitBooking,
    { status: 'idle' },
  );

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

  const items = isProject ? projects : subscriptions;
  const selectedItem = selected ? items.find((it) => it.unit === selected) : undefined;
  const knowSuccess = knownState.status === 'success';
  const bookingSuccess = bookingState.status === 'success';
  const success = knowSuccess || bookingSuccess;

  const submitKnown = async (form: FormData) => {
    if (!selected) {
      setKnownState({
        status: 'error',
        message: isProject ? t('request.error.pickProject') : t('request.error.pickPlan'),
      });
      return;
    }
    if (!isKnownCatalog) return;
    setPending(true);
    setKnownState({ status: 'idle' });
    const websiteRaw = String(form.get('website') ?? '').trim();
    const notesRaw = String(form.get('notes') ?? '').trim();
    // No website column on service_requests yet — fold it into notes so the
    // sales team still sees it.
    const notes =
      websiteRaw && notesRaw
        ? `Sitio web: ${websiteRaw}\n\n${notesRaw}`
        : websiteRaw
          ? `Sitio web: ${websiteRaw}`
          : notesRaw || undefined;
    const result = await submitKnownRequest({
      unit: selected,
      type: isProject ? 'quote' : 'subscribe',
      clientName: String(form.get('clientName') ?? ''),
      clientEmail: String(form.get('clientEmail') ?? ''),
      company: String(form.get('company') ?? '') || undefined,
      industry: String(form.get('industry') ?? '') || undefined,
      notes,
    });
    setPending(false);
    setKnownState(result);
  };

  return (
    <>
      <style>{`
        @keyframes aiosPanelIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div
        className={s.modalShell}
        style={{
          background: '#ffffff',
          borderRadius: 10,
          border: `1px solid ${BORDER}`,
          boxShadow: '0 1px 2px rgba(10,10,10,0.04)',
          overflow: 'hidden',
          animation: 'aiosPanelIn 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* ─── HEADER ─── */}
        <Header
          mode={mode}
          tab={tab}
          onTabChange={setTab}
          onBack={onBack}
          showTabs={isKnownCatalog}
        />

        {/* ─── BODY ─── */}
        <div
          className={s.modalBody}
          style={{
            padding: '24px 32px 28px',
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
          ) : tab === 'know' && isKnownCatalog ? (
            step === 1 ? (
              <Step1Selection
                items={items}
                mode={mode}
                selected={selected}
                selectedCardId={selectedCardId}
                onToggle={(card) => {
                  if (selectedCardId === card.id) {
                    setSelectedCardId('');
                    setSelected('');
                  } else {
                    setSelectedCardId(card.id);
                    setSelected(card.unit);
                  }
                }}
                onScheduleInstead={() => setTab('schedule')}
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
    </>
  );
}

// ─── Header ────────────────────────────────────────────────────────

function Header({
  mode,
  tab,
  onTabChange,
  onBack,
  showTabs,
}: {
  mode: RequestPanelMode;
  tab: Tab;
  onTabChange: (t: Tab) => void;
  onBack: () => void;
  showTabs: boolean;
}) {
  const t = useT();
  const copy = {
    title: t(`request.${mode}.title`),
    subtitle: t(`request.${mode}.subtitle`),
  };

  return (
    <header
      className={s.modalHeader}
      style={{
        padding: '8px 28px 10px',
        background: SURFACE,
        borderBottom: `1px solid ${BORDER}`,
        position: 'relative',
      }}
    >
      {/* Back link sits above the title row */}
      <button
        type="button"
        onClick={onBack}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '3px 8px 3px 4px',
          marginBottom: 4,
          marginLeft: -4,
          background: 'transparent',
          border: 'none',
          color: TEXT_3,
          fontSize: 12.5,
          fontWeight: 500,
          cursor: 'pointer',
          borderRadius: 6,
          letterSpacing: '-0.005em',
          transition: 'background 120ms, color 120ms',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(10,10,10,0.04)';
          e.currentTarget.style.color = TEXT;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = TEXT_3;
        }}
      >
        <ArrowIcon flip />
        {t('request.back')}
      </button>

      <div
        className={s.modalHeaderRow}
        style={{
          alignItems: copy.subtitle ? 'flex-start' : 'center',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2
            id="request-modal-title"
            style={{
              fontSize: 17,
              fontWeight: 600,
              margin: 0,
              letterSpacing: '-0.02em',
              color: TEXT,
              lineHeight: 1.2,
            }}
          >
            {copy.title}
          </h2>
          {copy.subtitle && (
            <p
              style={{
                fontSize: 12.5,
                color: TEXT_2,
                margin: '3px 0 0',
                lineHeight: 1.45,
                maxWidth: 560,
              }}
            >
              {copy.subtitle}
            </p>
          )}
        </div>

        {showTabs && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}
          >
            <SegmentedTabs
              tab={tab}
              onChange={onTabChange}
              knowLabel={mode === 'project' ? t('request.tab.know.project') : t('request.tab.know.subscription')}
              scheduleLabel={t('request.tab.schedule')}
            />
          </div>
        )}
      </div>
    </header>
  );
}

// ─── Tabs ──────────────────────────────────────────────────────────

function SegmentedTabs({
  tab,
  onChange,
  knowLabel,
  scheduleLabel,
}: {
  tab: Tab;
  onChange: (t: Tab) => void;
  knowLabel: string;
  scheduleLabel: string;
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
        borderRadius: 8,
      }}
    >
      <SegmentedTab
        active={tab === 'schedule'}
        onClick={() => onChange('schedule')}
        label={scheduleLabel}
        icon={<CalendarIcon />}
      />
      <SegmentedTab
        active={tab === 'know'}
        onClick={() => onChange('know')}
        label={knowLabel}
        icon={<ListIcon />}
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
        background: active ? TEXT : 'transparent',
        color: active ? '#fff' : TEXT_2,
        fontSize: 13,
        fontWeight: active ? 600 : 500,
        cursor: 'pointer',
        borderRadius: 6,
        letterSpacing: '-0.005em',
        transition: 'background 160ms, color 160ms',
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

// ─── Step indicator (footer) ───────────────────────────────────────

function FooterStepIndicator({
  current,
  labels,
  onJump,
}: {
  current: 1 | 2;
  labels: [string, string];
  onJump: (step: 1 | 2) => void;
}) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      {([1, 2] as const).map((n, idx) => {
        const active = current === n;
        const done = current > n;
        const reachable = n === 1 || done || active;
        return (
          <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              disabled={!reachable}
              onClick={() => onJump(n)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: 0,
                background: 'transparent',
                border: 'none',
                cursor: reachable ? 'pointer' : 'default',
                color: active ? TEXT : done ? TEXT_2 : TEXT_3,
                fontSize: 12.5,
                fontWeight: active ? 600 : 500,
                letterSpacing: '-0.005em',
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: active || done ? TEXT : '#fff',
                  border: active || done ? 'none' : `1.5px solid ${BORDER}`,
                  color: active || done ? '#fff' : TEXT_3,
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 160ms',
                }}
              >
                {done ? <SmallCheckIcon /> : n}
              </span>
              {labels[n - 1]}
            </button>
            {idx === 0 && (
              <span style={{ width: 22, height: 1, background: done ? TEXT : BORDER }} />
            )}
          </span>
        );
      })}
    </span>
  );
}

// ─── Step 1: catalog ───────────────────────────────────────────────

type DisplayCard = {
  id: string;
  unit: ServiceUnit;
  item: CatalogItem;
};

function Step1Selection({
  items,
  mode,
  selected,
  selectedCardId,
  onToggle,
  onScheduleInstead,
}: {
  items: CatalogItem[];
  mode: RequestPanelMode;
  selected: ServiceUnit | '';
  selectedCardId: string;
  onToggle: (card: DisplayCard) => void;
  onScheduleInstead: () => void;
}) {
  const t = useT();
  // Build category groups with display cards. For each showcase entry, we
  // start from the real catalog item for the underlying unit and merge in
  // any title/tagline/timeline overrides, so the card looks consistent with
  // the rest of the form (kind, price formatting, etc.).
  const grouped = useMemo(() => {
    const source = mode === 'subscription' ? SUBSCRIPTION_CATEGORIES : PROJECT_CATEGORIES;
    const byUnit = new Map(items.map((it) => [it.unit, it] as const));
    return source.map((cat) => {
      const cards: DisplayCard[] = cat.cards
        .map((c) => {
          const base = byUnit.get(c.unit);
          if (!base) return null;
          const item: CatalogItem = c.showKey
            ? {
                ...base,
                title: t(`${c.showKey}.title`),
                tagline: t(`${c.showKey}.tagline`),
                timeline: t(`${c.showKey}.timeline`),
              }
            : base;
          return { id: c.id, unit: c.unit, item };
        })
        .filter((x): x is DisplayCard => Boolean(x));
      return { id: cat.id, label: t(cat.labelKey), cards };
    }).filter((g) => g.cards.length > 0);
  }, [items, mode, t]);

  const useCategories = grouped.length > 0;

  const defaultCatId = mode === 'subscription' ? grouped[0]?.id ?? '' : 'ai';
  const [activeCat, setActiveCat] = useState<CategoryId>(defaultCatId);
  // Jump tabs only when the currently selected card lives outside the
  // active category. Two cards can share an underlying unit, so we key the
  // check on the card id rather than the unit.
  useEffect(() => {
    if (!selectedCardId) return;
    const inCurrent = grouped
      .find((g) => g.id === activeCat)
      ?.cards.some((c) => c.id === selectedCardId);
    if (inCurrent) return;
    const found = grouped.find((g) => g.cards.some((c) => c.id === selectedCardId));
    if (found) setActiveCat(found.id);
  }, [selectedCardId, grouped, activeCat]);

  const activeGroup = grouped.find((g) => g.id === activeCat) ?? grouped[0];

  return (
    <div>
      {useCategories && (
        <CategoryTabs
          categories={grouped.map((g) => ({ id: g.id, label: g.label }))}
          active={activeCat}
          onChange={setActiveCat}
        />
      )}

      {useCategories ? (
        <CardSlider
          key={activeGroup?.id}
          cards={activeGroup?.cards ?? []}
          selectedCardId={selectedCardId}
          onToggle={onToggle}
        />
      ) : (
        <div
          className={s.modalCardsGrid}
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
              onClick={() => onToggle({ id: it.unit, unit: it.unit, item: it })}
            />
          ))}
        </div>
      )}

      {/* Soft escape hatch for visitors who aren't sure which service fits —
          jumps them to the schedule tab so we capture the lead instead of
          losing them at decision paralysis. */}
      <div
        style={{
          marginTop: 20,
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          background: SURFACE,
          border: `1px solid ${BORDER}`,
          borderRadius: 10,
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontSize: 13, color: TEXT_2, letterSpacing: '-0.005em' }}>
          {t('request.notSure.text')}
        </span>
        <button
          type="button"
          onClick={onScheduleInstead}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: '#fff',
            border: `1px solid ${TEXT}`,
            color: TEXT,
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
            padding: '7px 14px',
            borderRadius: 6,
            letterSpacing: '-0.005em',
            transition: 'background 120ms, color 120ms',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = TEXT;
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.color = TEXT;
          }}
        >
          <CalendarIcon />
          {t('request.notSure.cta')}
        </button>
      </div>
    </div>
  );
}

function CategoryTabs({
  categories,
  active,
  onChange,
}: {
  categories: Array<{ id: CategoryId; label: string }>;
  active: CategoryId;
  onChange: (id: CategoryId) => void;
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: 28,
      }}
    >
      <div
        role="tablist"
        style={{
          display: 'inline-flex',
          padding: 4,
          gap: 4,
          background: '#fff',
          border: `1px solid ${BORDER}`,
          borderRadius: 8,
        }}
      >
        {categories.map((cat) => {
          const isActive = cat.id === active;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(cat.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '9px 14px',
                border: 'none',
                background: isActive ? TEXT : 'transparent',
                color: isActive ? '#fff' : TEXT_2,
                fontSize: 13,
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                borderRadius: 6,
                letterSpacing: '-0.005em',
                transition: 'background 160ms, color 160ms',
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CardSlider({
  cards,
  selectedCardId,
  onToggle,
}: {
  cards: DisplayCard[];
  selectedCardId: string;
  onToggle: (card: DisplayCard) => void;
}) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const N = cards.length;
  // Track viewport width so we can compute pixel-perfect card widths and
  // translate offsets — using percentages alone breaks because the inner row
  // grows beyond 100%. Also drives the responsive perView below.
  const [vpWidth, setVpWidth] = useState(0);
  // Responsive cards-per-view: 1 on phones, 2 on tablets, 3 on desktop.
  const perView = vpWidth > 0 ? (vpWidth < 420 ? 1 : vpWidth < 720 ? 2 : 3) : 3;
  const hasOverflow = N > perView;
  const GAP = 16;
  const SIDE_GUTTER = vpWidth < 540 ? 16 : 52;
  // How far the side cards are lifted (px) relative to the centred one.
  // The centre card stays at its natural Y; the others rise to sit higher.
  const SIDE_LIFT = 24;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => setVpWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // `step` is the logical index of the leftmost visible card. We let it run
  // outside [0, N) and silently snap it back after the transition so the
  // user experiences a seamless loop.
  const [step, setStep] = useState(0);
  const [withTransition, setWithTransition] = useState(true);

  useEffect(() => {
    if (!hasOverflow) return;
    if (step >= 0 && step < N) return;
    const t = window.setTimeout(() => {
      setWithTransition(false);
      setStep(((step % N) + N) % N);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setWithTransition(true));
      });
    }, 320);
    return () => window.clearTimeout(t);
  }, [step, N, hasOverflow]);

  const cardWidth = vpWidth > 0 ? (vpWidth - (perView - 1) * GAP) / perView : 0;
  // Render two copies of the deck back-to-back so the row can advance past
  // the end without hitting empty space before we silently rewind.
  const rendered = hasOverflow ? [...cards, ...cards] : cards;
  const offsetPx = step * (cardWidth + GAP);
  // The card visually in the middle slot of the viewport — used to keep it
  // anchored while the side cards rise above it.
  const visualCenter = (((step + 1) % N) + N) % N;

  return (
    <div
      className={s.modalSliderRoot}
      style={{ position: 'relative', paddingLeft: SIDE_GUTTER, paddingRight: SIDE_GUTTER }}
    >
      <div
        ref={viewportRef}
        style={{
          overflow: 'hidden',
          // Leave room above (where the side cards rise) and below.
          paddingTop: SIDE_LIFT + 8,
          paddingBottom: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: GAP,
            alignItems: 'flex-start',
            transform: `translateX(-${offsetPx}px)`,
            transition: withTransition
              ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
            willChange: 'transform',
          }}
        >
          {rendered.map((card, i) => {
            const logicalIndex = i % N;
            const isCenter = hasOverflow && logicalIndex === visualCenter;
            const isActive = selectedCardId === card.id;
            return (
              <div
                key={`${card.id}-${i}`}
                style={{
                  flex: `0 0 ${cardWidth}px`,
                  maxWidth: cardWidth,
                  display: 'flex',
                  transform: isCenter ? 'translateY(0)' : `translateY(-${SIDE_LIFT}px)`,
                  transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <CatalogChoice
                  item={card.item}
                  active={isActive}
                  onClick={() => onToggle(card)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {hasOverflow && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 8,
              top: 0,
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <SliderArrow direction="prev" onClick={() => setStep((s) => s - 1)} />
          </div>
          <div
            style={{
              position: 'absolute',
              right: 8,
              top: 0,
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <SliderArrow direction="next" onClick={() => setStep((s) => s + 1)} />
          </div>
        </>
      )}
    </div>
  );
}

function SliderArrow({
  direction,
  onClick,
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
}) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? t('request.slider.prev') : t('request.slider.next')}
      style={{
        width: 36,
        height: 36,
        borderRadius: '50%',
        border: `1px solid ${BORDER}`,
        background: '#fff',
        color: TEXT,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 6px 14px -6px rgba(10,10,10,0.18)',
        transition: 'background 140ms, border-color 140ms',
      }}
    >
      <ArrowIcon flip={direction === 'prev'} />
    </button>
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
  mode: RequestPanelMode;
  onChangeSelected: () => void;
  errorMessage: string | null;
}) {
  const t = useT();
  const isProject = mode === 'project';
  const variant = isProject ? 'project' : 'subscription';
  const itemMeta =
    selectedItem
      ? selectedItem.kind === 'subscription' && selectedItem.monthlyPrice !== null
        ? `${moneyFmt.format(selectedItem.monthlyPrice)} ${t('request.card.priceSuffix')}`
        : selectedItem.timeline ?? ''
      : '';
  return (
    <div className={s.modalTwoCol} style={twoColLayout}>
      <aside style={infoColStyle}>
        <div>
          <span style={infoEyebrowStyle}>{t(`request.step2.eyebrow.service.${variant}`)}</span>
          <h3
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: TEXT,
              letterSpacing: '-0.015em',
              margin: '6px 0 6px',
              lineHeight: 1.25,
            }}
          >
            {t(`request.step2.serviceHeadline.${variant}`)}
          </h3>
          <p style={{ fontSize: 12.5, color: TEXT_2, margin: 0, lineHeight: 1.55 }}>
            {t(`request.step2.serviceDesc.${variant}`)}
          </p>
        </div>

        <div>
          <span style={infoEyebrowStyle}>{t('request.step2.eyebrow.next')}</span>
          <ol style={infoListStyle}>
            {[1, 2, 3, 4].map((i) => {
              const line = t(`request.step2.next.${variant}.${i}`);
              return (
                <li key={line} style={infoListItemStyle}>
                  <span style={infoStepBadge}>{i}</span>
                  <span>{line}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div style={infoFootNoteStyle}>
          <LockIcon />
          <span>{t('request.step2.footnote')}</span>
        </div>
      </aside>

      <form id="know-form" style={formColStyle}>
        {selectedItem && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 14px',
              background: SURFACE,
              border: `1px solid ${BORDER}`,
              borderRadius: 10,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                background: TEXT,
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
              aria-hidden="true"
            >
              <CheckIcon size={15} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: TEXT_3,
                  textTransform: 'uppercase',
                  marginBottom: 2,
                }}
              >
                {t('request.step2.eyebrow.selected')}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: TEXT,
                    letterSpacing: '-0.005em',
                  }}
                >
                  {selectedItem.title}
                </span>
                {itemMeta && (
                  <span style={{ fontSize: 12, color: TEXT_3 }}>{itemMeta}</span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={onChangeSelected}
              style={{
                background: '#fff',
                border: `1px solid ${BORDER}`,
                color: TEXT,
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                padding: '7px 12px',
                borderRadius: 6,
                flexShrink: 0,
              }}
            >
              {t('request.step2.change')}
            </button>
          </div>
        )}
        <div className={s.modalGrid2} style={{ marginBottom: 14 }}>
          <Input
            name="clientName"
            label={t('request.field.name')}
            required
            placeholder={t('request.field.name.placeholder')}
            autoComplete="name"
          />
          <Input
            name="clientEmail"
            label={t('request.field.email')}
            type="email"
            required
            placeholder={t('request.field.email.placeholder')}
            autoComplete="email"
          />
        </div>
        <div className={s.modalGrid2} style={{ marginBottom: 14 }}>
          <Input
            name="company"
            label={t('request.field.company')}
            placeholder={t('request.field.company.placeholder')}
            autoComplete="organization"
          />
          <SelectField name="industry" label={t('request.field.industry')}>
            {INDUSTRY_OPTIONS.map((it) => (
              <option key={it.value} value={it.value}>
                {t(it.key)}
              </option>
            ))}
          </SelectField>
        </div>
        <div style={{ marginBottom: 14 }}>
          <Input
            name="website"
            label={t('request.field.website')}
            type="url"
            placeholder={t('request.field.website.placeholder')}
            autoComplete="url"
          />
        </div>
        <div>
          <Label htmlFor="notes">{t(`request.step2.notes.label.${variant}`)}</Label>
          <textarea
            id="notes"
            name="notes"
            placeholder={t(`request.step2.notes.placeholder.${variant}`)}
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
  mode: RequestPanelMode;
  slots: AvailableSlot[] | null;
  activeDay: string;
  onDayChange: (d: string) => void;
  selectedSlot: string;
  onSelectSlot: (v: string) => void;
  errorMessage: string | null;
  formAction: (form: FormData) => void;
}) {
  const t = useT();
  const isProject = mode === 'project';
  const variant = isProject ? 'project' : 'subscription';

  if (slots === null) {
    return <ScheduleSkeleton ariaLabel={t('request.loading')} />;
  }

  if (slots.length === 0) {
    return (
      <div style={emptyBoxStyle}>
        {t('request.noSlots.intro')}{' '}
        <a href="mailto:hola@aios.studio" style={{ color: TEXT, fontWeight: 600 }}>hola@aios.studio</a>{' '}
        {t('request.noSlots.outro')}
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

  return (
    <div className={s.modalTwoCol} style={twoColLayout}>
      <aside style={infoColStyle}>
        <div>
          <span style={infoEyebrowStyle}>{t('request.schedule.eyebrow.meeting')}</span>
          <h3
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: TEXT,
              letterSpacing: '-0.015em',
              margin: '6px 0 6px',
              lineHeight: 1.25,
            }}
          >
            {t('request.schedule.meetingTitle')}
          </h3>
          <p style={{ fontSize: 12.5, color: TEXT_2, margin: 0, lineHeight: 1.55 }}>
            {t(`request.schedule.meetingDesc.${variant}`)}
          </p>
        </div>

        <div>
          <span style={infoEyebrowStyle}>{t('request.schedule.eyebrow.agenda')}</span>
          <ul style={infoListStyle}>
            {[1, 2, 3, 4].map((i) => {
              const line = t(`request.schedule.agenda.${variant}.${i}`);
              return (
                <li key={line} style={infoListItemStyle}>
                  <span style={infoCheckBadge} aria-hidden="true">
                    <SmallCheckIcon />
                  </span>
                  <span>{line}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <span style={infoEyebrowStyle}>{t('request.schedule.eyebrow.tz')}</span>
          <div style={{ fontSize: 12.5, color: TEXT, fontWeight: 500, marginTop: 6 }}>
            {BOOKING_TZ.replace(/_/g, ' ')}
          </div>
          <div style={{ fontSize: 12, color: TEXT_3, marginTop: 2 }}>
            {t('request.schedule.tz.hours')}
          </div>
        </div>

        <div style={infoFootNoteStyle}>
          <LockIcon />
          <span>{t('request.schedule.footnote')}</span>
        </div>
      </aside>

      <form id="schedule-form" action={formAction} style={{ ...formColStyle, display: 'grid', gap: 24 }}>
        <section>
          <h2 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 14px', color: TEXT }}>
            {t('request.schedule.section1')}
          </h2>

          <SlotSelector
            grouped={groupedEntries}
            activeDay={activeDay}
            setActiveDay={(d) => {
              onDayChange(d);
              onSelectSlot('');
            }}
            selectedSlot={selectedSlot}
            setSelectedSlot={onSelectSlot}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 14px', color: TEXT }}>
            {t('request.schedule.section2')}
          </h2>

          <div className={s.formRow} style={{ marginBottom: 12 }}>
            <div className={s.formField}>
              <label className={s.formLabel} htmlFor="schedule-clientName">{t('request.field.name')}</label>
              <input
                id="schedule-clientName"
                name="clientName"
                type="text"
                required
                autoComplete="name"
                className={s.formInput}
                placeholder={t('request.field.name.placeholder')}
              />
            </div>
            <div className={s.formField}>
              <label className={s.formLabel} htmlFor="schedule-clientEmail">{t('request.field.email')}</label>
              <input
                id="schedule-clientEmail"
                name="clientEmail"
                type="email"
                required
                autoComplete="email"
                className={s.formInput}
                placeholder={t('request.field.email.placeholder')}
              />
            </div>
          </div>

          <div className={s.formRow} style={{ marginBottom: 12 }}>
            <div className={s.formField}>
              <label className={s.formLabel} htmlFor="schedule-company">{t('request.field.company')}</label>
              <input
                id="schedule-company"
                name="company"
                type="text"
                autoComplete="organization"
                className={s.formInput}
                placeholder={t('request.field.company.placeholder')}
              />
            </div>
            <div className={s.formField}>
              <label className={s.formLabel} htmlFor="schedule-industry">{t('request.field.industry')}</label>
              <select id="schedule-industry" name="industry" className={s.formInput} defaultValue="">
                {INDUSTRY_OPTIONS.map((it) => (
                  <option key={it.value} value={it.value}>{t(it.key)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={s.formField} style={{ marginBottom: 12 }}>
            <label className={s.formLabel} htmlFor="schedule-website">{t('request.field.website')}</label>
            <input
              id="schedule-website"
              name="website"
              type="url"
              autoComplete="url"
              className={s.formInput}
              placeholder={t('request.field.website.placeholder')}
            />
          </div>

          <div className={s.formField}>
            <label className={s.formLabel} htmlFor="schedule-problem">{t('request.field.problem')}</label>
            <textarea
              id="schedule-problem"
              name="problem"
              className={s.formInput}
              placeholder={t(`request.field.problem.placeholder.${variant}`)}
              rows={3}
              maxLength={500}
            />
          </div>
        </section>

        <input type="hidden" name="startAt" value={selectedSlot.split('|')[0] ?? ''} />
        <input type="hidden" name="endAt" value={selectedSlot.split('|')[1] ?? ''} />

        {errorMessage && <div style={errorBoxStyle}>{errorMessage}</div>}
      </form>
    </div>
  );
}

// ─── Schedule slot picker (dropdown + popovers) ───────────────────

function SlotSelector({
  grouped,
  activeDay,
  setActiveDay,
  selectedSlot,
  setSelectedSlot,
}: {
  grouped: Array<[string, AvailableSlot[]]>;
  activeDay: string;
  setActiveDay: (d: string) => void;
  selectedSlot: string;
  setSelectedSlot: (v: string) => void;
}) {
  const t = useT();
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
    <div ref={wrapperRef} className={s.modalGrid2Tight}>
      <ScheduleTrigger
        label={t('request.trigger.day')}
        value={daySample ? dayFmt.format(daySample) : t('request.trigger.day.placeholder')}
        open={openMenu === 'day'}
        onClick={() => setOpenMenu(openMenu === 'day' ? null : 'day')}
      />
      <ScheduleTrigger
        label={t('request.trigger.time')}
        value={selectedDate ? timeFmt.format(selectedDate) : t('request.trigger.time.placeholder')}
        muted={!selectedDate}
        open={openMenu === 'time'}
        onClick={() => setOpenMenu(openMenu === 'time' ? null : 'time')}
      />

      {openMenu === 'day' && (
        <SchedulePopover>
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
                    setOpenMenu('time');
                  }}
                  style={{
                    padding: '9px 10px',
                    border: `1px solid ${active ? TEXT : BORDER}`,
                    background: active ? TEXT : '#fff',
                    color: active ? '#fff' : TEXT,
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
                    {daySlots.length} {daySlots.length === 1 ? t('request.popover.slot') : t('request.popover.slots')}
                  </div>
                </button>
              );
            })}
          </div>
        </SchedulePopover>
      )}

      {openMenu === 'time' && (
        <SchedulePopover>
          {slotsForDay.length === 0 ? (
            <p style={{ fontSize: 12.5, color: TEXT_3, margin: 0, padding: '4px 2px' }}>
              {t('request.popover.timeFirst')}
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
                      border: `1px solid ${active ? TEXT : BORDER}`,
                      background: active ? TEXT : '#fff',
                      color: active ? '#fff' : TEXT,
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
        </SchedulePopover>
      )}
    </div>
  );
}

function ScheduleTrigger({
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
        border: `1px solid ${open ? TEXT : BORDER}`,
        borderRadius: 10,
        cursor: 'pointer',
        fontSize: 13,
        textAlign: 'left',
        boxShadow: open ? '0 0 0 3px rgba(10,10,10,0.06)' : 'none',
        transition: 'border-color 120ms, box-shadow 120ms',
      }}
    >
      <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <span style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.04em', color: TEXT_3, fontWeight: 600 }}>
          {label}
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: muted ? TEXT_3 : TEXT,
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
          color: TEXT_3,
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

function SchedulePopover({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="dialog"
      style={{
        position: 'absolute',
        top: 'calc(100% + 6px)',
        left: 0,
        right: 0,
        background: '#fff',
        border: `1px solid ${BORDER}`,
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

/* ─── Skeleton shown while we fetch upcoming slots ──────────────── */

function SkeletonBox({
  height,
  width = '100%',
  radius = 6,
  delay = 0,
}: { height: number; width?: number | string; radius?: number; delay?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        height,
        width,
        borderRadius: radius,
        background:
          'linear-gradient(90deg, rgba(10,10,10,0.06) 0%, rgba(10,10,10,0.12) 50%, rgba(10,10,10,0.06) 100%)',
        backgroundSize: '200% 100%',
        animation: `aiosSkeletonShimmer 1.4s ease-in-out infinite`,
        animationDelay: `${delay}ms`,
      }}
    />
  );
}

function ScheduleSkeleton({ ariaLabel }: { ariaLabel: string }) {
  return (
    <>
      <style>{`
        @keyframes aiosSkeletonShimmer {
          0%   { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
      <div className={s.modalTwoCol} style={twoColLayout} role="status" aria-label={ariaLabel} aria-busy="true">
        <aside style={infoColStyle}>
          <div style={{ display: 'grid', gap: 8 }}>
            <SkeletonBox height={10} width={70} />
            <SkeletonBox height={18} width="65%" delay={80} />
            <SkeletonBox height={11} width="100%" delay={120} />
            <SkeletonBox height={11} width="90%" delay={160} />
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <SkeletonBox height={10} width={120} delay={200} />
            <SkeletonBox height={12} width="80%" delay={240} />
            <SkeletonBox height={12} width="75%" delay={280} />
            <SkeletonBox height={12} width="85%" delay={320} />
            <SkeletonBox height={12} width="70%" delay={360} />
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <SkeletonBox height={10} width={90} delay={400} />
            <SkeletonBox height={12} width="60%" delay={440} />
            <SkeletonBox height={10} width="45%" delay={480} />
          </div>
        </aside>
        <div style={{ ...formColStyle, display: 'grid', gap: 24 }}>
          <section>
            <SkeletonBox height={14} width={160} />
            <div className={s.modalGrid2} style={{ marginTop: 14 }}>
              <SkeletonBox height={56} delay={80} />
              <SkeletonBox height={56} delay={120} />
            </div>
          </section>
          <section>
            <SkeletonBox height={14} width={200} />
            <div className={s.modalGrid2} style={{ marginTop: 14 }}>
              <SkeletonBox height={56} delay={160} />
              <SkeletonBox height={56} delay={200} />
            </div>
            <div className={s.modalGrid2} style={{ marginTop: 12 }}>
              <SkeletonBox height={56} delay={240} />
              <SkeletonBox height={56} delay={280} />
            </div>
            <div style={{ marginTop: 12 }}>
              <SkeletonBox height={90} delay={320} />
            </div>
          </section>
        </div>
      </div>
    </>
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
  mode: RequestPanelMode;
  selectedItem: CatalogItem | undefined;
  selectedSlot: string;
  pending: boolean;
  onContinue: () => void;
  onBack: () => void;
  onSubmitKnown: (form: FormData) => void | Promise<void>;
}) {
  const t = useT();
  const isProject = mode === 'project';
  const stepLabels: [string, string] = [
    t('request.footer.step.choose'),
    t('request.footer.step.yourData'),
  ];

  let helper: React.ReactNode = null;
  let actions: React.ReactNode = null;

  if (tab === 'know') {
    if (step === 1) {
      helper = (
        <FooterStepIndicator current={1} labels={stepLabels} onJump={() => {}} />
      );
      actions = (
        <PrimaryButton onClick={onContinue} disabled={!selectedItem}>
          {t('request.footer.continue')}
          <ArrowIcon />
        </PrimaryButton>
      );
    } else {
      helper = (
        <FooterStepIndicator
          current={2}
          labels={stepLabels}
          onJump={(n) => {
            if (n === 1) onBack();
          }}
        />
      );
      actions = (
        <>
          <GhostButton onClick={onBack}>
            <ArrowIcon flip />
            {t('request.footer.back')}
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
            {pending
              ? t('request.footer.sending')
              : isProject
                ? t('request.footer.submit.project')
                : t('request.footer.submit.subscription')}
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
      <HelperLine icon={<HandIcon />}>{t('request.schedule.helper.pickTime')}</HelperLine>
    );
    actions = (
      <PrimaryButton
        disabled={!selectedSlot || pending}
        onClick={() => {
          const form = document.getElementById('schedule-form') as HTMLFormElement | null;
          if (!form) return;
          if (!form.reportValidity()) return;
          // Fold the website into the problem field so the team still sees it
          // even though the booking action has no dedicated column.
          const websiteInput = form.elements.namedItem('website') as HTMLInputElement | null;
          const problemInput = form.elements.namedItem('problem') as HTMLTextAreaElement | null;
          const site = websiteInput?.value.trim() ?? '';
          if (site && problemInput) {
            const prefix = `Sitio web: ${site}`;
            const current = problemInput.value.trim();
            problemInput.value = current ? `${prefix}\n\n${current}` : prefix;
          }
          form.requestSubmit();
        }}
      >
        {pending ? t('request.footer.booking') : t('request.footer.submit.schedule')}
        {!pending && <ArrowIcon />}
      </PrimaryButton>
    );
  }

  return (
    <footer
      className={s.modalFooter}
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
        color: accent ? TEXT : TEXT_3,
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

/**
 * Editorial-style catalog card.
 *
 * Layout (top → bottom):
 *   ▍ thin accent rail on the left, runs the full height
 *   ── monospace meta row: kind initials + price/popular
 *   Big title
 *   Tagline
 *   Numbered (01.) deliverables in monospace
 *   Hairline divider
 *   Footer note + small chevron, selection mark replaces chevron when active
 */
function CatalogChoice({
  item,
  active,
  onClick,
}: {
  item: CatalogItem;
  active: boolean;
  onClick: () => void;
}) {
  const t = useT();
  const popularLabel = POPULAR_UNITS[item.unit];
  const restingShadow =
    '0 24px 44px -18px rgba(10,10,10,0.28), 0 8px 18px -8px rgba(10,10,10,0.14), 0 1px 2px rgba(10,10,10,0.05)';
  const hoverShadow =
    '0 32px 60px -20px rgba(10,10,10,0.36), 0 14px 26px -10px rgba(10,10,10,0.18), 0 2px 4px rgba(10,10,10,0.07)';
  const deliverables = item.deliverables?.slice(0, 7) ?? [];
  const isSub = item.kind === 'subscription' && item.monthlyPrice !== null;
  const kindShort = isSub
    ? `02 · ${t('request.card.kind.subscription').toUpperCase()}`
    : `01 · ${t('request.card.kind.project').toUpperCase()}`;
  const headlineMeta = isSub
    ? `${moneyFmt.format(item.monthlyPrice as number)} ${t('request.card.priceSuffix')}`
    : null;
  const mono = "'JetBrains Mono', ui-monospace, monospace";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        position: 'relative',
        textAlign: 'left',
        padding: '18px 18px 18px 22px',
        borderRadius: 8,
        border: active ? `1.5px solid ${TEXT}` : `1px solid rgba(10,10,10,0.08)`,
        background: '#fff',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: active
          ? `${SELECTED_RING}, 0 20px 40px -16px rgba(10,10,10,0.30)`
          : restingShadow,
        transition: 'border-color 160ms, box-shadow 160ms, transform 160ms',
        width: '100%',
        outline: 'none',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        if (active) return;
        e.currentTarget.style.borderColor = 'rgba(10,10,10,0.22)';
        e.currentTarget.style.boxShadow = hoverShadow;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        if (active) return;
        e.currentTarget.style.borderColor = 'rgba(10,10,10,0.08)';
        e.currentTarget.style.boxShadow = restingShadow;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Vertical accent rail on the left — darker when active */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 3,
          background: active ? TEXT : 'rgba(10,10,10,0.10)',
          transition: 'background 160ms',
        }}
      />

      {/* Meta row: kind code (monospace) — single line, all caps */}
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          fontFamily: mono,
          fontSize: 10.5,
          letterSpacing: '0.12em',
          color: TEXT_3,
        }}
      >
        <span>{kindShort}</span>
        {(headlineMeta || popularLabel) && (
          <span style={{ color: TEXT, fontWeight: 600 }}>
            {headlineMeta ?? popularLabel}
          </span>
        )}
      </span>

      {/* Title — leaves a tiny breathing room */}
      <span
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: TEXT,
          letterSpacing: '-0.018em',
          lineHeight: 1.18,
          marginTop: 14,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {item.title}
      </span>

      {/* Tagline */}
      <span
        style={{
          fontSize: 12.5,
          color: TEXT_2,
          lineHeight: 1.45,
          marginTop: 6,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {item.tagline}
      </span>

      {deliverables.length > 0 && (
        <ul
          style={{
            margin: '18px 0 0',
            padding: 0,
            listStyle: 'none',
            display: 'grid',
            gap: 5,
          }}
        >
          {deliverables.map((d, i) => (
            <li
              key={d}
              style={{
                display: 'grid',
                gridTemplateColumns: '24px 1fr',
                alignItems: 'baseline',
                gap: 8,
                fontSize: 12.5,
                color: TEXT_2,
                lineHeight: 1.45,
                letterSpacing: '-0.003em',
              }}
            >
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10.5,
                  letterSpacing: '0.04em',
                  color: TEXT_3,
                }}
              >
                {String(i + 1).padStart(2, '0')}.
              </span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{d}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Hairline + monospace footnote about long-term flexibility */}
      <span
        aria-hidden="true"
        style={{
          marginTop: 16,
          height: 1,
          background: 'rgba(10,10,10,0.10)',
          display: 'block',
        }}
      />
      <span
        style={{
          marginTop: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          fontFamily: mono,
          fontSize: 10,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: TEXT_3,
        }}
      >
        <span>{isSub ? t('request.card.extend.subscription') : t('request.card.extend.project')}</span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: active ? TEXT : 'transparent',
            border: active ? 'none' : `1px solid rgba(10,10,10,0.18)`,
            color: active ? '#fff' : TEXT_3,
            transition: 'background 160ms, color 160ms',
          }}
          aria-hidden="true"
        >
          {active ? (
            <SmallCheckIcon />
          ) : (
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          )}
        </span>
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
  const t = useT();
  const email = isBookingSuccess(state) ? state.booking.clientEmail : state.clientEmail;
  const accountCreated = isBookingSuccess(state) ? state.booking.accountCreated : state.accountCreated;
  const initialPassword = isBookingSuccess(state) ? state.booking.initialPassword : state.initialPassword;
  const emailSent = isBookingSuccess(state) ? state.booking.emailSent : state.emailSent;
  const loginUrl = isBookingSuccess(state) ? state.booking.loginUrl : state.loginUrl;
  const isBooking = isBookingSuccess(state);

  return (
    <div style={{ display: 'grid', gap: 22, paddingTop: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: TEXT,
            color: '#fff',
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
            {isBooking ? t('request.success.booking.title') : t('request.success.known.title')}
          </div>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: TEXT_3, lineHeight: 1.5 }}>
            {t('request.success.confirmEmail')} <strong>{email}</strong>.{' '}
            {isBooking ? t('request.success.booking.body') : t('request.success.known.body')}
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
            {t('request.success.portal.eyebrow')}
          </div>
          <div style={{ fontSize: 13, color: TEXT_2, marginBottom: 10, lineHeight: 1.55 }}>
            {emailSent
              ? t('request.success.portal.emailSent').replace('{email}', email)
              : t('request.success.portal.copyPassword')}
          </div>
          <div style={{ fontSize: 13, display: 'grid', gap: 6 }}>
            <span><strong>{t('request.success.field.email')}:</strong> {email}</span>
            <span>
              <strong>{t('request.success.field.password')}:</strong>{' '}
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
        {t('request.success.enterPortal')} →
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
        background: disabled ? 'rgba(10,10,10,0.25)' : TEXT,
        color: '#fff',
        border: 'none',
        borderRadius: 6,
        fontSize: 13.5,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        letterSpacing: '-0.005em',
        transition: 'opacity 120ms, background 120ms',
        opacity: disabled ? 0.8 : 1,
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
        borderRadius: 6,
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

// ─── Form atoms ────────────────────────────────────────────────────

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
  borderRadius: 6,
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
  border: '1px solid rgba(185, 70, 70, 0.30)',
  background: 'rgba(185, 70, 70, 0.06)',
  color: ERROR,
  borderRadius: 6,
  fontSize: 13,
};

const emptyBoxStyle: React.CSSProperties = {
  padding: 24,
  border: `1px dashed ${BORDER}`,
  borderRadius: 8,
  textAlign: 'center',
  fontSize: 13,
  color: TEXT_3,
  lineHeight: 1.55,
};

// Two-column body layout used by the schedule and step-2 views — info
// column on the left, form on the right. Collapses to a single column on
// narrow viewports via the parent container query (the modal body is
// already padded on both sides).
/**
 * Inline 2-col layout used by Step 2 (info aside + form) and the schedule
 * view. The class .modalTwoCol overrides the inline grid on viewports
 * below 880px so the aside stacks on top of the form on phones.
 */
const twoColLayout: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(260px, 320px) 1fr',
  gap: 28,
  alignItems: 'start',
};

const infoColStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 22,
  padding: '18px 20px',
  background: SURFACE,
  border: `1px solid ${BORDER}`,
  borderRadius: 10,
};

const formColStyle: React.CSSProperties = {
  minWidth: 0,
};

const infoEyebrowStyle: React.CSSProperties = {
  display: 'inline-block',
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: '0.10em',
  textTransform: 'uppercase',
  color: TEXT_3,
};

const infoListStyle: React.CSSProperties = {
  margin: '10px 0 0',
  padding: 0,
  listStyle: 'none',
  display: 'grid',
  gap: 8,
};

const infoListItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 8,
  fontSize: 12.5,
  color: TEXT_2,
  lineHeight: 1.45,
  letterSpacing: '-0.003em',
};

const infoCheckBadge: React.CSSProperties = {
  flexShrink: 0,
  marginTop: 1,
  width: 14,
  height: 14,
  borderRadius: 4,
  background: TEXT,
  color: '#fff',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const infoStepBadge: React.CSSProperties = {
  flexShrink: 0,
  marginTop: 1,
  width: 18,
  height: 18,
  borderRadius: 999,
  background: TEXT,
  color: '#fff',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 10.5,
  fontWeight: 700,
  letterSpacing: 0,
};

const infoFootNoteStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 8,
  fontSize: 11.5,
  color: TEXT_3,
  lineHeight: 1.5,
  paddingTop: 14,
  borderTop: `1px solid ${BORDER}`,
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
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 1 }}
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
