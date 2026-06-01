'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';

/**
 * Generic page chrome for a single sub-service (one consulting item
 * or one web-dev item). Keeps all 8 sub-pages visually consistent
 * without 8 copies of the same layout file.
 *
 * Each sub-page provides: kicker (mono label), title, sub, a list of
 * 4 deliverables, a list of 4 industries it lands in, and an
 * optional <ReactNode> visual block on the side.
 */
export function SubServicePage({
  kickerKey, titleKey, subKey,
  deliverablesKeys, industriesKeys,
  visual,
}: {
  kickerKey: string;
  titleKey: string;
  subKey: string;
  deliverablesKeys: string[];
  industriesKeys: string[];
  visual?: ReactNode;
}) {
  const t = useT();
  return (
    <>
      <section className={`${s.pageHero} ${s.gridBg}`}>
        <div className={s.container}>
          <div className={s.pageHeroInner}>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t(kickerKey)}</div>
              <h1 className={s.pageHeroTitle}>{t(titleKey)}</h1>
              <p className={s.pageHeroSub}>{t(subKey)}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section style={{ padding: '24px 0 80px' }}>
        <div className={s.container}>
          <Reveal>
            <div className={s.serviceRow}>
              <div>
                <div className={s.serviceRowKicker}>{t('common.deliverables')}</div>
                <h2 className={s.serviceRowTitle}>{t('common.whatYouGet')}</h2>
                <ul className={s.serviceRowBullets}>
                  {deliverablesKeys.map((k) => <li key={k}>{t(k)}</li>)}
                </ul>
              </div>
              <div className={s.serviceRowVisual}>
                {visual ?? <DefaultVisual />}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className={s.serviceRow}>
              <div>
                <div className={s.serviceRowKicker}>{t('common.industriesEyebrow')}</div>
                <h2 className={s.serviceRowTitle}>{t('common.industriesTitle')}</h2>
                <ul className={s.serviceRowBullets}>
                  {industriesKeys.map((k) => <li key={k}>{t(k)}</li>)}
                </ul>
              </div>
              <div className={s.serviceRowVisual}>
                <IndustriesVisual />
              </div>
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
              <Link href="/landing-aios/services" className={`${s.btn} ${s.btnGhost} ${s.btnLg}`}>{t('common.exploreServices')}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* Generic fallback visual when a sub-page doesn't pass one in. */
function DefaultVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} style={{
          height: 10, borderRadius: 6,
          background: 'var(--border)',
          width: `${100 - i * 14}%`,
        }} />
      ))}
    </div>
  );
}

/* A compact "industries served" badge cluster used on every sub-page. */
function IndustriesVisual() {
  const t = useT();
  const items = ['industries.ecom', 'industries.realestate', 'industries.health', 'industries.fintech', 'industries.education', 'industries.ops'];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
      {items.map((k) => (
        <span key={k} style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '8px 14px',
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 999,
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          fontSize: 12,
          color: 'var(--text-2)',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--green)' }} />
          {t(k)}
        </span>
      ))}
    </div>
  );
}
