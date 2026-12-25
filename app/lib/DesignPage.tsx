import { content } from './pages';
import fs from 'fs';
import path from 'path';

const has = (p: string) => fs.existsSync(path.join(process.cwd(), 'public', p));

// Renders one page of the approved design: its markup, its styles and its scripts, in the order the design runs them.
export default function DesignPage({ name, slug, script, home = false }: { name: string; slug?: string; script?: string; home?: boolean }) {
  const html = content(name);
  const pageJs = `/js/pages/${script ?? name}.js`;
  return (
    <>
      <link rel="stylesheet" href={home ? '/assets/index.css' : '/assets/site.css'} precedence="default" />
      <link rel="preload" as="image" href="/img/logo.png" />
      {home && <script dangerouslySetInnerHTML={{ __html: "document.body.classList.add('lock')" }} />}
      <div id="gfx-page" data-slug={slug} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
      <script src="/js/vendor.js" defer />
      {name === 'work' && <script src="/js/flip.js" defer />}
      <script src="/js/lead.js" defer />
      {!home && <script src="/assets/core.js" defer />}
      {has(pageJs) && <script src={pageJs} defer />}
    </>
  );
}
