import fs from 'fs';
import path from 'path';

export const SITE = 'https://4700gfx.org';
export const POST_SLUG = 'before-hiring-a-web-designer';
// Blog posts: URL slug -> design page. Drafts stay out of search until he approves them.
export const POSTS: Record<string, string> = {
  [POST_SLUG]: 'post', '4700-enterprises-seo-results': 'post-enterprises', 'what-you-do-in-five-seconds': 'post-five-seconds',
  'nail-canvas-online-booking': 'post-nail-canvas', 'restaurant-website-checks': 'post-restaurant',
  'what-templates-cost-later': 'post-template-costs', 'domain-hosting-seo-explained': 'post-web-words',
};
export const CASES: Record<string, string> = {
  'nail-canvas': 'The Nail Canvas', enterprises: '4700 Enterprises', moh: 'Manifests of Hope', zubar: 'ZuBar', brave: 'Brave Guidance',
};
// Search descriptions for each case study, from the facts on its card.
export const CASE_DESC: Record<string, string> = {
  'nail-canvas': 'How 4700 GFX built The Nail Canvas a 5-page salon website with online booking in 4 weeks, and doubled its online bookings.',
  enterprises: 'How an 8-page relaunch, built in 6 weeks, grew traffic 75% for 4700 Enterprises and took it to #1 on Google for its key terms.',
  moh: 'How 4700 GFX rebranded Manifests of Hope and built its 6-page Shopify store in 5 weeks, with a 75% rise in sales.',
  zubar: 'How a single-page site for a South Florida lounge and event space, built in 4 weeks, cut its bounce rate by 58%.',
  brave: 'How 4700 GFX built the first website for Brave Guidance Counseling, a private practice that now gets 65% more traffic.',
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
  post: { title: 'What to Prepare Before Hiring a Web Designer | 4700 GFX Studios', description: 'What to have ready before you hire a web designer, so the project starts fast.', path: `/insights/${POST_SLUG}` },
  'post-enterprises': { title: '4700 Enterprises: Page Three to #1 on Google | 4700 GFX Studios', description: 'How an 8-page Growth relaunch, built in 6 weeks, moved a record label from page three of Google to the top spot for its key terms.', path: '/insights/4700-enterprises-seo-results' },
  'post-five-seconds': { title: 'Would a Stranger Know What You Do in 5 Seconds? | 4700 GFX Studios', description: 'The quick test we run on every homepage, and what to fix when a page fails it.', path: '/insights/what-you-do-in-five-seconds' },
  'post-nail-canvas': { title: 'The Nail Canvas: From Phone-Only to Online Booking | 4700 GFX Studios', description: 'How a 5-page Elevate build, live in 4 weeks, took a salon from phone-only bookings to bookings at any hour.', path: '/insights/nail-canvas-online-booking' },
  'post-restaurant': { title: '7 Things I Check on Every Restaurant Website | 4700 GFX Studios', description: 'Menus, hours, maps and booking: the details that decide whether someone walks in or keeps scrolling.', path: '/insights/restaurant-website-checks' },
  'post-template-costs': { title: 'Templates Are Fast. Here Is What They Cost Later. | 4700 GFX Studios', description: 'Where template and page-builder sites start costing more than they save, and when a template is still the right call.', path: '/insights/what-templates-cost-later' },
  'post-web-words': { title: 'Web Words for Owners: Domain, Hosting and SEO | 4700 GFX Studios', description: 'Plain-English definitions for the words that come up on every web project.', path: '/insights/domain-hosting-seo-explained' },
  privacy: { title: 'Privacy Policy | 4700 GFX Studios', description: 'How 4700 GFX Studios handles information sent through this site.', path: '/privacy', index: false },
  terms: { title: 'Terms of Service | 4700 GFX Studios', description: 'Terms for using the 4700 GFX Studios website and services.', path: '/terms', index: false },
  guides: { title: 'Free Guides | 4700 GFX Studios', description: 'Four free 2027 guides for owners: a website checklist, a 4-week plan, a brand setup guide and a design trends report.', path: '/guides' },
  plan: { title: 'The 4-Week Website Transformation | 4700 GFX Studios', description: 'A free week-by-week plan to fix your website in a month, sent as a PDF.', path: '/guides/plan' },
  setup: { title: 'Business and Brand Setup Guide | 4700 GFX Studios', description: 'A free guide to setting up the business and brand basics before you build a website.', path: '/guides/setup' },
  trends: { title: '2027 Design Trends Report | 4700 GFX Studios', description: 'A free report on the web design trends worth using in 2027, and the ones to skip.', path: '/guides/trends' },
  '404': { title: 'Page Not Found | 4700 GFX Studios', description: 'This page moved or never existed.', path: '/404', index: false },
};

export function content(name: string): string {
  return fs.readFileSync(path.join(process.cwd(), 'content', `${name}.html`), 'utf8');
}

// Label over the title on each page's share card.
export function kicker(name: string): string {
  if (name.startsWith('case-')) return 'Case study';
  if (name.startsWith('post')) return 'Insights';
  if (['plan', 'setup', 'trends', 'checklist'].includes(name)) return 'Free guide';
  return ({ work: 'Work', services: 'Services', pricing: 'Pricing', about: 'About', audit: 'Free site audit', book: 'Discovery call', contact: 'Contact', insights: 'Insights', guides: 'Free guides', privacy: 'Legal', terms: 'Legal', '404': '404' } as Record<string, string>)[name] ?? '4700 GFX Studios';
}
// Title on a share card: the page title without the studio name.
export function cardTitle(title: string) { return title.replace(/\s*\|\s*(Work\s*\|\s*)?4700 GFX Studios$/, ''); }
// Every page that gets its own share card, keyed by card file name.
// The card shows the page's own headline (its h1), so it reads like the page.
function headline(name: string): string | null {
  const m = content(name).match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  return m ? m[1].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() : null;
}
export function cards(): Record<string, { kicker: string; title: string }> {
  const out: Record<string, { kicker: string; title: string }> = {};
  for (const [k, m] of Object.entries(META)) if (k !== 'index' && k !== '404') out[k] = { kicker: kicker(k), title: headline(k) ?? cardTitle(m.title) };
  for (const [slug, name] of Object.entries(CASES)) out[`case-${slug}`] = { kicker: 'Case study', title: headline(`case-${slug}`) ?? name };
  return out;
}

export function meta(name: string, override?: { title?: string; description?: string; path?: string; card?: string }) {
  const m = { ...META[name], ...override };
  const card = override?.card ?? name;
  const image = card === 'index' || card === '404' ? { url: '/og.png', width: 1200, height: 630, alt: '4700 GFX Studios' } : { url: `/og/${card}.png`, width: 1200, height: 630, alt: cardTitle(m.title) };
  return {
    title: m.title, description: m.description,
    alternates: { canonical: m.path },
    robots: META[name].index === false ? { index: false, follow: true } : undefined,
    openGraph: { title: m.title, description: m.description, url: m.path, siteName: '4700 GFX Studios', locale: 'en_US', type: name.startsWith('post') ? 'article' : 'website', images: [image] },
    twitter: { card: 'summary_large_image', site: '@4700gfx', title: m.title, description: m.description, images: [image.url] },
  };
}
