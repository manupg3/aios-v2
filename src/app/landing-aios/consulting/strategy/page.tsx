'use client';

/**
 * AI Strategy — premium consulting service page.
 *
 * Bespoke layout (sister of /consulting/audit and /services/products)
 * for the 4-week strategy engagement: 12-18 month vision, prioritised
 * backlog, KPIs per initiative and an adoption plan.
 *
 * The hero ships an animated 4-column quarterly roadmap board with
 * the priority initiative inverted (filled black) and a header KPI
 * — the same artefact the team leaves the leadership group with at
 * the end of week 4.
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

export default function ConsultingStrategyPage() {
  const t = useT();
  return (
    <>
      <StrategyHero />
      <StrategyTrust />
      <StrategyContrast />
      <StrategyTimeline />
      <StrategyOutputs />
      <StrategyIdealFor />
      <StrategyOutcomes />
      <StrategyFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('strategy.cta.title')}</h2>
            <p className={s.ctaSub}>{t('strategy.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('strategy.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('strategy.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function StrategyHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.strategy.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.strategy.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.strategy.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('strategy.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#timeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('strategy.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('strategy.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('strategy.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('strategy.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <StrategyRoadmap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated 4-quarter roadmap board ──────────────────────────── */
type Card = { title: string; effort: string; kpi: string; priority?: boolean };
const ROADMAP: Array<{ label: string; cards: Card[] }> = [
  {
    label: 'Q1',
    cards: [
      { title: 'Asistente comercial · inbound', effort: 'S', kpi: '+18% lead qual', priority: true },
      { title: 'Reportes generativos · ops',    effort: 'S', kpi: '–24 h/sem' },
      { title: 'Search semántico · catálogo',   effort: 'M', kpi: '+8% conv' },
    ],
  },
  {
    label: 'Q2',
    cards: [
      { title: 'Onboarding personalizado · UX', effort: 'M', kpi: '+12% act' },
      { title: 'Forecast de demanda',           effort: 'L', kpi: '–14% stock' },
    ],
  },
  {
    label: 'Q3',
    cards: [
      { title: 'Auto-clasificación · soporte',  effort: 'M', kpi: '+30% NPS' },
      { title: 'Optimización de pricing',        effort: 'L', kpi: '+4% margin' },
    ],
  },
  {
    label: 'Q4',
    cards: [
      { title: 'Copilot interno · finance',     effort: 'L', kpi: '–32 h/sem' },
      { title: 'Análisis de churn predictivo',  effort: 'M', kpi: '–9% churn' },
    ],
  },
];

function StrategyRoadmap() {
  // Reveal cards one quarter at a time so the hero feels alive.
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step >= ROADMAP.length) return;
    const id = window.setTimeout(() => setStep((x) => x + 1), 420);
    return () => window.clearTimeout(id);
  }, [step]);

  const totalCards = ROADMAP.reduce((acc, c) => acc + c.cards.length, 0);
  const revealed = ROADMAP.slice(0, step).reduce((acc, c) => acc + c.cards.length, 0);

  return (
    <div className={s.stratMockup} aria-hidden="true">
      <div className={s.stratMockupHead}>
        <div>
          <span className={s.stratMockupHeadTitle}>Strategy · 12-month roadmap</span>
          <span className={s.stratMockupHeadSub}>
            {revealed}/{totalCards} iniciativas
          </span>
        </div>
        <div className={s.stratMockupHeadKpi}>
          <span className={s.stratMockupHeadKpiLbl}>Expected ROI</span>
          <span className={s.stratMockupHeadKpiVal}>2.4×</span>
        </div>
      </div>
      <div className={s.stratMockupBoard}>
        {ROADMAP.map((col, ci) => (
          <div key={col.label} className={s.stratMockupCol}>
            <div className={s.stratMockupColHead}>
              <span>{col.label}</span>
              <span className={s.stratMockupColHeadCount}>{col.cards.length}</span>
            </div>
            {ci < step &&
              col.cards.map((c, i) => (
                <div
                  key={c.title}
                  className={`${s.stratMockupCard} ${c.priority ? s.priority : ''}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span>{c.title}</span>
                  <span className={s.stratMockupCardMeta}>
                    <span>Effort · {c.effort}</span>
                    <span className={s.stratMockupCardKpi}>{c.kpi}</span>
                  </span>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function StrategyTrust() {
  const t = useT();
  const tags = [
    t('strategy.trust.t1'),
    t('strategy.trust.t2'),
    t('strategy.trust.t3'),
    t('strategy.trust.t4'),
    t('strategy.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('strategy.trust.label')}</span>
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
function StrategyContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('strategy.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('strategy.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('strategy.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('strategy.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('strategy.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`strategy.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('strategy.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('strategy.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`strategy.contrast.${k}`)}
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

/* ─── 4-week timeline ────────────────────────────────────────────── */
function StrategyTimeline() {
  const t = useT();
  const weeks = ['w1', 'w2', 'w3', 'w4'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('strategy.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('strategy.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('strategy.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline}>
            {weeks.map((w, i) => (
              <div key={w} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`strategy.timeline.${w}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`strategy.timeline.${w}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`strategy.timeline.${w}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`strategy.timeline.${w}.item${n}`)}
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

/* ─── Outputs (2-col bento) ──────────────────────────────────────── */
function StrategyOutputs() {
  const t = useT();
  const items = [
    {
      key: 'vision',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z" />
        </svg>
      ),
    },
    {
      key: 'backlog',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="4" rx="1" />
          <rect x="3" y="11" width="13" height="4" rx="1" />
          <rect x="3" y="18" width="8" height="3" rx="1" />
        </svg>
      ),
    },
    {
      key: 'kpis',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <polyline points="6 14 11 9 15 13 21 7" />
        </svg>
      ),
    },
    {
      key: 'adoption',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="7" r="3" />
          <circle cx="17" cy="11" r="3" />
          <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
          <path d="M21 21v-1a4 4 0 0 0-3-3.85" />
        </svg>
      ),
    },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('strategy.outputs.eyebrow')}</span>
            <h2 className={s.h2}>{t('strategy.outputs.title')}</h2>
            <p className={s.sectionSub}>{t('strategy.outputs.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodIncluded} style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {items.map((it) => (
              <div key={it.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{it.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`strategy.outputs.${it.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`strategy.outputs.${it.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Ideal for (4 profiles) ─────────────────────────────────────── */
function StrategyIdealFor() {
  const t = useT();
  const profiles = ['profile1', 'profile2', 'profile3', 'profile4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('strategy.idealFor.eyebrow')}</span>
            <h2 className={s.h2}>{t('strategy.idealFor.title')}</h2>
            <p className={s.sectionSub}>{t('strategy.idealFor.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.auditIdealFor}>
            {profiles.map((p, i) => (
              <div key={p} className={s.auditIdealForCard}>
                <span className={s.auditIdealForIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && (<>
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" />
                    </>)}
                    {i === 1 && (<>
                      <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </>)}
                    {i === 2 && (<>
                      <circle cx="7" cy="6" r="3" />
                      <circle cx="17" cy="6" r="3" />
                      <circle cx="12" cy="18" r="3" />
                      <path d="M9 9l2 6M15 9l-2 6" />
                    </>)}
                    {i === 3 && (<>
                      <rect x="3" y="4" width="18" height="14" rx="2" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </>)}
                  </svg>
                </span>
                <div className={s.auditIdealForBody}>
                  <h3 className={s.auditIdealForTitle}>{t(`strategy.idealFor.${p}.title`)}</h3>
                  <p className={s.auditIdealForDesc}>{t(`strategy.idealFor.${p}.desc`)}</p>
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
function StrategyOutcomes() {
  const t = useT();
  const items = [
    { to: 92, suffix: '%', label: t('strategy.outcomes.k1') },
    { to: 45, suffix: '',  label: t('strategy.outcomes.k2') },
    { to: 5,  suffix: '+', label: t('strategy.outcomes.k3') },
    { to: 96, suffix: '%', label: t('strategy.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('strategy.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('strategy.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('strategy.outcomes.sub')}</p>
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
function StrategyFAQ() {
  const t = useT();
  const qa = [
    { q: 'strategy.faq.q1', a: 'strategy.faq.a1' },
    { q: 'strategy.faq.q2', a: 'strategy.faq.a2' },
    { q: 'strategy.faq.q3', a: 'strategy.faq.a3' },
    { q: 'strategy.faq.q4', a: 'strategy.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('strategy.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('strategy.faq.title')}</h2>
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
