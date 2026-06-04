'use client';

import Link from 'next/link';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';
import { catalog, type CatalogItem } from '@/app/portal-hub/_lib/catalog';

const fmtMoney = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const projects = catalog.filter((c) => c.kind === 'project');
const subscriptions = catalog.filter((c) => c.kind === 'subscription');
const freeItem = catalog.find((c) => c.kind === 'free');

// Subscription that anchors the popular slot on the page — the rest of the
// pricing copy positions Mantenimiento de IA as the most contracted retainer.
const POPULAR_SUBSCRIPTION = 'ai_ops';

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
              <FreeConsultationCard item={freeItem} t={t} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Proyectos a medida */}
      <section className={s.section}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>{t('pricing.projects.eyebrow')}</span>
              <h2 className={s.h2}>{t('pricing.projects.title')}</h2>
              <p className={s.sectionSub}>{t('pricing.projects.sub')}</p>
            </div>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 16,
              marginTop: 32,
            }}
          >
            {projects.map((p, i) => (
              <Reveal key={p.unit} delay={(i % 4) * 80}>
                <ProjectCard item={p} t={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Suscripciones mensuales */}
      <section className={s.section}>
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHead}>
              <span className={s.sectionLabel}>{t('pricing.subs.eyebrow')}</span>
              <h2 className={s.h2}>{t('pricing.subs.title')}</h2>
              <p className={s.sectionSub}>{t('pricing.subs.sub')}</p>
            </div>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
              marginTop: 32,
            }}
          >
            {subscriptions.map((sub, i) => (
              <Reveal key={sub.unit} delay={(i % 3) * 90}>
                <SubscriptionCard
                  item={sub}
                  popular={sub.unit === POPULAR_SUBSCRIPTION}
                  popularLabel={t('engage.popular')}
                  ctaLabel={t('pricing.subs.cta')}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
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

function FreeConsultationCard({
  item,
  t,
}: {
  item: CatalogItem;
  t: (k: string) => string;
}) {
  return (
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
          {item.title}
        </h3>
        <p style={{ fontSize: 14, color: 'var(--text-2)', margin: 0, lineHeight: 1.55 }}>
          {item.description}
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
  );
}

function ProjectCard({
  item,
  t,
}: {
  item: CatalogItem;
  t: (k: string) => string;
}) {
  return (
    <div
      className={s.engageCard}
      style={{
        padding: '22px 22px',
        gap: 10,
      }}
    >
      <span className={s.engageName} style={{ fontSize: 12 }}>
        {(item.timeline ?? '').toUpperCase()}
      </span>
      <h3 style={{ fontSize: 17, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>
        {item.title}
      </h3>
      <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: 0, lineHeight: 1.55 }}>
        {item.description}
      </p>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 4,
          marginTop: 4,
        }}
      >
        {item.deliverables.slice(0, 4).map((d) => (
          <span
            key={d}
            style={{
              fontSize: 10.5,
              padding: '2px 8px',
              background: 'var(--surface-2, #f5f5f3)',
              borderRadius: 999,
              color: 'var(--text-3)',
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}
          >
            {d}
          </span>
        ))}
      </div>
      <div
        style={{
          marginTop: 'auto',
          paddingTop: 14,
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: 'var(--text)',
            letterSpacing: '-0.01em',
          }}
        >
          {t('pricing.projects.budget')}
        </span>
        <Link
          href="/agendar"
          className={`${s.btn} ${s.btnGhost}`}
          style={{ padding: '8px 14px', fontSize: 12.5 }}
        >
          {t('pricing.projects.cta')} →
        </Link>
      </div>
    </div>
  );
}

function SubscriptionCard({
  item,
  popular,
  popularLabel,
  ctaLabel,
}: {
  item: CatalogItem;
  popular: boolean;
  popularLabel: string;
  ctaLabel: string;
}) {
  return (
    <div className={`${s.engageCard} ${popular ? s.engagePop : ''}`} style={{ padding: '32px 26px' }}>
      {popular && <span className={s.engagePopBadge}>{popularLabel}</span>}
      <span className={s.engageName} style={{ fontSize: 12 }}>
        SUSCRIPCIÓN MENSUAL
      </span>
      <p className={s.engagePrice} style={{ fontSize: 32 }}>
        {item.monthlyPrice !== null ? fmtMoney.format(item.monthlyPrice) : '—'}
        <small>/mes</small>
      </p>
      <h3 style={{ fontSize: 17, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>
        {item.title}
      </h3>
      <p className={s.engageDesc}>{item.description}</p>
      <ul className={s.engageList}>
        {item.deliverables.slice(0, 4).map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <Link
        href="/agendar"
        className={`${s.btn} ${popular ? s.btnPrimary : s.btnGhost}`}
        style={{ justifyContent: 'center' }}
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
