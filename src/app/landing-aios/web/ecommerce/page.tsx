'use client';

/**
 * E-commerce — premium web-dev service page.
 *
 * Bespoke layout (sister of /web/landing-pages and the rest) for
 * AI-native online stores: 8-week build, 5 AI features, 3 platform
 * choices and the contrast with a generic Shopify theme.
 *
 * The hero ships an animated storefront mockup: a smart search bar
 * typing out a query, a 3-card product grid (one tagged "✦ AI PICK")
 * and a "Live · Revenue today" panel with a breathing sparkline —
 * the same dashboard view a merchant sees on launch day.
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

export default function WebEcommercePage() {
  const t = useT();
  return (
    <>
      <EcomHero />
      <EcomTrust />
      <EcomContrast />
      <EcomFeatures />
      <EcomPlatforms />
      <EcomTimeline />
      <EcomOutcomes />
      <EcomFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('ecom.cta.title')}</h2>
            <p className={s.ctaSub}>{t('ecom.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('ecom.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('ecom.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function EcomHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.ecom.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.ecom.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.ecom.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('ecom.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#timeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('ecom.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('ecom.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('ecom.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('ecom.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <StorefrontMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated storefront mockup ─────────────────────────────────── */
const SEARCH_QUERY = 'lámpara minimalista nórdica';
const PRODUCTS = [
  { name: 'Aurora Lamp',    price: '$ 4.890', badge: 'AI Pick', ai: true },
  { name: 'Nordic Glow',    price: '$ 3.290', badge: '3 colores' },
  { name: 'Minimal Brass',  price: '$ 6.190', badge: 'Best seller' },
];
const SPARK_BARS = [0.45, 0.7, 0.55, 0.85, 0.6, 0.95, 0.5, 0.78, 0.85];

function StorefrontMockup() {
  // Type the search query so the hero feels alive.
  const [typed, setTyped] = useState('');
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      if (i >= SEARCH_QUERY.length) {
        setTyped(SEARCH_QUERY);
        clearInterval(id);
        return;
      }
      setTyped(SEARCH_QUERY.slice(0, i));
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={s.ecomMockup} aria-hidden="true">
      <div className={s.ecomMockupBar}>
        <span className={s.ecomMockupDot} />
        <span className={s.ecomMockupDot} />
        <span className={s.ecomMockupDot} />
        <span className={s.ecomMockupUrl}>shop.tu-marca.com</span>
      </div>

      <div className={s.ecomMockupBody}>
        {/* Smart search */}
        <div className={s.ecomMockupSearch}>
          <span className={s.ecomMockupSearchIcon}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <span className={s.ecomMockupSearchText}>
            {typed}
            {typed.length < SEARCH_QUERY.length && (
              <span className={s.ecomMockupSearchCaret} />
            )}
          </span>
          <span className={s.ecomMockupSearchBadge}>Semantic</span>
        </div>

        {/* Product grid */}
        <div className={s.ecomMockupGrid}>
          {PRODUCTS.map((p, i) => (
            <div
              key={p.name}
              className={s.ecomMockupCard}
              style={{ animationDelay: `${i * 110 + 220}ms` }}
            >
              <div className={s.ecomMockupCardImg}>{`SKU 0${i + 1}`}</div>
              <div className={s.ecomMockupCardBody}>
                <span className={s.ecomMockupCardName}>{p.name}</span>
                <span className={s.ecomMockupCardPrice}>{p.price}</span>
                <span className={`${s.ecomMockupCardBadge} ${p.ai ? s.ai : ''}`}>
                  {p.ai && '✦ '}
                  {p.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Live revenue */}
        <div className={s.ecomMockupRev}>
          <div className={s.ecomMockupRevLeft}>
            <span className={s.ecomMockupRevLbl}>
              <span className={s.ecomMockupRevLblDot} /> Live · Revenue today
            </span>
            <span className={s.ecomMockupRevAmt}>$ 14.287</span>
          </div>
          <div className={s.ecomMockupRevSpark}>
            {SPARK_BARS.map((h, i) => (
              <span
                key={i}
                className={s.ecomMockupRevSparkBar}
                style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function EcomTrust() {
  const t = useT();
  const tags = [
    t('ecom.trust.t1'),
    t('ecom.trust.t2'),
    t('ecom.trust.t3'),
    t('ecom.trust.t4'),
    t('ecom.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('ecom.trust.label')}</span>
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
function EcomContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('ecom.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('ecom.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('ecom.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('ecom.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('ecom.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`ecom.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('ecom.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('ecom.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`ecom.contrast.${k}`)}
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

/* ─── AI features (5 cards in a 3-col bento) ─────────────────────── */
function EcomFeatures() {
  const t = useT();
  const items = [
    {
      key: 'search',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      key: 'recs',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
    {
      key: 'copy',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      ),
    },
    {
      key: 'assistant',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      key: 'images',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      ),
    },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('ecom.features.eyebrow')}</span>
            <h2 className={s.h2}>{t('ecom.features.title')}</h2>
            <p className={s.sectionSub}>{t('ecom.features.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.ecomFeatures}>
            {items.map((it) => (
              <div key={it.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{it.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`ecom.features.${it.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`ecom.features.${it.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Platform choices (3 cards) ─────────────────────────────────── */
function EcomPlatforms() {
  const t = useT();
  const platforms = ['custom', 'shopify', 'woo'] as const;
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('ecom.platforms.eyebrow')}</span>
            <h2 className={s.h2}>{t('ecom.platforms.title')}</h2>
            <p className={s.sectionSub}>{t('ecom.platforms.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTypes} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {platforms.map((k) => (
              <article key={k} className={s.prodTypeCard}>
                <span className={s.prodTypeTag}>{t(`ecom.platforms.${k}.tag`)}</span>
                <h3 className={s.prodTypeTitle}>{t(`ecom.platforms.${k}.title`)}</h3>
                <p className={s.prodTypeDesc}>{t(`ecom.platforms.${k}.desc`)}</p>
                <div className={s.prodTypeChips}>
                  <span className={s.prodTypeChip}>{t(`ecom.platforms.${k}.tag1`)}</span>
                  <span className={s.prodTypeChip}>{t(`ecom.platforms.${k}.tag2`)}</span>
                  <span className={s.prodTypeChip}>{t(`ecom.platforms.${k}.tag3`)}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── 8-week timeline (4 phases) ─────────────────────────────────── */
function EcomTimeline() {
  const t = useT();
  const phases = ['p1', 'p2', 'p3', 'p4'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('ecom.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('ecom.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('ecom.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline}>
            {phases.map((p, i) => (
              <div key={p} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`ecom.timeline.${p}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`ecom.timeline.${p}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`ecom.timeline.${p}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`ecom.timeline.${p}.item${n}`)}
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

/* ─── Outcomes (KPI counters) ────────────────────────────────────── */
function EcomOutcomes() {
  const t = useT();
  const items = [
    { to: 28, suffix: '%', label: t('ecom.outcomes.k1') },
    { to: 42, suffix: '%', label: t('ecom.outcomes.k2') },
    { to: 86, suffix: '%', label: t('ecom.outcomes.k3') },
    { to: 22, suffix: '+', label: t('ecom.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('ecom.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('ecom.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('ecom.outcomes.sub')}</p>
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
function EcomFAQ() {
  const t = useT();
  const qa = [
    { q: 'ecom.faq.q1', a: 'ecom.faq.a1' },
    { q: 'ecom.faq.q2', a: 'ecom.faq.a2' },
    { q: 'ecom.faq.q3', a: 'ecom.faq.a3' },
    { q: 'ecom.faq.q4', a: 'ecom.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('ecom.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('ecom.faq.title')}</h2>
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
