'use client';

/**
 * Automations — premium service page.
 *
 * Custom layout (not SubServicePage) built around the pipeline
 * metaphor: trigger → context → AI → action → audit. Hero shows a
 * live pipeline with tokens flowing through five stages; the rest of
 * the page reinforces that frame with contrast against RPA, an
 * anatomy walkthrough, use-cases with live progress bars, a weekly
 * throughput heatmap, KPI counters, deliverables, FAQ and CTA.
 *
 * All animations are pure CSS keyframes + SVG (no Remotion) so the
 * page stays light.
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

export default function ServicesAutomationsPage() {
  const t = useT();
  return (
    <>
      <AutoHero />
      <AutoTrust />
      <AutoContrast />
      <AutoPipeline />
      <AutoUseCases />
      <AutoWorkflow />
      <AutoOutcomes />
      <AutoDeliverables />
      <AutoFAQ />
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('automations.cta.title')}</h2>
            <p className={s.ctaSub}>{t('automations.cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('automations.cta.primary')} <ArrowInCircle />
              </Link>
              <Link href="/landing-aios/services" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                {t('automations.cta.secondary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────
 * Left: copy + chips.
 * Right: animated pipeline panel with five stages and four flowing
 * tokens (CSS offset-path on an SVG path). Active stage highlights
 * with a delay aligned to token positions.
 */
function AutoHero() {
  const t = useT();
  return (
    <section className={`${s.pageHero} ${s.gridBg} ${s.autoHero}`}>
      <div className={s.container}>
        <div className={s.autoHeroGrid}>
          <div>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('sub.automations.kicker')}</div>
              <h1 className={s.autoHeroTitle}>{t('automations.hero.title')}</h1>
              <p className={s.autoHeroSub}>{t('automations.hero.sub')}</p>
              <div className={s.heroCtas}>
                <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                  {t('automations.cta.primary')} <ArrowInCircle />
                </Link>
                <Link href="#pipeline" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>
                  {t('automations.hero.howItWorks')}
                </Link>
              </div>
              <div className={s.autoHeroChips}>
                <span className={s.autoHeroChip}><span className={s.autoHeroChipDot} />{t('automations.hero.chip1')}</span>
                <span className={s.autoHeroChip}><span className={s.autoHeroChipDot} />{t('automations.hero.chip2')}</span>
                <span className={s.autoHeroChip}><span className={s.autoHeroChipDot} />{t('automations.hero.chip3')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <AutoHeroPanel />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Hero panel: live pipeline ─────────────────────────────────── */
function AutoHeroPanel() {
  const t = useT();
  const stages = [
    { key: 's1', icon: 'M5 12h14M13 6l6 6-6 6' },
    { key: 's2', icon: 'M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 8v4l3 2' },
    { key: 's3', icon: 'M9 3v18M15 3v18M3 9h18M3 15h18' },
    { key: 's4', icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z' },
    { key: 's5', icon: 'M3 4h18v16H3zM7 8h10M7 12h10M7 16h6' },
  ];
  const captions = [
    'Webhook · /lead',
    'CRM · history',
    'reasoning…',
    'POST /tickets',
    'trace #4128',
  ];

  // Animated counters
  const [runs, setRuns] = useState(1247);
  useEffect(() => {
    const id = setInterval(() => setRuns((r) => r + 1), 1100);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={s.autoHeroPanel}>
      {/* Top bar */}
      <div className={s.autoHeroPanelHead}>
        <div className={s.autoHeroPanelHeadL}>
          <span className={s.autoHeroPanelLogo}>A</span>
          <span className={s.autoHeroPanelTitle}>
            AUTOMATION RUNTIME
            <span className={s.autoHeroPanelVer}>· v1.0</span>
          </span>
        </div>
        <div className={s.autoHeroPanelStat}>
          <span className={s.autoHeroPanelStatLbl}>{t('automations.hero.runsLabel')}</span>
          <span className={s.autoHeroPanelStatVal}>{runs.toLocaleString()}</span>
        </div>
      </div>

      {/* Pipeline */}
      <div className={s.autoPipeViz}>
        <svg viewBox="0 0 70 277" className={s.autoPipeSvg} aria-hidden="true">
          {/* main vertical rail in the left gutter */}
          <line x1="35" y1="25" x2="35" y2="253" stroke="#d6d3c7" strokeWidth="1.4" strokeDasharray="3 5" />
          <line x1="35" y1="25" x2="35" y2="253" stroke="#0a0a0a" strokeWidth="1.4" strokeOpacity="0.18" />

          {/* node markers — aligned to row centers (49px row + 8px gap) */}
          {[25, 82, 139, 196, 253].map((y) => (
            <g key={y}>
              <circle cx="35" cy={y} r="5" fill="#f5f4ef" stroke="#0a0a0a" strokeWidth="1.2" />
              <circle cx="35" cy={y} r="2" fill="#0a0a0a" />
            </g>
          ))}

          {/* flowing tokens — 4 phases */}
          <g>
            {[0, 1, 2, 3].map((i) => (
              <circle
                key={i}
                r="4.5"
                cx="0" cy="0"
                fill={i === 1 ? '#d97706' : '#16a34a'}
                filter="drop-shadow(0 1px 2px rgba(0,0,0,0.18))"
              >
                <animateMotion
                  dur="6s"
                  repeatCount="indefinite"
                  begin={`${-i * 1.5}s`}
                  path="M 35 25 L 35 253"
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.06;0.94;1"
                  dur="6s"
                  repeatCount="indefinite"
                  begin={`${-i * 1.5}s`}
                />
              </circle>
            ))}
          </g>
        </svg>

        {/* Stage rows */}
        <ul className={s.autoPipeRows}>
          {stages.map((stg, i) => (
            <li key={stg.key} className={s.autoPipeRow} style={{ animationDelay: `${i * 1.2}s` }}>
              <span className={s.autoPipeRowIcon}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={stg.icon} />
                </svg>
              </span>
              <div className={s.autoPipeRowBody}>
                <span className={s.autoPipeRowName}>{t(`automations.hero.stage${i + 1}`)}</span>
                <span className={s.autoPipeRowCap}>{captions[i]}</span>
              </div>
              <span className={s.autoPipeRowBadge}>0{i + 1}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom result strip */}
      <div className={s.autoHeroPanelFoot}>
        <span className={s.autoHeroPanelFootItem}>
          <span className={s.autoHeroPanelFootDot} data-kind="ok" />
          <b>92%</b> {t('automations.hero.okLabel')}
        </span>
        <span className={s.autoHeroPanelFootItem}>
          <span className={s.autoHeroPanelFootDot} data-kind="esc" />
          <b>8%</b> {t('automations.hero.escLabel')}
        </span>
        <span className={s.autoHeroPanelFootSpark}>
          {[12, 18, 9, 22, 16, 28, 14, 24, 19, 26, 21, 30].map((h, i) => (
            <span key={i} className={s.autoHeroPanelFootBar} style={{ height: `${h}px`, animationDelay: `${i * 60}ms` }} />
          ))}
        </span>
      </div>
    </div>
  );
}

/* ─── Trust strip ─────────────────────────────────────────────────── */
function AutoTrust() {
  const t = useT();
  const tags = [
    t('automations.trust.t1'),
    t('automations.trust.t2'),
    t('automations.trust.t3'),
    t('automations.trust.t4'),
    t('automations.trust.t5'),
  ];
  return (
    <section className={s.agentsTrust}>
      <div className={s.container}>
        <div className={s.agentsTrustInner}>
          <span className={s.agentsTrustLabel}>{t('automations.trust.label')}</span>
          <div className={s.agentsTrustTags}>
            {tags.map((tag) => (<span key={tag} className={s.agentsTrustTag}>{tag}</span>))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contrast: RPA vs AI automations ─────────────────────────────── */
function AutoContrast() {
  const t = useT();
  const left = ['automations.contrast.bad1', 'automations.contrast.bad2', 'automations.contrast.bad3', 'automations.contrast.bad4'];
  const right = ['automations.contrast.good1', 'automations.contrast.good2', 'automations.contrast.good3', 'automations.contrast.good4'];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.contrast.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.contrast.title')}</h2>
            <p className={s.sectionSub}>{t('automations.contrast.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className={s.agentsContrast}>
            <div className={`${s.agentsContrastCol} ${s.agentsContrastBad}`}>
              <div className={s.agentsContrastHead}>
                <span className={s.agentsContrastTag}>{t('automations.contrast.tagBad')}</span>
                <span className={s.agentsContrastBadge} data-kind="bad">{t('automations.contrast.headBad')}</span>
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
                <span className={s.agentsContrastTag}>{t('automations.contrast.tagGood')}</span>
                <span className={s.agentsContrastBadge} data-kind="good">{t('automations.contrast.headGood')}</span>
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

/* ─── Pipeline: 5-stage walkthrough ───────────────────────────────── */
function AutoPipeline() {
  const t = useT();
  const stages = [
    { key: 's1', icon: 'M5 12h14M13 6l6 6-6 6' },
    { key: 's2', icon: 'M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 8v4l3 2' },
    { key: 's3', icon: 'M9 3v18M15 3v18M3 9h18M3 15h18' },
    { key: 's4', icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z' },
    { key: 's5', icon: 'M3 4h18v16H3zM7 8h10M7 12h10M7 16h6' },
  ];
  return (
    <section className={s.section} id="pipeline">
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.pipeline.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.pipeline.title')}</h2>
            <p className={s.sectionSub}>{t('automations.pipeline.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ol className={s.autoStages}>
            {stages.map((stg, i) => (
              <li key={stg.key} className={s.autoStageItem} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className={s.autoStageNum}>0{i + 1}</div>
                <span className={s.autoStageIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={stg.icon} />
                  </svg>
                </span>
                <div className={s.autoStageBody}>
                  <div className={s.autoStageTag}>{t(`automations.pipeline.${stg.key}.tag`)}</div>
                  <h3 className={s.autoStageTitle}>{t(`automations.pipeline.${stg.key}.title`)}</h3>
                  <p className={s.autoStageDesc}>{t(`automations.pipeline.${stg.key}.desc`)}</p>
                </div>
                {i < stages.length - 1 && <span className={s.autoStageConnector} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Use cases — 4 cards with live progress ──────────────────────── */
function AutoUseCases() {
  const t = useT();
  const cases = [
    { key: 'fin',      color: '#16a34a' },
    { key: 'ops',      color: '#2563eb' },
    { key: 'mkt',      color: '#d97706' },
    { key: 'internal', color: '#7c3aed' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.usecases.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.usecases.title')}</h2>
            <p className={s.sectionSub}>{t('automations.usecases.sub')}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className={s.agentsUseGrid}>
            {cases.map((c, i) => (
              <article key={c.key} className={s.agentsUseCard} style={{ ['--ag-tint' as string]: c.color }}>
                <header className={s.agentsUseHead}>
                  <span className={s.agentsUseTag} style={{ color: c.color, borderColor: c.color, background: `${c.color}14` }}>
                    {t(`automations.usecases.${c.key}.tag`)}
                  </span>
                  <span className={s.agentsUseLive}>
                    <span className={s.agentsUseLiveDot} style={{ background: c.color }} /> LIVE
                  </span>
                </header>
                <h3 className={s.agentsUseTitle}>{t(`automations.usecases.${c.key}.title`)}</h3>
                <p className={s.agentsUseDesc}>{t(`automations.usecases.${c.key}.desc`)}</p>

                <div className={s.agentsUseTasks}>
                  <span className={s.agentsUseTask}>
                    <span className={s.agentsUseTaskName}>{t(`automations.usecases.${c.key}.task1`)}</span>
                    <span className={s.agentsUseBar}><span className={s.agentsUseBarFill} style={{ background: c.color, animationDelay: `${i * 0.4}s` }} /></span>
                  </span>
                  <span className={s.agentsUseTask}>
                    <span className={s.agentsUseTaskName}>{t(`automations.usecases.${c.key}.task2`)}</span>
                    <span className={s.agentsUseBar}><span className={s.agentsUseBarFill} style={{ background: c.color, animationDelay: `${i * 0.4 + 0.2}s` }} /></span>
                  </span>
                </div>

                <footer className={s.agentsUseFoot}>
                  <span><b>{t(`automations.usecases.${c.key}.kpi1Val`)}</b> {t(`automations.usecases.${c.key}.kpi1Lbl`)}</span>
                  <span><b>{t(`automations.usecases.${c.key}.kpi2Val`)}</b> {t(`automations.usecases.${c.key}.kpi2Lbl`)}</span>
                </footer>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Workflow — general "how an AI workflow works" flowchart ──────
 * Branching SVG diagram showing the essence of an AI workflow:
 *   Trigger → Context → AI ─┬→ Action → Audit
 *                            ├→ Escalate to human
 *                            └↺ Loop back for more context
 *
 * Tokens flow along the main path (animateMotion). One token branches
 * off to escalation every loop, one travels the retry loop, the rest
 * go straight through. Pure SVG, no colour overload — only a green
 * accent on the "auto" outcome to emphasise the typical happy path.
 */
function AutoWorkflow() {
  const t = useT();

  // Node positions inside a 1000 × 360 viewBox
  const N = {
    trigger:  { x: 110, y: 180 },
    context:  { x: 290, y: 180 },
    ai:       { x: 480, y: 180 },
    action:   { x: 700, y: 180 },
    audit:    { x: 890, y: 180 },
    escalate: { x: 700, y:  60 },
  };

  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.workflow.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.workflow.title')}</h2>
            <p className={s.sectionSub}>{t('automations.workflow.sub')}</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className={s.autoFlow}>
            <header className={s.autoFlowHead}>
              <span className={s.autoFlowTag}>{t('automations.workflow.tag')}</span>
              <span className={s.autoFlowLegend}>
                <span><span className={s.autoFlowDot} data-kind="run" /> token</span>
                <span><span className={s.autoFlowDot} data-kind="dec" /> decisión</span>
              </span>
            </header>

            <div className={s.autoFlowViz}>
              <svg viewBox="0 0 1000 360" className={s.autoFlowSvg} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <defs>
                  {/* arrow head */}
                  <marker id="autoFlowArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 Z" fill="#0a0a0a" />
                  </marker>
                </defs>

                {/* === Edges (drawn first, behind nodes) === */}
                {/* trigger → context */}
                <line x1={N.trigger.x + 60}  y1={N.trigger.y} x2={N.context.x - 60} y2={N.context.y} stroke="#0a0a0a" strokeWidth="1.2" markerEnd="url(#autoFlowArrow)" />
                {/* context → AI */}
                <line x1={N.context.x + 60}  y1={N.context.y} x2={N.ai.x - 50}      y2={N.ai.y}      stroke="#0a0a0a" strokeWidth="1.2" markerEnd="url(#autoFlowArrow)" />
                {/* AI → action (main happy path, accented) */}
                <path d={`M ${N.ai.x + 50} ${N.ai.y} L ${N.action.x - 56} ${N.action.y}`} stroke="#16a34a" strokeWidth="1.6" fill="none" markerEnd="url(#autoFlowArrow)" />
                {/* action → audit */}
                <line x1={N.action.x + 56} y1={N.action.y} x2={N.audit.x - 56} y2={N.audit.y} stroke="#0a0a0a" strokeWidth="1.2" markerEnd="url(#autoFlowArrow)" />
                {/* AI → escalate (top branch, dashed) */}
                <path
                  d={`M ${N.ai.x} ${N.ai.y - 50} C ${N.ai.x} ${N.escalate.y + 40}, ${N.escalate.x - 80} ${N.escalate.y}, ${N.escalate.x - 70} ${N.escalate.y}`}
                  stroke="#0a0a0a" strokeWidth="1.2" fill="none" strokeDasharray="4 5"
                  markerEnd="url(#autoFlowArrow)"
                />
                {/* AI → loop back to context (retry branch, dashed) */}
                <path
                  d={`M ${N.ai.x} ${N.ai.y + 50} C ${N.ai.x} ${N.ai.y + 130}, ${N.context.x} ${N.ai.y + 130}, ${N.context.x} ${N.context.y + 38}`}
                  stroke="#0a0a0a" strokeWidth="1.2" fill="none" strokeDasharray="4 5"
                  markerEnd="url(#autoFlowArrow)"
                />

                {/* Edge labels */}
                <g fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#8a8a82" letterSpacing="0.06em">
                  <text x={(N.ai.x + N.action.x) / 2} y={N.ai.y - 12} textAnchor="middle" fill="#16a34a">
                    {t('automations.workflow.outA')}
                  </text>
                  <text x={(N.ai.x + N.action.x) / 2} y={N.ai.y + 18} textAnchor="middle">
                    {t('automations.workflow.outASubLbl')}
                  </text>
                  <text x={N.ai.x + 92} y={N.escalate.y - 8} textAnchor="middle">
                    {t('automations.workflow.outB')}
                  </text>
                  <text x={N.ai.x + 92} y={N.escalate.y + 8} textAnchor="middle" fontSize="9.5">
                    {t('automations.workflow.outBSubLbl')}
                  </text>
                  <text x={N.ai.x - 100} y={N.ai.y + 116} textAnchor="middle">
                    ↺ {t('automations.workflow.outC')}
                  </text>
                  <text x={N.ai.x - 100} y={N.ai.y + 132} textAnchor="middle" fontSize="9.5">
                    {t('automations.workflow.outCSubLbl')}
                  </text>
                </g>

                {/* === Flowing tokens (animateMotion) === */}
                {/* Token A: full main path, repeat 3 times in the loop offset */}
                {[0, 1, 2].map((i) => (
                  <circle key={`a-${i}`} r="5" fill="#0a0a0a">
                    <animateMotion
                      dur="9s"
                      repeatCount="indefinite"
                      begin={`${-i * 3}s`}
                      path={`M ${N.trigger.x + 60} ${N.trigger.y} L ${N.context.x - 60} ${N.context.y} L ${N.context.x + 60} ${N.context.y} L ${N.ai.x - 50} ${N.ai.y} L ${N.ai.x + 50} ${N.ai.y} L ${N.action.x - 56} ${N.action.y} L ${N.action.x + 56} ${N.action.y} L ${N.audit.x - 56} ${N.audit.y}`}
                    />
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      keyTimes="0;0.05;0.95;1"
                      dur="9s"
                      repeatCount="indefinite"
                      begin={`${-i * 3}s`}
                    />
                  </circle>
                ))}
                {/* Token B: escalate branch */}
                <circle r="5" fill="#0a0a0a">
                  <animateMotion
                    dur="9s"
                    repeatCount="indefinite"
                    begin="-1.5s"
                    path={`M ${N.trigger.x + 60} ${N.trigger.y} L ${N.context.x - 60} ${N.context.y} L ${N.context.x + 60} ${N.context.y} L ${N.ai.x - 50} ${N.ai.y} M ${N.ai.x} ${N.ai.y - 50} C ${N.ai.x} ${N.escalate.y + 40}, ${N.escalate.x - 80} ${N.escalate.y}, ${N.escalate.x - 70} ${N.escalate.y}`}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.05;0.95;1"
                    dur="9s"
                    repeatCount="indefinite"
                    begin="-1.5s"
                  />
                </circle>
                {/* Token C: retry loop */}
                <circle r="5" fill="#0a0a0a">
                  <animateMotion
                    dur="9s"
                    repeatCount="indefinite"
                    begin="-7s"
                    path={`M ${N.ai.x} ${N.ai.y + 50} C ${N.ai.x} ${N.ai.y + 130}, ${N.context.x} ${N.ai.y + 130}, ${N.context.x} ${N.context.y + 38}`}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.1;0.9;1"
                    dur="9s"
                    repeatCount="indefinite"
                    begin="-7s"
                  />
                </circle>

                {/* === Nodes (drawn last, on top) === */}
                <FlowNode x={N.trigger.x}  y={N.trigger.y}  title={t('automations.workflow.n1')} sub={t('automations.workflow.n1Sub')} />
                <FlowNode x={N.context.x}  y={N.context.y}  title={t('automations.workflow.n2')} sub={t('automations.workflow.n2Sub')} />
                <FlowNodeDiamond x={N.ai.x} y={N.ai.y}      title={t('automations.workflow.n3')} sub={t('automations.workflow.n3Sub')} />
                <FlowNode x={N.action.x}   y={N.action.y}   title={t('automations.workflow.n4')} sub={t('automations.workflow.n4Sub')} />
                <FlowNode x={N.audit.x}    y={N.audit.y}    title={t('automations.workflow.n5')} sub={t('automations.workflow.n5Sub')} />
                <FlowNode x={N.escalate.x} y={N.escalate.y} title={t('automations.workflow.outB')} sub={t('automations.workflow.outBSubLbl')} muted />
              </svg>
            </div>

            <footer className={s.autoFlowFoot}>
              <span className={s.autoFlowFootTitle}>{t('automations.workflow.captionTitle')}</span>
              <span className={s.autoFlowFootDesc}>{t('automations.workflow.caption')}</span>
            </footer>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FlowNode({ x, y, title, sub, muted = false }: { x: number; y: number; title: string; sub: string; muted?: boolean }) {
  const w = 112;
  const h = 56;
  return (
    <g>
      <rect
        x={x - w / 2} y={y - h / 2}
        width={w} height={h}
        rx="10"
        fill="#ffffff"
        stroke="#0a0a0a"
        strokeWidth="1.2"
        strokeOpacity={muted ? 0.35 : 1}
      />
      <text x={x} y={y - 4} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#0a0a0a" fillOpacity={muted ? 0.6 : 1}>{title}</text>
      <text x={x} y={y + 14} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#8a8a82">{sub}</text>
    </g>
  );
}

function FlowNodeDiamond({ x, y, title, sub }: { x: number; y: number; title: string; sub: string }) {
  const r = 60;
  return (
    <g>
      <polygon
        points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`}
        fill="#0a0a0a"
        stroke="#0a0a0a"
        strokeWidth="1.2"
      />
      <text x={x} y={y - 4} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#f5f4ef">{title}</text>
      <text x={x} y={y + 14} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(245,244,239,0.6)">{sub}</text>
    </g>
  );
}

/* ─── Outcomes / KPI counters ─────────────────────────────────────── */
function AutoOutcomes() {
  const t = useT();
  const outcomes = [
    { val: 89, suffix: '%',  label: t('automations.outcomes.k1') },
    { val: 1840, suffix: ' h', label: t('automations.outcomes.k2') },
    { val: 9, suffix: 's',   label: t('automations.outcomes.k3') },
    { val: 12, suffix: '×',  label: t('automations.outcomes.k4') },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.outcomes.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.outcomes.title')}</h2>
            <p className={s.sectionSub}>{t('automations.outcomes.sub')}</p>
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

/* ─── Deliverables ───────────────────────────────────────────────── */
function AutoDeliverables() {
  const t = useT();
  const items = [
    'automations.deliv.d1',
    'automations.deliv.d2',
    'automations.deliv.d3',
    'automations.deliv.d4',
    'automations.deliv.d5',
    'automations.deliv.d6',
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.deliv.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.deliv.title')}</h2>
            <p className={s.sectionSub}>{t('automations.deliv.sub')}</p>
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

/* ─── FAQ ────────────────────────────────────────────────────────── */
function AutoFAQ() {
  const t = useT();
  const qa = [
    { q: 'automations.faq.q1', a: 'automations.faq.a1' },
    { q: 'automations.faq.q2', a: 'automations.faq.a2' },
    { q: 'automations.faq.q3', a: 'automations.faq.a3' },
    { q: 'automations.faq.q4', a: 'automations.faq.a4' },
  ];
  return (
    <section className={s.section}>
      <div className={s.container}>
        <Reveal>
          <div className={s.sectionHead}>
            <span className={s.sectionLabel}>{t('automations.faq.eyebrow')}</span>
            <h2 className={s.h2}>{t('automations.faq.title')}</h2>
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
