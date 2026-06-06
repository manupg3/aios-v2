import Link from 'next/link';
import s from '../portal-hub.module.css';
import { getCatalogByKind } from '../_lib/catalog';
import { getMySubscriptions } from '@/lib/db/portal';
import { Reveal } from '../_components/Reveal';
import { CatalogTabs } from './CatalogTabs';
import { BOOKING_URL } from '../_lib/links';

export default async function CatalogPage() {
  const subscriptions = await getMySubscriptions();
  const contracted = subscriptions
    .filter((sub) => sub.status === 'active')
    .map((sub) => sub.unit);

  const subscriptionItems = getCatalogByKind('subscription');
  const projectItems = getCatalogByKind('project');

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Catálogo Aios</h1>
            <p className={s.pageSub}>
              {subscriptionItems.length} suscripciones · {projectItems.length} proyectos a medida ·{' '}
              {contracted.length} ya contratados
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div className={s.heroCard} style={{ marginBottom: 24 }}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" />
              </svg>
              Cómo trabajamos
            </span>
            <h2 className={s.heroTitle}>Implementamos y acompañamos</h2>
            <p className={s.heroSub}>
              Los <strong>proyectos</strong> resuelven un problema concreto en un plazo definido.
              Las <strong>suscripciones</strong> se aseguran que la solución siga dando resultados
              mes a mes. La combinación es la que hace que el cambio realmente quede.
            </p>
          </div>
          <aside className={s.heroAside}>
            <Link href={BOOKING_URL} className={s.heroPromo}>
              <span
                className={s.heroPromoIcon}
                style={{ background: 'linear-gradient(135deg, #4cb782 0%, #5e6ad2 100%)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                  <path d="M8 9h8M8 13h5" />
                </svg>
              </span>
              <div className={s.heroPromoBody}>
                <span className={s.heroPromoTitle}>¿No encontrás lo que buscás?</span>
                <span className={s.heroPromoSub}>Decinos qué necesitás y lo vemos juntos</span>
              </div>
              <svg className={s.heroPromoArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </aside>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={2}>
        <CatalogTabs
          subscriptions={subscriptionItems}
          projects={projectItems}
          contracted={contracted}
        />
      </Reveal>
    </>
  );
}
