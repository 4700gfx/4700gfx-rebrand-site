import type { Metadata, Viewport } from 'next';
import fs from 'fs';
import path from 'path';
import { SITE } from './lib/pages';
import Tracking from './lib/Tracking';

// Shows the first-visit preloader, from the approved design (skipped for reduced motion and later visits).
const preload = fs.readFileSync(path.join(process.cwd(), 'content', 'head.js'), 'utf8');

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
  areaServed: 'Miami, Florida', sameAs: ['https://www.instagram.com/4700gfx', 'https://www.tiktok.com/@4700gfx', 'https://www.threads.com/@4700gfx', 'https://x.com/4700gfx'], email: '4700gfx@gmail.com',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preload }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap" />
        <Tracking />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
