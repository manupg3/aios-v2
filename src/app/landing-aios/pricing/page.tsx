'use client';

import Link from 'next/link';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';
import { catalog } from '@/app/portal-hub/_lib/catalog';

const freeItem = catalog.find((c) => c.kind === 'free');

export default function PricingPage() {
  const t = useT();
  const faqs = ['1', '2', '3', '4'];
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
        <section className={s.section} style={{ borderTop: 'none', paddingTop: 48 }}>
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

      {/* 3 cards: Proyectos / Suscripciones / Escala */}
      <section className={s.section} style={{ paddingTop: 32 }}>
        <div className={s.container}>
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
                <Link
                  href="/agendar"
                  className={`${s.btn} ${s.btnGhost}`}
                  style={{ justifyContent: 'center' }}
                >
                  {t('pricing.cards.projects.cta')}
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className={`${s.engageCard} ${s.engagePop}`}>
                <span className={s.engagePopBadge}>{t('engage.popular')}</span>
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
                <Link
                  href="/agendar"
                  className={`${s.btn} ${s.btnPrimary}`}
                  style={{ justifyContent: 'center' }}
                >
                  {t('pricing.cards.subs.cta')}
                </Link>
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
                <Link
                  href="/contact"
                  className={`${s.btn} ${s.btnGhost}`}
                  style={{ justifyContent: 'center' }}
                >
                  {t('pricing.cards.scale.cta')}
                </Link>
              </div>
            </Reveal>
          </div>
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
    </>
  );
}
