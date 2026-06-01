import s from '../portal-hub.module.css';
import { Reveal } from '../_components/Reveal';

export default function ReferralsPage() {
  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Referidos</h1>
            <p className={s.pageSub}>Sumá créditos invitando a otros clientes a Aios</p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <div className={s.heroCard} style={{ display: 'block' }}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)' }} />
              Próximamente
            </span>
            <h2 className={s.heroTitle}>Pronto vas a poder referir</h2>
            <p className={s.heroSub}>
              Estamos terminando el programa. La idea es que por cada cliente referido recibas un{' '}
              <strong>10% de crédito</strong> sobre el primer pago.
            </p>
          </div>
        </div>
      </Reveal>
    </>
  );
}
