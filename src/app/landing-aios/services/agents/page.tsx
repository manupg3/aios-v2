'use client';

/**
 * AI Agents — premium service page.
 *
 * Custom layout (not SubServicePage) with a rich infographic hero,
 * animated agent anatomy diagram, use-case showcase with live
 * progress bars, integrations orbit, KPI counters that animate
 * on scroll-in, deliverables, industries strip, FAQ and CTA.
 *
 * All animations use CSS keyframes + SVG animateMotion (same
 * vocabulary as the rest of the site) — no Remotion: that library
 * renders MP4 videos server-side, not in-browser landing visuals.
 */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Reveal } from '../../_components/Reveal';
import { useT } from '../../_lib/i18n';
import s from '../../landing-aios.module.css';

// Remotion ships ~250KB; load only on this page and only on the
// client so SSR isn't affected.
const AgentPlayer = dynamic(
  () => import('./_remotion/AgentPlayer').then((m) => m.AgentPlayer),
  { ssr: false, loading: () => <div className={s.agentsHeroDiagram} aria-hidden="true" /> },
);

const ArrowInCircle = ({ light = false }: { light?: boolean }) => (
  <span className={s.btnArrowCircle} style={light ? { background: 'rgba(0,0,0,0.08)' } : undefined}>
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  </span>
);

export default function ServicesAgentsPage() {
  const t = useT();
  return (
    <>
      <AgentsHero />
      <AgentsTrust />
      <AgentsContrast />
      <AgentsCapabilities />
      <AgentsAnatomy />
      <AgentsUseCases />
      <AgentsIntegrations />
      <AgentsOutcomes />
      <AgentsDeliverables />
      <AgentsFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('agents.cta.title')}</h2>
            <p className={s.ctaSub}>{t('agents.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('agents.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/landing-aios/services" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('agents.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero: copy on the left, animated diagram on the right ─────── */
function AgentsHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.agentsHero}`}>
      <div className={s.container}>
        <div className={s.agentsHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.agents.kicker')}</div>
              <h1 className={s.agentsHeroTitle}>{t('agents.hero.title')}</h1>
              <p className={s.agentsHeroSub}>{t('agents.hero.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('agents.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#anatomy" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('agents.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.agentsHeroChips}>
                <span className={s.agentsHeroChip}><span className={s.agentsHeroChipDot} />{t('agents.hero.chip1')}</span>
                <span className={s.agentsHeroChip}><span className={s.agentsHeroChipDot} />{t('agents.hero.chip2')}</span>
                <span className={s.agentsHeroChip}><span className={s.agentsHeroChipDot} />{t('agents.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className={s.agentsHeroPlayer}>
              <AgentPlayer />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Trust / logos strip ─────────────────────────────────────────── */
function AgentsTrust() {
  const t = useT();
  const tags = [t('agents.trust.t1'), t('agents.trust.t2'), t('agents.trust.t3'), t('agents.trust.t4'), t('agents.trust.t5')];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('agents.trust.label')}</span>
          <div className={s.agentsTrustTags}>
            {tags.map((tag) => (<span key={tag} className={s.agentsTrustTag}>{tag}</span>))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contrast: chatbot vs agent ──────────────────────────────────── */
function AgentsContrast() {
  const t = useT();
  const left = ['agents.contrast.bad1', 'agents.contrast.bad2', 'agents.contrast.bad3', 'agents.contrast.bad4'];
  const right = ['agents.contrast.good1', 'agents.contrast.good2', 'agents.contrast.good3', 'agents.contrast.good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('agents.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.agentsContrast}>
            <div className={`${s.agentsContrastCol} ${s.agentsContrastBad}`}>
              <div className={s.agentsContrastHead}>
                <span className={s.agentsContrastTag}>{t('agents.contrast.tagBad')}</span>
                <span className={s.agentsContrastBadge} data-kind="bad">{t('agents.contrast.headBad')}</span>
              </div>
              <ul className={s.agentsContrastList}>
                {left.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="6" x2="18" y2="18" /><line x1="6" y1="18" x2="18" y2="6" /></svg>
                    {t(k)}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.agentsContrastCol} ${s.agentsContrastGood}`}>
              <div className={s.agentsContrastHead}>
                <span className={s.agentsContrastTag}>{t('agents.contrast.tagGood')}</span>
                <span className={s.agentsContrastBadge} data-kind="good">{t('agents.contrast.headGood')}</span>
              </div>
              <ul className={s.agentsContrastList}>
                {right.map((k) => (
                  <li key={k}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    {t(k)}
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

/* ─── 4 capability cards ──────────────────────────────────────────── */
function AgentsCapabilities() {
  const t = useT();
  const caps = [
    {
      key: 'read',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h20v12H2z" /><path d="M2 12h20" /><circle cx="7" cy="9" r="1" /><circle cx="7" cy="15" r="1" /></svg>),
    },
    {
      key: 'decide',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>),
    },
    {
      key: 'execute',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>),
    },
    {
      key: 'log',
      icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 10h10M7 14h7" /></svg>),
    },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.caps.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.caps.title')}</h2>
            <p className={s.sectionSub}>{t('agents.caps.sub')}</p>
          </div>
        </Reveal>
        <Reveal>
          <div className={s.agentsCapsGrid}>
            {caps.map((c, i) => (
              <div key={c.key} className={s.agentsCapCard} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className={s.agentsCapIcon}>{c.icon}</span>
                <div className={s.agentsCapStep}>{`0${i + 1}`}</div>
                <h3 className={s.agentsCapTitle}>{t(`agents.caps.${c.key}.title`)}</h3>
                <p className={s.agentsCapDesc}>{t(`agents.caps.${c.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Agent anatomy — "X-ray" of the stack ────────────────────────
 * 5 concentric layers around a central agent core. Each layer hovers
 * to expand a side annotation describing it. Visually reads like an
 * onion / cross-section, not a stacked list. */
function AgentsAnatomy() {
  const t = useT();
  const layers = [
    { key: 'brain',  iconPath: 'M9 3v18M15 3v18M3 9h18M3 15h18',
      // Innermost ring
      r: 60, ringW: 0 },
    { key: 'tools',  iconPath: 'M14.7 6.3a3.5 3.5 0 014.95 4.95L9 21l-6 1 1-6z',
      r: 100, ringW: 40 },
    { key: 'memory', iconPath: 'M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 8v4l3 2',
      r: 140, ringW: 40 },
    { key: 'safety', iconPath: 'M12 2l9 4v6c0 5-3.9 9.4-9 10-5.1-.6-9-5-9-10V6z',
      r: 180, ringW: 40 },
    { key: 'audit',  iconPath: 'M3 4h18v16H3zM7 8h10M7 12h10M7 16h6',
      r: 220, ringW: 40 },
  ];
  const [active, setActive] = useState(0);

  return (
    <section className={s.section} id="anatomy">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.anatomy.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.anatomy.title')}</h2>
            <p className={s.sectionSub}>{t('agents.anatomy.sub')}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={s.agentsXray}>
            {/* Cross-section diagram */}
            <div className={s.agentsXrayDiagram}>
              <svg viewBox="0 0 500 500" className={s.agentsXraySvg} aria-hidden="true">
                <defs>
                  <radialGradient id="xrayCore" cx="0.35" cy="0.30" r="0.8">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="70%" stopColor="#f7f6f1" />
                    <stop offset="100%" stopColor="#ececdf" />
                  </radialGradient>
                </defs>

                {/* concentric rings — drawn outside-in so the inner ones overlay */}
                {layers.slice().reverse().map((l, idx) => {
                  const i = layers.length - 1 - idx;
                  const isActive = active === i;
                  const fillOpacity = i === 0 ? 1 : isActive ? 0.06 : 0.015;
                  return (
                    <g key={l.key} onMouseEnter={() => setActive(i)} style={{ cursor: 'pointer' }}>
                      <circle
                        cx="250" cy="250" r={l.r}
                        fill={i === 0 ? 'url(#xrayCore)' : '#0a0a0a'}
                        fillOpacity={i === 0 ? 1 : fillOpacity}
                        stroke={isActive ? '#0a0a0a' : 'rgba(10,10,10,0.14)'}
                        strokeWidth={isActive ? 1.6 : 1}
                        strokeDasharray={i === 0 ? '' : '2 6'}
                      />
                    </g>
                  );
                })}

                {/* Subtle guide line — black, very slow rotation */}
                <g style={{ transformOrigin: '250px 250px', animation: 'agentsXrayRot 60s linear infinite' }}>
                  <line x1="250" y1="250" x2="470" y2="250" stroke="rgba(10,10,10,0.18)" strokeWidth="1" strokeDasharray="3 8" />
                  <circle cx="470" cy="250" r="3" fill="#0a0a0a" />
                </g>

                {/* Layer labels positioned on each ring at -45deg */}
                {layers.map((l, i) => {
                  if (i === 0) return null;
                  const angle = -Math.PI / 3; // top-right area
                  const ringMid = l.r - l.ringW / 2;
                  const lx = 250 + ringMid * Math.cos(angle);
                  const ly = 250 + ringMid * Math.sin(angle);
                  return (
                    <text key={l.key}
                      x={lx} y={ly}
                      fill="rgba(10,10,10,0.40)"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10"
                      letterSpacing="1.5"
                      textAnchor="middle"
                    >
                      {`0${i + 1}`}
                    </text>
                  );
                })}

                {/* Core label */}
                <text x="250" y="244" textAnchor="middle" fill="#8a8a82" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="2">CORE</text>
                <text x="250" y="270" textAnchor="middle" fill="#0a0a0a" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="600" letterSpacing="-0.5">Agent</text>
              </svg>
            </div>

            {/* Layer selector + active annotation */}
            <div className={s.agentsXrayPanel}>
              <div className={s.agentsXrayList}>
                {layers.map((l, i) => (
                  <button
                    key={l.key}
                    type="button"
                    className={`${s.agentsXrayItem} ${active === i ? s.agentsXrayItemActive : ''}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <span className={s.agentsXrayItemIcon}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d={l.iconPath} />
                      </svg>
                    </span>
                    <span className={s.agentsXrayItemNum}>{`0${i + 1}`}</span>
                    <span className={s.agentsXrayItemName}>{t(`agents.anatomy.${l.key}.title`)}</span>
                  </button>
                ))}
              </div>
              <div className={s.agentsXrayDetail}>
                <div className={s.agentsXrayDetailHead}>
                  <span className={s.agentsXrayDetailNum}>{`0${active + 1}`}</span>
                  <span className={s.agentsXrayDetailName}>{t(`agents.anatomy.${layers[active].key}.title`)}</span>
                </div>
                <p className={s.agentsXrayDetailDesc}>{t(`agents.anatomy.${layers[active].key}.desc`)}</p>
                <div className={s.agentsXrayPills}>
                  <span className={s.agentsXrayPill}>{t('agents.anatomy.aside1')}</span>
                  <span className={s.agentsXrayPill}>{t('agents.anatomy.aside2')}</span>
                  <span className={s.agentsXrayPill}>{t('agents.anatomy.aside3')}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── 4 animated use-case cards with live progress ───────────────── */
function AgentsUseCases() {
  const t = useT();
  const cases = [
    { key: 'sales',   color: '#16a34a' },
    { key: 'support', color: '#2563eb' },
    { key: 'ops',     color: '#d97706' },
    { key: 'internal',color: '#7c3aed' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.usecases.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.usecases.title')}</h2>
            <p className={s.sectionSub}>{t('agents.usecases.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className={s.agentsUseGrid}>
            {cases.map((c, i) => (
              <article key={c.key} className={s.agentsUseCard} style={{ ['--ag-tint' as string]: c.color }}>
                <header className={s.agentsUseHead}>
                  <span className={s.agentsUseTag} style={{ color: c.color, borderColor: c.color, background: `${c.color}14` }}>
                    {t(`agents.usecases.${c.key}.tag`)}
                  </span>
                  <span className={s.agentsUseLive}>
                    <span className={s.agentsUseLiveDot} style={{ background: c.color }} /> LIVE
                  </span>
                </header>
                <h3 className={s.agentsUseTitle}>{t(`agents.usecases.${c.key}.title`)}</h3>
                <p className={s.agentsUseDesc}>{t(`agents.usecases.${c.key}.desc`)}</p>

                <div className={s.agentsUseTasks}>
                  <span className={s.agentsUseTask}>
                    <span className={s.agentsUseTaskName}>{t(`agents.usecases.${c.key}.task1`)}</span>
                    <span className={s.agentsUseBar}><span className={s.agentsUseBarFill} style={{ background: c.color, animationDelay: `${i * 0.4}s` }} /></span>
                  </span>
                  <span className={s.agentsUseTask}>
                    <span className={s.agentsUseTaskName}>{t(`agents.usecases.${c.key}.task2`)}</span>
                    <span className={s.agentsUseBar}><span className={s.agentsUseBarFill} style={{ background: c.color, animationDelay: `${i * 0.4 + 0.2}s` }} /></span>
                  </span>
                </div>

                <footer className={s.agentsUseFoot}>
                  <span><b>{t(`agents.usecases.${c.key}.kpi1Val`)}</b> {t(`agents.usecases.${c.key}.kpi1Lbl`)}</span>
                  <span><b>{t(`agents.usecases.${c.key}.kpi2Val`)}</b> {t(`agents.usecases.${c.key}.kpi2Lbl`)}</span>
                </footer>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Integrations — live "switchboard" event stream ───────────────
 * Three columns:
 *   left  — Sources (events fire from your tools)
 *   mid   — Agent (live timeline of what it's doing right now)
 *   right — Outcomes (where the agent writes back)
 * Cycles a script of fake events to feel alive without external state. */
const INT_SOURCES = [
  { name: 'Gmail',    cat: 'Inbox',   color: '#ea4335' },
  { name: 'Slack',    cat: 'Chat',    color: '#4a154b' },
  { name: 'HubSpot',  cat: 'CRM',     color: '#ff7a59' },
  { name: 'Stripe',   cat: 'Billing', color: '#635bff' },
  { name: 'Zendesk',  cat: 'Tickets', color: '#03363d' },
  { name: 'Calendly', cat: 'Calendar',color: '#006bff' },
];
const INT_OUTCOMES = [
  { name: 'Postgres',   cat: 'Write back', color: '#336791' },
  { name: 'Salesforce', cat: 'CRM',        color: '#00a1e0' },
  { name: 'Notion',     cat: 'Docs',       color: '#0a0a0a' },
  { name: 'Linear',     cat: 'Tasks',      color: '#5e6ad2' },
  { name: 'Sheets',     cat: 'Spreadsheet',color: '#0f9d58' },
  { name: 'Webhook',    cat: 'Custom API', color: '#16a34a' },
];
const INT_EVENTS = [
  { src: 'Gmail',    out: 'HubSpot',    label: 'Inbound lead', verb: 'enriched + scored' },
  { src: 'Stripe',   out: 'Slack',      label: 'Failed payment', verb: 'flagged to ops' },
  { src: 'Zendesk',  out: 'Postgres',   label: 'Ticket #4821', verb: 'tagged + summarised' },
  { src: 'Calendly', out: 'Notion',     label: 'New meeting',   verb: 'briefing drafted' },
  { src: 'Slack',    out: 'Linear',     label: 'Bug report',    verb: 'issue opened' },
  { src: 'HubSpot',  out: 'Salesforce', label: 'Hot lead',      verb: 'synced + assigned' },
];
function AgentsIntegrations() {
  const t = useT();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 1900);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.integrations.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.integrations.title')}</h2>
            <p className={s.sectionSub}>{t('agents.integrations.sub')}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={s.agentsBoard}>
            {/* ── LEFT — sources ─────────────────────────────── */}
            <div className={s.agentsBoardCol}>
              <div className={s.agentsBoardColHead}>
                <span className={s.agentsBoardColLbl}>{t('agents.integrations.col1')}</span>
                <span className={s.agentsBoardColCount}>{INT_SOURCES.length}+</span>
              </div>
              <div className={s.agentsBoardList}>
                {INT_SOURCES.map((tool, i) => {
                  const active = INT_EVENTS[tick % INT_EVENTS.length].src === tool.name;
                  return (
                    <div key={tool.name} className={`${s.agentsBoardCard} ${active ? s.agentsBoardCardActive : ''}`}>
                      <span className={s.agentsBoardLogo} style={{ background: `${tool.color}1f`, color: tool.color }}>
                        {tool.name.charAt(0)}
                      </span>
                      <div className={s.agentsBoardCardBody}>
                        <span className={s.agentsBoardCardName}>{tool.name}</span>
                        <span className={s.agentsBoardCardCat}>{tool.cat}</span>
                      </div>
                      <span className={`${s.agentsBoardCardPing} ${active ? s.agentsBoardCardPingOn : ''}`} aria-hidden="true" />
                      {/* hidden bg color reference to silence eslint */}
                      <span hidden style={{ ['--ag-color' as string]: tool.color }} />
                    </div>
                  );
                })}
              </div>
              <div className={s.agentsBoardMore}>{t('agents.integrations.more')}</div>
            </div>

            {/* ── MID — agent timeline ───────────────────────── */}
            <div className={`${s.agentsBoardCol} ${s.agentsBoardColCenter}`}>
              <div className={s.agentsBoardColHead}>
                <span className={s.agentsBoardColLbl}>{t('agents.integrations.col2')}</span>
                <span className={s.agentsBoardLive}>
                  <span className={s.agentsBoardLiveDot} /> LIVE
                </span>
              </div>
              <div className={s.agentsBoardAgent}>
                <div className={s.agentsBoardAgentCore}>
                  <span className={s.agentsBoardAgentCoreLbl}>AIOS · AGENT</span>
                  <span className={s.agentsBoardAgentCoreState}>running</span>
                </div>
                <ul className={s.agentsBoardLog}>
                  {INT_EVENTS.map((ev, i) => {
                    const isCurrent = i === tick % INT_EVENTS.length;
                    return (
                      <li
                        key={i}
                        className={`${s.agentsBoardLogRow} ${isCurrent ? s.agentsBoardLogRowActive : ''}`}
                      >
                        <span className={s.agentsBoardLogTime}>{String(((tick - (tick % INT_EVENTS.length) + i) % 60) + 1).padStart(2, '0')}s</span>
                        <span className={s.agentsBoardLogEvent}>
                          <b>{ev.src}</b> → {ev.label}
                          <span className={s.agentsBoardLogVerb}>{ev.verb}</span>
                        </span>
                        <span className={s.agentsBoardLogTarget}>{ev.out}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className={`${s.agentsBoardMore} ${s.agentsBoardMoreCenter}`}>{t('agents.integrations.more')}</div>
            </div>

            {/* ── RIGHT — outcomes ──────────────────────────── */}
            <div className={s.agentsBoardCol}>
              <div className={s.agentsBoardColHead}>
                <span className={s.agentsBoardColLbl}>{t('agents.integrations.col3')}</span>
                <span className={s.agentsBoardColCount}>{INT_OUTCOMES.length}+</span>
              </div>
              <div className={s.agentsBoardList}>
                {INT_OUTCOMES.map((tool, i) => {
                  const active = INT_EVENTS[tick % INT_EVENTS.length].out === tool.name;
                  return (
                    <div key={tool.name} className={`${s.agentsBoardCard} ${active ? s.agentsBoardCardActive : ''}`}>
                      <span className={s.agentsBoardLogo} style={{ background: `${tool.color}1f`, color: tool.color }}>
                        {tool.name.charAt(0)}
                      </span>
                      <div className={s.agentsBoardCardBody}>
                        <span className={s.agentsBoardCardName}>{tool.name}</span>
                        <span className={s.agentsBoardCardCat}>{tool.cat}</span>
                      </div>
                      <span className={`${s.agentsBoardCardPing} ${active ? s.agentsBoardCardPingOn : ''}`} aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
              <div className={s.agentsBoardMore}>{t('agents.integrations.more')}</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className={s.agentsBoardNote}>
            <span className={s.agentsBoardNoteIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" /></svg>
            </span>
            {t('agents.integrations.note')}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Outcomes — counters that animate when scrolled into view ───── */
function AgentsOutcomes() {
  const t = useT();
  const outcomes = [
    { val: 92, suffix: '%', label: t('agents.outcomes.k1') },
    { val: 4200, suffix: ' h', label: t('agents.outcomes.k2') },
    { val: 38, suffix: 's', label: t('agents.outcomes.k3') },
    { val: 6, suffix: '×',  label: t('agents.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('agents.outcomes.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.agentsKpiGrid}>
            {outcomes.map((o, i) => (
              <div key={o.label} className={s.agentsKpiCard} style={{ transitionDelay: `${i * 80}ms` }}>
                <Counter to={o.val} suffix={o.suffix} />
                <span className={s.agentsKpiLabel}>{o.label}</span>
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
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / duration);
            // ease-out cubic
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

  const formatted = to >= 1000 ? val.toLocaleString() : String(val);
  return <span ref={ref} className={s.agentsKpiBig}>{formatted}{suffix}</span>;
}

/* ─── Deliverables / what you get ─────────────────────────────────── */
function AgentsDeliverables() {
  const t = useT();
  const items = ['sub.agents.d1', 'sub.agents.d2', 'sub.agents.d3', 'sub.agents.d4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.deliv.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.deliv.title')}</h2>
            <p className={s.sectionSub}>{t('agents.deliv.sub')}</p>
          </div>
        </Reveal>
        <Reveal>
          <ul className={s.agentsDeliv}>
            {items.map((k, i) => (
              <li key={k} className={s.agentsDelivItem} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className={s.agentsDelivNum}>{`0${i + 1}`}</span>
                <span className={s.agentsDelivText}>{t(k)}</span>
                <span className={s.agentsDelivCheck}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────────────── */
function AgentsFAQ() {
  const t = useT();
  const qa = [
    { q: 'agents.faq.q1', a: 'agents.faq.a1' },
    { q: 'agents.faq.q2', a: 'agents.faq.a2' },
    { q: 'agents.faq.q3', a: 'agents.faq.a3' },
    { q: 'agents.faq.q4', a: 'agents.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('agents.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('agents.faq.title')}</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className={s.agentsFaq}>
            {qa.map((p, i) => (
              <details key={p.q} className={s.agentsFaqItem} {...(i === 0 ? { open: true } : {})}>
                <summary className={s.agentsFaqQ}>
                  {t(p.q)}
                  <span className={s.agentsFaqIcon} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                  </span>
                </summary>
                <div className={s.agentsFaqA}>{t(p.a)}</div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
