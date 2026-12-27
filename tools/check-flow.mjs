// Clicks through: nav link wipe, case study slug content, contact form submit (expects the not-configured message).
import puppeteer from 'puppeteer';
const b = await puppeteer.launch({ headless: 'shell', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:3100/work', { waitUntil: 'networkidle0' }); await new Promise(z => setTimeout(z, 2500));
const links = await p.$$eval('a[href^="/work/"]', as => as.map(a => a.getAttribute('href')));
console.log('case links on /work:', [...new Set(links)]);
await Promise.all([p.waitForNavigation({ timeout: 15000 }), p.click('a[href="/work/zubar"]')]);
await new Promise(z => setTimeout(z, 2500));
console.log('after click:', p.url(), await p.$eval('h1', h => h.textContent.trim().slice(0, 40)));
await p.goto('http://localhost:3100/contact', { waitUntil: 'networkidle0' }); await new Promise(z => setTimeout(z, 2000));
const fields = await p.$$eval('form [data-req]', fs => fs.map(f => f.dataset.req));
console.log('contact required:', fields);
for (const fd of await p.$$('form [data-req]')) {
  const k = await fd.evaluate(f => f.dataset.req); const el = await fd.$('input,textarea,select');
  const val = { name: 'Test Person', email: 'test@example.com', message: 'Testing the contact form from the build.', phone: '3055550100', site: 'example.com', details: 'Testing the contact form from the build here.' }[k] || 'x';
  if (await el.evaluate(e => e.tagName) === 'SELECT') await el.select(await el.$eval('option:nth-child(2)', o => o.value)); else await el.type(val);
}
let sent = null; p.on('request', r => { if (r.url().endsWith('/api/lead')) sent = r.postData(); });
await p.click('form button[type=submit]'); await new Promise(z => setTimeout(z, 2500));
console.log('posted:', sent);
console.log('msg:', await p.$eval('form .fmsg', m => m.textContent));
const p2 = await b.newPage(); await p2.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await p2.goto('http://localhost:3100/', { waitUntil: 'networkidle0' }); await new Promise(z => setTimeout(z, 4000));
console.log('home lock after preload:', await p2.evaluate(() => document.body.classList.contains('lock')));
console.log('errors:', errs);
await b.close();
