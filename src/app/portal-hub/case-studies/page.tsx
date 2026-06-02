import s from '../portal-hub.module.css';
import { Reveal } from '../_components/Reveal';
import { CaseStudiesIndex } from './CaseStudiesIndex';

export const metadata = { title: 'Aios · Portal · Case studies' };

export default function CaseStudiesPage() {
  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Case studies</h1>
            <p className={s.pageSub}>
              Cómo resolvimos problemas concretos para clientes reales. Filtrá por rubro para encontrar casos cercanos a tu operación.
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <CaseStudiesIndex />
      </Reveal>
    </>
  );
}
