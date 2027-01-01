import { content } from './pages';
import { schemaFor } from './schema';
import fs from 'fs';
import path from 'path';

const has = (p: string) => fs.existsSync(path.join(process.cwd(), 'public', p));

// Gives each site image a 720px version for phones, so small screens skip the full 1280px file.
const IMG = /<img((?:(?!srcset)[^>])*?) src="\/img\/(g\/)?([a-z0-9-]+)\.webp"/g;
const SIZES = '(max-width: 600px) 60vw, (max-width: 1100px) 90vw, 1280px';
function responsive(html: string) {
  return html.replace(IMG, (m, pre: string, g = '', n: string) =>
    has(`img/${g}s/${n}.webp`) ? `<img${pre} src="/img/${g}${n}.webp" srcset="/img/${g}s/${n}.webp 720w, /img/${g}${n}.webp 1280w" sizes="${SIZES}"` : m);
}

// Renders one page of the approved Blueprint design: its markup, the shared styles and its scripts, in the order the design runs them.
export default function DesignPage({ name, slug, script }: { name: string; slug?: string; script?: string }) {
  const html = responsive(content(name));
  const tints = fs.readFileSync(path.join(process.cwd(), 'content', 'tints.js'), 'utf8');
  const pageJs = `/js/pages/${script ?? name}.js`;
  const flip = (script ?? name) === 'work';
  const ld = schemaFor(name, slug);
  return (
    <>
      <link rel="stylesheet" href="/assets/site.css" precedence="default" />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />}
      <div id="gfx-page" data-slug={slug} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
      <script dangerouslySetInnerHTML={{ __html: tints }} />
      <script src="/js/vendor.js" defer />
      {flip && <script src="/js/flip.js" defer />}
      <script src="/js/lead.js" defer />
      <script src="/assets/core.js" defer />
      <script src="/assets/v7.js" defer />
      <script src="/assets/motion.js" defer />
      {name === 'book' && <script src="/js/calendly-fit.js" defer />}
      {name === 'book' && <script src="https://assets.calendly.com/assets/external/widget.js" async />}
      {has(pageJs) && <script src={pageJs} defer />}
    </>
  );
}
