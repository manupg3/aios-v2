'use client';

/**
 * AI Audit — premium consulting service page.
 *
 * Bespoke layout (sibling of the products / ai-apps pages) focused on
 * the 1-week diagnostic: 5-day plan, 4 actionable outputs, ideal-for
 * profiles and the contrast with a traditional report-in-a-drawer
 * consultancy.
 *
 * The hero ships an animated "opportunity scorecard" mockup that fills
 * in row by row with ROI bars — the same artefact the team leaves on
 * Friday, condensed as an at-a-glance preview.
 */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Reveal } from '../../_components/Reveal';
import { useT } from '../../_lib/i18n';
import s from '../../landing-aios.module.css';

const ArrowInCircle = ({ light = false }: { light?: boolean }) => (
  <span className={s.btnArrowCircle} style={light ? { background: 'rgba(0,0,0,0.08)' } : undefined}>
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  </span>
);

export default function ConsultingAuditPage() {
  const t = useT();
  return (
    <>
      <AuditHero />
      <AuditTrust />
      <AuditContrast />
      <AuditTimeline />
      <AuditOutputs />
      <AuditIdealFor />
      <AuditOutcomes />
      <AuditFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('audit.cta.title')}</h2>
            <p className={s.ctaSub}>{t('audit.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('audit.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('audit.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function AuditHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.audit.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.audit.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.audit.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('audit.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#timeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('audit.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('audit.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('audit.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('audit.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <AuditScorecard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated opportunity scorecard ─────────────────────────────── */
const SCORECARD_ROWS = [
  { name: 'Atención al cliente automática',  effort: 'S', score: 92 },
  { name: 'Onboarding de nuevos usuarios',    effort: 'M', score: 78 },
  { name: 'Reportes mensuales generativos',   effort: 'S', score: 64 },
  { name: 'Calificación de leads inbound',    effort: 'S', score: 58 },
  { name: 'Análisis predictivo de churn',     effort: 'L', score: 41 },
];

function AuditScorecard() {
  // Reveal rows one by one so the user sees the report "filling in"
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    if (revealed >= SCORECARD_ROWS.length) return;
    const id = window.setTimeout(() => setRevealed((r) => r + 1), 280);
    return () => window.clearTimeout(id);
  }, [revealed]);

  return (
    <div className={s.auditMockup} aria-hidden="true">
      <div className={s.auditMockupHead}>
        <div>
          <span className={s.auditMockupHeadTitle}>Audit · Opportunity scorecard</span>
          <span className={s.auditMockupHeadCount}>{revealed} oportunidades</span>
        </div>
        <span className={s.auditMockupHeadBadge}>Día 3 · Live</span>
      </div>
      {SCORECARD_ROWS.map((row, i) => {
        if (i >= revealed) return null;
        return (
          <div
            key={row.name}
            className={`${s.auditMockupRow} ${i === 0 ? s.auditMockupRowTop : ''}`}
          >
            <span className={s.auditMockupRowName}>{row.name}</span>
            <span className={s.auditMockupRowEffort}>{row.effort}</span>
            <span className={s.auditMockupRowScore}>
              <span className={s.auditMockupRowBar}>
                <span
                  className={s.auditMockupRowBarFill}
                  style={{ width: `${row.score}%` }}
                />
              </span>
              <span className={s.auditMockupRowVal}>{row.score}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function AuditTrust() {
  const t = useT();
  const tags = [
    t('audit.trust.t1'),
    t('audit.trust.t2'),
    t('audit.trust.t3'),
    t('audit.trust.t4'),
    t('audit.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('audit.trust.label')}</span>
          <div className={s.agentsTrustTags}>
            {tags.map((tag) => (
              <span key={tag} className={s.agentsTrustTag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contrast ───────────────────────────────────────────────────── */
function AuditContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('audit.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('audit.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('audit.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('audit.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('audit.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`audit.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('audit.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('audit.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`audit.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── 5-day timeline ─────────────────────────────────────────────── */
function AuditTimeline() {
  const t = useT();
  const days = ['d1', 'd2', 'd3', 'd4', 'd5'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('audit.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('audit.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('audit.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline} style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {days.map((d, i) => (
              <div key={d} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`audit.timeline.${d}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`audit.timeline.${d}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`audit.timeline.${d}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`audit.timeline.${d}.item${n}`)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Outputs (bento) ────────────────────────────────────────────── */
function AuditOutputs() {
  const t = useT();
  const items = [
    {
      key: 'map',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 6v15l7-3 8 3 7-3V3l-7 3-8-3-7 3z" />
          <line x1="8" y1="3" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="21" />
        </svg>
      ),
    },
    {
      key: 'prototype',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      key: 'roadmap',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 17 9 11 13 15 21 7" />
          <polyline points="14 7 21 7 21 14" />
        </svg>
      ),
    },
    {
      key: 'estimates',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="8" y1="10" x2="16" y2="10" />
          <line x1="8" y1="14" x2="13" y2="14" />
        </svg>
      ),
    },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('audit.outputs.eyebrow')}</span>
            <h2 className={s.h2}>{t('audit.outputs.title')}</h2>
            <p className={s.sectionSub}>{t('audit.outputs.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodIncluded} style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {items.map((it) => (
              <div key={it.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{it.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`audit.outputs.${it.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`audit.outputs.${it.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Ideal for (4 profiles) ─────────────────────────────────────── */
function AuditIdealFor() {
  const t = useT();
  const profiles = ['profile1', 'profile2', 'profile3', 'profile4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('audit.idealFor.eyebrow')}</span>
            <h2 className={s.h2}>{t('audit.idealFor.title')}</h2>
            <p className={s.sectionSub}>{t('audit.idealFor.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.auditIdealFor}>
            {profiles.map((p, i) => (
              <div key={p} className={s.auditIdealForCard}>
                <span className={s.auditIdealForIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && (<>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8v4M12 16h.01" />
                    </>)}
                    {i === 1 && (<>
                      <circle cx="9" cy="7" r="3" />
                      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                      <circle cx="17" cy="11" r="3" />
                      <path d="M21 21v-1a4 4 0 0 0-3-3.85" />
                    </>)}
                    {i === 2 && (<>
                      <path d="M3 3v18h18" />
                      <polyline points="7 14 11 10 14 13 20 7" />
                    </>)}
                    {i === 3 && (<>
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                      <path d="M3 12a9 3 0 0 0 18 0" />
                    </>)}
                  </svg>
                </span>
                <div className={s.auditIdealForBody}>
                  <h3 className={s.auditIdealForTitle}>{t(`audit.idealFor.${p}.title`)}</h3>
                  <p className={s.auditIdealForDesc}>{t(`audit.idealFor.${p}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Outcomes (KPI counters) ────────────────────────────────────── */
function AuditOutcomes() {
  const t = useT();
  const items = [
    { to: 87, suffix: '%', label: t('audit.outcomes.k1') },
    { to: 4, suffix: '',  label: t('audit.outcomes.k2') },
    { to: 38, suffix: '%', label: t('audit.outcomes.k3') },
    { to: 12, suffix: '+', label: t('audit.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('audit.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('audit.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('audit.outcomes.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodKpis}>
            {items.map((it) => (
              <div key={it.label} className={s.prodKpiCard}>
                <Counter to={it.to} suffix={it.suffix} />
                <span className={s.prodKpiLbl}>{it.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1400;
          const step = (time: number) => {
            const p = Math.min(1, (time - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <span ref={ref} className={s.prodKpiBig}>{val}{suffix}</span>;
}

/* ─── FAQ ────────────────────────────────────────────────────────── */
function AuditFAQ() {
  const t = useT();
  const qa = [
    { q: 'audit.faq.q1', a: 'audit.faq.a1' },
    { q: 'audit.faq.q2', a: 'audit.faq.a2' },
    { q: 'audit.faq.q3', a: 'audit.faq.a3' },
    { q: 'audit.faq.q4', a: 'audit.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('audit.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('audit.faq.title')}</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className={s.prodFaq}>
            {qa.map((p, i) => (
              <details key={p.q} className={s.prodFaqItem} {...(i === 0 ? { open: true } : {})}>
                <summary className={s.prodFaqQ}>
                  {t(p.q)}
                  <span className={s.prodFaqIcon} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className={s.prodFaqA}>{t(p.a)}</div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
