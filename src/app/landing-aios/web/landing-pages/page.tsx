'use client';

/**
 * Landing pages — premium web-dev service page.
 *
 * Bespoke layout (sister of the other premium service pages) focused
 * on conversion-driven landing pages: 3-week timeline, conversion-stack
 * bento, 4 page formats and the contrast with template-based pages.
 *
 * The hero ships an animated mockup: a browser window with a landing
 * preview on the left and a "live" conversion-funnel side panel on
 * the right where 4 funnel bars grow in (Visited → Scrolled → CTA
 * clicked → Converted) plus the headline conversion rate with a
 * delta vs benchmark.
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

export default function WebLandingPagesPage() {
  const t = useT();
  return (
    <>
      <LandingHero />
      <LandingTrust />
      <LandingContrast />
      <LandingStack />
      <LandingTimeline />
      <LandingTypes />
      <LandingOutcomes />
      <LandingFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('landing.cta.title')}</h2>
            <p className={s.ctaSub}>{t('landing.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('landing.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('landing.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function LandingHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.landing.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.landing.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.landing.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('landing.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#timeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('landing.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('landing.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('landing.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('landing.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <ConversionMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated browser + conversion-funnel mockup ────────────────── */
const FUNNEL = [
  { label: 'Visited',     pct: 100 },
  { label: 'Scrolled',    pct: 64 },
  { label: 'CTA clicked', pct: 22 },
  { label: 'Converted',   pct: 8.2 },
];

function ConversionMockup() {
  // Reveal funnel rows one by one so the panel feels alive.
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    if (revealed >= FUNNEL.length) return;
    const id = window.setTimeout(() => setRevealed((r) => r + 1), 300);
    return () => window.clearTimeout(id);
  }, [revealed]);

  return (
    <div className={s.landMockup} aria-hidden="true">
      <div className={s.landMockupBar}>
        <span className={s.landMockupDot} />
        <span className={s.landMockupDot} />
        <span className={s.landMockupDot} />
        <span className={s.landMockupUrl}>landing.tu-empresa.com</span>
      </div>

      <div className={s.landMockupBody}>
        {/* Page preview */}
        <div className={s.landMockupPreview}>
          <div className={s.landMockupHero}>
            <span className={s.landMockupHeroTitle}>Tu producto, listo en 6 semanas.</span>
            <span className={s.landMockupHeroSub}>
              MVPs nativos de IA con infraestructura para escalar desde el primer cliente.
            </span>
            <span className={s.landMockupCta}>Agendar demo →</span>
          </div>
          <div className={s.landMockupForm}>
            <span className={s.landMockupFormField} style={{ width: '100%' }} />
            <span className={s.landMockupFormField} style={{ width: '70%' }} />
            <span className={s.landMockupCta} style={{ marginTop: 6 }}>Quiero saber más →</span>
          </div>
        </div>

        {/* Conversion side panel */}
        <div className={s.landMockupSide}>
          <div>
            <div className={s.landMockupSideHead}>
              <span className={s.landMockupSideLbl}>Conv. rate</span>
              <span className={s.landMockupSideLive}>
                <span className={s.landMockupSideLiveDot} /> Live
              </span>
            </div>
            <div className={s.landMockupSideRate}>
              8.2<span className={s.landMockupSideRateUnit}>%</span>
            </div>
            <div className={s.landMockupSideDelta}>▲ 3.1 pts vs benchmark</div>
          </div>

          <div>
            <span className={s.landMockupSideLbl} style={{ display: 'block', marginBottom: 6 }}>
              Funnel
            </span>
            <div className={s.landMockupFunnel}>
              {FUNNEL.map((row, i) => {
                if (i >= revealed) return null;
                return (
                  <div key={row.label} className={s.landMockupFunnelRow}>
                    <div className={s.landMockupFunnelTop}>
                      <span>{row.label}</span>
                      <span className={s.landMockupFunnelPct}>{row.pct}%</span>
                    </div>
                    <span className={s.landMockupFunnelBar}>
                      <span
                        className={s.landMockupFunnelFill}
                        style={{ width: `${row.pct}%`, animationDelay: `${i * 80}ms` }}
                      />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function LandingTrust() {
  const t = useT();
  const tags = [
    t('landing.trust.t1'),
    t('landing.trust.t2'),
    t('landing.trust.t3'),
    t('landing.trust.t4'),
    t('landing.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('landing.trust.label')}</span>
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
function LandingContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('landing.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('landing.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('landing.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('landing.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('landing.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`landing.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('landing.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('landing.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`landing.contrast.${k}`)}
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

/* ─── Conversion stack (6 cards) ─────────────────────────────────── */
function LandingStack() {
  const t = useT();
  const items = [
    {
      key: 'seo',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      key: 'perf',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      key: 'ab',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <polyline points="7 14 12 9 16 13 21 8" />
          <line x1="7" y1="18" x2="7" y2="14" />
        </svg>
      ),
    },
    {
      key: 'crm',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="7" r="3" />
          <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
          <path d="M17 8h4M19 6v4" />
        </svg>
      ),
    },
    {
      key: 'analytics',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
    },
    {
      key: 'email',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3 7 12 13 21 7" />
        </svg>
      ),
    },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('landing.stack.eyebrow')}</span>
            <h2 className={s.h2}>{t('landing.stack.title')}</h2>
            <p className={s.sectionSub}>{t('landing.stack.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodIncluded}>
            {items.map((it) => (
              <div key={it.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{it.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`landing.stack.${it.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`landing.stack.${it.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── 3-week timeline ────────────────────────────────────────────── */
function LandingTimeline() {
  const t = useT();
  const weeks = ['w1', 'w2', 'w3'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('landing.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('landing.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('landing.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {weeks.map((w, i) => (
              <div key={w} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`landing.timeline.${w}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`landing.timeline.${w}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`landing.timeline.${w}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`landing.timeline.${w}.item${n}`)}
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

/* ─── Page types (4 formats) ─────────────────────────────────────── */
function LandingTypes() {
  const t = useT();
  const types = ['leadgen', 'launch', 'event', 'sales'] as const;
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('landing.types.eyebrow')}</span>
            <h2 className={s.h2}>{t('landing.types.title')}</h2>
            <p className={s.sectionSub}>{t('landing.types.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTypes}>
            {types.map((k) => (
              <article key={k} className={s.prodTypeCard}>
                <span className={s.prodTypeTag}>{t(`landing.types.${k}.tag`)}</span>
                <h3 className={s.prodTypeTitle}>{t(`landing.types.${k}.title`)}</h3>
                <p className={s.prodTypeDesc}>{t(`landing.types.${k}.desc`)}</p>
                <div className={s.prodTypeChips}>
                  <span className={s.prodTypeChip}>{t(`landing.types.${k}.tag1`)}</span>
                  <span className={s.prodTypeChip}>{t(`landing.types.${k}.tag2`)}</span>
                  <span className={s.prodTypeChip}>{t(`landing.types.${k}.tag3`)}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Outcomes (KPI counters) ────────────────────────────────────── */
function LandingOutcomes() {
  const t = useT();
  const items = [
    { to: 2.4, suffix: '×', label: t('landing.outcomes.k1'), decimals: 1 },
    { to: 97,  suffix: '',  label: t('landing.outcomes.k2') },
    { to: 38,  suffix: '%', label: t('landing.outcomes.k3') },
    { to: 48,  suffix: '+', label: t('landing.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('landing.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('landing.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('landing.outcomes.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodKpis}>
            {items.map((it) => (
              <div key={it.label} className={s.prodKpiCard}>
                <Counter to={it.to} suffix={it.suffix} decimals={it.decimals ?? 0} />
                <span className={s.prodKpiLbl}>{it.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Counter({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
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
            setVal(to * eased);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  return <span ref={ref} className={s.prodKpiBig}>{formatted}{suffix}</span>;
}

/* ─── FAQ ────────────────────────────────────────────────────────── */
function LandingFAQ() {
  const t = useT();
  const qa = [
    { q: 'landing.faq.q1', a: 'landing.faq.a1' },
    { q: 'landing.faq.q2', a: 'landing.faq.a2' },
    { q: 'landing.faq.q3', a: 'landing.faq.a3' },
    { q: 'landing.faq.q4', a: 'landing.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('landing.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('landing.faq.title')}</h2>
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
