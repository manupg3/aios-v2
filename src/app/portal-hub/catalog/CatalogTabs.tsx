'use client';

import { useEffect, useState, useTransition } from 'react';
import { createPortal } from 'react-dom';
import s from '../portal-hub.module.css';
import { fmtMoney } from '../../admin-hub/_lib/format';
import type { CatalogItem } from '../_lib/catalog';
import { requestService, type RequestServiceState } from './actions';
import { useTheme } from '../_components/ThemeShell';

type Tab = 'projects' | 'subscriptions';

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
  const [openItem, setOpenItem] = useState<CatalogItem | null>(null);
  const [requested, setRequested] = useState<Set<string>>(new Set());
  const contractedSet = new Set(contracted);
  const items = tab === 'projects' ? projects : subscriptions;

  return (
    <>
      <div
        role="tablist"
        aria-label="Tipo de servicio"
        style={{
          display: 'inline-flex',
          padding: 4,
          gap: 4,
          background: 'var(--surface-2, rgba(0,0,0,0.04))',
          borderRadius: 10,
          marginBottom: 22,
        }}
      >
        <TabButton
          active={tab === 'projects'}
          onClick={() => setTab('projects')}
          label="Proyectos"
          count={projects.length}
          accent="#eb5757"
        />
        <TabButton
          active={tab === 'subscriptions'}
          onClick={() => setTab('subscriptions')}
          label="Suscripciones"
          count={subscriptions.length}
          accent="#5e6ad2"
        />
      </div>

      <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 16px' }}>
        {tab === 'projects'
          ? 'Una solución concreta, plazo y alcance definidos.'
          : 'Costo mensual fijo. Cuidamos las soluciones que ya están funcionando.'}
      </p>

      <div className={s.cardGrid}>
        {items.map((item) => (
          <CatalogCard
            key={item.unit}
            item={item}
            contracted={contractedSet.has(item.unit)}
            requested={requested.has(item.unit)}
            onDetails={() => setOpenItem(item)}
            onRequested={() => setRequested((s) => new Set(s).add(item.unit))}
          />
        ))}
      </div>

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
  onRequested,
}: {
  item: CatalogItem;
  contracted: boolean;
  requested: boolean;
  onDetails: () => void;
  onRequested: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState<RequestServiceState>({ status: 'idle' });

  const isSubscription = item.kind === 'subscription';
  const reqType: 'subscribe' | 'quote' = isSubscription ? 'subscribe' : 'quote';

  const doRequest = () => {
    if (requested || contracted || pending) return;
    startTransition(async () => {
      const result = await requestService(item.unit, reqType);
      setState(result);
      if (result.status === 'success') onRequested();
    });
  };

  return (
    <div className={s.serviceCard}>
      {contracted && <span className={s.serviceCardBadge}>Contratado</span>}
      <div className={s.serviceCardHead}>
        <div
          className={s.serviceCardIcon}
          style={{ background: `linear-gradient(135deg, ${item.accent} 0%, var(--purple) 100%)` }}
        />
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
          pending={pending}
          onClick={doRequest}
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

      {state.status === 'error' && (
        <p style={{ marginTop: 8, fontSize: 11.5, color: 'var(--pink, #eb5757)' }}>
          {state.message}
        </p>
      )}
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

  const isSubscription = item.kind === 'subscription';
  const ctaLabel = isSubscription ? 'Suscribirse' : 'Solicitar presupuesto';
  const reqType: 'subscribe' | 'quote' = isSubscription ? 'subscribe' : 'quote';
  const { theme } = useTheme();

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

  const doRequest = () => {
    if (requested || contracted || pending) return;
    startTransition(async () => {
      const result = await requestService(item.unit, reqType);
      setState(result);
      if (result.status === 'success') onRequested();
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
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: `linear-gradient(135deg, ${item.accent} 0%, var(--purple) 100%)`,
                flexShrink: 0,
              }}
            />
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
                {item.timeline ? ` · ${item.timeline}` : ''}
              </span>
              <h2 className={s.drawerTitle} style={{ marginTop: 2 }}>{item.title}</h2>
              <div className={s.drawerSub}>{item.tagline}</div>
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

        <div className={s.drawerBody} style={{ padding: '18px 22px 22px', overflowY: 'auto' }}>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 22px' }}>
            {item.description}
          </p>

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
            type="button"
            onClick={doRequest}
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
              ? '✓ Solicitud enviada'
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
      </aside>
    </div>,
    document.body,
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
