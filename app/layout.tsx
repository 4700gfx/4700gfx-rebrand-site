import type { Metadata, Viewport } from 'next';
import fs from 'fs';
import path from 'path';
import { SITE } from './lib/pages';
import Tracking from './lib/Tracking';
import { org, website } from './lib/schema';

// Shows the first-visit preloader, from the approved design (skipped for reduced motion and later visits).
const preload = fs.readFileSync(path.join(process.cwd(), 'content', 'head.js'), 'utf8');

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: '4700 GFX Studios',
  authors: [{ name: '4700 GFX Studios' }],
  creator: '4700 GFX Studios',
  publisher: '4700 GFX Studios',
  formatDetection: { telephone: false, email: false, address: false },
};
export const viewport: Viewport = { themeColor: '#0A0A08', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

// Studio and site details for search engines, on every page.
const ld = { '@context': 'https://schema.org', '@graph': [org, website] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preload }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap" />
        <Tracking />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
