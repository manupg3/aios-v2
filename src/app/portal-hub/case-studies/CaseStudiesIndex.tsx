'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import s from '../portal-hub.module.css';
import { CASE_STUDIES, INDUSTRY_LABEL, type Industry, serviceLabel } from './_data';

type Filter = Industry | 'all';

export function CaseStudiesIndex() {
  const [filter, setFilter] = useState<Filter>('all');

  const industries = useMemo(() => {
    const present = new Set<Industry>();
    CASE_STUDIES.forEach((c) => present.add(c.industry));
    return Array.from(present);
  }, []);

  const filtered = useMemo(
    () => (filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.industry === filter)),
    [filter],
  );

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          marginBottom: 18,
        }}
        role="tablist"
        aria-label="Filtrar por rubro"
      >
        <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
          Todos · {CASE_STUDIES.length}
        </Chip>
        {industries.map((it) => {
          const count = CASE_STUDIES.filter((c) => c.industry === it).length;
          return (
            <Chip key={it} active={filter === it} onClick={() => setFilter(it)}>
              {INDUSTRY_LABEL[it]} · {count}
            </Chip>
          );
        })}
      </div>

      {filtered.length === 0 ? (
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
          Todavía no tenemos casos publicados para este rubro.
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
            <Link key={c.slug} href={`/portal-hub/case-studies/${c.slug}`} className={s.serviceCard}>
              <span
                className={s.serviceCardBadge}
                style={{ background: 'rgba(94, 106, 210, 0.12)', color: 'var(--accent)' }}
              >
                {INDUSTRY_LABEL[c.industry]}
              </span>
              <div className={s.serviceCardHead}>
                <div
                  className={s.serviceCardIcon}
                  style={{ background: `linear-gradient(135deg, ${c.accent} 0%, var(--purple) 100%)` }}
                />
                <div>
                  <h3 className={s.serviceCardName}>{c.title}</h3>
                  <p className={s.serviceCardTagline}>
                    {serviceLabel(c.service)} · {c.timelineWeeks} semanas
                  </p>
                </div>
              </div>
              <p className={s.serviceCardBody}>{c.problem}</p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 6,
                  padding: '10px 0',
                  borderTop: '1px solid var(--border)',
                }}
              >
                {c.outcomes.map((o) => (
                  <span
                    key={o.label}
                    style={{
                      fontSize: 11,
                      padding: '3px 8px',
                      background: 'var(--surface-2)',
                      borderRadius: 4,
                      color: 'var(--text-2)',
                    }}
                  >
                    <strong style={{ color: 'var(--text)' }}>{o.value}</strong> {o.label.toLowerCase()}
                  </span>
                ))}
              </div>
              <div className={s.serviceCardFoot}>
                <span style={{ fontSize: 11, color: 'var(--text-3)' }}>
                  Stack: {c.stack.slice(0, 2).join(' · ')}
                </span>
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
