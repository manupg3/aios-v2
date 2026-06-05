import type { Metadata } from 'next';
import { LangProvider } from './_lib/i18n';
import { ThemeProvider } from './_lib/theme';
import Nav from './_components/Nav';
import Footer from './_components/Footer';
import ThemedRoot from './_components/ThemedRoot';

export const metadata: Metadata = {
  title: 'Aios — AI that ships, not pitches',
  description:
    'Aios is a product studio building AI agents, automations and custom software for companies that want real AI working inside their operations.',
};

export default function LandingAiosLayout({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider defaultLang="es">
      <ThemeProvider defaultTheme="light">
        <ThemedRoot>
          <Nav />
          {children}
          <Footer />
        </ThemedRoot>
      </ThemeProvider>
    </LangProvider>
  );
}
