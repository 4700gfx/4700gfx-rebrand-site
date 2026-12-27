import { notFound } from 'next/navigation';
import DesignPage from '../../lib/DesignPage';
import { POST_SLUG, meta } from '../../lib/pages';

export const dynamicParams = false;
export function generateStaticParams() { return [{ slug: POST_SLUG }]; }
export const metadata = meta('post');
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== POST_SLUG) notFound();
  return <DesignPage name="post" />;
}
