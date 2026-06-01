import type { Metadata } from 'next';
import { LangProvider } from './_lib/i18n';
import Nav from './_components/Nav';
import Footer from './_components/Footer';
import s from './landing-aios.module.css';

export const metadata: Metadata = {
  title: 'Aios — AI that ships, not pitches',
  description:
    'Aios is a product studio building AI agents, automations and custom software for companies that want real AI working inside their operations.',
};

export default function LandingAiosLayout({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider defaultLang="es">
      <div className={s.root}>
        <Nav />
        {children}
        <Footer />
      </div>
    </LangProvider>
  );
}
