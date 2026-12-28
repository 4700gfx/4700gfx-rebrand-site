import { content } from './pages';
import fs from 'fs';
import path from 'path';

const has = (p: string) => fs.existsSync(path.join(process.cwd(), 'public', p));

// Renders one page of the approved Blueprint design: its markup, the shared styles and its scripts, in the order the design runs them.
export default function DesignPage({ name, slug, script }: { name: string; slug?: string; script?: string }) {
  const html = content(name);
  const tints = fs.readFileSync(path.join(process.cwd(), 'content', 'tints.js'), 'utf8');
  const pageJs = `/js/pages/${script ?? name}.js`;
  const flip = (script ?? name) === 'work';
  return (
    <>
      <link rel="stylesheet" href="/assets/site.css" precedence="default" />
      <div id="gfx-page" data-slug={slug} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
      <script dangerouslySetInnerHTML={{ __html: tints }} />
      <script src="/js/vendor.js" defer />
      {flip && <script src="/js/flip.js" defer />}
      <script src="/js/lead.js" defer />
      <script src="/assets/core.js" defer />
      <script src="/assets/v7.js" defer />
      {name === 'book' && <script src="/js/calendly-fit.js" defer />}
      {name === 'book' && <script src="https://assets.calendly.com/assets/external/widget.js" async />}
      {has(pageJs) && <script src={pageJs} defer />}
    </>
  );
}
