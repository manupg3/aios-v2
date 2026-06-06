'use client';

/**
 * AI Training — premium consulting service page.
 *
 * Bespoke layout (sister of /consulting/audit and /consulting/strategy)
 * for the 8-week hands-on training program. Hero ships an animated
 * "team progress" dashboard with rows that reveal one by one and
 * proficiency bars that grow in — the same artefact the program
 * leaders see in the cohort dashboard.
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

export default function ConsultingTrainingPage() {
  const t = useT();
  return (
    <>
      <TrainingHero />
      <TrainingTrust />
      <TrainingContrast />
      <TrainingTimeline />
      <TrainingModules />
      <TrainingIdealFor />
      <TrainingOutcomes />
      <TrainingFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('training.cta.title')}</h2>
            <p className={s.ctaSub}>{t('training.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('training.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('training.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function TrainingHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.training.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.training.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.training.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('training.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#timeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('training.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('training.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('training.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('training.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <TrainingProgress />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated team-progress dashboard ───────────────────────────── */
type Member = { initials: string; name: string; role: string; pct: number };
const COHORT: Member[] = [
  { initials: 'MG', name: 'María García',     role: 'Product',  pct: 92 },
  { initials: 'CR', name: 'Carlos Rodríguez', role: 'Eng',      pct: 88 },
  { initials: 'SL', name: 'Sofía Lemos',      role: 'Ops',      pct: 76 },
  { initials: 'DM', name: 'Diego Méndez',     role: 'Sales',    pct: 64 },
  { initials: 'LP', name: 'Lucía Paredes',    role: 'Mkt',      pct: 81 },
];

function TrainingProgress() {
  // Reveal rows one-by-one so the cohort fills in as the user reads.
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    if (revealed >= COHORT.length) return;
    const id = window.setTimeout(() => setRevealed((r) => r + 1), 260);
    return () => window.clearTimeout(id);
  }, [revealed]);

  return (
    <div className={s.trainMockup} aria-hidden="true">
      <div className={s.trainMockupHead}>
        <div>
          <span className={s.trainMockupHeadTitle}>Training · Team progress</span>
          <span className={s.trainMockupHeadSub}>
            {COHORT.length} miembros · cohorte activa
          </span>
        </div>
        <div className={s.trainMockupHeadWeek}>
          <span className={s.trainMockupHeadWeekLbl}>Semana</span>
          <span className={s.trainMockupHeadWeekVal}>4 / 8</span>
        </div>
      </div>

      <div className={s.trainMockupBody}>
        {COHORT.map((m, i) => {
          if (i >= revealed) return null;
          return (
            <div
              key={m.name}
              className={s.trainMockupRow}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className={s.trainMockupAvatar}>{m.initials}</span>
              <span className={s.trainMockupName}>
                <span className={s.trainMockupNameMain}>{m.name}</span>
                <span className={s.trainMockupNameRole}>{m.role}</span>
              </span>
              <span className={s.trainMockupBar}>
                <span
                  className={s.trainMockupBarFill}
                  style={{ width: `${m.pct}%` }}
                />
              </span>
              <span className={s.trainMockupPct}>{m.pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function TrainingTrust() {
  const t = useT();
  const tags = [
    t('training.trust.t1'),
    t('training.trust.t2'),
    t('training.trust.t3'),
    t('training.trust.t4'),
    t('training.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('training.trust.label')}</span>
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
function TrainingContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('training.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('training.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('training.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('training.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('training.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`training.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('training.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('training.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`training.contrast.${k}`)}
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

/* ─── 8-week timeline (4 blocks of 2 weeks) ──────────────────────── */
function TrainingTimeline() {
  const t = useT();
  const blocks = ['b1', 'b2', 'b3', 'b4'];
  return (
    <section className={s.section} id="timeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('training.timeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('training.timeline.title')}</h2>
            <p className={s.sectionSub}>{t('training.timeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTimeline}>
            {blocks.map((b, i) => (
              <div key={b} className={s.prodTimelinePhase}>
                <div className={s.prodTimelineMarker}>
                  <span className={s.prodTimelineNum}>{i + 1}</span>
                  <span className={s.prodTimelineTag}>{t(`training.timeline.${b}.tag`)}</span>
                </div>
                <h3 className={s.prodTimelinePhaseTitle}>{t(`training.timeline.${b}.title`)}</h3>
                <p className={s.prodTimelinePhaseDesc}>{t(`training.timeline.${b}.desc`)}</p>
                <ul className={s.prodTimelineItems}>
                  {[1, 2, 3].map((n) => (
                    <li key={n}>
                      <span className={s.prodTimelineCheck}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {t(`training.timeline.${b}.item${n}`)}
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

/* ─── Modules grid (6) ───────────────────────────────────────────── */
function TrainingModules() {
  const t = useT();
  const modules = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('training.modules.eyebrow')}</span>
            <h2 className={s.h2}>{t('training.modules.title')}</h2>
            <p className={s.sectionSub}>{t('training.modules.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.trainModules}>
            {modules.map((m, i) => (
              <div key={m} className={s.trainModuleCard}>
                <span className={s.trainModuleNum}>{`MODULE 0${i + 1}`}</span>
                <h3 className={s.trainModuleTitle}>{t(`training.modules.${m}.title`)}</h3>
                <p className={s.trainModuleDesc}>{t(`training.modules.${m}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Ideal for (4 profiles) ─────────────────────────────────────── */
function TrainingIdealFor() {
  const t = useT();
  const profiles = ['profile1', 'profile2', 'profile3', 'profile4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('training.idealFor.eyebrow')}</span>
            <h2 className={s.h2}>{t('training.idealFor.title')}</h2>
            <p className={s.sectionSub}>{t('training.idealFor.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.auditIdealFor}>
            {profiles.map((p, i) => (
              <div key={p} className={s.auditIdealForCard}>
                <span className={s.auditIdealForIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && (<>
                      <circle cx="6" cy="6" r="2" />
                      <circle cx="18" cy="6" r="2" />
                      <circle cx="6" cy="18" r="2" />
                      <circle cx="18" cy="18" r="2" />
                    </>)}
                    {i === 1 && (<>
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </>)}
                    {i === 2 && (<>
                      <circle cx="12" cy="12" r="9" />
                      <polyline points="12 6 12 12 16 14" />
                    </>)}
                    {i === 3 && (<>
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </>)}
                  </svg>
                </span>
                <div className={s.auditIdealForBody}>
                  <h3 className={s.auditIdealForTitle}>{t(`training.idealFor.${p}.title`)}</h3>
                  <p className={s.auditIdealForDesc}>{t(`training.idealFor.${p}.desc`)}</p>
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
function TrainingOutcomes() {
  const t = useT();
  const items = [
    { to: 86, suffix: '%', label: t('training.outcomes.k1') },
    { to: 8,  suffix: ' h', label: t('training.outcomes.k2') },
    { to: 12, suffix: '+', label: t('training.outcomes.k3') },
    { to: 94, suffix: '%', label: t('training.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('training.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('training.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('training.outcomes.sub')}</p>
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
function TrainingFAQ() {
  const t = useT();
  const qa = [
    { q: 'training.faq.q1', a: 'training.faq.a1' },
    { q: 'training.faq.q2', a: 'training.faq.a2' },
    { q: 'training.faq.q3', a: 'training.faq.a3' },
    { q: 'training.faq.q4', a: 'training.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('training.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('training.faq.title')}</h2>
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
