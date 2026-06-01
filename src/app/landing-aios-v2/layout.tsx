import type { Metadata } from 'next';
import Nav from './_components/Nav';
import Footer from './_components/Footer';
import s from './landing-aios-v2.module.css';

export const metadata: Metadata = {
  title: 'Aios — Equipo de producto y desarrollo',
  description:
    'Agencia de desarrollo: construimos software que reduce costos, ahorra horas y abre nuevos ingresos. Web, mobile, automatizaciones, IA.',
};

export default function LandingAiosV2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.root}>
      <Nav />
      {children}
      <Footer />
    </div>
  );
}
