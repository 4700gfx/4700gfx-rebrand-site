// Runs the home page's content templates at build time so its text ships in the HTML (faster first paint, readable by search engines).
// The client script then skips any container marked data-pre. Usage: node prerender-home.mjs <next app dir> <jsdom module dir>
import fs from 'fs';
import { createRequire } from 'module';
const [app, jsdomDir] = process.argv.slice(2);
const { JSDOM } = createRequire(jsdomDir + '/')('jsdom');
const jsPath = `${app}/public/js/pages/index.js`, htmlPath = `${app}/content/index.html`;
let js = fs.readFileSync(jsPath, 'utf8');
const a = js.indexOf('/* ---------- content ---------- */'), b = js.indexOf('/* ---------- segmented knobs');
const pre = js.slice(js.indexOf('const RM'), js.indexOf('/* ---------- content'));
const contentJs = js.slice(a, b);
const dom = new JSDOM(`<!DOCTYPE html><html><body>${fs.readFileSync(htmlPath, 'utf8')}</body></html>`, { runScripts: 'outside-only' });
const w = dom.window;
w.matchMedia = () => ({ matches: false, addEventListener() {} });
w.eval(pre.replace(/^if \(G\).*$/m, '').replace(/^if \(!G \|\| RM\).*$/m, '') + contentJs);
const ids = [...contentJs.matchAll(/^\$\('#(\w+)'\)\.(?:innerHTML =|insertAdjacentHTML)/gm)].map(m => m[1]);
for (const id of ids) w.document.getElementById(id).setAttribute('data-pre', '');
fs.writeFileSync(htmlPath, w.document.body.innerHTML);
// client: skip the templates that already ran
const guarded = contentJs.replace(/^\$\('#(\w+)'\)\.(innerHTML =|insertAdjacentHTML)/gm, "if (!$('#$1').hasAttribute('data-pre')) $('#$1').$2");
js = js.slice(0, a) + guarded + js.slice(b);
fs.writeFileSync(jsPath, js);
console.log('home prerendered:', ids.join(', '));
