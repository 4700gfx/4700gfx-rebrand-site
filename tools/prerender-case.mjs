// Renders each case study's markup at build time so the page arrives complete (no layout shift).
// Usage: node prerender-case.mjs <next app dir>
import fs from 'fs';
import vm from 'vm';
const app = process.argv[2];
const js = fs.readFileSync(`${app}/public/js/pages/case.js`, 'utf8');
const start = js.indexOf("$('#cs').innerHTML = `");
if (start < 0) throw new Error('case template not found');
const head = js.slice(0, js.indexOf('`;\n', start) + 2);
const tpl = fs.readFileSync(`${app}/content/case.html`, 'utf8');
const ck = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
const slugs = [...head.matchAll(/"slug": "([a-z-]+)"/g)].map(m => m[1]);
for (const slug of slugs) {
  const box = { out: '' };
  const ctx = { GFX: { G: false, RM: true, $: () => ({ set innerHTML(v) { box.out = v; }, firstElementChild: null }), $$: () => [], ck },
    document: { getElementById: () => ({ dataset: { slug } }), title: '' }, location: { hash: '' }, String };
  vm.runInNewContext(head.replace(/^document\.title = .*$/m, ''), ctx);
  if (box.out.length < 1000) throw new Error('no render for ' + slug);
  fs.writeFileSync(`${app}/content/case-${slug}.html`, tpl.replace('id="cs"></', `id="cs">${box.out}</`));
  console.log('case', slug, box.out.length);
}
let s = js.replace(/^document\.title = .*$/m, '');
s = s.replace("$('#cs').innerHTML = `", "const PRE = !!$('#cs').firstElementChild;\nif (!PRE) $('#cs').innerHTML = `");
if (!s.includes('const PRE')) throw new Error('patch failed');
// core.js already animates prerendered markup (page head, headings, stats, counters, words),
// so on a prerendered page keep only the case-only gallery zoom from this file's motion block.
const blockStart = s.indexOf('if (A){\n  const tl = gsap.timeline');
if (blockStart < 0) throw new Error('case motion block not found');
const galAt = s.indexOf("$$('#cs .gal figure img", blockStart);
if (galAt < 0) throw new Error('gallery line not found');
const gal = s.slice(galAt, s.indexOf('\n', galAt));
s = s.slice(0, blockStart) + 'if (A && PRE){\n  ' + gal + '\n  ScrollTrigger.refresh();\n}\nelse ' + s.slice(blockStart);
fs.writeFileSync(`${app}/public/js/pages/case.js`, s);
