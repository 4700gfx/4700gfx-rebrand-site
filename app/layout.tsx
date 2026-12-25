import type { Metadata, Viewport } from 'next';
import { SITE } from './lib/pages';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: '4700 GFX Studios',
  authors: [{ name: '4700 GFX Studios' }],
};
export const viewport: Viewport = { themeColor: '#0A0A08', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

const org = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', name: '4700 GFX Studios', url: SITE,
  logo: `${SITE}/img/logo.png`, image: `${SITE}/og.png`, foundingDate: '2022',
  description: 'Custom websites and brands for startups and Miami businesses.',
  areaServed: 'Miami, Florida', sameAs: ['https://www.instagram.com/4700gfx'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
