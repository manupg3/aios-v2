'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';
import { catalog } from '@/app/portal-hub/_lib/catalog';
import { RequestPanel, type RequestPanelMode } from './RequestModal';

const freeItem = catalog.find((c) => c.kind === 'free');

type View = 'plans' | RequestPanelMode;

export default function PricingPage() {
  const t = useT();
  const faqs = ['1', '2', '3', '4'];
  const [view, setView] = useState<View>('plans');
  const open = (mode: RequestPanelMode) => {
    setView(mode);
    // Smooth scroll to the panel after the next paint so the swap animation
    // and the scroll feel like one motion.
    requestAnimationFrame(() => {
      document
        .getElementById('plans-zone')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };
  const back = () => {
    setView('plans');
    requestAnimationFrame(() => {
      document.getElementById('plans-zone')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };
  return (
    <>
      <section className={`${s.pageHero} ${s.gridBg}`}>
        <div className={s.container}>
          <div className={s.pageHeroInner}>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('pricing.page.eyebrow')}</div>
              <h1 className={s.pageHeroTitle}>{t('pricing.page.title')}</h1>
              <p className={s.pageHeroSub}>{t('pricing.page.sub')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Empezá sin compromiso — consultoría gratuita */}
      {freeItem && (
        <section className={s.section} style={{ borderTop: 'none', padding: '32px 0 40px' }}>
          <div className={s.container}>
            <Reveal>
              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  padding: '24px 28px',
                  background: 'var(--surface)',
                  display: 'flex',
                  gap: 20,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: 240 }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      padding: '4px 10px',
                      background: 'rgba(76,183,130,0.15)',
                      color: '#3a9269',
                      borderRadius: 999,
                      marginBottom: 10,
                    }}
                  >
                    {t('pricing.free.eyebrow')}
                  </span>
                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 600,
                      margin: '0 0 6px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {freeItem.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: 'var(--text-2)',
                      margin: 0,
                      lineHeight: 1.55,
                    }}
                  >
                    {freeItem.description}
                  </p>
                </div>
                <Link
                  href="/agendar"
                  className={`${s.btn} ${s.btnPrimary}`}
                  style={{ padding: '12px 22px', fontSize: 14 }}
                >
                  {t('pricing.free.cta')}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Plans zone: 3 cards <-> inline request panel */}
      <section id="plans-zone" className={s.section} style={{ paddingTop: 32, scrollMarginTop: 80 }}>
        <div className={s.container}>
          <style>{`
            @keyframes plansFadeIn {
              from { opacity: 0; transform: translateY(8px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          <div
            key={view}
            style={{ animation: 'plansFadeIn 240ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            {view === 'plans' ? (
              <>
                <Reveal>
                  <div className={s.sectionHead} style={{ marginBottom: 40 }}>
                    <span className={s.sectionLabel}>{t('pricing.plans.eyebrow')}</span>
                    <h2 className={s.h2}>{t('pricing.plans.title')}</h2>
                    <p className={s.sectionSub}>{t('pricing.plans.sub')}</p>
                  </div>
                </Reveal>
                <div className={s.engageGrid}>
                <Reveal delay={0}>
                  <div className={s.engageCard}>
                    <p className={s.engageName}>{t('pricing.cards.projects.name')}</p>
                    <p className={s.engagePrice}>
                      {t('pricing.cards.projects.price')}
                      <small>/ {t('pricing.cards.projects.priceSub')}</small>
                    </p>
                    <p className={s.engageDesc}>{t('pricing.cards.projects.desc')}</p>
                    <ul className={s.engageList}>
                      <li>{t('pricing.cards.projects.i1')}</li>
                      <li>{t('pricing.cards.projects.i2')}</li>
                      <li>{t('pricing.cards.projects.i3')}</li>
                      <li>{t('pricing.cards.projects.i4')}</li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => open('project')}
                      className={`${s.btn} ${s.btnGhost}`}
                      style={{ justifyContent: 'center' }}
                    >
                      {t('pricing.cards.projects.cta')}
                    </button>
                  </div>
                </Reveal>

                <Reveal delay={120}>
                  <div className={s.engageCard}>
                    <p className={s.engageName}>{t('pricing.cards.subs.name')}</p>
                    <p className={s.engagePrice}>
                      {t('pricing.cards.subs.price')}
                      <small>/ {t('pricing.cards.subs.priceSub')}</small>
                    </p>
                    <p className={s.engageDesc}>{t('pricing.cards.subs.desc')}</p>
                    <ul className={s.engageList}>
                      <li>{t('pricing.cards.subs.i1')}</li>
                      <li>{t('pricing.cards.subs.i2')}</li>
                      <li>{t('pricing.cards.subs.i3')}</li>
                      <li>{t('pricing.cards.subs.i4')}</li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => open('subscription')}
                      className={`${s.btn} ${s.btnGhost}`}
                      style={{ justifyContent: 'center' }}
                    >
                      {t('pricing.cards.subs.cta')}
                    </button>
                  </div>
                </Reveal>

                <Reveal delay={240}>
                  <div className={s.engageCard}>
                    <p className={s.engageName}>{t('pricing.cards.scale.name')}</p>
                    <p className={s.engagePrice}>
                      {t('pricing.cards.scale.price')}
                      <small>/ {t('pricing.cards.scale.priceSub')}</small>
                    </p>
                    <p className={s.engageDesc}>{t('pricing.cards.scale.desc')}</p>
                    <ul className={s.engageList}>
                      <li>{t('pricing.cards.scale.i1')}</li>
                      <li>{t('pricing.cards.scale.i2')}</li>
                      <li>{t('pricing.cards.scale.i3')}</li>
                      <li>{t('pricing.cards.scale.i4')}</li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => open('scale')}
                      className={`${s.btn} ${s.btnGhost}`}
                      style={{ justifyContent: 'center' }}
                    >
                      {t('pricing.cards.scale.cta')}
                    </button>
                  </div>
                </Reveal>
              </div>
              </>
            ) : (
              <RequestPanel mode={view} onBack={back} />
            )}
          </div>
        </div>
      </section>

      {/* Tabla comparativa */}
      <section className={s.section}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>{t('pricing.compare.eyebrow')}</span>
              <h2 className={s.h2}>{t('pricing.compare.title')}</h2>
              <p className={s.sectionSub}>{t('pricing.compare.sub')}</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className={s.compareWrap}>
              <div className={s.compareScroll}>
                <table className={s.compareTable}>
                  <thead>
                    <tr>
                      <th scope="col">{t('pricing.compare.col.feature')}</th>
                      <th scope="col">{t('pricing.cards.projects.name')}</th>
                      <th scope="col">{t('pricing.cards.subs.name')}</th>
                      <th scope="col">{t('pricing.cards.scale.name')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AreaRow t={t} k="ai_agents" />
                    <AreaRow t={t} k="automations" />
                    <AreaRow t={t} k="ai_apps" />
                    <AreaRow t={t} k="web" />
                    <AreaRow t={t} k="strategy" />
                    <AreaRow t={t} k="training" />
                    <AreaRow t={t} k="support" />
                    <AreaRow t={t} k="quality" />
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>FAQ</span>
              <h2 className={s.h2}>{t('pricing.faq.title')}</h2>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={s.faqList}>
              {faqs.map((n) => (
                <div key={n} className={s.faqItem}>
                  <h3 className={s.faqQuestion}>{t(`pricing.faq.q${n}`)}</h3>
                  <p className={s.faqAnswer}>{t(`pricing.faq.a${n}`)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.cta}>
        <div className={s.container}>
          <Reveal>
            <h2 className={s.h2}>{t('cta.title')}</h2>
            <p className={s.ctaSub}>{t('cta.sub')}</p>
            <div className={s.ctaButtons}>
              <Link href="/agendar" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                {t('cta.primary')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RequestPanel renders inline above when the user picks a plan. */}
    </>
  );
}

function AreaRow({ t, k }: { t: (key: string) => string; k: string }) {
  return (
    <tr>
      <th scope="row">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {t(`pricing.compare.row.${k}.label`)}
          <AreaInfo text={t(`pricing.compare.row.${k}.info`)} />
        </span>
      </th>
      <td>{renderCell(t(`pricing.compare.row.${k}.projects`))}</td>
      <td>{renderCell(t(`pricing.compare.row.${k}.subs`))}</td>
      <td>{renderCell(t(`pricing.compare.row.${k}.scale`))}</td>
    </tr>
  );
}

function AreaInfo({ text }: { text: string }) {
  return (
    <span
      tabIndex={0}
      aria-label={text}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 16,
        height: 16,
        borderRadius: '50%',
        border: '1px solid var(--border)',
        background: '#fff',
        color: 'var(--text-3)',
        fontSize: 10.5,
        fontWeight: 700,
        fontFamily: 'Georgia, serif',
        fontStyle: 'italic',
        cursor: 'help',
        outline: 'none',
      }}
      className={s.areaInfo}
    >
      i
      <span className={s.areaInfoTip} role="tooltip">
        {text}
      </span>
    </span>
  );
}

function renderCell(value: string) {
  if (value === '—' || !value.trim())
    return <span style={{ color: 'var(--text-3)' }}>—</span>;
  // Bullet-separated values render as a stacked list so each offering is
  // legible — e.g. "Asistente IA · Diagnóstico de IA".
  const parts = value.split(' · ').filter(Boolean);
  if (parts.length <= 1) return value;
  return (
    <span
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        textAlign: 'left',
      }}
    >
      {parts.map((p) => (
        <span key={p}>{p}</span>
      ))}
    </span>
  );
}
