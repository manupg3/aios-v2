'use client';

/**
 * Products & MVPs — premium service page.
 *
 * Bespoke layout (sister to the agents page) focused on the build
 * journey: an animated SaaS mockup hero, a 4-phase 6–8 week timeline,
 * what comes ready on day 1, the four product formats we build, the
 * stack underneath, KPIs, deliverables, FAQ and CTA.
 *
 * All visuals are CSS / inline SVG — no extra assets.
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

export default function ServicesProductsPage() {
  const t = useT();
  return (
    <>
      <ProductsHero />
      <ProductsTrust />
      <ProductsContrast />
      <ProductsTimeline />
      <ProductsIncluded />
      <ProductsTypes />
      <ProductsStack />
      <ProductsOutcomes />
      <ProductsDeliverables />
      <ProductsFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('products.cta.title')}</h2>
            <p className={s.ctaSub}>{t('products.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('products.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('products.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function ProductsHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.products.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.products.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.products.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('products.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#timeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('products.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('products.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('products.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('products.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <ProductMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated browser mockup ────────────────────────────────────── */
function ProductMockup() {
  const bars = [0.4, 0.7, 0.55, 0.85, 0.65, 0.92, 0.5];
  return (
    <div className={s.prodMockup} aria-hidden="true">
      <div className={s.prodMockupBar}>
        <span className={s.prodMockupDot} />
        <span className={s.prodMockupDot} />
        <span className={s.prodMockupDot} />
        <span className={s.prodMockupUrl}>app.tu-producto.com</span>
      </div>
      <div className={s.prodMockupBody}>
        <div className={s.prodMockupSide}>
          <span className={`${s.prodMockupNav} ${s.prodMockupNavActive}`}>
            <span className={s.prodMockupNavBullet} /> Dashboard
          </span>
          <span className={s.prodMockupNav}>
            <span className={s.prodMockupNavBullet} /> Clientes
          </span>
          <span className={s.prodMockupNav}>
            <span className={s.prodMockupNavBullet} /> Pagos
          </span>
          <span className={s.prodMockupNav}>
            <span className={s.prodMockupNavBullet} /> Reportes
          </span>
          <span className={s.prodMockupNav}>
            <span className={s.prodMockupNavBullet} /> Equipo
          </span>
        </div>
        <div className={s.prodMockupMain}>
          <div className={s.prodMockupStats}>
            <div className={s.prodMockupStat}>
              <div className={s.prodMockupStatLbl}>MRR</div>
              <div className={s.prodMockupStatVal}>$24.8k</div>
            </div>
            <div className={s.prodMockupStat}>
              <div className={s.prodMockupStatLbl}>Activos</div>
              <div className={s.prodMockupStatVal}>1,284</div>
            </div>
            <div className={s.prodMockupStat}>
              <div className={s.prodMockupStatLbl}>Churn</div>
              <div className={s.prodMockupStatVal}>1.9%</div>
            </div>
          </div>
          <div className={s.prodMockupChart}>
            {bars.map((h, i) => (
              <span
                key={i}
                className={s.prodMockupBar2}
                style={{
                  height: `${h * 100}%`,
                  animationDelay: `${i * 0.18}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function ProductsTrust() {
  const t = useT();
  const tags = [
    t('products.trust.t1'),
    t('products.trust.t2'),
    t('products.trust.t3'),
    t('products.trust.t4'),
    t('products.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('products.trust.label')}</span>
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
function ProductsContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('products.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('products.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('products.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`products.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('products.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('products.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`products.contrast.${k}`)}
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

/* ─── Build timeline ─────────────────────────────────────────────── */
function ProductsTimeline() {
  const t = useT();
  const phases = ['phase1', 'phase2', 'phase3', 'phase4'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('products.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline}>
            {phases.map((p, i) => (
              <div key={p} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`products.timeline.${p}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`products.timeline.${p}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`products.timeline.${p}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`products.timeline.${p}.item${n}`)}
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

/* ─── What's included (bento) ────────────────────────────────────── */
function ProductsIncluded() {
  const t = useT();
  const cards = [
    {
      key: 'auth',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
    {
      key: 'billing',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      ),
    },
    {
      key: 'admin',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      ),
    },
    {
      key: 'obs',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h4l3-8 4 16 3-8h6" />
        </svg>
      ),
    },
    {
      key: 'deploy',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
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
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.included.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.included.title')}</h2>
            <p className={s.sectionSub}>{t('products.included.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodIncluded}>
            {cards.map((c) => (
              <div key={c.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{c.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`products.included.${c.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`products.included.${c.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Product types ──────────────────────────────────────────────── */
function ProductsTypes() {
  const t = useT();
  const types = ['saas', 'platform', 'mvp', 'marketplace'] as const;
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.types.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.types.title')}</h2>
            <p className={s.sectionSub}>{t('products.types.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTypes}>
            {types.map((k) => (
              <article key={k} className={s.prodTypeCard}>
                <span className={s.prodTypeTag}>{t(`products.types.${k}.tag`)}</span>
                <h3 className={s.prodTypeTitle}>{t(`products.types.${k}.title`)}</h3>
                <p className={s.prodTypeDesc}>{t(`products.types.${k}.desc`)}</p>
                <div className={s.prodTypeChips}>
                  <span className={s.prodTypeChip}>{t(`products.types.${k}.tag1`)}</span>
                  <span className={s.prodTypeChip}>{t(`products.types.${k}.tag2`)}</span>
                  <span className={s.prodTypeChip}>{t(`products.types.${k}.tag3`)}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Stack ──────────────────────────────────────────────────────── */
const STACK = {
  frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Radix'],
  backend: ['Node', 'tRPC', 'Hono', 'Edge runtime', 'Server actions'],
  data: ['Postgres', 'Drizzle', 'Redis', 'Pinecone', 'S3'],
  ai: ['OpenAI', 'Anthropic', 'LangGraph', 'LlamaIndex', 'Replicate'],
  ops: ['Vercel', 'Cloudflare', 'Sentry', 'PostHog', 'Stripe'],
};
function ProductsStack() {
  const t = useT();
  const rows: Array<keyof typeof STACK> = ['frontend', 'backend', 'data', 'ai', 'ops'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.stack.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.stack.title')}</h2>
            <p className={s.sectionSub}>{t('products.stack.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodStack}>
            {rows.map((row) => (
              <div key={row} className={s.prodStackRow}>
                <span className={s.prodStackLbl}>{t(`products.stack.${row}`)}</span>
                <div className={s.prodStackChips}>
                  {STACK[row].map((tech) => (
                    <span key={tech} className={s.prodStackChip}>{tech}</span>
                  ))}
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
function ProductsOutcomes() {
  const t = useT();
  const items = [
    { to: 93, suffix: '%', label: t('products.outcomes.k1') },
    { to: 38, suffix: '',  label: t('products.outcomes.k2') },
    { to: 99.94, suffix: '%', label: t('products.outcomes.k3'), decimals: 2 },
    { to: 100, suffix: '%', label: t('products.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('products.outcomes.sub')}</p>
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

/* ─── Deliverables ───────────────────────────────────────────────── */
function ProductsDeliverables() {
  const t = useT();
  const items = ['sub.products.d1', 'sub.products.d2', 'sub.products.d3', 'sub.products.d4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.deliv.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.deliv.title')}</h2>
            <p className={s.sectionSub}>{t('products.deliv.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ul className={s.prodDeliv}>
            {items.map((k, i) => (
              <li key={k} className={s.prodDelivItem}>
                <span className={s.prodDelivNum}>{`0${i + 1}`}</span>
                <span className={s.prodDelivText}>{t(k)}</span>
                <span className={s.prodDelivCheck}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FAQ ────────────────────────────────────────────────────────── */
function ProductsFAQ() {
  const t = useT();
  const qa = [
    { q: 'products.faq.q1', a: 'products.faq.a1' },
    { q: 'products.faq.q2', a: 'products.faq.a2' },
    { q: 'products.faq.q3', a: 'products.faq.a3' },
    { q: 'products.faq.q4', a: 'products.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('products.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('products.faq.title')}</h2>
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
