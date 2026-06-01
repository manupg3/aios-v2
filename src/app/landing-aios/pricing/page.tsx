'use client';

import Link from 'next/link';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';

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

      <section className={s.section} style={{ borderTop: 'none', paddingTop: 48 }}>
        <div className={s.container}>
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
                <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnGhost}`} style={{ justifyContent: 'center' }}>{t('engage.discovery.cta')}</Link>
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
                <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary}`} style={{ justifyContent: 'center' }}>{t('engage.build.cta')}</Link>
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
                <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnGhost}`} style={{ justifyContent: 'center' }}>{t('engage.scale.cta')}</Link>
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
              <Link href="/landing-aios/contact" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>{t('cta.primary')}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
