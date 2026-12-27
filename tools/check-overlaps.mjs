// Scrolls each page at phone and tablet width, then reports text blocks that overlap other text blocks.
import puppeteer from 'puppeteer';
const base = process.argv[2] || 'http://localhost:3100';
const routes = ['/', '/work', '/work/nail-canvas', '/work/zubar', '/services', '/pricing', '/about', '/audit', '/book', '/checklist', '/contact', '/insights', '/insights/before-hiring-a-web-designer', '/privacy'];
const b = await puppeteer.launch({ headless: 'shell', args: ['--no-sandbox'] });
for (const w of [390, 768, 1280]) for (const r of routes) {
  const p = await b.newPage(); await p.setViewport({ width: w, height: 844, isMobile: w < 900, hasTouch: w < 900 });
  await p.goto(base + r, { waitUntil: 'networkidle0' }); await new Promise(z => setTimeout(z, 1500));
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await new Promise(z => setTimeout(z, 250)); }
  await new Promise(z => setTimeout(z, 1500));
  const hits = await p.evaluate(() => {
    const els = [...document.querySelectorAll('h1,h2,h3,h4,p,li,a,button,label,blockquote,b,strong,em,small,dt,dd,td,th,figcaption,span')]
      .filter(e => { if (!e.innerText || !e.innerText.trim()) return false; const s = getComputedStyle(e); if (s.visibility === 'hidden' || +s.opacity < .5) return false;
        if (e.closest('[aria-hidden="true"],.mq,.marquee,.ticker,.reel,#wipe,#cur,nav[aria-label="Menu"],.menu')) return false;
        return ![...e.children].some(c => c.innerText && c.innerText.trim()); });
    const R = els.map(e => { const r = e.getBoundingClientRect(); return { e, l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY }; }).filter(x => x.r - x.l > 2 && x.b - x.t > 2);
    const out = [];
    for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
      const a = R[i], c = R[j]; if (a.e.contains(c.e) || c.e.contains(a.e)) continue;
      const ox = Math.min(a.r, c.r) - Math.max(a.l, c.l), oy = Math.min(a.b, c.b) - Math.max(a.t, c.t);
      if (ox > 6 && oy > 6) out.push(`${a.e.innerText.trim().slice(0, 30)} <> ${c.e.innerText.trim().slice(0, 30)} (${Math.round(ox)}x${Math.round(oy)} at y${Math.round(a.t)})`);
    }
    const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 2 && getComputedStyle(e).position !== 'fixed' && !e.closest('[style*="overflow"],.rail,.gal,.mosaic,.mq,.ticker,.reel,.tiers,#tiers,.scr,.hscroll') ; }).length;
    return { out: out.slice(0, 8), n: out.length, wide };
  });
  if (hits.n || hits.wide) console.log(w, r, 'overlaps', hits.n, 'past-edge', hits.wide, '\n   ' + hits.out.join('\n   '));
  await p.close();
}
await b.close(); console.log('done');
