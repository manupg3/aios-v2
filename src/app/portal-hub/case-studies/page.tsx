import Link from 'next/link';
import s from '../portal-hub.module.css';
import { Reveal } from '../_components/Reveal';
import { CASE_STUDIES, serviceLabel } from './_data';

export const metadata = { title: 'Aios · Portal · Case studies' };

export default function CaseStudiesPage() {
  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Case studies</h1>
            <p className={s.pageSub}>
              Cómo resolvimos problemas concretos para clientes reales. Filtrá por tipo de servicio o industria para inspirarte.
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 14,
          }}
        >
          {CASE_STUDIES.map((c, i) => (
            <Reveal key={c.slug} variant="scaleIn" delay={(2 + Math.min(i, 6)) as 2 | 3 | 4 | 5 | 6 | 7 | 8}>
              <Link href={`/case-studies/${c.slug}`} className={s.serviceCard}>
                <span
                  className={s.serviceCardBadge}
                  style={{ background: 'rgba(94, 106, 210, 0.12)', color: 'var(--accent)' }}
                >
                  {c.industry}
                </span>
                <div className={s.serviceCardHead}>
                  <div
                    className={s.serviceCardIcon}
                    style={{ background: `linear-gradient(135deg, ${c.accent} 0%, var(--purple) 100%)` }}
                  />
                  <div>
                    <h3 className={s.serviceCardName}>{c.title}</h3>
                    <p className={s.serviceCardTagline}>{serviceLabel(c.service)} · {c.timelineWeeks} semanas</p>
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
                  <span className={s.linkText} style={{ fontSize: 12 }}>Leer caso →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </>
  );
}
