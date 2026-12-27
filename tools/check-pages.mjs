// Loads each page in headless Chrome at desktop and phone size; prints console errors and saves screenshots.
import puppeteer from 'puppeteer';
const base = 'http://localhost:3100';
const routes = ['/', '/work', '/work/nail-canvas', '/work/moh', '/services', '/pricing', '/about', '/audit', '/book', '/checklist', '/contact', '/insights', '/insights/before-hiring-a-web-designer', '/guides', '/guides/plan', '/guides/setup', '/guides/trends', '/work/brave', '/privacy', '/terms', '/nope'];
const out = process.argv[2];
const browser = await puppeteer.launch({ headless: 'shell', args: ['--no-sandbox'] });
for (const [label, vp] of [['desk', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }]]) {
  for (const r of routes) {
    const page = await browser.newPage(); await page.setViewport(vp);
    const errs = [];
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    page.on('requestfailed', q => errs.push('failed: ' + q.url()));
    const res = await page.goto(base + r, { waitUntil: 'networkidle0', timeout: 45000 }).catch(e => (errs.push('goto ' + e.message), null));
    await new Promise(z => setTimeout(z, 3500));
    const info = await page.evaluate(() => ({ title: document.title, lock: document.body.classList.contains('lock'), pre: document.documentElement.className, h: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > innerWidth + 1 }));
    const name = (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_'));
    await page.screenshot({ path: `${out}/${label}_${name}.png` });
    console.log(label, r, res && res.status(), JSON.stringify(info), errs.length ? '\n   ' + errs.slice(0, 6).join('\n   ') : '');
    await page.close();
  }
}
await browser.close();
