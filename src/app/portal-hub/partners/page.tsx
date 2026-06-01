import s from '../portal-hub.module.css';
import { Reveal } from '../_components/Reveal';

export default function PartnersPage() {
  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Partners</h1>
            <p className={s.pageSub}>Programa para agencias y consultoras aliadas</p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div className={s.heroCard} style={{ display: 'block' }}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--purple)' }} />
              Próximamente
            </span>
            <h2 className={s.heroTitle}>Sumate al programa</h2>
            <p className={s.heroSub}>
              Diseñado para agencias creativas y consultoras que quieran ofrecer servicios de Aios a sus propios clientes con condiciones especiales.
            </p>
          </div>
        </div>
      </Reveal>
    </>
  );
}
