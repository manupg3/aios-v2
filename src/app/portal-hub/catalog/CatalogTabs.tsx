'use client';

import { useState } from 'react';
import s from '../portal-hub.module.css';
import { fmtMoney } from '../../admin-hub/_lib/format';
import type { CatalogItem } from '../_lib/catalog';

type Tab = 'subscriptions' | 'projects';

export function CatalogTabs({
  subscriptions,
  projects,
  contracted,
}: {
  subscriptions: CatalogItem[];
  projects: CatalogItem[];
  contracted: string[];
}) {
  const [tab, setTab] = useState<Tab>('subscriptions');
  const contractedSet = new Set(contracted);
  const items = tab === 'subscriptions' ? subscriptions : projects;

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
          active={tab === 'subscriptions'}
          onClick={() => setTab('subscriptions')}
          label="Suscripciones"
          count={subscriptions.length}
          accent="#5e6ad2"
        />
        <TabButton
          active={tab === 'projects'}
          onClick={() => setTab('projects')}
          label="Proyectos"
          count={projects.length}
          accent="#eb5757"
        />
      </div>

      <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 16px' }}>
        {tab === 'subscriptions'
          ? 'Costo mensual fijo. Valor continuo, MRR predecible, lock-in del primer mes.'
          : 'A presupuestar, scope cerrado, cobranza adelantada. Sin scope creep.'}
      </p>

      <div className={s.cardGrid}>
        {items.map((item) => (
          <div key={item.unit} className={s.serviceCard}>
            {contractedSet.has(item.unit) && (
              <span className={s.serviceCardBadge}>Contratado</span>
            )}
            <div className={s.serviceCardHead}>
              <div
                className={s.serviceCardIcon}
                style={{ background: `linear-gradient(135deg, ${item.accent} 0%, var(--purple) 100%)` }}
              />
              <div>
                <h3 className={s.serviceCardName}>{item.title}</h3>
                <p className={s.serviceCardTagline}>{item.tagline}</p>
              </div>
            </div>
            <p className={s.serviceCardBody}>{item.description}</p>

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
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {item.deliverables.map((d) => (
                  <span key={d} className={s.tag}>
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className={s.serviceCardFoot}>
              <PriceLabel item={item} />
            </div>
          </div>
        ))}
      </div>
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

function PriceLabel({ item }: { item: CatalogItem }) {
  if (item.kind === 'subscription' && item.monthlyPrice !== null) {
    return (
      <div>
        <span className={s.serviceCardPrice}>{fmtMoney(item.monthlyPrice)}</span>
        <span className={s.serviceCardCycle}> /mes</span>
      </div>
    );
  }
  return (
    <div>
      <span
        className={s.serviceCardPrice}
        style={{ fontSize: 14, color: 'var(--text)', fontWeight: 600 }}
      >
        Presupuestar
      </span>
      <span className={s.serviceCardCycle}> · scope cerrado</span>
    </div>
  );
}
