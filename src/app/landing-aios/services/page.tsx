'use client';

/**
 * Services page — alternating split rows, one per service. Each
 * row pairs a copy block (kicker + title + desc + bullets) with a
 * dedicated visual (mini infographic reused from the bento). The
 * deep-link hashes (#agents, #automations, …) match the megamenu
 * so clicking a nav item scrolls to the right service row.
 */

import Link from 'next/link';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';

/* Per-row visuals reused from the home bento — kept inline so this
   page stays self-contained without circular imports. */
function AgentsVisual() {
  return (
    <div className={s.visAgents}>
      <svg className={s.visAgentLineSvg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line className={s.visAgentLine} x1="20" y1="22" x2="48" y2="50" />
        <line className={s.visAgentLine} x1="48" y1="50" x2="28" y2="80" />
        <line className={s.visAgentLine} x1="48" y1="50" x2="82" y2="30" />
      </svg>
      <span className={s.visAgentNode}><span className={s.visAgentDot} />Ops agent</span>
      <span className={s.visAgentNode}><span className={s.visAgentDot} />Sales agent</span>
      <span className={s.visAgentNode}><span className={s.visAgentDot} />Support agent</span>
      <span className={s.visAgentNode}><span className={s.visAgentDot} />Internal agent</span>
    </div>
  );
}
function FlowVisual() {
  return (
    <div className={s.visFlow}>
      <div className={s.visFlowStep}>
        <span className={s.visFlowDot}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg>
        </span>
        <span className={s.visFlowLabel}>Trigger</span>
      </div>
      <span className={s.visFlowEdge}><span className={s.visFlowPacket} /></span>
      <div className={s.visFlowStep}>
        <span className={s.visFlowDot}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M9 12l2 2 4-4" /></svg>
        </span>
        <span className={s.visFlowLabel}>AI judge</span>
      </div>
      <span className={s.visFlowEdge}><span className={s.visFlowPacket} /></span>
      <div className={s.visFlowStep}>
        <span className={s.visFlowDot}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4L19 6" /></svg>
        </span>
        <span className={s.visFlowLabel}>Action</span>
      </div>
    </div>
  );
}
function TimelineVisual() {
  return (
    <div className={s.visTimeline} style={{ width: '100%', maxWidth: 320 }}>
      <div className={`${s.visTimelineRow} is-done`} style={{ display: 'flex' }}>
        <span className={s.visTimelineDot} />
        <span className={s.visTimelineWeek}>WK 1</span>
        <span className={s.visTimelineLabel}>Concept + scope</span>
      </div>
      <div className={`${s.visTimelineRow} is-done`} style={{ display: 'flex' }}>
        <span className={s.visTimelineDot} />
        <span className={s.visTimelineWeek}>WK 2</span>
        <span className={s.visTimelineLabel}>Working prototype</span>
      </div>
      <div className={`${s.visTimelineRow} is-pending`} style={{ display: 'flex' }}>
        <span className={s.visTimelineDot} />
        <span className={s.visTimelineWeek}>WK 4</span>
        <span className={s.visTimelineLabel}>MVP shipped</span>
      </div>
      <div className={`${s.visTimelineRow} is-pending`} style={{ display: 'flex' }}>
        <span className={s.visTimelineDot} />
        <span className={s.visTimelineWeek}>WK 8</span>
        <span className={s.visTimelineLabel}>Paying users</span>
      </div>
    </div>
  );
}
function DevicesVisual() {
  return (
    <div className={s.visDevices} style={{ width: '100%', maxWidth: 320, minHeight: 180 }}>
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
  );
}
function PartnerVisual() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14, fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>
      {[
        { label: 'Q1', items: ['Discovery sprint', 'Agent v1 in production'] },
        { label: 'Q2', items: ['Automation pipeline', 'Eval + observability'] },
        { label: 'Q3', items: ['Vertical app MVP', 'Internal RAG'] },
        { label: 'Q4', items: ['Scale + tuning', 'Next-product discovery'] },
      ].map((q) => (
        <div key={q.label} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 12, alignItems: 'start' }}>
          <div style={{ color: 'var(--text-3)', letterSpacing: '0.05em' }}>{q.label}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {q.items.map((it) => (
              <div key={it} style={{ color: 'var(--text)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--green)' }} />
                {it}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  const t = useT();
  const services = [
    { anchor: 'agents',      kicker: 'srv.agents.kicker',  title: 'srv.agents.title',  desc: 'srv.agents.desc',  bullets: ['srv.agents.bullet1','srv.agents.bullet2','srv.agents.bullet3','srv.agents.bullet4'], visual: <AgentsVisual />,    flip: false },
    { anchor: 'automations', kicker: 'srv.auto.kicker',    title: 'srv.auto.title',    desc: 'srv.auto.desc',    bullets: ['srv.auto.bullet1','srv.auto.bullet2','srv.auto.bullet3','srv.auto.bullet4'],         visual: <FlowVisual />,      flip: true  },
    { anchor: 'products',    kicker: 'srv.prod.kicker',    title: 'srv.prod.title',    desc: 'srv.prod.desc',    bullets: ['srv.prod.bullet1','srv.prod.bullet2','srv.prod.bullet3','srv.prod.bullet4'],         visual: <TimelineVisual />,  flip: false },
    { anchor: 'web',         kicker: 'srv.web.kicker',     title: 'srv.web.title',     desc: 'srv.web.desc',     bullets: ['srv.web.bullet1','srv.web.bullet2','srv.web.bullet3','srv.web.bullet4'],             visual: <DevicesVisual />,   flip: true  },
    { anchor: 'partnership', kicker: 'srv.partner.kicker', title: 'srv.partner.title', desc: 'srv.partner.desc', bullets: ['srv.partner.bullet1','srv.partner.bullet2','srv.partner.bullet3','srv.partner.bullet4'], visual: <PartnerVisual />, flip: false },
  ];
  return (
    <>
      <section className={`${s.pageHero} ${s.gridBg}`}>
        <div className={s.container}>
          <div className={s.pageHeroInner}>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('services.page.eyebrow')}</div>
              <h1 className={s.pageHeroTitle}>{t('services.page.title')}</h1>
              <p className={s.pageHeroSub}>{t('services.page.sub')}</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section style={{ padding: '24px 0 80px' }}>
        <div className={s.container}>
          {services.map((srv) => (
            <Reveal key={srv.anchor}>
              <div id={srv.anchor} className={`${s.serviceRow} ${srv.flip ? 'flip' : ''}`}>
                <div>
                  <div className={s.serviceRowKicker}>{t(srv.kicker)}</div>
                  <h2 className={s.serviceRowTitle}>{t(srv.title)}</h2>
                  <p className={s.serviceRowDesc}>{t(srv.desc)}</p>
                  <ul className={s.serviceRowBullets}>
                    {srv.bullets.map((b) => <li key={b}>{t(b)}</li>)}
                  </ul>
                </div>
                <div className={s.serviceRowVisual}>{srv.visual}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('cta.title')}</h2>
            <p className={s.ctaSub}>{t('cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>{t('cta.primary')}</Link>
              <Link href="/landing-aios/pricing" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>{t('common.seePricing')}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
