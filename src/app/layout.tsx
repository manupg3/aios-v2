import type { Metadata } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter-tight',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Aios',
  description: 'Estudio de producto y desarrollo.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
      {/* Aios UTM Tracking Pixel */}
      <Script
        id="aios-utm-pixel"
        src="https://pulse-three-chi.vercel.app/api/utm/pixel.js?org=818f3be8-f2e4-4b28-8374-534633f3b653"
        strategy="afterInteractive"
      />
    </html>
  );
}
