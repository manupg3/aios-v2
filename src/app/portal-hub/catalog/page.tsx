import s from '../portal-hub.module.css';
import { catalog } from '../_lib/catalog';
import { getCurrentClient } from '../_lib/current-client';
import { fmtMoney } from '../../admin-hub/_lib/format';
import { Reveal } from '../_components/Reveal';

export default function CatalogPage() {
  const client = getCurrentClient();
  const contracted = new Set(client.servicesContracted);

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Catálogo Aios</h1>
            <p className={s.pageSub}>
              Conocé todos los servicios que ofrecemos · {contracted.size} ya contratados
            </p>
          </div>
          <div className={s.pageHeadActions}>
            <button className={s.btn}>Hablar con ventas</button>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div className={s.heroCard}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>
              </svg>
              6 unidades de servicio
            </span>
            <h2 className={s.heroTitle}>Productos, automatización y consultoría</h2>
            <p className={s.heroSub}>
              Cada servicio se puede contratar por separado o combinado en un plan. Te armamos una propuesta a medida según el momento del negocio.
            </p>
          </div>
        </div>
      </Reveal>

      <div className={s.cardGrid}>
        {catalog.map((item, i) => {
          const isContracted = contracted.has(item.unit);
          return (
            <Reveal key={item.unit} variant="scaleIn" delay={(2 + Math.min(i, 6)) as 2 | 3 | 4 | 5 | 6 | 7 | 8}>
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
                  <div style={{ fontSize: 10, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500, marginBottom: 6 }}>
                    Incluye
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {item.deliverables.map((d) => (
                      <span key={d} className={s.tag}>{d}</span>
                    ))}
                  </div>
                </div>

                <div className={s.serviceCardFoot}>
                  <div>
                    <span className={s.serviceCardPrice}>{fmtMoney(item.startingPrice)}</span>
                    <span className={s.serviceCardCycle}> · {item.cycle === 'monthly' ? '/mes' : 'desde'}</span>
                  </div>
                  {isContracted ? (
                    <button className={s.btnGhost} style={{ fontSize: 12 }}>Gestionar</button>
                  ) : (
                    <button className={`${s.btn} ${s.btnPrimary}`}>Contratar</button>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
