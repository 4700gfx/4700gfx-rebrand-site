
{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const FINE = matchMedia('(pointer: fine)').matches;
const MOB = () => innerWidth <= 900;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ck = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
const arr = '<span class="ar"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
if (G) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ignoreMobileResize:true}); }
if (!G || RM) document.documentElement.classList.add('nojs');

/* ---------- content ---------- */
const words = ['Web design','Development','Brand identity','E-commerce','SEO','Care'];
if (!$('#mq').hasAttribute('data-pre')) $('#mq').innerHTML = [0,1].map(()=>words.map(w=>`<span>${w}</span>`).join('')).join('');

const pal = ['#0A0A08','#16160F','#4A6572','#E8E8E8','#FFFFFF','#5A5955','#7A9299'];
const services = [
  {c:'a', t:'Web design and development', d:'Custom websites built for growth, from a single landing page to a 12-page site. Each one is designed for your customers and coded from scratch to turn visits into calls, bookings and sales.', f:'Launch, Elevate', l:['Next.js and React','Mobile first','You own the code'],
   art:'<div class="art a-web"><div class="bar"><i></i><i></i><i></i></div><div class="g"><div><div class="sk" style="height:22px;width:90%"></div><div class="sk" style="height:10px;width:70%"></div><div class="sk" style="height:10px;width:55%"></div><div class="c"></div></div><div class="sk" style="height:96px"></div></div></div>'},
  {c:'b', t:'Brand identity', d:'Stand out in a crowded market with a logo, colors, type and a brand guide that work together on your site, your socials and in print.', f:'Growth, Scale', l:['Logo concepts','Brand guide','Social kit'],
   art:'<div class="art a-brand">'+pal.map(c=>`<i style="background:${c}"></i>`).join('')+'<b>Aa</b></div>'},
  {c:'c', t:'E-commerce', d:'Shopify or custom stores with product pages, checkout and booking set up, so your shop keeps selling while you run the business.', f:'Growth, Scale', l:['Up to 25 products','Shopify or custom','Bookings'],
   art:'<div class="art a-shop"><span class="ct">Cart · 2</span><div class="pc2"><i></i><i></i></div><div class="pc2"><i></i><i></i></div><div class="pc2"><i></i><i></i></div></div>'},
  {c:'d', t:'SEO, speed and care', d:'SEO is built in from day one, with fast load times and GA4 tracking. After launch, care plans cover updates, fixes and small changes.', f:'every package', l:['On-page SEO','GA4','1 to 6 months of care'],
   art:'<div class="art a-seo"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="64" stroke="rgba(90,89,85,.35)" stroke-width="10" fill="none"/><circle class="arc" cx="80" cy="80" r="64" stroke="#7A9299" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="402" stroke-dashoffset="32" transform="rotate(-90 80 80)"/><text class="lab" x="80" y="92" text-anchor="middle">92</text><text class="cap2" x="80" y="114" text-anchor="middle">target score</text></svg><div class="bars"><div>Speed<i><b style="width:92%"></b></i></div><div>SEO<i><b style="width:96%"></b></i></div><div>Access<i><b style="width:90%"></b></i></div></div></div>'}
];
if (!$('#bento').hasAttribute('data-pre')) $('#bento').innerHTML = services.map(s=>`<article class="tile spot blur ${s.c}"><div class="top"><h3>${s.t}</h3><span class="pill">Fits ${s.f}</span></div><p>${s.d}</p><ul class="ul">${s.l.map(x=>`<li>${x}</li>`).join('')}</ul>${s.art}</article>`).join('');

const work = [
  {n:'4700 Enterprises', c:'Music and media', d:'A full relaunch for an independent label: custom-coded pages for artists, releases and booking, with layered motion throughout.', img:'enterprises', s:[['75%','traffic growth'],['#1','Google ranking'],['250%','SEO growth']]},
  {n:'The Nail Canvas', c:'Beauty', d:'A booking site that moved the salon off phone-only appointments, with automated confirmations and a gallery that sells the work.', img:'nailcanvas', s:[['2x','online bookings'],['80%','automated'],['15 hrs','saved weekly']]},
  {n:'Manifests of Hope', c:'Healthcare', d:'A rebrand and Shopify store that customers find easy to shop and the owner finds easy to run day to day.', img:'moh', s:[['75%','sales increase'],['1.5x','traffic'],['85%','mobile conversion']]},
  {n:'ZuBar South Florida', c:'Hospitality', d:'A branded landing page for a South Florida lounge, built to turn first visits into reservations and event leads.', img:'zubar', s:[['58%','lower bounce'],['4.2 min','avg. session'],['30%','more leads']]},
  {n:'Brave Guidance Counseling', c:'Mental health care', d:'A first website for a private counseling practice, with calm design, clear services and lead capture built in.', img:'braveguidance', s:[['65%','more traffic'],['92%','satisfaction'],['30%','more leads']]}
];
if (!$('#cases').hasAttribute('data-pre')) $('#cases').innerHTML = work.map(w=>`<article class="case" data-cur="view" tabindex="0" data-href="/work/${({enterprises:'enterprises',nailcanvas:'nail-canvas',moh:'moh',zubar:'zubar',braveguidance:'brave'})[w.img]}"><div class="cin spot"><div class="img"><div class="par"><img src="/img/${w.img}.webp" alt="${esc(w.n)} website" loading="lazy" decoding="async"></div></div><span class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><div class="tx"><div class="k"><span class="pill">${esc(w.c)}</span></div><h3>${esc(w.n)}</h3><p class="mut">${esc(w.d)}</p><div class="nums">${w.s.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div><span class="dim" aria-hidden="true"></span></div></article>`).join('');

const quotes = [
  {n:'Hope Simmons', r:'Founder and CEO, Manifests of Hope', q:'I needed a website rebrand that was easy for customers to navigate as well as maintain the look that I was going for. There was communication through the entire process to ensure I received exactly what I wanted.', s:[['75%','sales'],['1.5x','traffic']]},
  {n:'Maria Bharosigh', r:'CEO and Owner, ZuBar South Florida', q:'I came with an unclear mind of what I wanted for my brand & Shekelton was able to take all of my concerns and put together a beautifully branded website. 10/10 would recommend.', s:[['58%','lower bounce'],['30%','leads']]},
  {n:'Melant Edenfield', r:'Owner, The Nail Canvas', q:'Mr. Shekelton is very professional and is a master at his craft. The communication was the best I\u2019ve ever received from a business. 1000% recommend.', s:[['2x','bookings'],['15hrs','saved weekly']]},
  {n:'Sylvia Dowers', r:'CEO and Counselor, Brave Guidance Counseling Services', q:'It is beautifully designed with such professional and creative touch that immediately captures your eye! Navigation is intuitive, allowing my visitors to find key information quickly.', s:[['65%','traffic'],['92%','satisfaction']]},
  {n:'Tavares Kidd', r:'CEO and Executive Producer, 4700 Enterprises', q:'4700 GFX Studios really brought our vision to life! The site runs smooth, looks amazing on mobile, and helped us elevate how we present our artists online.', s:[['#1','Google ranking'],['250%','SEO growth']]}
];
const ini = n => n.split(' ').map(x=>x[0]).join('').slice(0,2);
if (!$('#rail').hasAttribute('data-pre')) $('#rail').innerHTML = quotes.map(q=>`<article class="qc spot blur"><div class="qm" aria-hidden="true">\u201C</div><blockquote>${esc(q.q)}</blockquote><div class="k">${q.s.map(x=>`<span class="pill"><b>${esc(x[0])}</b>${esc(x[1])}</span>`).join('')}</div><div class="who"><span class="av" aria-hidden="true">${ini(q.n)}</span><div><div class="nm">${esc(q.n)}</div><div class="rl">${esc(q.r)}</div></div></div></article>`).join('');
if (!$('#qd').hasAttribute('data-pre')) $('#qd').innerHTML = quotes.map((_,i)=>`<i class="${i?'':'on'}"><b></b></i>`).join('');

const ic = {cal:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'};
const steps = [
  {t:'Audit', w:'Free · about 5 minutes to watch', d:'Send your site and one goal. You get a short Loom video that walks through what is holding the site back and what to fix first.', l:['Speed, mobile and SEO checked on real devices','Three fixes ranked by impact','No call or commitment needed']},
  {t:'Plan', w:'Week 1', d:'A one-hour kickoff call to learn your business, then a sitemap, wireframes and a fixed quote with a launch date, all before any code is written.', l:['1-hour kickoff call','Sitemap and wireframes','Fixed price and launch date']},
  {t:'Build', w:'2 to 8 weeks, by package', d:'We custom-code the site in Next.js with 2 to 3 design reviews along the way. Every page is tested on real phones and tuned for a 90+ speed score.', l:['2 to 3 design reviews','Tested on iPhone, Android and desktop','Speed and SEO built in']},
  {t:'Launch', w:'Launch day and after', d:'We connect your domain, SSL and analytics, then send training videos. Every package includes 1 to 6 months of care, and you own all the code.', l:['Domain, SSL and GA4 set up','Training videos for your team','1 to 6 months of care included']}
];
if (!$('#stage').hasAttribute('data-pre')) $('#stage').innerHTML = steps.map((s,i)=>`<h3 style="opacity:${i?0:1}">${[...s.t].map(c=>`<span>${c}</span>`).join('')}</h3>`).join('');
if (!$('#pmeta').hasAttribute('data-pre')) $('#pmeta').innerHTML = steps.map((s,i)=>`<div class="pm${i?'':' on'}"><span class="when">${ic.cal}${s.w}</span><p>${s.d}</p><ul>${s.l.map(x=>`<li>${ck}${x}</li>`).join('')}</ul></div>`).join('');
const codeW = [[46,'s',30],[18,'w',52],[30,'',40],[22,'w',28],[54,'s',20],[16,'',60],[38,'w',24],[26,'s',44],[44,'',18],[20,'w',36]];
if (!$('#code').hasAttribute('data-pre')) $('#code').innerHTML = codeW.map((r,i)=>`<div class="cl"><em>${i+1}</em><i class="${r[1]}" style="width:${r[0]}%"></i><i style="width:${r[2]}%"></i></div>`).join('');
const faqs = [
  ['Are there any hidden fees?','No. The price you see is the price you pay. After your free care period ends, optional maintenance is $100 to $150 a month, and you are never locked in.'],
  ['How long does a project take?','Launch takes 2 to 4 weeks, Elevate 4 to 6, Growth 6 to 8 and Scale 8 to 10, from kickoff to launch. Rush delivery is available for an extra fee.'],
  ['How involved do I need to be?','Plan on a 1-hour kickoff call, 2 to 3 design reviews, content approval and a final review before launch. We handle the rest.'],
  ['Do I own the website and the code?','Yes. After final payment you own all the code, designs and assets, with no licensing fees. You can host it anywhere or hire anyone to work on it.'],
  ['Can I upgrade my package later?','Yes. If you upgrade during the project you pay only the difference. After launch, what you paid is credited toward the bigger package.'],
  ['How can I pay?','All major cards, PayPal and bank transfers, processed securely through Stripe. Growth and Scale can be paid in installments.']
];
if (!$('#faq').hasAttribute('data-pre')) $('#faq').innerHTML = faqs.map((f,i)=>`<div class="qa"><button type="button" aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${f[0]}<span class="pl2" aria-hidden="true"></span></button><div class="ans" id="fa${i}" role="region" aria-labelledby="fq${i}"><p>${f[1]}</p></div></div>`).join('');
$('#faq').addEventListener('click', e=>{
  const b = e.target.closest('button'); if (!b) return;
  const qa = b.parentElement, a = qa.querySelector('.ans'), open = !qa.classList.contains('open');
  qa.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  if (G && !RM){ gsap.to(a,{height:open?'auto':0,duration:.6,ease:'expo.out'}); if (open) gsap.fromTo(a.firstChild,{y:-10,opacity:0},{y:0,opacity:1,duration:.6,ease:'expo.out'}); }
  else a.style.height = open ? 'auto' : '0';
});

const tIc = {
  rocket:'<svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 9-9c2 0 3 1 3 3a22 22 0 0 1-9 9z"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>',
  layers:'<svg viewBox="0 0 24 24"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>',
  crown:'<svg viewBox="0 0 24 24"><path d="m2 6 4.5 12h11L22 6l-6 5-4-7-4 7z"/></svg>'
};
const tiers = [
  {n:'Launch', ic:'rocket', v:500, pv:null, wk:[2,4], b:'New businesses and solo founders', f:['Single page, up to 5 sections','Basic brand guide','Contact form, SSL and basic SEO','1 month of maintenance']},
  {n:'Elevate', ic:'up', v:1000, pv:null, wk:[4,6], b:'Established small businesses and practices', f:['3 to 5 custom-coded pages','Email marketing and automation','GA4 analytics set up','1 month of maintenance']},
  {n:'Growth', ic:'layers', v:1500, pv:[500,3], wk:[6,8], b:'Growing businesses that need a brand and a site', f:['3 logo concepts and an 8 to 10 page brand guide','5 to 8 pages with a blog or CMS','Store with up to 10 products','30 social media graphics','3 months of maintenance'], hot:1},
  {n:'Scale', ic:'crown', v:2500, pv:[625,4], wk:[8,10], plus:1, b:'Established brands and multi-location businesses', f:['4 logo concepts and a full brand system','8 to 12 pages with custom features','Store with up to 25 products','4-hour photography session','6 months of maintenance']}
];
const fmt = n => Math.round(n).toLocaleString('en-US');
const priceOf = (t,mode) => mode==='plan' && t.pv ? t.pv[0] : t.v;
const noteOf = (t,mode) => mode==='plan' ? (t.pv ? `per payment, ${t.pv[1]} payments` : 'paid in full') : (t.plus ? 'starting price, one-time' : 'one-time payment');
if (!$('#tiers').hasAttribute('data-pre')) $('#tiers').innerHTML = tiers.map((t,i)=>`<article class="tier spot blur${t.hot?' hot':''}" data-i="${i}">${t.hot?'<span class="band"><i></i>Most popular · payment plan available</span>':''}<span class="sheen" aria-hidden="true"></span>
  <div class="th"><span class="ti">${tIc[t.ic]}</span><div><div class="nm">${t.n}</div><div class="bf">${t.b}</div></div></div>
  <div class="pr"><span class="cur">$</span><span class="amt" data-v="${t.v}">${fmt(t.v)}</span>${t.plus?'<span class="plus">+</span>':''}</div>
  <div class="pnote">${noteOf(t,'full')}</div>
  <div class="wk"><div class="wkl"><span>Timeline</span><b>${t.wk[0]} to ${t.wk[1]} weeks</b></div><div class="wkb"><i style="left:${t.wk[0]*10}%;width:${(t.wk[1]-t.wk[0])*10}%"></i></div></div>
  <div class="hr"></div><div class="inc">What's included</div>
  <ul>${t.f.map(x=>`<li>${ck}<span>${x}</span></li>`).join('')}</ul>
  <a class="btn ${t.hot?'p':'o'} sm" href="#audit">Start with ${t.n}${t.hot?arr:'<span>→</span>'}</a></article>`).join('');
function setPrices(mode){
  $$('#tiers .tier').forEach((el,i)=>{
    const t = tiers[i], a = el.querySelector('.amt'), from = +a.dataset.v, to = priceOf(t,mode);
    a.dataset.v = to; el.querySelector('.pnote').textContent = noteOf(t,mode);
    if (G && !RM && from!==to){ const o = {v:from}; gsap.to(o,{v:to,duration:.9,ease:'expo.out',onUpdate:()=>a.textContent = fmt(o.v)}); gsap.fromTo(el.querySelector('.pr'),{y:10,opacity:.4},{y:0,opacity:1,duration:.6,ease:'expo.out'}); }
    else a.textContent = fmt(to);
  });
}
// mobile carousel dots
$('#tiers').addEventListener('scroll', ()=>{ const tl = $('#tiers'), c = tl.children[0]; const i = Math.round(tl.scrollLeft/(c.offsetWidth+12)); $$('#tdots i').forEach((d,j)=>d.classList.toggle('on', j===i)); }, {passive:true});
// gentle 3D tilt on desktop
if (FINE && G && !RM) $$('#tiers .tier').forEach(el=>{
  const rx = gsap.quickTo(el,'rotationX',{duration:.8,ease:'power3'}), ry = gsap.quickTo(el,'rotationY',{duration:.8,ease:'power3'}), yy = gsap.quickTo(el,'y',{duration:.8,ease:'power3'});
  el.addEventListener('pointermove', e=>{ const r = el.getBoundingClientRect(); ry(((e.clientX-r.left)/r.width-.5)*8); rx(-((e.clientY-r.top)/r.height-.5)*6); yy(-8); });
  el.addEventListener('pointerleave', ()=>{ rx(0); ry(0); yy(0); });
});

/* form chips + timeline */
const needs = ['New website','Redesign','Brand identity','Online store','SEO and speed','Logo only'];
if (!$('#need').hasAttribute('data-pre')) $('#need').innerHTML = needs.map((n,i)=>`<button type="button" class="chip" aria-pressed="false" id="nd${i}">${ck}${n}</button>`).join('');
$('#need').addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (b){ b.setAttribute('aria-pressed', b.getAttribute('aria-pressed')!=='true'); if (G && !RM) gsap.fromTo(b,{scale:.94},{scale:1,duration:.5,ease:'back.out(3)'}); } });
const tlns = ['As soon as possible','In 1 to 2 months','In 3+ months','Not sure yet'];
const tlnShort = ['ASAP','1 to 2 months','3+ months','Not sure'];
if (!$('#tln').hasAttribute('data-pre')) $('#tln').insertAdjacentHTML('beforeend', tlns.map((b,i)=>`<label><input type="radio" name="timeline" id="tl${i}" value="${b}"${i===1?' checked':''}><span>${tlnShort[i]}</span></label>`).join(''));

/* ---------- segmented knobs ---------- */
function knob(seg){
  const k = seg.querySelector('.kn'); if (!k) return;
  const on = seg.querySelector('[aria-pressed=true]') || seg.querySelector('input:checked')?.closest('label');
  if (!on || getComputedStyle(k).display==='none') return;
  k.style.width = on.offsetWidth+'px'; k.style.transform = `translateX(${on.offsetLeft-5}px)`;
}
$('#pay').addEventListener('click', e=>{
  const b = e.target.closest('button'); if (!b) return;
  $$('#pay button').forEach(x=>x.setAttribute('aria-pressed', x===b)); knob($('#pay')); setPrices(b.dataset.m);
});
$('#tln').addEventListener('change', ()=>knob($('#tln')));
addEventListener('resize', ()=>{ knob($('#pay')); knob($('#tln')); });

/* ---------- spotlight ---------- */
function bindSpots(){ $$('.spot').forEach(el=>{ if (el._s) return; el._s = 1; el.addEventListener('pointermove', e=>{ const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX-r.left)+'px'); el.style.setProperty('--my', (e.clientY-r.top)+'px'); }); }); }
bindSpots();

/* ---------- clock ---------- */
const clk = ()=>{ try{ $('#clock').textContent = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'}).format(new Date()); }catch(e){} };
clk(); setInterval(clk, 15000);

/* ---------- nav ---------- */
const nav = $('#nav'), mm = $('#mm'), mb = $('#mb');
let lastY = 0;
function onScroll(y){
  const open = nav.classList.contains('open');
  if (!open) nav.classList.toggle('up', y > lastY && y > 200);
  nav.classList.toggle('sc', y > 40);
  lastY = y;
  $('#mbar').classList.toggle('show', y > innerHeight*.6);
  const secs = ['work','services','pricing','process','quotes'];
  let cur = ''; secs.forEach(id=>{ const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight*.4) cur = id; });
  $$('.nl a').forEach(a=>a.classList.toggle('on', a.getAttribute('href')==='#'+cur));
}
const hl = $('.nl .hl');
$$('.nl a').forEach(a=>a.addEventListener('pointerenter', ()=>{ hl.style.opacity = 1; hl.style.width = a.offsetWidth+'px'; hl.style.transform = `translateX(${a.offsetLeft}px)`; }));
$('.nl').addEventListener('pointerleave', ()=>hl.style.opacity = 0);
function setMenu(o){
  nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o);
  if (!G || RM){ mm.style.height = o ? 'auto' : '0'; return; }
  if (o){ gsap.to(mm,{height:'auto',duration:.7,ease:'expo.out'}); gsap.fromTo('#mm .big2, #mm .row',{y:30,opacity:0},{y:0,opacity:1,duration:.7,stagger:.05,ease:'expo.out',delay:.05}); }
  else gsap.to(mm,{height:0,duration:.5,ease:'expo.inOut'});
}
mb.addEventListener('click', ()=>setMenu(!nav.classList.contains('open')));

/* ---------- smooth scroll + anchor links ---------- */
let lenis = null;
if (!RM && typeof Lenis !== 'undefined'){
  lenis = new Lenis({lerp:.09, smoothWheel:true});
  if (G){ lenis.on('scroll', e=>{ ScrollTrigger.update(); onScroll(e.scroll); }); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0); }
  else { const raf = t=>{ lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); lenis.on('scroll', e=>onScroll(e.scroll)); }
}
addEventListener('scroll', ()=>{ if (!lenis) onScroll(scrollY); }, {passive:true});
function leave(href){
  const wp = $('#wipe'); if (!G || RM){ location.href = href; return; }
  gsap.timeline({onComplete:()=>{ location.href = href; }}).set(wp,{display:'grid',yPercent:100}).to(wp,{yPercent:0,duration:.6,ease:'expo.inOut'}).fromTo('#wipe img',{opacity:0,scale:.9},{opacity:1,scale:1,duration:.35},'-=.2');
}
addEventListener('pageshow', e=>{ if (e.persisted) $('#wipe').style.display='none'; });
document.addEventListener('click', e=>{
  const pg = [...[e.target.closest('a[href^="/"]')]].find(a=>a && !/^\/(\/|api\/)/.test(a.getAttribute('href')) && a.getAttribute('href').split('#')[0] !== location.pathname);
  if (pg && !pg.target){ e.preventDefault(); if (nav.classList.contains('open')) setMenu(false); leave(pg.getAttribute('href')); return; }
  const card = e.target.closest('[data-href]'); if (card && !e.target.closest('a,button')){ leave(card.dataset.href); return; }
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href'); if (id.length < 2) { e.preventDefault(); return; }
  const t = document.querySelector(id); if (!t) return;
  e.preventDefault(); if (nav.classList.contains('open')) setMenu(false);
  if (lenis) lenis.scrollTo(t,{offset: id==='#hero'?0:-70, duration:1.4}); else t.scrollIntoView({behavior: RM?'auto':'smooth'});
});
$('#tt').addEventListener('click', ()=> lenis ? lenis.scrollTo(0,{duration:1.6}) : scrollTo({top:0,behavior:'smooth'}));

/* ---------- quotes rail ---------- */
const rail = $('#rail'), cards = () => $$('#rail .qc');
const step = d => { const c = cards()[0]; rail.scrollBy({left: d*(c.offsetWidth+16), behavior:'smooth'}); };
$('#qp').addEventListener('click', ()=>step(-1)); $('#qn').addEventListener('click', ()=>step(1));
rail.addEventListener('keydown', e=>{ if (e.key==='ArrowRight'){ e.preventDefault(); step(1);} if (e.key==='ArrowLeft'){ e.preventDefault(); step(-1);} });
rail.addEventListener('scroll', ()=>{ const c = cards(); const i = Math.round(rail.scrollLeft/(c[0].offsetWidth+16)); $$('#qd i').forEach((d,j)=>d.classList.toggle('on', j<=i)); }, {passive:true});
if (FINE){ let down = false, sx = 0, sl = 0, moved = false;
  rail.addEventListener('pointerdown', e=>{ down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
  addEventListener('pointermove', e=>{ if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4){ moved = true; rail.classList.add('drag'); } rail.scrollLeft = sl - dx; });
  addEventListener('pointerup', ()=>{ if (!down) return; down = false; rail.classList.remove('drag'); if (moved){ const c = cards()[0], w = c.offsetWidth+16; rail.scrollTo({left: Math.round(rail.scrollLeft/w)*w, behavior:'smooth'}); } });
}

/* ---------- forms (preview only) ---------- */
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const rules = { name:v=>v.trim().length>1, email:emailOk, package:v=>!!v, details:v=>v.trim().length>=20, phone:v=>v.replace(/\D/g,'').length>=10, site:v=>/\.[a-z]{2,}/i.test(v.trim()) };
function fieldOf(fd){ return fd.querySelector('input,select,textarea'); }
function check(fd){ const k = fd.dataset.req || fd.dataset.opt || fd.dataset.lreq; const v = fieldOf(fd).value; const ok = rules[k](v); fd.classList.toggle('val', ok && v!==''); if (ok) fd.classList.remove('bad'); return ok; }
function progress(){
  const req = $$('#af [data-req]'); const done = req.filter(fd=>rules[fd.dataset.req](fieldOf(fd).value)).length;
  $('#fpi').style.transform = `scaleX(${done/req.length})`; $('#fpt').textContent = done===req.length ? 'Ready to send' : `${done} of ${req.length} required`;
}
$$('#af .fd, #lf .fd').forEach(fd=>{ const f = fieldOf(fd); f.addEventListener('input', ()=>{ check(fd); progress(); }); f.addEventListener('change', ()=>{ check(fd); progress(); }); f.addEventListener('blur', ()=>{ if (fd.dataset.req || fd.dataset.lreq){ if (f.value && !check(fd)) fd.classList.add('bad'); } }); });
$('#fg').addEventListener('input', e=>{ const n = e.target.value.length; $('#cnt').textContent = `${n} / 500`; $('#cnt0').textContent = n>=20 ? 'Looks good' : `${20-n} more characters`; });
function shake(el){ if (G && !RM) gsap.fromTo(el,{x:-8},{x:0,duration:.6,ease:'elastic.out(1,.3)'}); }
function submitBusy(btn, then, f, kind, out){ btn.classList.add('busy'); btn.disabled = true; GFXLead.send(f, kind).then(ok=>{ btn.classList.remove('busy'); btn.disabled = false; if (ok) then(); else if (out) out.textContent = GFXLead.fail; }); }
$('#af').addEventListener('submit', e=>{
  e.preventDefault();
  const bad = $$('#af [data-req]').filter(fd=>!check(fd));
  bad.forEach(fd=>fd.classList.add('bad'));
  if (bad.length){ $('#fm').textContent = bad.length===1 ? 'One detail still needs a look.' : `${bad.length} details still need a look.`; fieldOf(bad[0]).focus(); shake('#af'); return; }
  $('#fm').textContent = '';
  submitBusy($('#fbt'), ()=>{ $('#fbox').classList.add('ok'); if (G && !RM) gsap.from('#fbox .done > *',{y:20,opacity:0,duration:.6,stagger:.08,ease:'power3.out'}); $('#af').reset(); $$('#af .fd').forEach(fd=>fd.classList.remove('val','bad')); $$('#need .chip').forEach(c=>c.setAttribute('aria-pressed','false')); $('#cnt').textContent='0 / 500'; $('#cnt0').textContent='At least 20 characters'; progress(); knob($('#tln')); }, $('#af'), 'audit', $('#fm'));
});
$('#again').addEventListener('click', ()=>$('#fbox').classList.remove('ok'));
$('#lf').addEventListener('submit', e=>{
  e.preventDefault();
  const bad = $$('#lf [data-lreq]').filter(fd=>!check(fd)); bad.forEach(fd=>fd.classList.add('bad'));
  if (bad.length){ fieldOf(bad[0]).focus(); shake('#lf'); return; }
  submitBusy($('#lbt'), ()=>{ $('#lmf').classList.add('ok'); if (G && !RM) gsap.from('#lmf .lmdone > *',{y:16,opacity:0,duration:.6,stagger:.08,ease:'power3.out'}); }, $('#lf'), 'checklist');
});
progress();
$('#nf').addEventListener('submit', e=>{ e.preventDefault(); const v = $('#ne').value.trim(); if (!/.+@.+\..+/.test(v)){ $('#nm').textContent = 'Enter an email address.'; return; } $('#nm').textContent = 'Sending...'; GFXLead.send($('#nf'), 'checklist-footer').then(ok=>{ $('#nm').textContent = ok ? 'Thanks. The checklist is on its way to your inbox.' : GFXLead.fail; if (ok) $('#nf').reset(); }); });

/* ---------- cursor + magnetic ---------- */
if (FINE && G && !RM){
  const cur = $('#cur'), dot = $('#dot');
  const cx = gsap.quickTo(cur,'x',{duration:.5,ease:'power3'}), cy = gsap.quickTo(cur,'y',{duration:.5,ease:'power3'});
  const dx = gsap.quickTo(dot,'x',{duration:.1}), dy = gsap.quickTo(dot,'y',{duration:.1});
  addEventListener('pointermove', e=>{ cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
  document.addEventListener('pointerover', e=>{ const v = e.target.closest('[data-cur="view"]'); const h = e.target.closest('a,button,.chip,label,input,textarea'); cur.classList.toggle('view', !!v); cur.classList.toggle('hov', !v && !!h); });
  $$('.mag').forEach(m=>{
    const xt = gsap.quickTo(m,'x',{duration:.6,ease:'elastic.out(1,.4)'}), yt = gsap.quickTo(m,'y',{duration:.6,ease:'elastic.out(1,.4)'});
    m.addEventListener('pointermove', e=>{ const r = m.getBoundingClientRect(); xt((e.clientX-r.left-r.width/2)*.25); yt((e.clientY-r.top-r.height/2)*.35); });
    m.addEventListener('pointerleave', ()=>{ xt(0); yt(0); });
  });
  // hero glow follows the cursor slowly (background only)
  const ox = gsap.quickTo('#orb','xPercent',{duration:2,ease:'power2'}), oy = gsap.quickTo('#orb','yPercent',{duration:2,ease:'power2'});
  $('#hero').addEventListener('pointermove', e=>{ ox((e.clientX/innerWidth-.5)*30); oy((e.clientY/innerHeight-.5)*30); });
}

/* ---------- motion ---------- */
function intro(){
  document.body.classList.remove('lock');
  if (!G || RM) return;
  const tl = gsap.timeline({defaults:{ease:'expo.out'}});
  tl.from('#bg .gr',{opacity:0,yPercent:-4,duration:1.8,ease:'power2.out'},0)
    .from('.hlogo .ring, .hlogo .halo',{scale:.6,opacity:0,duration:1.8,stagger:.1,ease:'expo.out'},.3)
    .from('#hero h1 .ln>span',{yPercent:110,duration:1.3,stagger:.1},.25)
    .from('#hlogo',{opacity:0,scale:.92,filter:'blur(14px)',duration:1.6,ease:'power3.out'},.35)
    .from('#hero .rv',{y:30,opacity:0,duration:1.1,stagger:.08},.6)
    .from('#nav',{yPercent:-160,duration:1.2},.5)
    .from('.hbot .w > *',{y:20,opacity:0,duration:1,stagger:.08},.9);
}
const pre = $('#pre');
if (!G || RM){ pre.remove(); intro(); }
else {
  const o = {v:0};
  gsap.timeline()
    .to('#pre img',{opacity:1,duration:.6,ease:'power2.out'})
    .to(o,{v:100,duration:1.1,ease:'power2.inOut',onUpdate:()=>$('#pcn').textContent = Math.round(o.v)},0)
    .to('#pre .bar i',{scaleX:1,duration:1.1,ease:'power2.inOut'},0)
    .to('#pre .in',{y:-20,opacity:0,duration:.5,ease:'power2.in'},1.15)
    .to(pre,{yPercent:-100,duration:.9,ease:'expo.inOut',onStart:intro,onComplete:()=>pre.remove()},1.3);
}

if (G && !RM){
  // background glow drifts slowly with the page
  gsap.to('#bg .o1',{yPercent:40,ease:'none',scrollTrigger:{start:0,end:'max',scrub:1.2}});
  gsap.to('#bg .o2',{yPercent:-30,ease:'none',scrollTrigger:{start:0,end:'max',scrub:1.2}});
  // floating logo + parallax out
  gsap.to('#hlogo img',{y:-12,duration:3.2,ease:'sine.inOut',yoyo:true,repeat:-1});
  gsap.to('#hlogo',{yPercent:-18,opacity:.2,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('#hero h1',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});

  // line-mask reveals for section headings
  $$('h2').forEach(h=>{ const l = h.querySelectorAll('.ln>span'); if (l.length) gsap.from(l,{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}}); });
  $$('.eye,.sh .big').forEach(el=>{ if (el.closest('#hero')) return; gsap.from(el,{y:24,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}); });

  // marquee that speeds up and flips with scroll
  const mq = gsap.to('#mq',{xPercent:-50,duration:30,ease:'none',repeat:-1});
  let dir = 1;
  ScrollTrigger.create({start:0,end:'max',onUpdate:st=>{ const v = st.getVelocity(); if (v) dir = v>0?1:-1; gsap.to(mq,{timeScale:dir*(1+Math.min(Math.abs(v)/300,6)),duration:.3,overwrite:true}); gsap.to(mq,{timeScale:dir,duration:1.2,delay:.3}); }});

  // statement: words light up as you scroll
  const stm = $('#stm'); stm.innerHTML = stm.textContent.split(' ').map(w=>`<span class="wd">${w}</span>`).join(' ');
  gsap.to('#stm .wd',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:stm,start:'top 80%',end:'bottom 45%',scrub:.5}});
  gsap.from('.st',{y:50,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.stats',start:'top 88%'}});
  $$('[data-n]').forEach(el=>{ const end = +el.dataset.n, d = +(el.dataset.d||0), s = el.dataset.s||'', o = {v:+(el.dataset.f||0)}; gsap.to(o,{v:end,duration:2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},onUpdate:()=>el.textContent = o.v.toFixed(d)+s}); });

  // bento tiles + their little animations
  gsap.from('.tile',{y:70,opacity:0,duration:1.1,stagger:.1,ease:'expo.out',clearProps:'transform',scrollTrigger:{trigger:'#bento',start:'top 82%'}});
  gsap.from('.a-brand i',{scaleY:0,duration:1,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'.a-brand',start:'top 90%'}});
  gsap.from('.a-shop .pc2',{y:40,opacity:0,duration:.9,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.a-shop',start:'top 90%'}});
  gsap.fromTo('.a-seo .arc',{attr:{'stroke-dashoffset':402}},{attr:{'stroke-dashoffset':32},duration:2,ease:'expo.out',scrollTrigger:{trigger:'.a-seo',start:'top 90%'}});
  gsap.from('.a-seo .bars b',{scaleX:0,duration:1.6,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.a-seo',start:'top 90%'}});

  // case cards: transform and opacity only, so stacking stays smooth on phones
  const cs = $$('.case');
  cs.forEach((c,i)=>{
    const cin = c.querySelector('.cin');
    gsap.fromTo(c.querySelector('.par'),{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:.8}});
    gsap.from(cin,{y:80,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 95%',once:true}});
    gsap.from(c.querySelectorAll('.tx > *'),{y:26,opacity:0,duration:1,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 75%',once:true}});
    if (cs[i+1]){
      const st = {trigger:cs[i+1],start:'top bottom',end:'top 25%',scrub:.6};
      gsap.to(cin,{scale:.88,rotationX:4,transformPerspective:1200,ease:'none',scrollTrigger:st});
      gsap.to(cin.querySelector('.dim'),{opacity:.65,ease:'none',scrollTrigger:{...st}});
    }
  });

  // quotes cards rise in
  gsap.from('.qc',{x:80,opacity:0,duration:1.1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'#rail',start:'top 85%'}});

  // process: one timeline scrubbed by scroll, so every change follows the finger smoothly
  const H = $$('#stage h3'), PM = $$('#pmeta .pm'), SC = $$('#scene .sc'), PN = $$('.pnode');
  H.forEach((h,i)=>{ if (i) gsap.set(h.children,{yPercent:110}); gsap.set(h,{opacity:1}); });
  PM.forEach((m,i)=>{ m.classList.add('on'); if (i) gsap.set(m,{autoAlpha:0,y:24}); });
  SC.forEach((c,i)=>{ c.classList.add('on'); if (i) gsap.set(c,{autoAlpha:0,scale:1.04,y:24}); });
  const mp = $$('#map path'); mp.forEach(p=>{ const L = p.getTotalLength(); gsap.set(p,{strokeDasharray:L,strokeDashoffset:L}); });
  const tc = {v:0}, rn = {v:0};
  const M = gsap.timeline({defaults:{ease:'none'}});
  // step 1 scene: tags appear, timeline fills
  M.fromTo('#sc0 .tagx',{scale:0,opacity:0},{scale:1,opacity:1,stagger:.18,duration:.14,ease:'back.out(2)'},.05)
   .fromTo('#tlf',{scaleX:0},{scaleX:1,duration:.7},0)
   .to(tc,{v:300,duration:.7,onUpdate:()=>{ const s2 = Math.round(tc.v); $('#tc').textContent = `${Math.floor(s2/60)}:${String(s2%60).padStart(2,'0')} / 5:00`; }},0);
  // transition helper
  function swap(i,at){
    M.to(H[i-1].children,{yPercent:-110,stagger:.012,duration:.16,ease:'power2.in'},at)
     .to(H[i].children,{yPercent:0,stagger:.012,duration:.2,ease:'power3.out'},at+.08)
     .to(PM[i-1],{autoAlpha:0,y:-24,duration:.14,ease:'power2.in'},at)
     .to(PM[i],{autoAlpha:1,y:0,duration:.2,ease:'power3.out'},at+.1)
     .fromTo(PM[i].querySelectorAll('li'),{x:-14,opacity:0},{x:0,opacity:1,stagger:.03,duration:.14,ease:'power3.out'},at+.16)
     .to(SC[i-1],{autoAlpha:0,scale:.95,y:-24,duration:.16,ease:'power2.in'},at)
     .to(SC[i],{autoAlpha:1,scale:1,y:0,duration:.22,ease:'power3.out'},at+.1)
     .to('#pn',{yPercent:-25*i,duration:.22,ease:'power3.inOut'},at+.04);
  }
  swap(1,.72);
  // step 2 scene: sitemap draws
  M.fromTo('#map .nd.root',{scale:.6,opacity:0},{scale:1,opacity:1,duration:.08,ease:'back.out(2)'},1.0)
   .to(mp.slice(0,4),{strokeDashoffset:0,stagger:.03,duration:.14},1.06)
   .fromTo($$('#map .nd').slice(1,5),{y:16,opacity:0,scale:.7},{y:0,opacity:1,scale:1,stagger:.04,duration:.1,ease:'back.out(2)'},1.14)
   .to(mp.slice(4),{strokeDashoffset:0,stagger:.04,duration:.1},1.32)
   .fromTo($$('#map .nd').slice(5),{y:12,opacity:0},{y:0,opacity:1,stagger:.04,duration:.1},1.4)
   .fromTo('#qt',{x:30,opacity:0},{x:0,opacity:1,duration:.14,ease:'power3.out'},1.5);
  swap(2,1.72);
  // step 3 scene: code types, preview builds, devices check in
  M.fromTo('#code .cl i',{scaleX:0},{scaleX:1,stagger:.012,duration:.05},2.0)
   .fromTo('#prev .pb',{opacity:0,y:12},{opacity:1,y:0,stagger:.03,duration:.08},2.12)
   .fromTo('#sc2 .dv',{opacity:.35},{opacity:1,stagger:.08,duration:.06},2.4)
   .fromTo('#sc2 .dv',{backgroundColor:'rgba(122,146,153,0)'},{backgroundColor:'rgba(122,146,153,.18)',stagger:.08,duration:.06},2.4);
  swap(3,2.72);
  // step 4 scene: speed ring, launch checks
  M.fromTo('#rg',{attr:{'stroke-dashoffset':327}},{attr:{'stroke-dashoffset':26},duration:.4,ease:'power2.out'},3.0)
   .to(rn,{v:92,duration:.4,ease:'power2.out',onUpdate:()=>$('#rgn').textContent = Math.round(rn.v)},3.0)
   .fromTo('#sc3 .mt',{x:24,opacity:0},{x:0,opacity:1,stagger:.06,duration:.12},3.05)
   .fromTo('#sc3 .mt em',{scaleX:0},{scaleX:1,stagger:.06,duration:.2,ease:'power2.out'},3.1)
   .to({},{duration:.3},3.7);
  ScrollTrigger.create({trigger:'#pt',start:'top top',end:'bottom bottom',animation:M,scrub:.9,
    onUpdate:st=>{ gsap.set('#prog',{scaleX:st.progress}); const k = Math.min(3,Math.floor(st.progress*4+.1)); PN.forEach((n,j)=>n.classList.toggle('on', j<=k)); }});
  gsap.from('#scene',{y:60,opacity:0,scale:.96,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#pt',start:'top 75%'}});
  gsap.from('.ptop, #sc0 .brw',{y:24,opacity:0,duration:1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#pt',start:'top 75%'}});

  // checklist + faq
  gsap.from('#lm',{y:80,scale:.97,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#lm',start:'top 88%'}});
  gsap.from('.lmi li',{x:-20,opacity:0,duration:.8,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'.lmi',start:'top 90%'}});
  gsap.from('#faq .qa',{y:30,opacity:0,duration:.9,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:'#faq',start:'top 88%'}});
  gsap.from('.cols > div',{y:40,opacity:0,duration:1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'.cols',start:'top 88%'}});

  // pricing
  gsap.from('#tiers .tier',{y:80,opacity:0,duration:1.1,stagger:.09,ease:'expo.out',scrollTrigger:{trigger:'#tiers',start:'top 85%'}});
  gsap.from('#tiers .wkb i',{scaleX:0,duration:1.2,stagger:.1,ease:'expo.out',delay:.4,scrollTrigger:{trigger:'#tiers',start:'top 80%'}});
  $$('#tiers .amt').forEach(a=>{ const o = {v:0}, to = +a.dataset.v; gsap.to(o,{v:to,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:'#tiers',start:'top 80%',once:true},onUpdate:()=>a.textContent = fmt(o.v)}); });
  gsap.from('.incl > *',{y:16,opacity:0,duration:.8,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:'.incl',start:'top 92%'}});

  // audit form
  gsap.from('#fwrap',{y:80,scale:.97,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#fwrap',start:'top 88%'}});
  gsap.from('#af > *',{y:24,opacity:0,duration:.9,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'#af',start:'top 85%'}});
  gsap.from('.perks li',{x:-20,opacity:0,duration:.8,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.perks',start:'top 90%'}});

  // final call to action grows into place
  gsap.fromTo('#bh',{scale:.82},{scale:1,ease:'none',scrollTrigger:{trigger:'#book',start:'top bottom',end:'center center',scrub:true}});
  gsap.from('#blogo',{opacity:0,y:40,filter:'blur(10px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'#blogo',start:'top 90%'}});
  gsap.from('#book .big, #book .acts',{y:30,opacity:0,duration:1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#book .big',start:'top 92%'}});

  // footer big line
  const hg = $('#huge'); hg.innerHTML = [...hg.textContent].map(c=>c===' '?' ':`<span>${c}</span>`).join('');
  gsap.from('#huge span',{yPercent:100,opacity:0,duration:1.2,stagger:.03,ease:'expo.out',scrollTrigger:{trigger:hg,start:'top 95%'}});

  addEventListener('load', ()=>{ ScrollTrigger.refresh(); knob($('#pay')); knob($('#tln')); });
} else {
  $$('.wd').forEach(w=>w.style.opacity = 1);
  $$('#steps .sp').forEach(x=>x.classList.add('on'));
}
knob($('#pay')); knob($('#tln'));
document.fonts && document.fonts.ready.then(()=>{ knob($('#pay')); knob($('#tln')); if (G) ScrollTrigger.refresh(); });
}
