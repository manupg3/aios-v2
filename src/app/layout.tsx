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
      {/* Pinkshark UTM Tracking Pixel */}
      <Script
        id="pinkshark-utm-pixel"
        src="https://pulse-three-chi.vercel.app/api/utm/pixel.js?org=b8727432-f2ad-4ce6-90eb-042020db7458"
        strategy="afterInteractive"
      />
    </html>
  );
}
