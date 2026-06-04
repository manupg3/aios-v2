'use client';

import Link from 'next/link';
import { useState } from 'react';
import s from '../portal-hub.module.css';
import { CASE_STUDIES, INDUSTRY_LABEL, type Industry, serviceLabel } from './_data';
import { PulseShowcase } from './PulseShowcase';

type View = 'cases' | 'pulse';
type Filter = Industry | 'all';

const industriesPresent = (() => {
  const present = new Set<Industry>();
  CASE_STUDIES.forEach((c) => present.add(c.industry));
  return Array.from(present);
})();

export function CaseStudiesIndex() {
  const [view, setView] = useState<View>('cases');
  const [filter, setFilter] = useState<Filter>('all');

  const filtered =
    filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.industry === filter);

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          marginBottom: 18,
          alignItems: 'center',
        }}
        role="tablist"
        aria-label="Filtrar por industria"
      >
        <Chip
          active={view === 'cases' && filter === 'all'}
          onClick={() => {
            setView('cases');
            setFilter('all');
          }}
        >
          Todos · {CASE_STUDIES.length}
        </Chip>
        {industriesPresent.map((it) => {
          const count = CASE_STUDIES.filter((c) => c.industry === it).length;
          const active = view === 'cases' && filter === it;
          return (
            <Chip
              key={it}
              active={active}
              onClick={() => {
                setView('cases');
                setFilter(it);
              }}
            >
              {INDUSTRY_LABEL[it]} · {count}
            </Chip>
          );
        })}

        {/* Pulse chip — special branded look, swaps the whole view */}
        <span style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 4px' }} aria-hidden="true" />
        <PulseChip active={view === 'pulse'} onClick={() => setView('pulse')} />
      </div>

      {view === 'pulse' ? (
        <PulseShowcase />
      ) : filtered.length === 0 ? (
        <div
          style={{
            border: '1px dashed var(--border)',
            borderRadius: 12,
            padding: '32px 20px',
            textAlign: 'center',
            color: 'var(--text-3)',
            fontSize: 13,
          }}
        >
          Todavía no tenemos casos publicados para esta industria.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 14,
          }}
        >
          {filtered.map((c) => (
            <Link
              key={c.slug}
              href={`/portal-hub/case-studies/${c.slug}`}
              className={s.serviceCard}
              style={{ textDecoration: 'none' }}
            >
              {/* Top row: icon + industry chip. Title sits below, so it never collides
                  with the chip and can take all available width. */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div
                  className={s.serviceCardIcon}
                  style={{
                    background: `linear-gradient(135deg, ${c.accent} 0%, var(--purple) 100%)`,
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '3px 8px',
                    background: `${c.accent}1f`,
                    color: c.accent,
                    borderRadius: 4,
                  }}
                >
                  {INDUSTRY_LABEL[c.industry]}
                </span>
              </div>

              <div style={{ minWidth: 0 }}>
                <h3
                  className={s.serviceCardName}
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    minHeight: '2.8em',
                  }}
                >
                  {c.title}
                </h3>
                <p className={s.serviceCardTagline} style={{ marginTop: 2 }}>
                  {serviceLabel(c.service)} · {c.timelineWeeks} semanas
                </p>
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
                {c.problem}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 6,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border)',
                }}
              >
                {c.outcomes.slice(0, 3).map((o) => (
                  <div
                    key={o.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'var(--text)',
                        letterSpacing: '-0.01em',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                      title={o.value}
                    >
                      {o.value}
                    </span>
                    <span
                      style={{
                        fontSize: 10.5,
                        color: 'var(--text-3)',
                        lineHeight: 1.3,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        minHeight: '2.6em',
                      }}
                      title={o.label}
                    >
                      {o.label.toLowerCase()}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingTop: 4,
                  marginTop: 'auto',
                }}
              >
                <span className={s.linkText} style={{ fontSize: 12 }}>
                  Leer caso →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        padding: '6px 12px',
        borderRadius: 999,
        border: '1px solid ' + (active ? 'var(--accent)' : 'var(--border)'),
        background: active ? 'var(--accent)' : 'var(--surface)',
        color: active ? 'white' : 'var(--text-2)',
        fontSize: 12,
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'background 80ms, border-color 80ms',
      }}
    >
      {children}
    </button>
  );
}

function PulseChip({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px 6px 8px',
        borderRadius: 999,
        border: '1px solid ' + (active ? '#9b7ae0' : 'var(--border)'),
        background: active
          ? 'linear-gradient(135deg, #5e6ad2 0%, #9b7ae0 100%)'
          : 'var(--surface)',
        color: active ? 'white' : 'var(--text)',
        fontSize: 12,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'background 120ms, border-color 120ms, transform 120ms',
        boxShadow: active ? '0 4px 14px -4px rgba(94,106,210,0.6)' : 'none',
      }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: 5,
          background: active
            ? 'rgba(255,255,255,0.2)'
            : 'linear-gradient(135deg, #5e6ad2 0%, #9b7ae0 100%)',
          color: 'white',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 10,
          fontWeight: 700,
        }}
      >
        P
      </span>
      Pulse
      <span
        style={{
          fontSize: 9,
          fontWeight: 700,
          padding: '1px 6px',
          borderRadius: 999,
          background: active ? 'rgba(255,255,255,0.22)' : 'rgba(94,106,210,0.12)',
          color: active ? 'white' : 'var(--accent)',
          letterSpacing: '0.05em',
        }}
      >
        PRODUCTO AIOS
      </span>
    </button>
  );
}
