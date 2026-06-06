'use client';

/**
 * AI Apps — premium service page.
 *
 * Bespoke layout (sibling of the agents and products pages) focused on
 * building products where AI is the protagonist: copilots, generative
 * apps, vertical search and dashboards. Hero ships an animated chat
 * mockup with streaming caret + citation chips. Reuses the prod* CSS
 * vocabulary (timeline, included bento, types, stack, KPIs, FAQ) plus
 * a couple of aiapps-specific blocks for the chat + capabilities grid.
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

export default function ServicesAiAppsPage() {
  const t = useT();
  return (
    <>
      <AiAppsHero />
      <AiAppsTrust />
      <AiAppsContrast />
      <AiAppsCapabilities />
      <AiAppsTypes />
      <AiAppsStack />
      <AiAppsOutcomes />
      <AiAppsDeliverables />
      <AiAppsFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('aiapps.cta.title')}</h2>
            <p className={s.ctaSub}>{t('aiapps.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('aiapps.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('aiapps.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function AiAppsHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.prodHero}`}>
      <div className={s.container}>
        <div className={s.prodHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.aiapps.kicker')}</div>
              <h1 className={s.prodHeroTitle}>{t('sub.aiapps.title')}</h1>
              <p className={s.prodHeroSub}>{t('sub.aiapps.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('aiapps.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#capabilities" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('aiapps.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.prodHeroChips}>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('aiapps.hero.chip1')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('aiapps.hero.chip2')}</span>
                <span className={s.prodHeroChip}><span className={s.prodHeroChipDot} />{t('aiapps.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <AiAppMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated chat mockup ───────────────────────────────────────── */
function AiAppMockup() {
  // We type out the AI bubble char-by-char so the hero feels alive
  // without dragging in a real LLM call.
  const fullText =
    'El churn este trimestre subió 1.8 pts vs el anterior. La caída más fuerte está en el plan Pro (México y Brasil) — los usuarios que más rotan son cuentas con <2 logins por semana en el último mes.';
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      if (i >= fullText.length) {
        setTyped(fullText);
        setDone(true);
        clearInterval(id);
        return;
      }
      setTyped(fullText.slice(0, i));
    }, 22);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={s.aiappsMockup} aria-hidden="true">
      <div className={s.aiappsMockupHead}>
        <span className={s.aiappsMockupAvatar}>A</span>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span className={s.aiappsMockupHeadTitle}>Aios · Insights Copilot</span>
          <span className={s.aiappsMockupHeadStatus}>conectado · 18 fuentes</span>
        </div>
        <span className={s.aiappsMockupHeadLive}>
          <span className={s.aiappsMockupHeadLiveDot} /> LIVE
        </span>
      </div>

      <div className={s.aiappsMockupBody}>
        <div className={`${s.aiappsMockupBubble} ${s.aiappsMockupBubbleUser}`}>
          ¿Qué pasó con el churn este trimestre?
        </div>
        <div className={`${s.aiappsMockupBubble} ${s.aiappsMockupBubbleAi}`}>
          {typed}
          {!done && <span className={s.aiappsMockupCaret} />}
          {done && (
            <div className={s.aiappsMockupSources}>
              <span className={s.aiappsMockupSource}>📊 metrics-q3.csv</span>
              <span className={s.aiappsMockupSource}>📓 churn-cohort.notebook</span>
              <span className={s.aiappsMockupSource}>💬 support-tickets</span>
            </div>
          )}
        </div>
      </div>

      <div className={s.aiappsMockupFoot}>
        <div className={s.aiappsMockupFootInput}>Preguntá lo que necesites…</div>
        <span style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}>⌘K</span>
      </div>
    </div>
  );
}

/* ─── Trust strip ────────────────────────────────────────────────── */
function AiAppsTrust() {
  const t = useT();
  const tags = [
    t('aiapps.trust.t1'),
    t('aiapps.trust.t2'),
    t('aiapps.trust.t3'),
    t('aiapps.trust.t4'),
    t('aiapps.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('aiapps.trust.label')}</span>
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
function AiAppsContrast() {
  const t = useT();
  const bad = ['bad1', 'bad2', 'bad3', 'bad4'];
  const good = ['good1', 'good2', 'good3', 'good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('aiapps.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodContrast}>
            <div className={`${s.prodContrastCol} ${s.prodContrastBad}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('aiapps.contrast.tagBad')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('aiapps.contrast.headBad')}
              </h3>
              <ul className={s.prodContrastList}>
                {bad.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="6" y1="18" x2="18" y2="6" />
                    </svg>
                    {t(`aiapps.contrast.${k}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.prodContrastCol} ${s.prodContrastGood}`}>
              <div className={s.prodContrastHead}>
                <span className={s.prodContrastTag}>{t('aiapps.contrast.tagGood')}</span>
              </div>
              <h3 className={s.prodContrastTitle} style={{ marginBottom: 14 }}>
                {t('aiapps.contrast.headGood')}
              </h3>
              <ul className={s.prodContrastList}>
                {good.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t(`aiapps.contrast.${k}`)}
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

/* ─── Capabilities (6 cards) ─────────────────────────────────────── */
function AiAppsCapabilities() {
  const t = useT();
  const caps = [
    {
      key: 'rag',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      key: 'streaming',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      ),
    },
    {
      key: 'multimodal',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      ),
    },
    {
      key: 'evals',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
    {
      key: 'voice',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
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
    <section className={s.section} id="capabilities">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.capabilities.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.capabilities.title')}</h2>
            <p className={s.sectionSub}>{t('aiapps.capabilities.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.aiappsCaps}>
            {caps.map((c) => (
              <div key={c.key} className={s.prodIncludedCard}>
                <span className={s.prodIncludedIcon}>{c.icon}</span>
                <h3 className={s.prodIncludedTitle}>{t(`aiapps.capabilities.${c.key}.title`)}</h3>
                <p className={s.prodIncludedDesc}>{t(`aiapps.capabilities.${c.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── App types ──────────────────────────────────────────────────── */
function AiAppsTypes() {
  const t = useT();
  const types = ['copilot', 'generative', 'search', 'dashboard'] as const;
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.types.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.types.title')}</h2>
            <p className={s.sectionSub}>{t('aiapps.types.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodTypes}>
            {types.map((k) => (
              <article key={k} className={s.prodTypeCard}>
                <span className={s.prodTypeTag}>{t(`aiapps.types.${k}.tag`)}</span>
                <h3 className={s.prodTypeTitle}>{t(`aiapps.types.${k}.title`)}</h3>
                <p className={s.prodTypeDesc}>{t(`aiapps.types.${k}.desc`)}</p>
                <div className={s.prodTypeChips}>
                  <span className={s.prodTypeChip}>{t(`aiapps.types.${k}.tag1`)}</span>
                  <span className={s.prodTypeChip}>{t(`aiapps.types.${k}.tag2`)}</span>
                  <span className={s.prodTypeChip}>{t(`aiapps.types.${k}.tag3`)}</span>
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
  frontend: ['Next.js', 'React', 'Vercel AI SDK', 'Tailwind', 'Streaming UI'],
  backend: ['Node', 'tRPC', 'Edge runtime', 'Server actions', 'Workers'],
  models: ['GPT-4o', 'Claude 3.5', 'Gemini 1.5', 'Llama 3', 'Mistral'],
  rag: ['Pinecone', 'pgvector', 'LangChain', 'LlamaIndex', 'Cohere rerank'],
  ops: ['Langfuse', 'PostHog', 'Sentry', 'Helicone', 'Evals.dev'],
};
function AiAppsStack() {
  const t = useT();
  const rows: Array<keyof typeof STACK> = ['frontend', 'backend', 'models', 'rag', 'ops'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.stack.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.stack.title')}</h2>
            <p className={s.sectionSub}>{t('aiapps.stack.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.prodStack}>
            {rows.map((row) => (
              <div key={row} className={s.prodStackRow}>
                <span className={s.prodStackLbl}>{t(`aiapps.stack.${row}`)}</span>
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
function AiAppsOutcomes() {
  const t = useT();
  const items = [
    { to: 4.6, suffix: ' / 5', label: t('aiapps.outcomes.k1'), decimals: 1 },
    { to: 42, suffix: '%', label: t('aiapps.outcomes.k2') },
    { to: 1.8, suffix: 's', label: t('aiapps.outcomes.k3'), decimals: 1 },
    { to: 14, suffix: '+', label: t('aiapps.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('aiapps.outcomes.sub')}</p>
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
function AiAppsDeliverables() {
  const t = useT();
  const items = ['sub.aiapps.d1', 'sub.aiapps.d2', 'sub.aiapps.d3', 'sub.aiapps.d4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.deliv.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.deliv.title')}</h2>
            <p className={s.sectionSub}>{t('aiapps.deliv.sub')}</p>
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
function AiAppsFAQ() {
  const t = useT();
  const qa = [
    { q: 'aiapps.faq.q1', a: 'aiapps.faq.a1' },
    { q: 'aiapps.faq.q2', a: 'aiapps.faq.a2' },
    { q: 'aiapps.faq.q3', a: 'aiapps.faq.a3' },
    { q: 'aiapps.faq.q4', a: 'aiapps.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('aiapps.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('aiapps.faq.title')}</h2>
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
