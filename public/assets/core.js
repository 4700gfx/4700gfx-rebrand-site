/* 4700 GFX · Blueprint design: shared behaviour */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const FINE = matchMedia('(pointer: fine)').matches;
const MOB = () => innerWidth <= 900;
const $ = (s,c=document) => c.querySelector(s), $$ = (s,c=document) => [...c.querySelectorAll(s)];
const ck = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
window.GFX = {RM, G, FINE, MOB, $, $$, ck};
if (G){ gsap.registerPlugin(ScrollTrigger); if (window.Flip) gsap.registerPlugin(Flip); ScrollTrigger.config({ignoreMobileResize:true, limitCallbacks:true}); }
if (!G || RM) document.documentElement.classList.add('nojs');
const A = G && !RM;

/* page wipe */
const wipe = $('#wipe');
function leave(href){
  if (!wipe || !A){ location.href = href; return; }
  gsap.timeline({onComplete:()=>{ location.href = href; }})
    .set(wipe,{display:'grid',clipPath:'inset(100% 0 0 0)'})
    .to(wipe,{clipPath:'inset(0% 0 0 0)',duration:.6,ease:'expo.inOut'})
    .fromTo('#wipe img',{opacity:0,y:20},{opacity:1,y:0,duration:.35,ease:'power2.out'},'-=.25');
}
if (wipe){
  if (A){ gsap.set(wipe,{display:'grid',clipPath:'inset(0 0 0% 0)'}); gsap.to('#wipe img',{opacity:0,duration:.25,delay:.1}); gsap.to(wipe,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut',delay:.15,onComplete:()=>gsap.set(wipe,{display:'none'})}); }
  else wipe.style.display = 'none';
}
GFX.leave = leave;
addEventListener('pageshow', e=>{ if (e.persisted && wipe) wipe.style.display = 'none'; });

/* nav */
const nav = $('#nav'), mm = $('#mm'), mb = $('#mb');
let lastY = 0;
function onScroll(y){
  if (nav && !nav.classList.contains('open')) nav.classList.toggle('up', y > lastY + 2 && y > 240);
  if (y < lastY - 2) nav && nav.classList.remove('up');
  lastY = y;
  const bar = $('#mbar'); if (bar) bar.classList.toggle('show', y > innerHeight*.5);
}
if (mm) mm.inert = true;   // closed menu stays out of the tab order and screen readers
function setMenu(o){
  mm.inert = !o;
  nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o);
  if (lenis) o ? lenis.stop() : lenis.start();
  if (!A){ mm.style.height = o ? 'auto' : '0'; return; }
  if (o){ gsap.to(mm,{height:'auto',duration:.7,ease:'expo.out'}); gsap.fromTo('#mm .mi, #mm .row',{y:30,opacity:0},{y:0,opacity:1,duration:.7,stagger:.04,ease:'expo.out',delay:.05}); }
  else gsap.to(mm,{height:0,duration:.5,ease:'expo.inOut'});
}
if (mb) mb.addEventListener('click', ()=>setMenu(!nav.classList.contains('open')));
addEventListener('keydown', e=>{ if (e.key === 'Escape' && nav && nav.classList.contains('open')){ setMenu(false); mb.focus(); } });

/* smooth scroll */
let lenis = null;
if (!RM && typeof Lenis !== 'undefined'){
  lenis = new Lenis({lerp:.1, smoothWheel:true});
  if (G){ lenis.on('scroll', e=>{ ScrollTrigger.update(); onScroll(e.scroll); }); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0); }
}
addEventListener('scroll', ()=>{ if (!lenis) onScroll(scrollY); }, {passive:true});
GFX.lenis = lenis;
document.addEventListener('click', e=>{
  const c = e.target.closest('[data-href]'); if (c && !e.target.closest('a,button')){ leave(c.dataset.href); return; }
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#')){
    e.preventDefault(); if (href.length < 2) return;
    const t = document.querySelector(href); if (!t) return;
    if (nav && nav.classList.contains('open')) setMenu(false);
    if (lenis) lenis.scrollTo(t,{offset:-90,duration:1.3}); else t.scrollIntoView({behavior:RM?'auto':'smooth'});
    if (t.hasAttribute('tabindex')) t.focus({preventScroll:true});
    return;
  }
  const here = location.pathname;
  if (/^\/(?!\/|api\/)[^#]*(#.*)?$/.test(href) && !a.target && !e.metaKey && !e.ctrlKey){
    if (href.split('#')[0] === here && href.includes('#')) return;
    e.preventDefault(); if (nav && nav.classList.contains('open')) setMenu(false); leave(href);
  }
});
const tt = $('#tt'); if (tt) tt.addEventListener('click', ()=> lenis ? lenis.scrollTo(0,{duration:1.6}) : scrollTo({top:0,behavior:'smooth'}));

/* Miami clock */
const clk = ()=>$$('[data-clock]').forEach(c=>{ try{ c.textContent = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'}).format(new Date()); }catch(e){} });
clk(); setInterval(clk, 15000);

/* segmented knob */
function knob(seg){
  const k = seg.querySelector('.kn'); if (!k) return;
  const on = seg.querySelector('[aria-pressed=true]'); if (!on) return;
  k.style.width = on.offsetWidth+'px'; k.style.transform = `translateX(${on.offsetLeft-4}px)`;
}
GFX.knob = knob;
const knobs = ()=>$$('.seg').forEach(knob);
addEventListener('resize', knobs); addEventListener('load', knobs); document.fonts && document.fonts.ready.then(knobs); knobs();

/* toggle chips */
$$('.chips[data-toggle]').forEach(c=>c.addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (!b) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed')!=='true'); if (A) gsap.fromTo(b,{scale:.94},{scale:1,duration:.5,ease:'back.out(3)'}); }));

/* accordions: FAQ and service rows */
function acc(btn, wrap, body){
  btn.addEventListener('click', ()=>{
    const open = !wrap.classList.contains('open');
    const group = wrap.parentElement.hasAttribute('data-one') ? $$(':scope > .open', wrap.parentElement).filter(x=>x!==wrap) : [];
    group.forEach(x=>toggle(x, x.querySelector(':scope > button'), x.querySelector('.ans,.body'), false));
    toggle(wrap, btn, body, open);
  });
}
function toggle(wrap, btn, body, open){
  wrap.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
  if (A){ gsap.to(body,{height:open?'auto':0,duration:.7,ease:'expo.out',onComplete:()=>ScrollTrigger.refresh()}); if (open) gsap.fromTo(body.firstElementChild,{y:-12,opacity:0},{y:0,opacity:1,duration:.7,ease:'expo.out'}); }
  else body.style.height = open ? 'auto' : '0';
}
$$('.qa').forEach(q=>acc(q.querySelector(':scope > button'), q, q.querySelector('.ans')));
$$('.srow').forEach(r=>{ acc(r.querySelector(':scope > button'), r, r.querySelector('.body')); if (r.classList.contains('open')) r.querySelector('.body').style.height = 'auto'; });

/* forms (preview only) */
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const rules = { name:v=>v.trim().length>1, email:emailOk, package:v=>!!v, details:v=>v.trim().length>=20, message:v=>v.trim().length>=10, phone:v=>v.replace(/\D/g,'').length>=10, site:v=>/\.[a-z]{2,}/i.test(v.trim()) };
const fieldOf = fd => fd.querySelector('input,select,textarea');
function check(fd){ const k = fd.dataset.req || fd.dataset.opt; const v = fieldOf(fd).value; const ok = rules[k] ? rules[k](v) : !!v.trim(); fd.classList.toggle('val', ok && v!==''); if (ok) fd.classList.remove('bad'); return ok; }
$$('form[data-form]').forEach(f=>{
  const box = f.closest('[data-fbox]'), req = $$('[data-req]', f), bar = $('.fprog i', f), txt = $('.fpt', f), btn = $('button[type=submit]', f), msg = $('.fmsg', f);
  const progress = ()=>{ if (!bar) return; const n = req.filter(fd=>rules[fd.dataset.req](fieldOf(fd).value)).length; bar.style.transform = `scaleX(${n/req.length})`; txt.textContent = n===req.length ? 'Ready to send' : `${n} of ${req.length} required`; };
  $$('.fd', f).forEach(fd=>{ const el = fieldOf(fd); ['input','change'].forEach(ev=>el.addEventListener(ev, ()=>{ check(fd); progress(); })); el.addEventListener('blur', ()=>{ if (fd.dataset.req && el.value && !check(fd)) fd.classList.add('bad'); }); });
  $$('textarea[maxlength]', f).forEach(t=>{ const c = t.parentElement.querySelector('.cnt'); t.addEventListener('input', ()=>{ if (c) c.textContent = `${t.value.length} / ${t.maxLength}`; }); });
  f.addEventListener('submit', e=>{
    e.preventDefault();
    const bad = req.filter(fd=>!check(fd)); bad.forEach(fd=>fd.classList.add('bad'));
    if (bad.length){ if (msg) msg.textContent = bad.length===1 ? 'One detail still needs a look.' : `${bad.length} details still need a look.`; fieldOf(bad[0]).focus(); if (A) gsap.fromTo(f,{x:-8},{x:0,duration:.6,ease:'elastic.out(1,.3)'}); return; }
    if (msg) msg.textContent = ''; btn.classList.add('busy');
    GFXLead.send(f, location.pathname.slice(1) || 'home').then(ok=>{ btn.classList.remove('busy'); if (!ok){ if (msg) msg.textContent = GFXLead.fail; return; } box.classList.add('ok'); if (G) ScrollTrigger.refresh(); });
  });
  const again = box && $('[data-again]', box); if (again) again.addEventListener('click', ()=>{ box.classList.remove('ok'); f.reset(); $$('.fd',f).forEach(fd=>fd.classList.remove('val','bad')); progress(); });
  progress();
});

/* cursor + magnetic buttons */
if (FINE && A){
  const cur = $('#cur'), dot = $('#dot');
  if (cur){
    const cx = gsap.quickTo(cur,'x',{duration:.45,ease:'power3'}), cy = gsap.quickTo(cur,'y',{duration:.45,ease:'power3'});
    const dx = gsap.quickTo(dot,'x',{duration:.08}), dy = gsap.quickTo(dot,'y',{duration:.08});
    addEventListener('pointermove', e=>{ cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener('pointerover', e=>{ const v = e.target.closest('[data-cur]'); const h = e.target.closest('a,button,.chip,label,input,select,textarea'); cur.classList.toggle('view', !!v); cur.classList.toggle('hov', !v && !!h); if (v) cur.querySelector('span').textContent = v.dataset.cur; });
  }
  $$('.mag').forEach(m=>{
    const xt = gsap.quickTo(m,'x',{duration:.6,ease:'elastic.out(1,.4)'}), yt = gsap.quickTo(m,'y',{duration:.6,ease:'elastic.out(1,.4)'});
    m.addEventListener('pointermove', e=>{ const r = m.getBoundingClientRect(); xt((e.clientX-r.left-r.width/2)*.22); yt((e.clientY-r.top-r.height/2)*.3); });
    m.addEventListener('pointerleave', ()=>{ xt(0); yt(0); });
  });
}

/* ticker */
$$('.tick .tr, .reel .tr').forEach(tr=>{
  tr.innerHTML += tr.innerHTML;
  if (!A) return;
  const tw = gsap.to(tr,{xPercent:-50,ease:'none',duration:tr.closest('.reel')?60:38,repeat:-1});
  if (tr.closest('.reel') && FINE){ tr.addEventListener('pointerenter',()=>gsap.to(tw,{timeScale:.15,duration:.6})); tr.addEventListener('pointerleave',()=>gsap.to(tw,{timeScale:1,duration:.6})); }
  ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{ const v = s.getVelocity(); gsap.to(tw,{timeScale:v<0?-1:1,duration:.3,overwrite:true}); }});
});

/* statement words */
$$('[data-words]').forEach(el=>{
  const walk = n => { [...n.childNodes].forEach(c=>{ if (c.nodeType===3){ const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t=>{ if (!t) return; if (/^\s+$/.test(t)) f.appendChild(document.createTextNode(t)); else { const s = document.createElement('span'); s.className='wd'; s.textContent=t; f.appendChild(s); } }); c.replaceWith(f); } else if (c.nodeType===1 && !c.classList.contains('fr')) walk(c); }); };
  walk(el);
  if (A) gsap.to(el.querySelectorAll('.wd'),{opacity:1,stagger:.06,ease:'none',scrollTrigger:{trigger:el,start:'top 82%',end:'bottom 45%',scrub:.6}});
  else el.querySelectorAll('.wd').forEach(w=>w.style.opacity=1);
});


/* ---------- hover and touch layer ---------- */
function sweep(c){ if (!A) return; const sw = c.querySelector('.sweep'); if (sw) gsap.fromTo(sw,{yPercent:-110,opacity:1},{yPercent:260,opacity:0,duration:1.1,ease:'power2.inOut',overwrite:true}); }
if (FINE && A){
  // 3D tilt and spotlight on project cards and price cards
  $$('[data-tilt], .tier, .bx, .vc').forEach(el=>{
    const strong = el.matches('[data-tilt]') ? .55 : .5;
    const rx = gsap.quickTo(el,'rotationX',{duration:.8,ease:'power3'}), ry = gsap.quickTo(el,'rotationY',{duration:.8,ease:'power3'}), yy = gsap.quickTo(el,'y',{duration:.8,ease:'power3'});
    gsap.set(el,{transformPerspective:1000}); el.style.transition = 'box-shadow .6s var(--out)';
    el.addEventListener('pointermove', e=>{ const r = el.getBoundingClientRect(), x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height; ry((x-.5)*7*strong); rx(-(y-.5)*5*strong); yy(-6); const im = el.querySelector('.im'); if (im){ const q = im.getBoundingClientRect(); im.style.setProperty('--mx',(e.clientX-q.left)+'px'); im.style.setProperty('--my',(e.clientY-q.top)+'px'); } });
    el.addEventListener('pointerleave', ()=>{ rx(0); ry(0); yy(0); });
  });
  $$('.wk').forEach(c=>c.addEventListener('pointerenter', ()=>sweep(c)));
  // floating screenshot that follows the cursor over closed service rows
  const rows = $$('.srow');
  if (rows.length){
    const hov = document.createElement('div'); hov.id = 'hov'; hov.innerHTML = '<img alt="">'; document.body.appendChild(hov);
    const hx = gsap.quickTo(hov,'x',{duration:.6,ease:'power3'}), hy = gsap.quickTo(hov,'y',{duration:.6,ease:'power3'});
    const show = on => gsap.to(hov,{opacity:on?1:0,scale:on?1:.6,rotation:on?0:-4,duration:.5,ease:'expo.out',overwrite:'auto'});
    rows.forEach(r=>{
      const btn = r.querySelector(':scope > button'), src = r.querySelector('.shot .fg');
      btn.addEventListener('pointerenter', e=>{ if (r.classList.contains('open') || !src) return; hov.firstChild.src = src.src; gsap.set(hov,{x:e.clientX,y:e.clientY}); show(true); });
      btn.addEventListener('pointermove', e=>{ hx(e.clientX+40); hy(e.clientY); if (r.classList.contains('open')) show(false); });
      btn.addEventListener('pointerleave', ()=>show(false));
      btn.addEventListener('click', ()=>show(false));
    });
  }
}
if (!FINE && A){
  // touch: a card lights up while it sits in the middle of the screen
  $$('.wk').forEach(c=>{ if (c.closest('.mosaic') && innerWidth<=600) return; ScrollTrigger.create({trigger:c,start:'top 68%',end:'bottom 32%',toggleClass:'act',onEnter:()=>sweep(c),onEnterBack:()=>sweep(c)}); });
}
// blueprint labels: the section name types itself in
if (A){
  const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/';
  $$('[data-meta]').forEach(m=>{
    const t = m.children[1]; if (!t) return; const fin = t.textContent; t.classList.add('scr');
    ScrollTrigger.create({trigger:m,start:'top 92%',once:true,onEnter:()=>{ let f = 0; const n = fin.length; const id = setInterval(()=>{ f++; t.textContent = fin.split('').map((c,i)=> i < f/2 || c===' ' ? c : CH[Math.random()*CH.length|0]).join(''); if (f >= n*2){ clearInterval(id); t.textContent = fin; } }, 28); }});
  });
}

/* phone carousel for the home project cards */
const mos = $('#mos');
if (mos){
  const cards = [...mos.children], dots = $$('#mdots i'), cnt = $('#mcount'); let last = -1, raf = 0;
  const upd = ()=>{ raf = 0; if (innerWidth > 600){ cards.forEach(c=>{ c.style.transform = ''; c.style.opacity = ''; }); return; }
    const L = mos.getBoundingClientRect().left + parseFloat(getComputedStyle(mos).paddingLeft), w = cards[0].offsetWidth + 10; let best = 0, bd = 1e9;
    cards.forEach((c,i)=>{ const d = (c.getBoundingClientRect().left - L)/w; if (Math.abs(d) < bd){ bd = Math.abs(d); best = i; } if (!RM){ const k = Math.min(1, Math.abs(d)); c.style.transform = `scale(${1 - k*.06})`; c.style.opacity = 1 - k*.35; } });
    if (best !== last){ last = best; cards.forEach((c,i)=>c.classList.toggle('act', i===best)); dots.forEach((d,i)=>d.classList.toggle('on', i===best)); if (cnt) cnt.textContent = `${String(best+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`; sweep(cards[best]); } };
  mos.addEventListener('scroll', ()=>{ if (!raf) raf = requestAnimationFrame(upd); }, {passive:true});
  addEventListener('resize', upd); upd();
}

/* shared motion */
if (A){
  // page head intro
  const ph = $('.ph');
  if (ph){
    const tl = gsap.timeline({defaults:{ease:'expo.out'},delay:.35});
    tl.from('.ph h1 .ln>span',{yPercent:110,duration:1.2,stagger:.08},0)
      .from('.ph [data-in]',{y:28,opacity:0,duration:1,stagger:.07},.25)
      .from('.ph .meta i',{scaleX:0,duration:1.4},.1)
      .from('.ph .xh',{scale:0,rotation:90,duration:.9,stagger:.1},.3)
      .from('#nav .bar',{y:-90,opacity:0,duration:1.1},0);
  }
  $$('.phimg img[data-par], [data-par]').forEach(im=>gsap.fromTo(im,{yPercent:-6,scale:1.12},{yPercent:6,scale:1.12,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:.8}}));
  // headings with masks
  $$('h2, h3.hx').forEach(h=>{ const l = h.querySelectorAll('.ln>span'); if (l.length && !h.closest('.ph')) gsap.from(l,{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%'}}); });
  $$('[data-meta]').forEach(m=>{ if (m.closest('.ph')) return; gsap.from(m.children,{y:14,opacity:0,duration:.8,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:m,start:'top 92%'}}); gsap.from(m.querySelector('i'),{scaleX:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:m,start:'top 92%'}}); });
  $$('.selx .fr').forEach(f=>{ gsap.from(f,{clipPath:'inset(0 100% 0 0)',duration:1.1,ease:'expo.inOut',scrollTrigger:{trigger:f,start:'top 85%'}}); gsap.from(f.querySelectorAll('i,em'),{scale:0,opacity:0,duration:.5,stagger:.06,ease:'back.out(3)',delay:.7,scrollTrigger:{trigger:f,start:'top 85%'}}); });
  $$('[data-rv]').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
  $$('[data-st]').forEach(el=>gsap.from(el.children,{y:50,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  $$('[data-clip]').forEach(el=>gsap.from(el,{clipPath:'inset(12% 12% 12% 12% round 24px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
  $$('[data-n]').forEach(el=>{ const end = +el.dataset.n, d = +(el.dataset.d||0), s = el.dataset.s||'', p = el.dataset.p||'', o = {v:+(el.dataset.f||0)}; gsap.to(o,{v:end,duration:2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},onUpdate:()=>el.textContent = p+o.v.toFixed(d)+s}); });
  const gmm = gsap.matchMedia();
  gmm.add('(min-width: 901px)', ()=>{
    $$('.mosaic, .wgrid').forEach(g=>gsap.from(g.children,{y:50,opacity:0,clipPath:'inset(0 0 30% 0 round 18px)',duration:1,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:g,start:'top 88%'}}));
      });
  gmm.add('(max-width: 900px)', ()=>{
    // phones: one light reveal per card as it scrolls in, no scrubbed transforms
    $$('.wgrid > *').forEach(c=>gsap.from(c,{y:36,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 92%'}}));
    $$('.mosaic').forEach(g=>gsap.from(g.children,{x:innerWidth<=600?70:0,y:innerWidth<=600?0:36,opacity:0,duration:.9,stagger:.07,ease:'expo.out',clearProps:'transform,opacity',onComplete:()=>g.dispatchEvent(new Event('scroll')),scrollTrigger:{trigger:g,start:'top 88%'}}));
  });
  // screenshots unroll when they enter
  $$('.srow .shot, .bx.img, .gal figure, .shotf .vp').forEach(el=>gsap.from(el,{clipPath:'inset(0 0 100% 0)',duration:1.3,ease:'expo.inOut',scrollTrigger:{trigger:el,start:'top 90%'}}));
  const hg = $('#huge'); if (hg){ hg.innerHTML = hg.textContent.split(' ').map(w=>`<span class="wd">${[...w].map(c=>`<span>${c}</span>`).join('')}</span>`).join(' '); gsap.from('#huge .wd>span',{yPercent:100,opacity:0,duration:1.2,stagger:.025,ease:'expo.out',scrollTrigger:{trigger:hg,start:'top 98%'}}); }
  const bh = $('#bh'); if (bh) gsap.fromTo(bh,{scale:.86},{scale:1,ease:'none',scrollTrigger:{trigger:bh,start:'top bottom',end:'center 55%',scrub:true}});
  $$('.floor').forEach(f=>gsap.fromTo(f,{rotationX:72,transformPerspective:700},{rotationX:60,transformPerspective:700,ease:'none',scrollTrigger:{trigger:f.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  // inner page heads: the headline drifts up and fades and the glow sinks as the page scrolls on (tablet and up)
  gsap.matchMedia().add('(min-width: 601px)', ()=>{
    $$('.ph').forEach(ph=>{
      const st = ()=>({trigger:ph, start:'top top', end:'bottom top', scrub:.6});
      const h = ph.querySelector('h1'); if (h) gsap.to(h,{y:-70, opacity:.35, ease:'none', scrollTrigger:st()});
      const g = ph.querySelector('.hglow'); if (g) gsap.to(g,{yPercent:35, ease:'none', scrollTrigger:st()});
    });
  });
  addEventListener('load', ()=>ScrollTrigger.refresh());
}
})();
