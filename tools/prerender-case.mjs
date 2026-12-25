// Renders each case study's markup at build time so the page arrives complete (no layout shift).
// Usage: node prerender-case.mjs <next app dir>
import fs from 'fs';
import vm from 'vm';
const app = process.argv[2];
const js = fs.readFileSync(`${app}/public/js/pages/case.js`, 'utf8');
const head = js.slice(0, js.indexOf('GFX.bindSpots();'));
const tpl = fs.readFileSync(`${app}/content/case.html`, 'utf8');
const ck = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
const slugs = [...head.matchAll(/"slug": "([a-z-]+)"/g)].map(m => m[1]);
for (const slug of slugs) {
  const box = { out: '' };
  const ctx = { GFX: { G: false, RM: true, $: () => ({ set innerHTML(v) { box.out = v; }, firstElementChild: null }), $$: () => [], ck },
    document: { getElementById: () => ({ dataset: { slug } }), title: '' }, location: { hash: '' }, String };
  vm.runInNewContext(head.replace(/^document\.title = .*$/m, ''), ctx);
  if (!box.out.includes('class="cs-hero"')) throw new Error('no render for ' + slug);
  fs.writeFileSync(`${app}/content/case-${slug}.html`, tpl.replace('id="cs"></', `id="cs">${box.out}</`));
  console.log('case', slug, box.out.length);
}
let s = js.replace(/^document\.title = .*$/m, '');
s = s.replace("$('#cs').innerHTML = `", "if (!$('#cs').firstElementChild) $('#cs').innerHTML = `");
if (!s.includes('firstElementChild')) throw new Error('patch failed');
fs.writeFileSync(`${app}/public/js/pages/case.js`, s);
