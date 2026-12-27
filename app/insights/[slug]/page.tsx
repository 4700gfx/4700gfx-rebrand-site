import { notFound } from 'next/navigation';
import DesignPage from '../../lib/DesignPage';
import { POSTS, meta } from '../../lib/pages';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(POSTS).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return POSTS[slug] ? meta(POSTS[slug]) : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!POSTS[slug]) notFound();
  return <DesignPage name={POSTS[slug]} />;
}
