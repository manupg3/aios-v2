'use client';

/**
 * Aios — Home page.
 *
 * Sections (in order): hero, services bento, Pulse feature, process,
 * AI Flow infographic, outcomes, capabilities, testimonial, trust,
 * engagement, final CTA. The nav + footer live in layout.tsx so this
 * file is just the home content.
 */

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Reveal } from './_components/Reveal';
import { useLang, useT } from './_lib/i18n';
import { PORTAL_SIGNUP_URL } from './_lib/links';
import s from './landing-aios.module.css';

const ArrowInCircle = ({ light = false }: { light?: boolean }) => (
  <span className={s.btnArrowCircle} style={light ? { background: 'rgba(0,0,0,0.08)' } : undefined}>
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  </span>
);

export default function LandingAiosHome() {
  return (
    <>
      <Hero />
      <Industries />
      <ServicesBento />
      <PulseFeature />
      <Process />
      <AIFlow />
      <Outcomes />
      <Capabilities />
      <Testimonial />
      <Trust />
      <Engagement />
      <FinalCTA />
    </>
  );
}

/* ─── Industries strip ─────────────────────────────────────────────── */
function Industries() {
  const t = useT();
  const items = [
    { key: 'industries.ecom',        icon: 'M9 21h6v-7a3 3 0 116 0v7h-3v-7a0 0 0 010 0M3 21h6V10a3 3 0 016 0' },
    { key: 'industries.realestate',  icon: 'M3 21V10l9-6 9 6v11M9 21V12h6v9' },
    { key: 'industries.health',      icon: 'M19 14a7 7 0 11-14 0 7 7 0 0114 0zM12 9v6M9 12h6' },
    { key: 'industries.fintech',     icon: 'M3 9h18M3 14h18M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { key: 'industries.education',   icon: 'M3 7l9-4 9 4-9 4-9-4zM3 7v6l9 4 9-4V7M21 11l-9 4' },
    { key: 'industries.ops',         icon: 'M3 6h7v7H3zM14 6h7v4h-7zM14 14h7v7h-7zM3 16h7v5H3z' },
    { key: 'industries.marketing',   icon: 'M3 11v3a4 4 0 004 4h2l4 4V3l-4 4H7a4 4 0 00-4 4z' },
    { key: 'industries.b2b',         icon: 'M3 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
  ];
  return (
    <section className={s.section} style={{ paddingTop: 64, paddingBottom: 64 }}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('industries.eyebrow')}</span>
            <h2 className={s.h2}>{t('industries.title')}</h2>
            <p className={s.sectionSub}>{t('industries.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.industriesGrid}>
            {items.map((it) => (
              <div key={it.key} className={s.industryCell}>
                <svg className={s.industryIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={it.icon} />
                </svg>
                <span>{t(it.key)}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Hero ─── */
function Hero() {
  const t = useT();
  return (
    <section className={`${s.hero} ${s.gridBg}`}>
      <div className={s.container}>
        <div className={s.heroGrid}>
          <div className={s.heroLeft}>
            <div className={s.heroEyebrow}>
              <span className={s.heroEyebrowDot} />
              {t('hero.eyebrow')}
            </div>
            <h1 className={s.h1}>
              <span className={s.h1Line}>{t('hero.title.1')}</span>
              <span className={s.h1Line}>
                {t('hero.title.2')}<span className={s.underline}>{t('hero.title.3')}</span>{t('hero.title.4')}
              </span>
            </h1>
            <p className={s.subhead}>{t('hero.sub')}</p>
            <div className={s.heroCtas}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('common.bookCall')} <ArrowInCircle />
              </Link>
              <Link href={PORTAL_SIGNUP_URL} className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('common.createFreeAccount')}
              </Link>
            </div>
            <p className={s.heroCtasNote}>{t('common.freeAccountPerk')}</p>
          </div>
          <div className={s.heroRight}>
            <SpiralArt />
            <HeroAgentDeck />
          </div>
        </div>
      </div>
    </section>
  );
}

function SpiralArt() {
  const dots = useMemo(() => {
    const out: Array<{ x: number; y: number; r: number; o: number; rot: number }> = [];
    for (let arm = 0; arm < 2; arm++) {
      const phaseOffset = arm * Math.PI;
      for (let i = 0; i < 240; i++) {
        const t = i * 0.21 + phaseOffset;
        const r = 14 + i * 1.7;
        const x = 320 + r * Math.cos(t);
        const y = 320 + r * Math.sin(t);
        if (x < -20 || x > 700 || y < -20 || y > 700) continue;
        const j = (Math.sin(i * 12.9898 + arm * 7) * 43758.5453) % 1;
        const jitter = (j - Math.floor(j)) - 0.5;
        const dotR = 1.3 + Math.abs(jitter) * 2.6;
        const distFromCenter = Math.sqrt((x - 320) ** 2 + (y - 320) ** 2);
        const fade = Math.max(0, Math.min(1, 1 - (distFromCenter / 380)));
        const o = 0.12 + fade * 0.55;
        const rot = (i + arm * 90) * 11;
        out.push({ x, y, r: dotR, o, rot });
      }
    }
    return out;
  }, []);
  return (
    <svg className={s.heroSpiral} viewBox="0 0 640 640" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {dots.map((d, idx) => (
        <rect
          key={idx}
          x={d.x - d.r / 2}
          y={d.y - d.r / 2}
          width={d.r}
          height={d.r * 1.4}
          fill="#1a1a1a"
          opacity={d.o}
          transform={`rotate(${d.rot} ${d.x} ${d.y})`}
        />
      ))}
    </svg>
  );
}

/* ─── Hero "live agent" deck ─────────────────────────────────────────
   Rotates through 4 different agent jobs to show the breadth of what
   Aios builds without overwhelming the hero. Each card is a complete
   end-to-end story (task → tool call → result → delivered). Copy is
   inlined per-locale here rather than in i18n.tsx — 4 agents × 6 fields
   would balloon the dictionary for content that only lives here. */
type HeroKind = 'agent' | 'automation' | 'app';
type HeroCard = {
  kind: HeroKind;
  avatar: string;
  name: string;
  status: string;
  task: string;
  steps: Array<{ label: string; state: 'done' | 'doing' }>;
  results: [string, string];
  kpis: [{ label: string; value: string }, { label: string; value: string }];
};

/** Cards alternate kind: agent → other service → agent → other → … so the
 *  rotation visibly communicates Aios builds more than just agents. */
const HERO_CARDS: Record<'en' | 'es', HeroCard[]> = {
  en: [
    {
      kind: 'agent',
      avatar: 'SA',
      name: 'Sales Agent',
      status: 'Active · replied in 2.4 s',
      task: 'Qualify the new lead from Webflow and book a demo if it fits.',
      steps: [
        { label: 'Read lead · webflow.form', state: 'done' },
        { label: 'Enrich · crm.lookup',     state: 'done' },
        { label: 'Book · calendar.create',  state: 'doing' },
      ],
      results: ['· Lead qualified: enterprise, strong fit', '· Demo booked for Tuesday, 2:00 pm'],
      kpis: [
        { label: 'Latency', value: '2.4 s' },
        { label: 'Deals queued', value: '+1' },
      ],
    },
    {
      kind: 'automation',
      avatar: 'IV',
      name: 'Invoice Reconciler',
      status: 'Scheduled · runs every morning 6:00',
      task: 'Match incoming Stripe payouts to the open invoices in Xero.',
      steps: [
        { label: 'Pull payouts · stripe.api', state: 'done' },
        { label: 'Match · xero.invoices',     state: 'done' },
        { label: 'Reconcile · xero.bank',     state: 'doing' },
      ],
      results: ['· 24 of 24 invoices matched', '· $148,200 reconciled, no exceptions'],
      kpis: [
        { label: 'Run time', value: '3.1 s' },
        { label: 'Hours saved', value: '12 / wk' },
      ],
    },
    {
      kind: 'agent',
      avatar: 'CS',
      name: 'Support Agent',
      status: 'Active · 12 tickets handled today',
      task: 'Resolve refund request for order #48211, escalate if outside policy.',
      steps: [
        { label: 'Read ticket · zendesk.api',    state: 'done' },
        { label: 'Check policy · orders.policy', state: 'done' },
        { label: 'Issue refund · stripe.refund', state: 'doing' },
      ],
      results: ['· Inside 14-day window, eligible', '· Refund issued, customer notified'],
      kpis: [
        { label: 'Resolution', value: '1.8 s' },
        { label: 'Deflected', value: '12 / day' },
      ],
    },
    {
      kind: 'app',
      avatar: 'KB',
      name: 'Knowledge Assistant',
      status: 'Live · 184 queries this week',
      task: 'Answer ops + policy questions from your team using your own docs.',
      steps: [
        { label: 'Index · notion + drive',     state: 'done' },
        { label: 'Embed · pgvector',           state: 'done' },
        { label: 'Serve · slack + web widget', state: 'doing' },
      ],
      results: ['· 91% answered without escalation', '· Median answer 1.2s, cited sources'],
      kpis: [
        { label: 'Coverage', value: '2,400 docs' },
        { label: 'Deflected', value: '184 / wk' },
      ],
    },
    {
      kind: 'agent',
      avatar: 'MK',
      name: 'Marketing Agent',
      status: 'Active · last run 6 min ago',
      task: 'Pause Meta ad sets under 0.8 ROAS and reallocate to top performers.',
      steps: [
        { label: 'Pull spend · meta.ads.api',     state: 'done' },
        { label: 'Analyze ROAS · ads.analytics',  state: 'done' },
        { label: 'Pause + reallocate · meta.ads', state: 'doing' },
      ],
      results: ['· 4 ad sets paused, $640/day saved', '· Budget moved to 2 top performers'],
      kpis: [
        { label: 'Cadence', value: 'every 15 min' },
        { label: 'Saved', value: '$640 / day' },
      ],
    },
    {
      kind: 'automation',
      avatar: 'LR',
      name: 'Lead Router',
      status: 'Live · 38 leads routed today',
      task: 'Score new leads and route them to the right rep instantly.',
      steps: [
        { label: 'Capture · hubspot.webhook', state: 'done' },
        { label: 'Score · clearbit + rules',  state: 'done' },
        { label: 'Assign · round-robin',      state: 'doing' },
      ],
      results: ['· 38 of 38 routed in < 30s', '· 0 leads dropped, full audit trail'],
      kpis: [
        { label: 'Routing time', value: '< 30 s' },
        { label: 'Coverage', value: '24 / 7' },
      ],
    },
  ],
  es: [
    {
      kind: 'agent',
      avatar: 'SA',
      name: 'Sales Agent',
      status: 'Activo · respondió en 2.4 s',
      task: 'Calificá el lead nuevo desde Webflow y agendá una demo si encaja.',
      steps: [
        { label: 'Leer lead · webflow.form',  state: 'done' },
        { label: 'Enriquecer · crm.lookup',   state: 'done' },
        { label: 'Agendar · calendar.create', state: 'doing' },
      ],
      results: ['· Lead calificado: enterprise, fit alto', '· Demo agendada para el martes 14:00'],
      kpis: [
        { label: 'Latencia', value: '2.4 s' },
        { label: 'Deals en cola', value: '+1' },
      ],
    },
    {
      kind: 'automation',
      avatar: 'FC',
      name: 'Conciliador de Facturas',
      status: 'Programado · corre cada mañana 6:00',
      task: 'Matcheá los payouts de Stripe con las facturas abiertas en Xero.',
      steps: [
        { label: 'Traer payouts · stripe.api', state: 'done' },
        { label: 'Matchear · xero.invoices',   state: 'done' },
        { label: 'Conciliar · xero.bank',      state: 'doing' },
      ],
      results: ['· 24 de 24 facturas matcheadas', '· $148.200 conciliados, sin excepciones'],
      kpis: [
        { label: 'Tiempo', value: '3.1 s' },
        { label: 'Horas ahorradas', value: '12 / sem' },
      ],
    },
    {
      kind: 'agent',
      avatar: 'CS',
      name: 'Agente de Soporte',
      status: 'Activo · 12 tickets resueltos hoy',
      task: 'Resolvé el reembolso de la orden #48211, escalá si está fuera de política.',
      steps: [
        { label: 'Leer ticket · zendesk.api',  state: 'done' },
        { label: 'Verificar · orders.policy',  state: 'done' },
        { label: 'Reembolsar · stripe.refund', state: 'doing' },
      ],
      results: ['· Dentro de los 14 días, elegible', '· Reembolso emitido, cliente notificado'],
      kpis: [
        { label: 'Resolución', value: '1.8 s' },
        { label: 'Desviados', value: '12 / día' },
      ],
    },
    {
      kind: 'app',
      avatar: 'BC',
      name: 'Asistente de Conocimiento',
      status: 'Live · 184 consultas esta semana',
      task: 'Respondé preguntas de operaciones y políticas usando los docs internos.',
      steps: [
        { label: 'Indexar · notion + drive',    state: 'done' },
        { label: 'Embeber · pgvector',          state: 'done' },
        { label: 'Servir · slack + web widget', state: 'doing' },
      ],
      results: ['· 91% respondidas sin escalado', '· 1.2s mediana, con fuentes citadas'],
      kpis: [
        { label: 'Cobertura', value: '2.400 docs' },
        { label: 'Desviadas', value: '184 / sem' },
      ],
    },
    {
      kind: 'agent',
      avatar: 'MK',
      name: 'Agente de Marketing',
      status: 'Activo · última corrida hace 6 min',
      task: 'Pausá los ad sets de Meta bajo 0.8 ROAS y movemos presupuesto a los mejores.',
      steps: [
        { label: 'Traer spend · meta.ads.api',    state: 'done' },
        { label: 'Analizar ROAS · ads.analytics', state: 'done' },
        { label: 'Pausar + mover · meta.ads',     state: 'doing' },
      ],
      results: ['· 4 ad sets pausados, $640/día ahorrados', '· Presupuesto movido a los 2 ganadores'],
      kpis: [
        { label: 'Cadencia', value: 'cada 15 min' },
        { label: 'Ahorrado', value: '$640 / día' },
      ],
    },
    {
      kind: 'automation',
      avatar: 'RL',
      name: 'Ruteador de Leads',
      status: 'Live · 38 leads ruteados hoy',
      task: 'Puntuá los leads nuevos y asignalos al rep correcto al instante.',
      steps: [
        { label: 'Capturar · hubspot.webhook', state: 'done' },
        { label: 'Puntuar · clearbit + reglas', state: 'done' },
        { label: 'Asignar · round-robin',       state: 'doing' },
      ],
      results: ['· 38 de 38 ruteados en < 30s', '· 0 leads perdidos, auditoría completa'],
      kpis: [
        { label: 'Tiempo ruteo', value: '< 30 s' },
        { label: 'Cobertura', value: '24 / 7' },
      ],
    },
  ],
};

function HeroAgentDeck() {
  const { lang } = useLang();
  const t = useT();
  const cards = HERO_CARDS[lang === 'es' ? 'es' : 'en'];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    // Slower rotation than before (was 4.5s) — gives each card enough time
    // to be read end-to-end without feeling rushed.
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % cards.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [cards.length]);

  return (
    <div className={s.heroAgentDeck} aria-hidden="true">
      {/* Soft stacked silhouettes behind the active card — gives a sense of
          "many more like this", just out of focus, without competing. */}
      <div className={`${s.heroAgentStack} ${s.heroAgentStackBack}`} />
      <div className={`${s.heroAgentStack} ${s.heroAgentStackMid}`} />

      {cards.map((a, i) => (
        <article
          key={a.name}
          className={`${s.heroAgentCard} ${i === activeIdx ? s.heroAgentCardActive : ''}`}
        >
          <header className={s.heroAgentHead}>
            <span className={`${s.heroAgentAvatar} ${s[`heroAgentAvatar_${a.kind}`]}`}>{a.avatar}</span>
            <span className={s.heroAgentMeta}>
              <span className={s.heroAgentNameRow}>
                <span className={s.heroAgentName}>{a.name}</span>
                <span className={`${s.heroAgentKind} ${s[`heroAgentKind_${a.kind}`]}`}>
                  {t(`hero.kind.${a.kind}`)}
                </span>
              </span>
              <span className={s.heroAgentStatus}>
                <span className={s.heroAgentStatusDot} />
                {a.status}
              </span>
            </span>
          </header>

          <div className={s.heroAgentTask}>
            <span className={s.heroAgentTaskLabel}>{lang === 'es' ? 'Tarea' : 'Task'}</span>
            <span className={s.heroAgentTaskText}>{a.task}</span>
          </div>

          <ol className={s.heroAgentSteps}>
            {a.steps.map((step, j) => (
              <li
                key={j}
                className={`${s.heroAgentStep} ${step.state === 'done' ? s.heroAgentStepDone : s.heroAgentStepDoing}`}
              >
                <span className={s.heroAgentStepMark} aria-hidden>
                  {step.state === 'done' ? (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  ) : null}
                </span>
                <code className={s.heroAgentStepLabel}>{step.label}</code>
                {step.state === 'doing' && (
                  <span className={s.heroAgentStepBar}><span className={s.heroAgentStepBarFill} /></span>
                )}
              </li>
            ))}
          </ol>

          <ul className={s.heroAgentResult}>
            <li>{a.results[0]}</li>
            <li>{a.results[1]}</li>
          </ul>

          <footer className={s.heroAgentFoot}>
            <span className={s.heroAgentFootBadge}>
              <span className={s.heroAgentCheck}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="20 6 9 17 4 12" /></svg>
              </span>
              {t('hero.card.delivered')}
            </span>
            <div className={s.heroAgentKpis}>
              {a.kpis.map((k, j) => (
                <div key={j} className={s.heroAgentKpi}>
                  <span className={s.heroAgentKpiValue}>{k.value}</span>
                  <span className={s.heroAgentKpiLabel}>{k.label}</span>
                </div>
              ))}
            </div>
          </footer>
        </article>
      ))}

      {/* One-sentence frame for what the rotating cards are. Sits below the
          deck so it stays anchored even as cards swap above. */}
      <p className={s.heroDeckCopy}>{t('hero.deck.copy')}</p>
    </div>
  );
}

/* ─── Services Bento (Linear/Vercel-style asymmetric grid) ─── */
function ServicesBento() {
  const t = useT();
  return (
    <section className={s.section} id="services">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('services.eyebrow')}</span>
            <h2 className={s.h2}>{t('services.title')}</h2>
            <p className={s.sectionSub}>{t('services.sub')}</p>
          </div>
        </Reveal>
        {/* Single Reveal on the whole grid — wrapping each child in
            Reveal broke the grid-template-areas placement (the Reveal
            div became the grid item, the bentoTile inside had no
            grid-area). Stagger now lives in CSS via .revealVisible
            descendant selectors with nth-child transition-delay. */}
        <Reveal>
          <div className={s.bentoGrid}>
            <article className={`${s.bentoTile} ${s.bentoTileAgents}`}>
              <span className={s.bentoKicker}>{t('bento.agents.kicker')}</span>
              <h3 className={s.bentoTitle}>{t('bento.agents.title')}</h3>
              <p className={s.bentoDesc}>{t('bento.agents.desc')}</p>
              <div className={s.bentoVisual}>
                {/* 2x2 grid of live-agent cards, each with a pulsing
                    status dot and a tiny progress bar that animates
                    continuously — reads as "agents working right now". */}
                <div className={s.visAgentsGrid}>
                  <div className={s.visAgentCard}>
                    <span className={s.visAgentRole}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="7" r="3" /><path d="M3 21c0-3 2.7-5 6-5s6 2 6 5" /><circle cx="17" cy="11" r="2" /><path d="M14 19c0-2 2-3 4-3" /></svg>
                      Sales agent
                    </span>
                    <span className={s.visAgentStatus}><span className={s.visAgentStatusDot} />Enriching · 142/200</span>
                    <span className={s.visAgentBar}><span className={s.visAgentBarFill} /></span>
                  </div>
                  <div className={s.visAgentCard}>
                    <span className={s.visAgentRole}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 01-9 8.5 8.5 8.5 0 01-7.7-5L3 21l1-4.3a8.38 8.38 0 01-1-4.2A8.5 8.5 0 0111.5 4a8.38 8.38 0 019.5 7.5z" /></svg>
                      Support agent
                    </span>
                    <span className={s.visAgentStatus}><span className={s.visAgentStatusDot} />Tier-1 · 4 open</span>
                    <span className={s.visAgentBar}><span className={s.visAgentBarFill} /></span>
                  </div>
                  <div className={s.visAgentCard}>
                    <span className={s.visAgentRole}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M8 4v16" /></svg>
                      Ops agent
                    </span>
                    <span className={s.visAgentStatus}><span className={s.visAgentStatusDot} />Triage · running</span>
                    <span className={s.visAgentBar}><span className={s.visAgentBarFill} /></span>
                  </div>
                  <div className={s.visAgentCard}>
                    <span className={s.visAgentRole}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
                      Internal agent
                    </span>
                    <span className={s.visAgentStatus}><span className={s.visAgentStatusDot} />RAG · 12 queries</span>
                    <span className={s.visAgentBar}><span className={s.visAgentBarFill} /></span>
                  </div>
                </div>
              </div>
            </article>

            <article className={`${s.bentoTile} ${s.bentoTileAutomations}`}>
              <span className={s.bentoKicker}>{t('bento.automations.kicker')}</span>
              <h3 className={s.bentoTitle}>{t('bento.automations.title')}</h3>
              <p className={s.bentoDesc}>{t('bento.automations.desc')}</p>
              <div className={s.bentoVisual}>
                {/* 5-step pipeline. Connecting line is centered on the
                    dot row (top: 50%) and a single animated packet
                    travels its full length on a 3.8s loop. */}
                <div className={s.visFlow5}>
                  <div className={s.visFlow5Track}>
                    <span className={s.visFlow5Dot} title="Trigger">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>
                    </span>
                    <span className={s.visFlow5Dot} title="Context">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 01-9 8.5 8.5 8.5 0 01-7.7-5L3 21l1-4.3a8.38 8.38 0 01-1-4.2A8.5 8.5 0 0111.5 4a8.38 8.38 0 019.5 7.5z" /></svg>
                    </span>
                    <span className={s.visFlow5Dot} title="AI judge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>
                    </span>
                    <span className={s.visFlow5Dot} title="Action">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                    </span>
                    <span className={s.visFlow5Dot} title="Audit">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 10h8M8 14h5" /></svg>
                    </span>
                  </div>
                  <div className={s.visFlow5Labels}>
                    <span className={s.visFlow5Label}>Trigger</span>
                    <span className={s.visFlow5Label}>Context</span>
                    <span className={s.visFlow5Label}>AI</span>
                    <span className={s.visFlow5Label}>Action</span>
                    <span className={s.visFlow5Label}>Audit</span>
                  </div>
                  <div className={s.visFlow5Examples}>
                    <div className={s.visFlow5Row}>
                      <span className={s.visFlow5RowDot} />
                      <span className={s.visFlow5RowName}>Lead inbound</span>
                      <span className={s.visFlow5RowMeta}>replied · 2s</span>
                    </div>
                    <div className={s.visFlow5Row}>
                      <span className={s.visFlow5RowDot} />
                      <span className={s.visFlow5RowName}>Invoice mismatch</span>
                      <span className={s.visFlow5RowMeta}>escalated</span>
                    </div>
                    <div className={s.visFlow5Row}>
                      <span className={s.visFlow5RowDot} />
                      <span className={s.visFlow5RowName}>Refund request</span>
                      <span className={s.visFlow5RowMeta}>approved</span>
                    </div>
                  </div>
                  <div className={s.visFlow5Stats}>
                    <span><b>1,842</b> runs/wk</span>
                    <span><b>97%</b> auto</span>
                    <span><b>14</b> escalations</span>
                  </div>
                </div>
              </div>
            </article>

            <article className={`${s.bentoTile} ${s.bentoTileProducts}`}>
              <span className={s.bentoKicker}>{t('bento.products.kicker')}</span>
              <h3 className={s.bentoTitle}>{t('bento.products.title')}</h3>
              <p className={s.bentoDesc}>{t('bento.products.desc')}</p>
              <div className={s.bentoVisual}>
                <div className={s.visTimeline}>
                  <div className={`${s.visTimelineRow} is-done`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 0</span>
                    <span className={s.visTimelineLabel}>Discovery + brief</span>
                  </div>
                  <div className={`${s.visTimelineRow} is-done`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 1</span>
                    <span className={s.visTimelineLabel}>Concept + UX</span>
                  </div>
                  <div className={`${s.visTimelineRow} is-done`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 2</span>
                    <span className={s.visTimelineLabel}>Working prototype</span>
                  </div>
                  <div className={`${s.visTimelineRow} is-pending`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 4</span>
                    <span className={s.visTimelineLabel}>MVP shipped to prod</span>
                  </div>
                  <div className={`${s.visTimelineRow} is-pending`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 6</span>
                    <span className={s.visTimelineLabel}>First users onboarded</span>
                  </div>
                  <div className={`${s.visTimelineRow} is-pending`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 8</span>
                    <span className={s.visTimelineLabel}>Paying customers + analytics</span>
                  </div>
                  <div className={`${s.visTimelineRow} is-pending`} style={{ display: 'flex' }}>
                    <span className={s.visTimelineDot} />
                    <span className={s.visTimelineWeek}>WK 12</span>
                    <span className={s.visTimelineLabel}>Iteration + scale plan</span>
                  </div>
                </div>
              </div>
            </article>

            <article className={`${s.bentoTile} ${s.bentoTilePulse}`}>
              <span className={s.bentoKicker}>{t('bento.pulse.kicker')}</span>
              <h3 className={s.bentoTitle}>{t('bento.pulse.title')}</h3>
              <p className={s.bentoDesc}>{t('bento.pulse.desc')}</p>
              <div className={s.bentoVisual}>
                {/* New compact Pulse infographic: 6 platform chips on
                    the left, animated packets traveling right into a
                    central Pulse hub. Tells the actual story ("we
                    unify many sources into one view") and stays
                    short vertically so the tile matches the side
                    cards in height. */}
                <div className={s.visPulseHub}>
                  <div className={s.visPulseSources}>
                    <span className={s.visPulseSource}><span className={s.visPulseSourceDot} />Meta Ads</span>
                    <span className={s.visPulseSource}><span className={s.visPulseSourceDot} />Google Ads</span>
                    <span className={s.visPulseSource}><span className={s.visPulseSourceDot} />GA4</span>
                    <span className={s.visPulseSource}><span className={s.visPulseSourceDot} />Search Console</span>
                    <span className={s.visPulseSource}><span className={s.visPulseSourceDot} />CallRail</span>
                    <span className={s.visPulseSource}><span className={s.visPulseSourceDot} />GHL CRM</span>
                  </div>
                  <div className={s.visPulseLinks}>
                    <svg className={s.visPulseLinksSvg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      {[10, 24, 38, 52, 66, 80].map((y, i) => (
                        <g key={i}>
                          <path className={s.visPulseLine} d={`M0,${y} Q35,${y} 55,50`} />
                          <circle r="1.2" className={s.visPulsePacket}>
                            <animateMotion dur="2.6s" begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M0,${y} Q35,${y} 55,50`} />
                            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="2.6s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
                          </circle>
                        </g>
                      ))}
                    </svg>
                    <div className={s.visPulseHubBadge}>
                      <span className={s.visPulseHubLabel}>PULSE</span>
                      <span className={s.visPulseHubValue}>6/6</span>
                      <span className={s.visPulseHubSub}>sources live</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className={`${s.bentoTile} ${s.bentoTileWeb}`}>
              <span className={s.bentoKicker}>{t('bento.web.kicker')}</span>
              <h3 className={s.bentoTitle}>{t('bento.web.title')}</h3>
              <p className={s.bentoDesc}>{t('bento.web.desc')}</p>
              <div className={s.bentoVisual}>
                <div className={s.visDevices}>
                  <div className={s.visDeviceWin}>
                    <div className={s.visDeviceBar}>
                      <span className={s.visDeviceDot} /><span className={s.visDeviceDot} /><span className={s.visDeviceDot} />
                    </div>
                    <div className={s.visDeviceContent}>
                      <span className={`${s.visDeviceLine} ${s.short}`} />
                      <span className={s.visDeviceLine} />
                      <span className={s.visDeviceLine} />
                    </div>
                  </div>
                  <div className={s.visDevicePhone} />
                </div>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Pulse featured product ─── */
function PulseFeature() {
  const t = useT();
  return (
    <section className={s.section} id="pulse">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('pulse.eyebrow')}</span>
            <h2 className={s.h2}>{t('pulse.title')}</h2>
            <p className={s.sectionSub}>{t('pulse.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className={s.featured}>
            <div>
              <div className={s.featuredLabel}>{t('pulse.by')}</div>
              <h3 className={s.featuredTitle}>{t('pulse.h3')}</h3>
              <p className={s.featuredDesc}>{t('pulse.desc')}</p>
              <div className={s.featuredCtas}>
                <Link href="/landing-new" className={s.featuredBtnLight}>
                  {t('pulse.cta.explore')} <ArrowInCircle light />
                </Link>
                <Link href="/auth/signup" className={s.featuredBtnGhost}>
                  {t('pulse.cta.trial')}
                </Link>
              </div>
            </div>
            <div className={s.featuredVisual}>
              <div className={s.featuredVisualHead}>
                <span>{t('pulse.viz.acme')}</span>
                <span><span className={s.featuredLiveDot} aria-hidden="true" /> {t('pulse.viz.live')}</span>
              </div>
              <div className={s.featuredRow}>
                <div className={s.featuredKpi}>
                  <div className={s.featuredKpiLabel}>{t('pulse.viz.leads')}</div>
                  <div className={s.featuredKpiValue}>142</div>
                  <div className={s.featuredKpiDelta}>+18.4%</div>
                </div>
                <div className={s.featuredKpi}>
                  <div className={s.featuredKpiLabel}>{t('pulse.viz.spend')}</div>
                  <div className={s.featuredKpiValue}>$8.4k</div>
                  <div className={s.featuredKpiDelta} style={{ color: '#dc2626' }}>-12.1%</div>
                </div>
                <div className={s.featuredKpi}>
                  <div className={s.featuredKpiLabel}>{t('pulse.viz.cpl')}</div>
                  <div className={s.featuredKpiValue}>$59.15</div>
                  <div className={s.featuredKpiDelta}>-22.6%</div>
                </div>
                <div className={s.featuredKpi}>
                  <div className={s.featuredKpiLabel}>{t('pulse.viz.calls')}</div>
                  <div className={s.featuredKpiValue}>64</div>
                  <div className={s.featuredKpiDelta}>+6.7%</div>
                </div>
              </div>
              <div className={s.featuredKpi} style={{ marginTop: 0 }}>
                <div className={s.featuredKpiLabel}>{t('pulse.viz.agentLabel')}</div>
                <div style={{ marginTop: 6, fontSize: 13, lineHeight: 1.45, color: 'rgba(245,244,239,0.78)' }}>
                  {t('pulse.viz.agentMsg')}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Process ─── */
function Process() {
  const t = useT();
  return (
    <section className={s.section} id="process">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('process.eyebrow')}</span>
            <h2 className={s.h2}>{t('process.title')}</h2>
            <p className={s.sectionSub}>{t('process.sub')}</p>
          </div>
        </Reveal>
        <div className={s.steps}>
          {([1, 2, 3] as const).map((n, i) => (
            <Reveal key={n} delay={i * 100}>
              <div className={s.step}>
                <span className={s.stepRoman}>{['I', 'II', 'III'][i]}</span>
                <h3 className={s.stepTitle}>{t(`process.step${n}.title`)}</h3>
                <p className={s.stepDesc}>{t(`process.step${n}.desc`)}</p>
                <div className={s.stepFootnote}>{t(`process.step${n}.foot`)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── AI Flow (animated radial infographic) ─── */
const FLOW_NODES: Array<{ name: string; kind: string; angle: number }> = [
  { kind: 'Source',     name: 'CRM',          angle: -150 },
  { kind: 'Source',     name: 'Email',        angle: -90  },
  { kind: 'Source',     name: 'Web data',     angle: -30  },
  { kind: 'Agent',      name: 'Sales agent',  angle: 30   },
  { kind: 'Automation', name: 'Triage',       angle: 90   },
  { kind: 'Outcome',    name: 'Action taken', angle: 150  },
];
function AIFlow() {
  const t = useT();
  const radius = 32;
  const nodes = FLOW_NODES.map((n) => {
    const rad = (n.angle * Math.PI) / 180;
    return { ...n, x: 50 + radius * Math.cos(rad), y: 50 + radius * Math.sin(rad) };
  });
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('flow.eyebrow')}</span>
            <h2 className={s.h2}>{t('flow.title')}</h2>
            <p className={s.sectionSub}>{t('flow.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className={s.flow}>
            <div className={s.flowInner}>
              <svg className={s.flowSvg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {nodes.map((n, i) => (
                  <line key={`line-${i}`} x1={n.x} y1={n.y} x2={50} y2={50} className={s.flowLine} />
                ))}
                {nodes.map((n, i) => (
                  <circle key={`pkt-${i}`} r="0.75" className={s.flowPacket}>
                    <animate attributeName="cx" from={n.x} to={50} dur="2.6s" begin={`${i * 0.42}s`} repeatCount="indefinite" />
                    <animate attributeName="cy" from={n.y} to={50} dur="2.6s" begin={`${i * 0.42}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur="2.6s" begin={`${i * 0.42}s`} repeatCount="indefinite" />
                  </circle>
                ))}
              </svg>
              <div className={s.flowCore}>
                <span className={s.flowCoreRing} aria-hidden="true" />
                <span className={s.flowCoreRing2} aria-hidden="true" />
                <span className={s.flowCoreLabel}>{t('flow.core.label')}</span>
                <span className={s.flowCoreValue}>{t('flow.core.value')}</span>
                <span className={s.flowCoreSub}>{t('flow.core.sub')}</span>
              </div>
              {nodes.map((n) => (
                <div key={n.name} className={s.flowChip} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                  <span className={s.flowChipKind}>{n.kind}</span>
                  <span className={s.flowChipName}>{n.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Outcomes ─── */
function Outcomes() {
  const t = useT();
  const outcomes = [
    { big: '40 h',  labelKey: 'outcomes.40h.label', meta1: 'Pulse',        meta2: 'Marketing' },
    { big: '85%',   labelKey: 'outcomes.85.label',  meta1: 'Sales agent',  meta2: 'Real estate' },
    { big: '6 wk',  labelKey: 'outcomes.6w.label',  meta1: 'MVP build',    meta2: 'E-commerce' },
    { big: '2×',    labelKey: 'outcomes.2x.label',  meta1: 'QA agent',     meta2: 'Healthcare' },
  ];
  return (
    <section className={s.section} id="outcomes">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('outcomes.sub')}</p>
          </div>
        </Reveal>
        <div className={s.outcomeGrid}>
          {outcomes.map((o, i) => (
            <Reveal key={o.big} delay={i * 100}>
              <div className={s.outcomeCard}>
                <div className={s.outcomeBig}>{o.big}</div>
                <div className={s.outcomeLabel}>{t(o.labelKey)}</div>
                <div className={s.outcomeMeta}><span>{o.meta1}</span><span>{o.meta2}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Capabilities ─── */
function Capabilities() {
  const t = useT();
  const caps = [
    { n: '01 — Agents',           titleKey: 'cap.agents.title',   descKey: 'cap.agents.desc' },
    { n: '02 — Automations',      titleKey: 'cap.auto.title',     descKey: 'cap.auto.desc' },
    { n: '03 — Knowledge',        titleKey: 'cap.rag.title',      descKey: 'cap.rag.desc' },
    { n: '04 — Products',         titleKey: 'cap.products.title', descKey: 'cap.products.desc' },
    { n: '05 — Voice & multimodal', titleKey: 'cap.voice.title',  descKey: 'cap.voice.desc' },
    { n: '06 — Safety & eval',    titleKey: 'cap.safety.title',   descKey: 'cap.safety.desc' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('cap.eyebrow')}</span>
            <h2 className={s.h2}>{t('cap.title')}</h2>
            <p className={s.sectionSub}>{t('cap.sub')}</p>
          </div>
        </Reveal>
        <div className={s.capabilityGrid}>
          {caps.map((c, i) => (
            <Reveal key={c.n} delay={i * 60}>
              <div className={s.capabilityItem}>
                <span className={s.capabilityIcon}>{c.n}</span>
                <h3 className={s.capabilityTitle}>{t(c.titleKey)}</h3>
                <p className={s.capabilityDesc}>{t(c.descKey)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonial ─── */
function Testimonial() {
  const t = useT();
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.testCard}>
            <p className={s.testQuote}>{t('testimonial.quote')}</p>
            <div className={s.testFoot}>
              <div className={s.testAuthor}>
                <span className={s.testAvatar}>JS</span>
                <div>
                  <div className={s.testName}>{t('testimonial.name')}</div>
                  <div className={s.testRole}>{t('testimonial.role')}</div>
                </div>
              </div>
              <div className={s.testResult}>
                {t('testimonial.result')} <strong>{t('testimonial.resultVal')}</strong> {t('testimonial.resultSub')}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Trust strip ─── */
function Trust() {
  const t = useT();
  const logos = ['Vertex Labs', 'Meridian', 'Nova Helicopters', 'Atlas Digital', 'Beacon Growth', 'Prism Analytics', 'Quantum Dental', 'Flux Marketing', 'Helio Studio', 'Northwind Capital', 'Riverbed', 'Loop Operations'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('trust.eyebrow')}</span>
            <h2 className={s.h2}>{t('trust.title')}</h2>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.logoStrip}>
            {logos.map((n) => (<div key={n} className={s.logoCell}>{n}</div>))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Engagement (3 pricing tiers) ─── */
function Engagement() {
  const t = useT();
  return (
    <section className={s.section} id="engagement">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('engage.eyebrow')}</span>
            <h2 className={s.h2}>{t('engage.title')}</h2>
            <p className={s.sectionSub}>{t('engage.sub')}</p>
          </div>
        </Reveal>
        <div className={s.engageGrid}>
          <Reveal delay={0}>
            <div className={s.engageCard}>
              <p className={s.engageName}>{t('engage.discovery.name')}</p>
              <p className={s.engagePrice}>$4,500<small>/ 1 wk</small></p>
              <p className={s.engageDesc}>{t('engage.discovery.desc')}</p>
              <ul className={s.engageList}>
                <li>Operations + data audit</li>
                <li>AI roadmap with ROI estimates</li>
                <li>Working prototype on top use case</li>
                <li>Fixed fee, fixed timeline</li>
              </ul>
              <Link href="/contact" className={`${s.btn} ${s.btnGhost}`} style={{ justifyContent: 'center' }}>
                {t('engage.discovery.cta')}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={`${s.engageCard} ${s.engagePop}`}>
              <span className={s.engagePopBadge}>{t('engage.popular')}</span>
              <p className={s.engageName}>{t('engage.build.name')}</p>
              <p className={s.engagePrice}>$24,000+<small>/ 4–8 wk</small></p>
              <p className={s.engageDesc}>{t('engage.build.desc')}</p>
              <ul className={s.engageList}>
                <li>Up to 2 agents OR 1 MVP</li>
                <li>Production-grade infra</li>
                <li>Weekly demos against real data</li>
                <li>30-day stabilisation included</li>
              </ul>
              <Link href="/contact" className={`${s.btn} ${s.btnPrimary}`} style={{ justifyContent: 'center' }}>
                {t('engage.build.cta')}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className={s.engageCard}>
              <p className={s.engageName}>{t('engage.scale.name')}</p>
              <p className={s.engagePrice}>Custom<small>/ retainer</small></p>
              <p className={s.engageDesc}>{t('engage.scale.desc')}</p>
              <ul className={s.engageList}>
                <li>Dedicated team — eng + design + AI</li>
                <li>Quarterly product roadmap</li>
                <li>SLAs on uptime + accuracy</li>
                <li>Equity-aligned options available</li>
              </ul>
              <Link href="/contact" className={`${s.btn} ${s.btnGhost}`} style={{ justifyContent: 'center' }}>
                {t('engage.scale.cta')}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ─── */
function FinalCTA() {
  const t = useT();
  return (
    <section className={s.cta} id="contact">
      <div className={s.container}>
        <Reveal>
          <h2 className={s.h2}>{t('cta.title')}</h2>
          <p className={s.ctaSub}>{t('cta.sub')}</p>
          <div className={s.ctaButtons}>
            <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
              {t('cta.primary')} <ArrowInCircle />
            </Link>
            <Link href="/landing-new" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
              {t('cta.secondary')}
            </Link>
          </div>
          <p className={s.ctaNote}>{t('common.replyNote')}</p>
        </Reveal>
      </div>
    </section>
  );
}
