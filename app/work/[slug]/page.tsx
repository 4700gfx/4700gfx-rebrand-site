import { notFound } from 'next/navigation';
import DesignPage from '../../lib/DesignPage';
import { CASES, CASE_DESC, meta } from '../../lib/pages';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(CASES).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = CASES[slug] ?? 'Case study';
  return meta('work', { title: `${name} Website Case Study | 4700 GFX Studios`, description: CASE_DESC[slug] ?? `How 4700 GFX built the ${name} website, start to finish, and what it changed.`, path: `/work/${slug}`, card: `case-${slug}` });
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!CASES[slug]) notFound();
  return <DesignPage name={`case-${slug}`} script="case" slug={slug} />;
}
