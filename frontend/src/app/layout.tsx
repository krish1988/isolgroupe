import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.isolgroupe.fr'),
  title: 'ISOL GROUPE — Vos Projets, Notre Expertise | Rénovation, Isolation & Façade Huningue (68)',
  description:
    'ISOL Groupe à Huningue (68330). Spécialiste de la rénovation globale : Maçonnerie, Isolation Thermique ITE, Ravalement & Façade, Peinture Extérieure, Rénovation Intérieure, Électricité, Plomberie. Devis gratuit sous 24h & Garantie Décennale 10 ans.',
  keywords: [
    'ISOL GROUPE',
    'isolation thermique Huningue',
    'ravalement facade Saint-Louis',
    'maçonnerie Haut-Rhin',
    'rénovation intérieure 68',
    'peinture extérieur Bâle',
    'électricité plomberie Mulhouse',
    'devis rénovation Alsace'
  ],
  authors: [{ name: 'ISOL GROUPE' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'ISOL GROUPE — Vos Projets, Notre Expertise',
    description:
      'Artisans experts en Isolation, Façade, Maçonnerie et Rénovation globale à Huningue (68). Garantie Décennale 10 Ans.',
    url: 'https://www.isolgroupe.fr',
    siteName: 'ISOL GROUPE',
    images: [
      {
        url: '/images/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'ISOL GROUPE Rénovation & Façade',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#0d5bbd" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const s = localStorage.getItem('isol-theme');
                if (s === 'dark' || s === 'light') {
                  document.documentElement.setAttribute('data-theme', s);
                } else {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <div className="bg-mesh" aria-hidden="true" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
