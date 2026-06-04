import s from '../portal-hub.module.css';
import { Reveal } from '../_components/Reveal';
import { RoiCalculator } from './RoiCalculator';

export const metadata = { title: 'Aios · Portal · Calculadora ROI' };

export default function RoiCalculatorPage() {
  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Calculadora de retorno</h1>
            <p className={s.pageSub}>
              Estimá cuánto te ahorra automatizar un proceso interno. Ajustá las variables y mirá el impacto mensual y anual.
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <RoiCalculator />
      </Reveal>
    </>
  );
}
