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
            <div className={s.heroActions}>
              <span className={s.heroHelpText}>¿No encontrás lo que buscás?</span>
              <a href={BOOKING_URL} className={`${s.btn} ${s.btnPrimary}`}>
                Hablamos
              </a>
            </div>
          </div>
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
