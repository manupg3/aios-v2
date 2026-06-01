'use client';

import Link from 'next/link';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';

export default function AboutPage() {
  const t = useT();
  const values = ['1', '2', '3', '4'];
  const numbers = ['1', '2', '3', '4'];
  return (
    <>
      <section className={`${s.pageHero} ${s.gridBg}`}>
        <div className={s.container}>
          <div className={s.pageHeroInner}>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('about.page.eyebrow')}</div>
              <h1 className={s.pageHeroTitle}>{t('about.page.title')}</h1>
              <p className={s.pageHeroSub}>{t('about.page.sub')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.section} style={{ borderTop: 'none', paddingTop: 48 }}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>{t('about.mission.title')}</span>
              <h2 className={s.h2}>{t('about.mission.desc')}</h2>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>{t('about.values.title')}</span>
              <h2 className={s.h2}>{t('about.values.title')}</h2>
            </div>
          </Reveal>
          <div className={s.valuesGrid}>
            {values.map((n, i) => (
              <Reveal key={n} delay={i * 80}>
                <div className={s.valueItem}>
                  <h3 className={s.valueTitle}>{t(`about.values.${n}.title`)}</h3>
                  <p className={s.valueDesc}>{t(`about.values.${n}.desc`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>{t('about.numbers.title')}</span>
              <h2 className={s.h2}>{t('about.numbers.title')}</h2>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={s.numbersGrid}>
              {numbers.map((n) => (
                <div key={n} className={s.numberCell}>
                  <div className={s.numberBig}>{t(`about.numbers.${n}.big`)}</div>
                  <div className={s.numberLabel}>{t(`about.numbers.${n}.label`)}</div>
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
