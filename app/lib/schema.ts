import { CASES, CASE_DESC, META, POSTS, SITE, content, cardTitle } from './pages';

// Structured data (schema.org JSON-LD) for search engines. Every fact comes from the page's own text.
export const ORG_ID = `${SITE}/#studio`;
export const SITE_ID = `${SITE}/#website`;

export const org = {
  '@type': 'ProfessionalService', '@id': ORG_ID, name: '4700 GFX Studios', url: SITE,
  logo: `${SITE}/img/logo.png`, image: `${SITE}/og.png`, foundingDate: '2022', email: '4700gfx@gmail.com', priceRange: '$500+',
  description: 'Custom websites and brands for startups and Miami businesses.',
  address: { '@type': 'PostalAddress', addressLocality: 'Miami', addressRegion: 'FL', addressCountry: 'US' },
  areaServed: { '@type': 'City', name: 'Miami', containedInPlace: { '@type': 'State', name: 'Florida' } },
  knowsAbout: ['Web design', 'Web development', 'Brand identity', 'E-commerce', 'SEO', 'Next.js', 'Shopify'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: '4700gfx@gmail.com', url: `${SITE}/contact`, availableLanguage: 'English' },
  sameAs: ['https://www.instagram.com/4700gfx', 'https://www.tiktok.com/@4700gfx', 'https://www.threads.com/@4700gfx', 'https://x.com/4700gfx'],
};
export const website = { '@type': 'WebSite', '@id': SITE_ID, url: SITE, name: '4700 GFX Studios', inLanguage: 'en-US', publisher: { '@id': ORG_ID } };

const text = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|’/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const url = (p: string) => `${SITE}${p === '/' ? '' : p}`;

function crumbs(trail: [string, string][]) {
  return { '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })) };
}

// Pricing tiers, read from the pricing page so the data never drifts from what visitors see.
function offers() {
  const html = content('pricing');
  const tiers = [...html.matchAll(/<article class="tier[^"]*" data-v="(\d+)"[^>]*data-plus="(\d)"[\s\S]*?<div class="tn">([^<]+)<\/div><div class="bf">([^<]+)<\/div>/g)];
  return tiers.map(([, v, plus, name, who]) => ({
    '@type': 'Offer', name: `${name} website package`, description: `For ${who.charAt(0).toLowerCase()}${who.slice(1)}`,
    url: `${SITE}/pricing`, priceCurrency: 'USD',
    ...(plus === '1' ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: +v, priceCurrency: 'USD' } } : { price: +v }),
    seller: { '@id': ORG_ID },
  }));
}

// Questions and answers from a page's FAQ list.
function faq(name: string) {
  const html = content(name);
  const qa = [...html.matchAll(/<div class="qa"[^>]*><button[^>]*>([\s\S]*?)<span class="pl2"[\s\S]*?<div class="ans">([\s\S]*?)<\/div><\/div>/g)];
  if (!qa.length) return null;
  return { '@type': 'FAQPage', mainEntity: qa.map(([, q, a]) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } })) };
}

const SECTION: Record<string, [string, string]> = { post: ['Insights', '/insights'], plan: ['Guides', '/guides'], setup: ['Guides', '/guides'], trends: ['Guides', '/guides'] };

export function schemaFor(name: string, slug?: string) {
  const graph: object[] = [];
  const page = (p: string, title: string, desc: string, type = 'WebPage') => ({ '@type': type, '@id': `${url(p)}#page`, url: url(p), name: title, description: desc, isPartOf: { '@id': SITE_ID }, about: { '@id': ORG_ID }, inLanguage: 'en-US' });
  if (name.startsWith('case-') && slug) {
    const p = `/work/${slug}`, n = CASES[slug];
    graph.push(page(p, `${n} Website Case Study`, CASE_DESC[slug] ?? ''), crumbs([['Home', '/'], ['Work', '/work'], [n, p]]));
    return { '@context': 'https://schema.org', '@graph': graph };
  }
  const m = META[name]; if (!m || m.index === false) return null;
  const title = cardTitle(m.title);
  if (name === 'index') {
    graph.push(page('/', m.title, m.description));
    return { '@context': 'https://schema.org', '@graph': graph };
  }
  const isPost = Object.values(POSTS).includes(name);
  const sec = isPost ? SECTION.post : SECTION[name];
  graph.push(crumbs(sec ? [['Home', '/'], sec, [title, m.path]] : [['Home', '/'], [title, m.path]]));
  if (isPost) {
    graph.push({ '@type': 'BlogPosting', '@id': `${url(m.path)}#article`, headline: title, description: m.description, url: url(m.path), mainEntityOfPage: url(m.path),
      image: `${SITE}/og/${name}.png`, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, isPartOf: { '@id': SITE_ID }, inLanguage: 'en-US' });
  } else graph.push(page(m.path, title, m.description, name === 'contact' ? 'ContactPage' : name === 'about' ? 'AboutPage' : 'WebPage'));
  if (name === 'pricing') {
    graph.push({ '@type': 'Service', name: 'Custom website design and development', serviceType: 'Web design', provider: { '@id': ORG_ID }, areaServed: org.areaServed, url: `${SITE}/pricing`,
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Website packages', itemListElement: offers() } });
    const f = faq('pricing'); if (f) graph.push(f);
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
