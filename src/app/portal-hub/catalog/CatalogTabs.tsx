'use client';

import type { FormEvent } from 'react';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { createPortal } from 'react-dom';
import s from '../portal-hub.module.css';
import { fmtMoney } from '../../admin-hub/_lib/format';
import type { CatalogItem } from '../_lib/catalog';
import type { ServiceUnit } from '@/lib/db/types';
import { requestService, type RequestServiceState } from './actions';
import { useTheme } from '../_components/ThemeShell';
import { BOOKING_URL } from '../_lib/links';

type Tab = 'projects' | 'subscriptions';
type CatalogIcon =
  | 'spark'
  | 'bot'
  | 'workflow'
  | 'app'
  | 'layers'
  | 'globe'
  | 'compass'
  | 'zap'
  | 'cart'
  | 'database'
  | 'map'
  | 'chart'
  | 'shield'
  | 'graduation'
  | 'lifebuoy'
  | 'wrench'
  | 'coins'
  | 'radar'
  | 'briefcase';

type CatalogMeta = {
  rubro: string;
  services: string[];
  icon: CatalogIcon;
};

const CATALOG_META: Record<ServiceUnit, CatalogMeta> = {
  ai_audit: { rubro: 'IA y datos', services: ['Diagnóstico', 'Prototipo IA'], icon: 'spark' },
  agents: { rubro: 'IA y datos', services: ['Asistentes IA', 'Integraciones'], icon: 'bot' },
  automations: { rubro: 'Operaciones', services: ['Automatización', 'Integraciones'], icon: 'workflow' },
  ai_apps: { rubro: 'Producto digital', services: ['Apps con IA', 'UX/UI'], icon: 'app' },
  products: { rubro: 'Producto digital', services: ['Plataformas', 'MVP'], icon: 'layers' },
  web: { rubro: 'Web y ecommerce', services: ['Sitios web', 'SEO'], icon: 'globe' },
  discovery: { rubro: 'Estrategia', services: ['Diagnóstico', 'Roadmap'], icon: 'compass' },
  sprint: { rubro: 'Operaciones', services: ['Implementación rápida', 'Mejoras'], icon: 'zap' },
  ecommerce: { rubro: 'Web y ecommerce', services: ['Ecommerce', 'Pagos'], icon: 'cart' },
  crm_erp: { rubro: 'Operaciones', services: ['CRM/ERP', 'Backoffice'], icon: 'database' },
  workshop: { rubro: 'Estrategia', services: ['Workshop', 'MVP'], icon: 'map' },
  roadmap: { rubro: 'Estrategia', services: ['Roadmap', 'Producto'], icon: 'chart' },
  ai_ops: { rubro: 'IA y datos', services: ['Mantenimiento IA', 'Monitoreo'], icon: 'wrench' },
  ai_cost_optim: { rubro: 'IA y datos', services: ['Optimización costos', 'LLM Ops'], icon: 'coins' },
  ai_monitoring: { rubro: 'IA y datos', services: ['Monitoreo', 'Alertas'], icon: 'radar' },
  cto_fractional: { rubro: 'Estrategia', services: ['Dirección técnica', 'Roadmap'], icon: 'briefcase' },
  cto_advisor: { rubro: 'Estrategia', services: ['Asesoría técnica', 'Arquitectura'], icon: 'compass' },
  team_training: { rubro: 'Equipo y adopción', services: ['Capacitación IA', 'Soporte'], icon: 'graduation' },
  team_workshops: { rubro: 'Equipo y adopción', services: ['Workshops IA', 'Adopción'], icon: 'map' },
  support_sla: { rubro: 'Soporte y seguridad', services: ['Soporte SLA', 'Mantenimiento'], icon: 'lifebuoy' },
  support_premium: { rubro: 'Soporte y seguridad', services: ['Soporte 24/7', 'SLA crítico'], icon: 'lifebuoy' },
  maint_updates: { rubro: 'Soporte y seguridad', services: ['Mantenimiento', 'Actualizaciones'], icon: 'wrench' },
  security_audit: { rubro: 'Soporte y seguridad', services: ['Seguridad', 'Compliance'], icon: 'shield' },
  quality_audit: { rubro: 'IA y datos', services: ['Auditoría calidad', 'Monitoreo'], icon: 'chart' },
  consulting: { rubro: 'Estrategia', services: ['Consultoría', 'Diagnóstico'], icon: 'spark' },
};

export function CatalogTabs({
  subscriptions,
  projects,
  contracted,
}: {
  subscriptions: CatalogItem[];
  projects: CatalogItem[];
  contracted: string[];
}) {
  const [tab, setTab] = useState<Tab>('projects');
  const [rubros, setRubros] = useState<string[]>([]);
  const [services, setServices] = useState<string[]>([]);
  const [openItem, setOpenItem] = useState<CatalogItem | null>(null);
  const [requested, setRequested] = useState<Set<string>>(new Set());
  const contractedSet = useMemo(() => new Set(contracted), [contracted]);
  const items = tab === 'projects' ? projects : subscriptions;
  const rubroOptions = useMemo(
    () => buildOptions(filterByServices(items, services), (item) => [getMeta(item).rubro]),
    [items, services],
  );
  const serviceOptions = useMemo(
    () => buildOptions(filterByRubros(items, rubros), (item) => getMeta(item).services),
    [items, rubros],
  );
  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const meta = getMeta(item);
        return (
          (rubros.length === 0 || rubros.includes(meta.rubro)) &&
          (services.length === 0 || meta.services.some((service) => services.includes(service)))
        );
      }),
    [items, rubros, services],
  );

  const setTabAndReset = (nextTab: Tab) => {
    setTab(nextTab);
    setRubros([]);
    setServices([]);
  };

  return (
    <>
      <div className={s.catalogControls}>
        <div
          role="tablist"
          aria-label="Tipo de servicio"
          style={{
            display: 'inline-flex',
            padding: 4,
            gap: 4,
            background: 'var(--surface-2, rgba(0,0,0,0.04))',
            borderRadius: 10,
          }}
        >
          <TabButton
            active={tab === 'projects'}
            onClick={() => setTabAndReset('projects')}
            label="Proyectos"
            count={projects.length}
            accent="#eb5757"
          />
          <TabButton
            active={tab === 'subscriptions'}
            onClick={() => setTabAndReset('subscriptions')}
            label="Suscripciones"
            count={subscriptions.length}
            accent="#5e6ad2"
          />
        </div>

        <CatalogFilters
          rubros={rubros}
          services={services}
          rubroOptions={rubroOptions}
          serviceOptions={serviceOptions}
          visibleCount={filteredItems.length}
          totalCount={items.length}
          onRubrosChange={setRubros}
          onServicesChange={setServices}
          onClear={() => {
            setRubros([]);
            setServices([]);
          }}
        />
      </div>

      <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 16px' }}>
        {tab === 'projects'
          ? 'Una solución concreta, plazo y alcance definidos.'
          : 'Costo mensual fijo. Cuidamos las soluciones que ya están funcionando.'}
      </p>

      <div className={s.cardGrid}>
        {filteredItems.map((item) => (
          <CatalogCard
            key={item.unit}
            item={item}
            contracted={contractedSet.has(item.unit)}
            requested={requested.has(item.unit)}
            onDetails={() => setOpenItem(item)}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className={s.empty}>
          No hay ofertas para esta combinación de filtros.
        </div>
      )}

      {openItem && (
        <CatalogItemDrawer
          item={openItem}
          requested={requested.has(openItem.unit)}
          contracted={contractedSet.has(openItem.unit)}
          onClose={() => setOpenItem(null)}
          onRequested={() => setRequested((s) => new Set(s).add(openItem.unit))}
        />
      )}
    </>
  );
}

function buildOptions(items: CatalogItem[], read: (item: CatalogItem) => string[]) {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    read(item).forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
  });
  return Array.from(counts.entries())
    .sort(([a], [b]) => a.localeCompare(b, 'es'))
    .map(([label, count]) => ({ label, count }));
}

function getMeta(item: CatalogItem) {
  return CATALOG_META[item.unit];
}

function filterByRubros(items: CatalogItem[], rubros: string[]) {
  if (rubros.length === 0) return items;
  return items.filter((item) => rubros.includes(getMeta(item).rubro));
}

function filterByServices(items: CatalogItem[], services: string[]) {
  if (services.length === 0) return items;
  return items.filter((item) =>
    getMeta(item).services.some((service) => services.includes(service)),
  );
}

function CatalogFilters({
  rubros,
  services,
  rubroOptions,
  serviceOptions,
  visibleCount,
  totalCount,
  onRubrosChange,
  onServicesChange,
  onClear,
}: {
  rubros: string[];
  services: string[];
  rubroOptions: Array<{ label: string; count: number }>;
  serviceOptions: Array<{ label: string; count: number }>;
  visibleCount: number;
  totalCount: number;
  onRubrosChange: (value: string[]) => void;
  onServicesChange: (value: string[]) => void;
  onClear: () => void;
}) {
  const [openFilter, setOpenFilter] = useState<'rubro' | 'service' | null>(null);
  const hasFilters = rubros.length > 0 || services.length > 0;

  useEffect(() => {
    if (!openFilter) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenFilter(null);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openFilter]);

  return (
    <div className={s.catalogFilterPanel} aria-label="Filtros del catálogo">
      <FilterPopover
        id="catalog-rubro-filter"
        label="Rubro"
        selected={rubros}
        options={rubroOptions}
        open={openFilter === 'rubro'}
        onOpenChange={() => setOpenFilter((current) => (current === 'rubro' ? null : 'rubro'))}
        onChange={onRubrosChange}
      />
      <FilterPopover
        id="catalog-service-filter"
        label="Servicio"
        selected={services}
        options={serviceOptions}
        open={openFilter === 'service'}
        onOpenChange={() => setOpenFilter((current) => (current === 'service' ? null : 'service'))}
        onChange={onServicesChange}
      />
      <div className={s.catalogFilterMeta}>
        <span>{visibleCount} de {totalCount}</span>
        {hasFilters && (
          <button type="button" className={s.catalogFilterClear} onClick={onClear}>
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}

function FilterPopover({
  id,
  label,
  selected,
  options,
  open,
  onOpenChange,
  onChange,
}: {
  id: string;
  label: string;
  selected: string[];
  options: Array<{ label: string; count: number }>;
  open: boolean;
  onOpenChange: () => void;
  onChange: (value: string[]) => void;
}) {
  const { theme } = useTheme();
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const buttonLabel =
    selected.length === 0
      ? label
      : selected.length === 1
      ? selected[0]
      : `${label} (${selected.length})`;

  const toggleOption = (option: string) => {
    if (selectedSet.has(option)) {
      onChange(selected.filter((current) => current !== option));
      return;
    }
    onChange([...selected, option]);
  };

  const popup =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div className={s.themeScope} data-theme={theme}>
            <div className={s.catalogFilterBackdrop} onClick={onOpenChange} aria-hidden="true" />
            <div id={id} className={s.catalogFilterPopover} role="dialog" aria-modal="true" aria-label={`Filtrar por ${label}`}>
              <div className={s.catalogFilterPopoverHead}>
                <div>
                  <span>Filtrar por</span>
                  <strong>{label}</strong>
                </div>
                {selected.length > 0 && (
                  <button type="button" onClick={() => onChange([])}>
                    Limpiar
                  </button>
                )}
              </div>
              <div className={s.catalogFilterOptionList}>
                {options.length === 0 && (
                  <div className={s.catalogFilterEmpty}>Sin opciones compatibles</div>
                )}
                {options.map((option) => (
                  <button
                    type="button"
                    key={option.label}
                    className={`${s.catalogFilterOption} ${selectedSet.has(option.label) ? s.catalogFilterOptionActive : ''}`}
                    onClick={() => toggleOption(option.label)}
                    aria-pressed={selectedSet.has(option.label)}
                  >
                    <span>{option.label}</span>
                    <small>{option.count}</small>
                  </button>
                ))}
              </div>
              <div className={s.catalogFilterPopupFoot}>
                <button type="button" onClick={onOpenChange}>
                  Aplicar
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className={s.catalogFilterGroup}>
      <button
        type="button"
        className={`${s.catalogFilterButton} ${selected.length > 0 ? s.catalogFilterButtonActive : ''}`}
        onClick={onOpenChange}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className={s.catalogFilterButtonText}>{buttonLabel}</span>
        {selected.length > 0 && <span className={s.catalogFilterButtonCount}>{selected.length}</span>}
      </button>

      {popup}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
  count,
  accent,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  accent: string;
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
        padding: '8px 16px',
        borderRadius: 7,
        border: 'none',
        background: active ? 'var(--surface)' : 'transparent',
        color: active ? 'var(--text)' : 'var(--text-3)',
        fontSize: 13,
        fontWeight: 500,
        cursor: 'pointer',
        boxShadow: active ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
        transition: 'background 120ms, color 120ms',
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: active ? accent : 'var(--text-3)',
          opacity: active ? 1 : 0.5,
        }}
      />
      {label}
      <span
        style={{
          fontSize: 11,
          padding: '1px 7px',
          borderRadius: 999,
          background: active ? `${accent}22` : 'rgba(0,0,0,0.06)',
          color: active ? accent : 'var(--text-3)',
          fontWeight: 600,
        }}
      >
        {count}
      </span>
    </button>
  );
}

function CatalogCard({
  item,
  contracted,
  requested,
  onDetails,
}: {
  item: CatalogItem;
  contracted: boolean;
  requested: boolean;
  onDetails: () => void;
}) {
  const isSubscription = item.kind === 'subscription';
  const meta = getMeta(item);

  return (
    <div className={s.serviceCard}>
      {contracted && <span className={s.serviceCardBadge}>Contratado</span>}
      <div className={s.serviceCardHead}>
        <div
          className={s.serviceCardIcon}
          style={{ background: `linear-gradient(135deg, ${item.accent} 0%, var(--purple) 100%)` }}
        >
          <CatalogGlyph icon={meta.icon} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h3
            className={s.serviceCardName}
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '1.4em',
            }}
          >
            {item.title}
          </h3>
          <p
            className={s.serviceCardTagline}
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '1.4em',
              marginTop: 2,
            }}
          >
            {item.tagline}
          </p>
        </div>
      </div>
      <div className={s.catalogMetaRow}>
        <span className={s.catalogMetaPill}>{meta.rubro}</span>
        <span className={s.catalogMetaPill}>{meta.services[0]}</span>
      </div>
      <p
        className={s.serviceCardBody}
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '4.65em',
          margin: 0,
        }}
      >
        {item.description}
      </p>

      <div>
        <div
          style={{
            fontSize: 10,
            color: 'var(--text-3)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            fontWeight: 500,
            marginBottom: 6,
          }}
        >
          Incluye
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
          }}
        >
          {item.deliverables.slice(0, 4).map((d) => (
            <span
              key={d}
              className={s.tag}
              style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                textAlign: 'center',
              }}
              title={d}
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {isSubscription && item.monthlyPrice !== null && (
        <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--text-3)' }}>
          <span className={s.serviceCardPrice}>{fmtMoney(item.monthlyPrice)}</span>
          <span className={s.serviceCardCycle}> /mes</span>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 14,
          borderTop: '1px solid var(--border)',
          marginTop: 'auto',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <ActionButton
          item={item}
          contracted={contracted}
          requested={requested}
          pending={false}
          onClick={onDetails}
        />
        <button
          type="button"
          onClick={onDetails}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-3)',
            fontSize: 12,
            cursor: 'pointer',
            padding: 0,
          }}
        >
          Cómo funciona →
        </button>
      </div>
    </div>
  );
}

function ActionButton({
  item,
  contracted,
  requested,
  pending,
  onClick,
}: {
  item: CatalogItem;
  contracted: boolean;
  requested: boolean;
  pending: boolean;
  onClick: () => void;
}) {
  const isSubscription = item.kind === 'subscription';
  const baseLabel = isSubscription ? 'Suscribirse' : 'Presupuestar';
  const label = contracted
    ? 'Ya contratado'
    : requested
    ? '✓ Solicitud enviada'
    : pending
    ? 'Enviando…'
    : baseLabel;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={contracted || requested || pending}
      className={`${s.btn} ${s.btnPrimary}`}
      style={{
        opacity: contracted || requested || pending ? 0.6 : 1,
        cursor: contracted || requested ? 'default' : pending ? 'wait' : 'pointer',
      }}
    >
      {label}
    </button>
  );
}

function CatalogItemDrawer({
  item,
  requested,
  contracted,
  onClose,
  onRequested,
}: {
  item: CatalogItem;
  requested: boolean;
  contracted: boolean;
  onClose: () => void;
  onRequested: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState<RequestServiceState>({ status: 'idle' });
  const [requestNeed, setRequestNeed] = useState('');
  const [requestContext, setRequestContext] = useState('');

  const isSubscription = item.kind === 'subscription';
  const ctaLabel = isSubscription ? 'Suscribirse' : 'Solicitar presupuesto';
  const reqType: 'subscribe' | 'quote' = isSubscription ? 'subscribe' : 'quote';
  const { theme } = useTheme();
  const meta = getMeta(item);

  useEffect(() => {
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
  }, [onClose]);

  const doRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (requested || contracted || pending) return;
    const need = requestNeed.trim();
    const context = requestContext.trim();
    startTransition(async () => {
      const result = await requestService(item.unit, reqType, { need, context });
      setState(result);
      if (result.status === 'success') {
        onRequested();
        setRequestNeed('');
        setRequestContext('');
      }
    });
  };

  // The drawer is only opened on user interaction (post-hydration), so
  // document.body is always available by the time this branch runs. Guard
  // against SSR rendering just in case some parent renders us eagerly.
  if (typeof document === 'undefined') return null;

  return createPortal(
    // themeScope re-declares the --surface/--text/etc tokens that .root
    // owns, so var(...) lookups inside the drawer resolve even though we're
    // outside the portal-hub root subtree now that we portaled to body.
    <div className={s.themeScope} data-theme={theme}>
      <div
        className={s.drawerOverlay}
        onClick={onClose}
        aria-hidden="true"
        // Sit above sidebar (sticky, no explicit z-index) and topbar (z-index 5).
        style={{ zIndex: 1000 }}
      />
      <aside
        className={s.drawerPanel}
        role="dialog"
        aria-modal="true"
        aria-label={`${item.title} — Cómo funciona`}
        // The base panel CSS uses width: 400px; widen it and float it above
        // every chrome layer (topbar 5, sidebar sticky, drawer overlay 1000).
        style={{ width: 'min(720px, 96vw)', maxWidth: 'none', zIndex: 1001 }}
      >
        <div className={s.drawerHead}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flex: 1, minWidth: 0 }}>
            <div
              className={s.drawerCatalogIcon}
              style={{ background: `linear-gradient(135deg, ${item.accent} 0%, var(--purple) 100%)` }}
            >
              <CatalogGlyph icon={meta.icon} />
            </div>
            <div style={{ minWidth: 0 }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: item.accent,
                }}
              >
                {isSubscription ? 'Suscripción' : 'Proyecto'}
              </span>
              <h2 className={s.drawerTitle} style={{ marginTop: 2 }}>{item.title}</h2>
              <div className={s.drawerSub}>{item.tagline}</div>
              <div className={s.catalogMetaRow} style={{ marginTop: 8 }}>
                <span className={s.catalogMetaPill}>{meta.rubro}</span>
                {meta.services.map((service) => (
                  <span key={service} className={s.catalogMetaPill}>{service}</span>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            className={s.drawerClose}
            onClick={onClose}
            aria-label="Cerrar"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form id={`catalog-request-${item.unit}`} onSubmit={doRequest} style={{ display: 'contents' }}>
        <div className={s.drawerBody} style={{ padding: '18px 22px 22px', overflowY: 'auto' }}>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 22px' }}>
            {item.description}
          </p>

          {!contracted && !requested && !isSubscription && (
            <Section title="Pedir presupuesto">
              <div className={s.catalogRequestForm}>
                <label className={s.catalogRequestField}>
                  <span>Qué necesitás resolver</span>
                  <textarea
                    value={requestNeed}
                    onChange={(event) => setRequestNeed(event.target.value)}
                    placeholder="Contanos el objetivo, problema o alcance esperado."
                    rows={4}
                    className={s.catalogRequestTextarea}
                  />
                </label>
                <label className={s.catalogRequestField}>
                  <span>Contexto o referencia</span>
                  <input
                    value={requestContext}
                    onChange={(event) => setRequestContext(event.target.value)}
                    placeholder="Sitio, sistema actual, urgencia o datos relevantes."
                    className={s.catalogRequestInput}
                  />
                </label>
              </div>
            </Section>
          )}

          {isSubscription && (requested || contracted) && (
            <Section title={contracted ? 'Suscripción activa' : 'Suscripción iniciada'}>
              <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>
                Si querés repasar en detalle qué cubre la suscripción o sacarte dudas, agendá una call con el equipo.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className={`${s.btn} ${s.btnPrimary}`}
                style={{ display: 'inline-flex', textDecoration: 'none' }}
              >
                Agendar call
              </a>
            </Section>
          )}

          {item.idealFor && (
            <Section title="Ideal para">
              <p style={{ margin: 0, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>
                {item.idealFor}
              </p>
            </Section>
          )}

          {item.process && item.process.length > 0 && (
            <Section title="Cómo funciona">
              <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
                {item.process.map((step, i) => (
                  <li
                    key={step.title}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '24px 1fr',
                      gap: 12,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: `${item.accent}1f`,
                        color: item.accent,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>
                        {step.title}
                      </div>
                      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.55 }}>
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {item.outcomes && item.outcomes.length > 0 && (
            <Section title="Qué te llevás">
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
                {item.outcomes.map((o) => (
                  <li
                    key={o}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        background: 'rgba(76, 183, 130, 0.18)',
                        color: '#4cb782',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="Incluye">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {item.deliverables.map((d) => (
                <span key={d} className={s.tag}>{d}</span>
              ))}
            </div>
          </Section>
        </div>

        <div
          style={{
            padding: '16px 22px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            background: 'var(--surface)',
          }}
        >
          {isSubscription && item.monthlyPrice !== null ? (
            <div>
              <span className={s.serviceCardPrice}>{fmtMoney(item.monthlyPrice)}</span>
              <span className={s.serviceCardCycle}> /mes</span>
            </div>
          ) : (
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
              A presupuestar según alcance
            </span>
          )}
          <button
            type="submit"
            form={`catalog-request-${item.unit}`}
            disabled={contracted || requested || pending}
            className={`${s.btn} ${s.btnPrimary}`}
            style={{
              opacity: contracted || requested || pending ? 0.6 : 1,
              cursor: contracted || requested ? 'default' : pending ? 'wait' : 'pointer',
            }}
          >
            {contracted
              ? 'Ya contratado'
              : requested
              ? isSubscription ? '✓ Suscripción iniciada' : '✓ Solicitud enviada'
              : pending
              ? 'Enviando…'
              : ctaLabel}
          </button>
        </div>

        {state.status === 'error' && (
          <p
            style={{
              padding: '8px 22px 14px',
              fontSize: 12,
              color: 'var(--pink, #eb5757)',
              margin: 0,
              borderTop: '1px solid var(--border)',
            }}
          >
            {state.message}
          </p>
        )}
        </form>
      </aside>
    </div>,
    document.body,
  );
}

function CatalogGlyph({ icon }: { icon: CatalogIcon }) {
  switch (icon) {
    case 'bot':
      return <IconSvg><path d="M8 8V5m8 3V5" /><rect x="5" y="8" width="14" height="10" rx="4" /><path d="M9 13h.01M15 13h.01M10 18v2h4v-2" /></IconSvg>;
    case 'workflow':
      return <IconSvg><rect x="4" y="4" width="6" height="6" rx="2" /><rect x="14" y="14" width="6" height="6" rx="2" /><path d="M10 7h3a4 4 0 0 1 4 4v3M14 17h-3a4 4 0 0 1-4-4v-3" /></IconSvg>;
    case 'app':
      return <IconSvg><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M8 9h8M8 13h5M8 17h7" /></IconSvg>;
    case 'layers':
      return <IconSvg><path d="m12 4 8 4-8 4-8-4 8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></IconSvg>;
    case 'globe':
      return <IconSvg><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16" /></IconSvg>;
    case 'compass':
      return <IconSvg><circle cx="12" cy="12" r="8" /><path d="m15 9-2 5-5 2 2-5 5-2Z" /></IconSvg>;
    case 'zap':
      return <IconSvg><path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" /></IconSvg>;
    case 'cart':
      return <IconSvg><path d="M5 6h2l2 10h8l2-7H8" /><circle cx="10" cy="19" r="1" /><circle cx="17" cy="19" r="1" /></IconSvg>;
    case 'database':
      return <IconSvg><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" /><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></IconSvg>;
    case 'map':
      return <IconSvg><path d="m9 5 6-2 5 2v14l-6-2-5 2-5-2V3l5 2Z" /><path d="M9 5v14M15 3v14" /></IconSvg>;
    case 'chart':
      return <IconSvg><path d="M5 19V5M5 19h14" /><path d="m8 15 3-4 3 2 4-6" /></IconSvg>;
    case 'shield':
      return <IconSvg><path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-5" /></IconSvg>;
    case 'graduation':
      return <IconSvg><path d="m12 4 9 5-9 5-9-5 9-5Z" /><path d="M7 12v4c2.8 2 7.2 2 10 0v-4" /></IconSvg>;
    case 'lifebuoy':
      return <IconSvg><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="m6.3 6.3 3.6 3.6M14.1 14.1l3.6 3.6M17.7 6.3l-3.6 3.6M9.9 14.1l-3.6 3.6" /></IconSvg>;
    case 'wrench':
      return <IconSvg><path d="M14.7 6.3a4 4 0 0 0 5 5L11 20l-4-4 8.7-8.7Z" /><path d="m7 16-3 3" /></IconSvg>;
    case 'coins':
      return <IconSvg><ellipse cx="9" cy="7" rx="5" ry="2.5" /><path d="M4 7v5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" /><path d="M10 17c.9.6 2.2 1 3.8 1 2.8 0 5-1.1 5-2.5V10" /><path d="M14 10c2.8 0 5 1.1 5 2.5" /></IconSvg>;
    case 'radar':
      return <IconSvg><circle cx="12" cy="12" r="8" /><path d="M12 12V4M12 12l5 5" /><circle cx="12" cy="12" r="2" /></IconSvg>;
    case 'briefcase':
      return <IconSvg><rect x="4" y="7" width="16" height="12" rx="3" /><path d="M9 7V5h6v2M4 12h16" /></IconSvg>;
    case 'spark':
    default:
      return <IconSvg><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" /><path d="M18 15l.7 1.8L20.5 18l-1.8.7L18 20.5l-.7-1.8-1.8-.7 1.8-.7L18 15Z" /></IconSvg>;
  }
}

function IconSvg({ children }: { children: React.ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: 'var(--text-3)',
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}
