import { content } from './pages';
import fs from 'fs';
import path from 'path';

const has = (p: string) => fs.existsSync(path.join(process.cwd(), 'public', p));

// Renders one page of the approved Blueprint design: its markup, the shared styles and its scripts, in the order the design runs them.
export default function DesignPage({ name, slug, script }: { name: string; slug?: string; script?: string }) {
  const html = content(name);
  const pageJs = `/js/pages/${script ?? name}.js`;
  const flip = (script ?? name) === 'work';
  return (
    <>
      <link rel="stylesheet" href="/assets/site.css" precedence="default" />
      <div id="gfx-page" data-slug={slug} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
      <script src="/js/vendor.js" defer />
      {flip && <script src="/js/flip.js" defer />}
      <script src="/js/lead.js" defer />
      <script src="/assets/core.js" defer />
      {has(pageJs) && <script src={pageJs} defer />}
    </>
  );
}
