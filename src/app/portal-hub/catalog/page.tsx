import s from '../portal-hub.module.css';
import { getCatalogByKind, type CatalogItem } from '../_lib/catalog';
import { getMySubscriptions } from '@/lib/db/portal';
import { fmtMoney } from '../../admin-hub/_lib/format';
import { Reveal } from '../_components/Reveal';

export default async function CatalogPage() {
  const subscriptions = await getMySubscriptions();
  const contracted = new Set(
    subscriptions.filter((sub) => sub.status === 'active').map((sub) => sub.unit),
  );

  const freeItems = getCatalogByKind('free');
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
              {contracted.size} ya contratados
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div className={s.heroCard}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" />
              </svg>
              Modelo Aios
            </span>
            <h2 className={s.heroTitle}>Build → Maintain</h2>
            <p className={s.heroSub}>
              Los <strong>proyectos</strong> tienen scope cerrado y cobranza adelantada. Las{' '}
              <strong>suscripciones</strong> mantienen vivo lo que construimos: monitoreo, ajustes,
              soporte. La combinación es la que asegura que la IA siga sirviendo a 6 meses.
            </p>
          </div>
        </div>
      </Reveal>

      {freeItems.length > 0 && (
        <CatalogSection
          eyebrow="Gratis"
          title="Empezá sin compromiso"
          subtitle="El gancho de entrada — para conocernos sin pagar nada."
          items={freeItems}
          contracted={contracted}
          accent="#4cb782"
          startDelay={2}
        />
      )}

      <CatalogSection
        eyebrow="Suscripciones"
        title="Costo mensual fijo"
        subtitle="Valor continuo, MRR predecible, lock-in del primer mes."
        items={subscriptionItems}
        contracted={contracted}
        accent="#5e6ad2"
        startDelay={3}
      />

      <CatalogSection
        eyebrow="Proyectos"
        title="A presupuestar, scope cerrado"
        subtitle="Entregables definidos, cobranza adelantada, sin scope creep."
        items={projectItems}
        contracted={contracted}
        accent="#eb5757"
        startDelay={4}
      />
    </>
  );
}

function CatalogSection({
  eyebrow,
  title,
  subtitle,
  items,
  contracted,
  accent,
  startDelay,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: CatalogItem[];
  contracted: Set<string>;
  accent: string;
  startDelay: number;
}) {
  return (
    <section style={{ marginTop: 28 }}>
      <Reveal variant="fadeUp" delay={Math.min(startDelay, 8) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}>
        <div style={{ marginBottom: 14, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '3px 8px',
                background: `${accent}22`,
                color: accent,
                borderRadius: 4,
                marginBottom: 6,
                display: 'inline-block',
              }}
            >
              {eyebrow}
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 2px', letterSpacing: '-0.01em' }}>
              {title}
            </h2>
            <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: 0 }}>{subtitle}</p>
          </div>
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{items.length} ítems</span>
        </div>
      </Reveal>

      <div className={s.cardGrid}>
        {items.map((item, i) => {
          const isContracted = contracted.has(item.unit);
          return (
            <Reveal
              key={item.unit}
              variant="scaleIn"
              delay={Math.min(startDelay + i, 8) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}
            >
              <div className={s.serviceCard}>
                {isContracted && <span className={s.serviceCardBadge}>Contratado</span>}
                <div className={s.serviceCardHead}>
                  <div
                    className={s.serviceCardIcon}
                    style={{ background: `linear-gradient(135deg, ${item.accent} 0%, var(--purple) 100%)` }}
                  />
                  <div>
                    <h3 className={s.serviceCardName}>{item.title}</h3>
                    <p className={s.serviceCardTagline}>{item.tagline}</p>
                  </div>
                </div>
                <p className={s.serviceCardBody}>{item.description}</p>

                <div>
                  <div
                    style={{
                      fontSize: 10,
                      color: 'var(--text-3)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      fontWeight: 500,
                      marginBottom: 6,
                    }}
                  >
                    Incluye
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {item.deliverables.map((d) => (
                      <span key={d} className={s.tag}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={s.serviceCardFoot}>
                  <PriceLabel item={item} />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function PriceLabel({ item }: { item: CatalogItem }) {
  if (item.kind === 'subscription' && item.monthlyPrice !== null) {
    return (
      <div>
        <span className={s.serviceCardPrice}>{fmtMoney(item.monthlyPrice)}</span>
        <span className={s.serviceCardCycle}> /mes</span>
      </div>
    );
  }
  if (item.kind === 'free') {
    return (
      <span
        className={s.serviceCardPrice}
        style={{ color: 'var(--green, #4cb782)', fontSize: 14 }}
      >
        Gratis
      </span>
    );
  }
  return (
    <div>
      <span
        className={s.serviceCardPrice}
        style={{ fontSize: 14, color: 'var(--text)', fontWeight: 600 }}
      >
        Presupuestar
      </span>
      <span className={s.serviceCardCycle}> · scope cerrado</span>
    </div>
  );
}
