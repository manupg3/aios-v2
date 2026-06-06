'use client';

/**
 * SaaS Platforms — premium web-dev service page.
 *
 * Bespoke layout (sister of /web/landing-pages, /web/ecommerce and the
 * other web-dev pages) for multi-tenant SaaS, marketplaces, internal
 * platforms and API-first products. 12-week build with auth + billing
 * + observability from day 1.
 *
 * The hero ships an animated "system status" dashboard — the same view
 * a CTO sees on Monday morning: 3 tenant cards revealing one by one
 * (Acme/Globex/Initech with users + MRR) and a health panel with
 * 4 breathing health-bar rows (API, DB, Queue, Cache).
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

export default function WebPlatformsPage() {
  const t = useT();
  return (
    <>
      <PlatformsHero />
      <PlatformsTrust />
      <PlatformsContrast />
      <PlatformsIncluded />
      <PlatformsTypes />
      <PlatformsStack />
      <PlatformsTimeline />
      <PlatformsOutcomes />
      <PlatformsFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('platforms.cta.title')}</h2>
            <p className={s.ctaSub}>{t('platforms.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('platforms.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('platforms.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function PlatformsHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.platforms.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.platforms.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.platforms.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('platforms.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#included" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('platforms.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('platforms.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('platforms.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('platforms.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <SystemStatusMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated system-status mockup ──────────────────────────────── */
type Tenant = { name: string; users: string; mrr: string };
const TENANTS: Tenant[] = [
  { name: 'Acme Co',  users: '1,284 users', mrr: '$ 24.8k' },
  { name: 'Globex',   users: '412 users',   mrr: '$ 8.4k' },
  { name: 'Initech',  users: '87 users',    mrr: '$ 1.2k' },
];
const HEALTH = [
  { name: 'API',      metric: '12 ms p95' },
  { name: 'Database', metric: '3 ms p95' },
  { name: 'Queue',    metric: '2.1k / min' },
  { name: 'Cache',    metric: 'hit 98%' },
];

function SystemStatusMockup() {
  // Reveal tenants then health rows so the dashboard fills itself in.
  const [revealedTenants, setRevealedTenants] = useState(0);
  useEffect(() => {
    if (revealedTenants >= TENANTS.length) return;
    const id = window.setTimeout(() => setRevealedTenants((r) => r + 1), 260);
    return () => window.clearTimeout(id);
  }, [revealedTenants]);

  return (
    <div className={s.platMockup} aria-hidden="true">
      <div className={s.platMockupHead}>
        <div>
          <span className={s.platMockupHeadTitle}>Status · System overview</span>
          <span className={s.platMockupHeadSub}>3 workspaces · 1,783 users active</span>
        </div>
        <span className={s.platMockupHealth}>
          <span className={s.platMockupHealthDot} /> All systems
        </span>
      </div>

      <div className={s.platMockupBody}>
        {/* Workspaces */}
        <div>
          <span className={s.platMockupSectionLbl}>Workspaces</span>
          <div className={s.platMockupTenants}>
            {TENANTS.map((tn, i) => {
              if (i >= revealedTenants) return null;
              return (
                <div
                  key={tn.name}
                  className={s.platMockupTenant}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className={s.platMockupTenantName}>
                    <span className={s.platMockupTenantBadge} aria-hidden="true" />
                    {tn.name}
                  </span>
                  <span className={s.platMockupTenantUsers}>{tn.users}</span>
                  <span className={s.platMockupTenantMrr}>{tn.mrr}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Health */}
        <div>
          <span className={s.platMockupSectionLbl}>Health</span>
          <div className={s.platMockupHealthList}>
            {HEALTH.map((h) => (
              <div key={h.name} className={s.platMockupHealthRow}>
                <span className={s.platMockupHealthRowDot} />
                <span className={s.platMockupHealthRowName}>{h.name}</span>
                <span className={s.platMockupHealthRowMetric}>{h.metric}</span>
                <span className={s.platMockupHealthRowBars}>
                  <span className={s.platMockupHealthRowBar} />
                  <span className={s.platMockupHealthRowBar} />
                  <span className={s.platMockupHealthRowBar} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function PlatformsTrust() {
  const t = useT();
  const tags = [
    t('platforms.trust.t1'),
    t('platforms.trust.t2'),
    t('platforms.trust.t3'),
    t('platforms.trust.t4'),
    t('platforms.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('platforms.trust.label')}</span>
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
function PlatformsContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('platforms.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('platforms.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('platforms.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`platforms.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('platforms.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('platforms.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`platforms.contrast.${k}`)}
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

/* ─── What's included (6 cards bento) ────────────────────────────── */
function PlatformsIncluded() {
  const t = useT();
  const items = [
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
      key: 'rbac',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 1l9 4v6c0 5-3.9 9.4-9 10-5.1-.6-9-5-9-10V5z" />
          <polyline points="9 11 11.5 13.5 16 9" />
        </svg>
      ),
    },
    {
      key: 'api',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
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
      key: 'observability',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h4l3-8 4 16 3-8h6" />
        </svg>
      ),
    },
  ];
  return (
    <section className={s.section} id="included">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.included.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.included.title')}</h2>
            <p className={s.sectionSub}>{t('platforms.included.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodIncluded}>
            {items.map((it) => (
              <div key={it.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{it.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`platforms.included.${it.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`platforms.included.${it.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Platform types (4 formats) ─────────────────────────────────── */
function PlatformsTypes() {
  const t = useT();
  const types = ['saas', 'marketplace', 'internal', 'api'] as const;
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.types.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.types.title')}</h2>
            <p className={s.sectionSub}>{t('platforms.types.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTypes}>
            {types.map((k) => (
              <article key={k} className={s.prodTypeCard}>
                <span className={s.prodTypeTag}>{t(`platforms.types.${k}.tag`)}</span>
                <h3 className={s.prodTypeTitle}>{t(`platforms.types.${k}.title`)}</h3>
                <p className={s.prodTypeDesc}>{t(`platforms.types.${k}.desc`)}</p>
                <div className={s.prodTypeChips}>
                  <span className={s.prodTypeChip}>{t(`platforms.types.${k}.tag1`)}</span>
                  <span className={s.prodTypeChip}>{t(`platforms.types.${k}.tag2`)}</span>
                  <span className={s.prodTypeChip}>{t(`platforms.types.${k}.tag3`)}</span>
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
  backend: ['Node', 'tRPC', 'Hono', 'Server actions', 'Workers'],
  data: ['Postgres', 'Drizzle', 'Redis', 'ClickHouse', 'S3'],
  infra: ['Vercel', 'Fly.io', 'Cloudflare', 'AWS', 'Terraform'],
  ops: ['Sentry', 'PostHog', 'Datadog', 'Stripe', 'PagerDuty'],
};
function PlatformsStack() {
  const t = useT();
  const rows: Array<keyof typeof STACK> = ['frontend', 'backend', 'data', 'infra', 'ops'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.stack.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.stack.title')}</h2>
            <p className={s.sectionSub}>{t('platforms.stack.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodStack}>
            {rows.map((row) => (
              <div key={row} className={s.prodStackRow}>
                <span className={s.prodStackLbl}>{t(`platforms.stack.${row}`)}</span>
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

/* ─── 12-week timeline (4 phases) ────────────────────────────────── */
function PlatformsTimeline() {
  const t = useT();
  const phases = ['p1', 'p2', 'p3', 'p4'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('platforms.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline}>
            {phases.map((p, i) => (
              <div key={p} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`platforms.timeline.${p}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`platforms.timeline.${p}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`platforms.timeline.${p}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`platforms.timeline.${p}.item${n}`)}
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
function PlatformsOutcomes() {
  const t = useT();
  const items = [
    { to: 48,    suffix: ' ms', label: t('platforms.outcomes.k1') },
    { to: 99.94, suffix: '%', label: t('platforms.outcomes.k2'), decimals: 2 },
    { to: 62,    suffix: '',  label: t('platforms.outcomes.k3') },
    { to: 18,    suffix: '+', label: t('platforms.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('platforms.outcomes.sub')}</p>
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
function PlatformsFAQ() {
  const t = useT();
  const qa = [
    { q: 'platforms.faq.q1', a: 'platforms.faq.a1' },
    { q: 'platforms.faq.q2', a: 'platforms.faq.a2' },
    { q: 'platforms.faq.q3', a: 'platforms.faq.a3' },
    { q: 'platforms.faq.q4', a: 'platforms.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('platforms.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('platforms.faq.title')}</h2>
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
