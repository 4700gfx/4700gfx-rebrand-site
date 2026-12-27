import fs from 'fs';
import path from 'path';

export const SITE = 'https://4700gfx.org';
export const POST_SLUG = 'before-hiring-a-web-designer';
export const CASES: Record<string, string> = {
  'nail-canvas': 'The Nail Canvas', enterprises: '4700 Enterprises', moh: 'Manifests of Hope', zubar: 'ZuBar', brave: 'Brave Guidance',
};

// Titles and descriptions follow the brand voice: plain, one claim, no hype.
export const META: Record<string, { title: string; description: string; path: string; index?: boolean }> = {
  index: { title: '4700 GFX Studios | Custom Websites for Startups and Miami Businesses', description: 'Custom websites and brands for startups and Miami businesses, built from scratch since 2022. Get a free site audit or book a discovery call.', path: '/' },
  work: { title: 'Work | 4700 GFX Studios', description: 'Websites 4700 GFX built for beauty, nonprofit, music and hospitality brands, with the results each one got.', path: '/work' },
  services: { title: 'Services | 4700 GFX Studios', description: 'Custom websites, brand identity, social graphics and site care for startups and Miami businesses.', path: '/services' },
  pricing: { title: 'Pricing | 4700 GFX Studios', description: 'Four website packages from $500, with payment plans, timelines and everything each one includes.', path: '/pricing' },
  about: { title: 'About | 4700 GFX Studios', description: 'A Miami web design studio that builds every site from scratch, never from a template.', path: '/about' },
  audit: { title: 'Free Site Audit | 4700 GFX Studios', description: 'Send your site and get a free recorded audit with the fixes that matter most.', path: '/audit' },
  book: { title: 'Book a Discovery Call | 4700 GFX Studios', description: 'Book a free discovery call to talk through your website or brand.', path: '/book' },
  checklist: { title: 'Website Launch Checklist | 4700 GFX Studios', description: 'The pre-launch checklist 4700 GFX runs on every client site, free by email.', path: '/checklist' },
  contact: { title: 'Contact | 4700 GFX Studios', description: 'Tell 4700 GFX about your project and get a reply within one business day.', path: '/contact' },
  insights: { title: 'Insights | 4700 GFX Studios', description: 'Plain advice for owners on websites, brands and getting found online.', path: '/insights' },
  post: { title: 'What to Prepare Before Hiring a Web Designer | 4700 GFX Studios', description: 'What to have ready before you hire a web designer, so the project starts fast.', path: `/insights/${POST_SLUG}`, index: false },
  privacy: { title: 'Privacy Policy | 4700 GFX Studios', description: 'How 4700 GFX Studios handles information sent through this site.', path: '/privacy', index: false },
  terms: { title: 'Terms of Service | 4700 GFX Studios', description: 'Terms for using the 4700 GFX Studios website and services.', path: '/terms', index: false },
  '404': { title: 'Page Not Found | 4700 GFX Studios', description: 'This page moved or never existed.', path: '/404', index: false },
};

export function content(name: string): string {
  return fs.readFileSync(path.join(process.cwd(), 'content', `${name}.html`), 'utf8');
}

export function meta(name: string, override?: { title?: string; description?: string; path?: string }) {
  const m = { ...META[name], ...override };
  return {
    title: m.title, description: m.description,
    alternates: { canonical: m.path },
    robots: META[name].index === false ? { index: false, follow: true } : undefined,
    openGraph: { title: m.title, description: m.description, url: m.path, siteName: '4700 GFX Studios', type: 'website', images: ['/og.png'] },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/og.png'] },
  };
}
