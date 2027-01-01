import type { MetadataRoute } from 'next';
import { CASES, META, SITE } from './lib/pages';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = Object.values(META).filter(m => m.index !== false).map(m => m.path);
  const cases = Object.keys(CASES).map(s => `/work/${s}`);
  return [...pages, ...cases].map(p => ({ url: `${SITE}${p === '/' ? '' : p}`, lastModified, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
