'use client';

/**
 * Fractional CTO — premium consulting service page.
 *
 * Bespoke layout (sister of /consulting/audit, /strategy and /training)
 * for the fractional-CTO engagement: senior tech leadership at 10-20
 * hours per week with a 3-month minimum. Hero ships an animated
 * "Weekly briefing" mockup (the executive summary the CTO sends the
 * founder every Friday) with sections appearing one by one.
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

export default function ConsultingFractionalPage() {
  const t = useT();
  return (
    <>
      <FractionalHero />
      <FractionalTrust />
      <FractionalContrast />
      <FractionalResponsibilities />
      <FractionalCadence />
      <FractionalIdealFor />
      <FractionalOutcomes />
      <FractionalFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('fractional.cta.title')}</h2>
            <p className={s.ctaSub}>{t('fractional.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('fractional.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('fractional.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function FractionalHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.fractional.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.fractional.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.fractional.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('fractional.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#cadence" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('fractional.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('fractional.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('fractional.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('fractional.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <WeeklyBriefing />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated weekly-briefing mockup ────────────────────────────── */
type Section = {
  kind: 'default' | 'risk' | 'win';
  label: string;
  items: string[];
};
const BRIEFING: Section[] = [
  {
    kind: 'win',
    label: 'Wins de la semana',
    items: [
      'Backend lead aceptó la oferta · arranca el lunes',
      'Migración de Postgres 14 → 16 completa sin downtime',
    ],
  },
  {
    kind: 'default',
    label: 'Decisiones tomadas',
    items: [
      'Switch a Vercel para staging · ahorra 40% en infra',
      'Adopción de pgvector vs Pinecone para RAG',
    ],
  },
  {
    kind: 'risk',
    label: 'Riesgos abiertos',
    items: [
      'Costo de modelos OpenAI subió 18% mes a mes',
      'Frontend lead tomará vacaciones la semana 38',
    ],
  },
];

function WeeklyBriefing() {
  // Reveal sections one by one so the brief "builds itself".
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    if (revealed >= BRIEFING.length) return;
    const id = window.setTimeout(() => setRevealed((r) => r + 1), 420);
    return () => window.clearTimeout(id);
  }, [revealed]);

  return (
    <div className={s.cfoMockup} aria-hidden="true">
      <div className={s.cfoMockupHead}>
        <span className={s.cfoMockupHeadEyebrow}>Weekly briefing</span>
        <span className={s.cfoMockupHeadTitle}>Semana 14 · Resumen ejecutivo</span>
        <span className={s.cfoMockupHeadMeta}>Para: Founder · Stack health · 14 h dedicadas</span>
      </div>
      <div className={s.cfoMockupBody}>
        {BRIEFING.slice(0, revealed).map((sec, i) => (
          <div
            key={sec.label}
            className={`${s.cfoMockupSection} ${sec.kind === 'risk' ? s.risk : sec.kind === 'win' ? s.win : ''}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span className={s.cfoMockupSectionLbl}>{sec.label}</span>
            {sec.items.map((item) => (
              <span key={item} className={s.cfoMockupSectionItem}>{item}</span>
            ))}
          </div>
        ))}
      </div>
      <div className={s.cfoMockupFoot}>
        <span>Aios · Fractional CTO</span>
        <span className={s.cfoMockupFootSig}>— Firma</span>
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function FractionalTrust() {
  const t = useT();
  const tags = [
    t('fractional.trust.t1'),
    t('fractional.trust.t2'),
    t('fractional.trust.t3'),
    t('fractional.trust.t4'),
    t('fractional.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('fractional.trust.label')}</span>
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
function FractionalContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('fractional.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('fractional.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('fractional.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('fractional.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('fractional.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`fractional.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('fractional.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('fractional.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`fractional.contrast.${k}`)}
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

/* ─── Responsibilities (6 cards in a 3-col grid) ─────────────────── */
function FractionalResponsibilities() {
  const t = useT();
  const items = [
    {
      key: 'architecture',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      key: 'hiring',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="7" r="3" />
          <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
          <path d="M17 11l3 3M20 11l-3 3" />
        </svg>
      ),
    },
    {
      key: 'roadmap',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <polyline points="6 14 11 9 15 13 21 7" />
        </svg>
      ),
    },
    {
      key: 'vendors',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
    },
    {
      key: 'mentorship',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      ),
    },
    {
      key: 'board',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="9" y1="9" x2="15" y2="9" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
      ),
    },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('fractional.responsibilities.eyebrow')}</span>
            <h2 className={s.h2}>{t('fractional.responsibilities.title')}</h2>
            <p className={s.sectionSub}>{t('fractional.responsibilities.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.cfoResp}>
            {items.map((it) => (
              <div key={it.key} className={s.cfoRespCard}>
                <span className={s.cfoRespIcon}>{it.icon}</span>
                <h3 className={s.cfoRespTitle}>{t(`fractional.responsibilities.${it.key}.title`)}</h3>
                <p className={s.cfoRespDesc}>{t(`fractional.responsibilities.${it.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Weekly cadence (5 rows: Mon–Fri) ───────────────────────────── */
function FractionalCadence() {
  const t = useT();
  const days = [
    { key: 'mon', num: '01' },
    { key: 'tue', num: '02' },
    { key: 'wed', num: '03' },
    { key: 'thu', num: '04' },
    { key: 'fri', num: '05' },
  ];
  return (
    <section className={s.section} id="cadence">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('fractional.cadence.eyebrow')}</span>
            <h2 className={s.h2}>{t('fractional.cadence.title')}</h2>
            <p className={s.sectionSub}>{t('fractional.cadence.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.cfoCadence}>
            {days.map((d) => (
              <div key={d.key} className={s.cfoCadenceRow}>
                <div className={s.cfoCadenceDay}>
                  <span className={s.cfoCadenceDayLbl}>{t(`fractional.cadence.${d.key}.tag`)}</span>
                  <span className={s.cfoCadenceDayNum}>{d.num}</span>
                </div>
                <div className={s.cfoCadenceBody}>
                  <h3 className={s.cfoCadenceTitle}>{t(`fractional.cadence.${d.key}.title`)}</h3>
                  <p className={s.cfoCadenceDesc}>{t(`fractional.cadence.${d.key}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Ideal for (4 profiles) ─────────────────────────────────────── */
function FractionalIdealFor() {
  const t = useT();
  const profiles = ['profile1', 'profile2', 'profile3', 'profile4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('fractional.idealFor.eyebrow')}</span>
            <h2 className={s.h2}>{t('fractional.idealFor.title')}</h2>
            <p className={s.sectionSub}>{t('fractional.idealFor.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.auditIdealFor}>
            {profiles.map((p, i) => (
              <div key={p} className={s.auditIdealForCard}>
                <span className={s.auditIdealForIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && (<>
                      <path d="M8 2v4M16 2v4" />
                      <rect x="3" y="6" width="18" height="14" rx="2" />
                      <path d="M3 10h18" />
                      <line x1="8" y1="14" x2="13" y2="14" />
                    </>)}
                    {i === 1 && (<>
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
                    </>)}
                    {i === 2 && (<>
                      <circle cx="9" cy="7" r="3" />
                      <circle cx="17" cy="11" r="3" />
                      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                      <path d="M21 21v-1a4 4 0 0 0-3-3.85" />
                    </>)}
                    {i === 3 && (<>
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    </>)}
                  </svg>
                </span>
                <div className={s.auditIdealForBody}>
                  <h3 className={s.auditIdealForTitle}>{t(`fractional.idealFor.${p}.title`)}</h3>
                  <p className={s.auditIdealForDesc}>{t(`fractional.idealFor.${p}.desc`)}</p>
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
function FractionalOutcomes() {
  const t = useT();
  const items = [
    { to: 72, suffix: '%', label: t('fractional.outcomes.k1') },
    { to: 38, suffix: '',  label: t('fractional.outcomes.k2') },
    { to: 89, suffix: '%', label: t('fractional.outcomes.k3') },
    { to: 91, suffix: '%', label: t('fractional.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('fractional.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('fractional.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('fractional.outcomes.sub')}</p>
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
function FractionalFAQ() {
  const t = useT();
  const qa = [
    { q: 'fractional.faq.q1', a: 'fractional.faq.a1' },
    { q: 'fractional.faq.q2', a: 'fractional.faq.a2' },
    { q: 'fractional.faq.q3', a: 'fractional.faq.a3' },
    { q: 'fractional.faq.q4', a: 'fractional.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('fractional.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('fractional.faq.title')}</h2>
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
