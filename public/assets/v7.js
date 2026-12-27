/* 4700 GFX · v7 polish layer: preloader, nav indicator, full-screen hero, colour on hover, linked text reveals */
(function(){
const {G,RM,FINE,$,$$} = GFX;
const A = G && !RM;
const root = document.documentElement;
const TOUCH = !FINE;

/* one "ready" moment: after the preloader, or straight away when it is skipped */
let isReady = false;
const fireReady = ()=>{ if (isReady) return; isReady = true; document.dispatchEvent(new Event('gfx:ready')); };
GFX.onReady = fn => isReady ? fn() : document.addEventListener('gfx:ready', fn, {once:true});

/* ---------- preloader ---------- */
function preloader(){
  const pre = $('#pre');
  if (!pre || !root.classList.contains('pre') || !A){ if (pre) pre.remove(); root.classList.remove('pre'); setTimeout(fireReady, A ? 320 : 0); return; }
  try{ sessionStorage.setItem('gfx7pre','1'); }catch(e){}
  if (GFX.lenis) GFX.lenis.stop();
  const pct = $('#pre .pct b'), bar = $('#pre .pbar i'), lt = $('#pre .lt'), logo = $('#pre .plogo');
  const imgs = $$('img').filter(i=>i.getAttribute('loading')!=='lazy' && !i.closest('#pre'));
  let tx = 50, ty = 50, cx = 50, cy = 50, moved = false, prog = 0, target = 0, done = false, skip = false;
  const t0 = performance.now();
  const point = e=>{ const r = logo.getBoundingClientRect(); tx = (e.clientX-r.left)/r.width*100; ty = (e.clientY-r.top)/r.height*100; moved = true; };
  pre.addEventListener('pointermove', point, {passive:true});
  pre.addEventListener('pointerdown', e=>{ point(e); skip = true; });
  addEventListener('keydown', ()=>{ skip = true; }, {once:true});
  const loaded = ()=> imgs.length ? imgs.filter(i=>i.complete).length/imgs.length : 1;
  (function tick(now){
    const el = now - t0;
    const real = loaded()*.7 + (document.fonts && document.fonts.status==='loaded' ? .15 : 0) + (document.readyState==='complete' ? .15 : 0);
    target = Math.max(target, Math.min(real, el/1900));
    if (el > 4200 || (skip && el > 350)) target = 1;
    prog += (target - prog) * (skip ? .3 : .09);
    if (target >= 1 && prog > .993) prog = 1;
    pct.textContent = Math.round(prog*100);
    bar.style.transform = `scaleX(${prog})`;
    if (!moved){ tx = 50 + Math.cos(el/650)*30; ty = 46 + Math.sin(el/820)*24; }
    cx += (tx-cx)*.12; cy += (ty-cy)*.12;
    lt.style.setProperty('--x', cx.toFixed(2)+'%'); lt.style.setProperty('--y', cy.toFixed(2)+'%'); lt.style.setProperty('--r', (14 + prog*18).toFixed(2)+'%');
    if (prog >= 1){ if (!done){ done = true; leave(); } return; }
    requestAnimationFrame(tick);
  })(t0);
  function leave(){
    gsap.timeline({onComplete:()=>{ pre.remove(); root.classList.remove('pre'); if (GFX.lenis) GFX.lenis.start(); ScrollTrigger.refresh(); }})
      .to(lt,{'--r':'130%',duration:.7,ease:'power2.in'},0)
      .to('#pre .pfoot',{y:16,opacity:0,duration:.4,ease:'power2.in'},.1)
      .to(logo,{scale:.9,opacity:0,duration:.55,ease:'expo.in'},.45)
      .add(fireReady,.75)
      .to(pre,{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut'},.7);
  }
}

/* ---------- nav: sliding indicator ---------- */
function navInd(){
  const bar = $('#nav .bar'), ind = $('#nav .ind'); if (!bar || !ind) return;
  const links = $$('#nav .np'), act = links.find(l=>l.classList.contains('on'));
  const to = (a, now)=>{
    if (!a || innerWidth <= 900 || getComputedStyle(a).display==='none'){ gsap.to(ind,{opacity:0,duration:.3}); return; }
    const br = bar.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (!G || RM || now) gsap.set(ind,{x:r.left-br.left, width:r.width, opacity:1});
    else gsap.to(ind,{x:r.left-br.left, width:r.width, opacity:1, duration:.6, ease:'expo.out', overwrite:true});
  };
  links.forEach(l=>l.addEventListener('pointerenter', ()=>to(l)));
  bar.addEventListener('pointerleave', ()=>to(act));
  const reset = ()=>to(act, true);
  reset(); addEventListener('resize', reset); document.fonts && document.fonts.ready.then(reset);
}

/* ---------- colour on hover (touch: colour while the image sits mid-screen) ---------- */
function tones(){
  const T = window.TINTS || {};
  const key = s => (s||'').split('/').pop().replace(/\.(webp|png|jpg)$/,'');
  const sel = 'a, figure, .bx, .shot, .phbg, .hs, .ba, .vp, .pnl, .nextp, .prev, .brw, .phimg, [data-tone]';
  const hosts = new Set();
  $$('main img').forEach(img=>{
    const src = img.getAttribute('src')||''; if (/logo\.png/.test(src)) return;
    const h = img.closest(sel) || img.parentElement; if (!h || h.closest('.hero7') && !h.classList.contains('hs')) return;
    h.classList.add('tone'); hosts.add(h);
    if (!h.style.getPropertyValue('--tint') && T[key(src)]) h.style.setProperty('--tint', T[key(src)]);
  });
  // full-screen heads colour while hovered anywhere on them
  $$('.ph.v7.full, .hero7').forEach(s=>{ if (FINE){ s.addEventListener('pointerenter', ()=>s.classList.add('hov')); s.addEventListener('pointerleave', ()=>s.classList.remove('hov')); } });
  if (TOUCH && 'IntersectionObserver' in window){
    const io = new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lit', e.isIntersecting)),{rootMargin:'-32% 0px -32% 0px'});
    hosts.forEach(h=>{ if (!h.classList.contains('phbg') && !h.classList.contains('hs')) io.observe(h); });
    $$('.ph.v7.full').forEach(s=>{ let t; s.addEventListener('touchstart', ()=>{ s.classList.add('lit'); clearTimeout(t); t = setTimeout(()=>s.classList.remove('lit'), 2600); }, {passive:true}); });
  }
}

/* ---------- text reveal kit ---------- */
function splitWords(el){
  if (el._w) return el._w;
  const out = [];
  const walk = n=>{ [...n.childNodes].forEach(c=>{
    if (c.nodeType===3){ const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t=>{ if (!t) return; if (/^\s+$/.test(t)){ f.appendChild(document.createTextNode(' ')); return; }
        const m = document.createElement('span'); m.className = 'wm'; const i = document.createElement('span'); i.className = 'wi'; i.textContent = t; m.appendChild(i); f.appendChild(m); out.push(i); });
      c.replaceWith(f); }
    else if (c.nodeType===1){ if (c.matches('a,.fill,.pill,svg,img,br,.selx')) { if (!c.matches('br')){ const m = document.createElement('span'); m.className='wm'; c.replaceWith(m); const i = document.createElement('span'); i.className='wi'; i.appendChild(c); m.appendChild(i); out.push(i); } } else walk(c); }
  }); };
  walk(el); el._w = out; return out;
}
const R = {
  lines:(tl, el, at)=>{ const L = el.querySelectorAll('.ln>span'); if (L.length) tl.from(L,{yPercent:115,rotation:2.5,transformOrigin:'0 100%',duration:1.15,stagger:.09,ease:'expo.out'},at); else tl.from(el,{y:30,opacity:0,duration:1,ease:'expo.out'},at); },
  words:(tl, el, at)=>{ const w = splitWords(el); if (!w.length) return; tl.from(w,{yPercent:110,opacity:0,duration:.85,ease:'expo.out',stagger:{amount:Math.min(.55, w.length*.014)}},at); },
  rise:(tl, el, at)=>{ const k = el.children.length && el.children.length < 12 ? el.children : [el]; tl.from(k,{y:22,opacity:0,duration:.8,stagger:.07,ease:'expo.out'},at); },
  meta:(tl, el, at)=>{ tl.from(el.children,{y:12,opacity:0,duration:.7,stagger:.06,ease:'expo.out'},at); }
};
GFX.R = R; GFX.splitWords = splitWords;

/* block = a heading with its label, its paragraph and its actions, revealed as one sequence */
function blocks(){
  if (!A) return;
  const heads = $$('main h2, main h3.hx, main h3.h3x').filter(h=>!h.closest('.hero7,.ph,.stage,.tier,.pm,.sc,.qa,.toc,.art,.legal,.mi'));
  const used = new Set();
  heads.forEach(hd=>{
    const blk = hd.closest('.shead, .lab, .fcta .w, .ckband>div, .lm>div, .split>div') || hd.parentElement;
    if (used.has(blk)) return; used.add(blk);
    const scope = blk.matches('.shead') ? blk.parentElement : blk;
    const meta = [...scope.querySelectorAll(':scope > [data-meta], :scope > .lab > [data-meta]')].concat(blk.querySelector('[data-meta]') ? [blk.querySelector('[data-meta]')] : []).find(m=>m && !m._rv);
    const paras = $$('.big, .lead, [data-r=words]', blk).filter(p=>!p.hasAttribute('data-words') && p.closest('section')===hd.closest('section') && p.textContent.trim().split(/\s+/).length <= 70);
    const acts = $$('.acts, [data-r=rise], .pms', blk).filter(a=>!a.closest('.qa'));
    const tl = gsap.timeline({scrollTrigger:{trigger:meta || blk, start:'top 86%', once:true}});
    if (meta){ meta._rv = 1; R.meta(tl, meta, 0); }
    R.lines(tl, hd, .08);
    paras.forEach((p,i)=>R.words(tl, p, .32 + i*.12));
    acts.forEach((a,i)=>R.rise(tl, a, .55 + i*.08));
  });
  // labels that are not part of a heading block still rise
  $$('[data-meta]').forEach(m=>{ if (m._rv || m.closest('.hero7,.ph')) return; const tl = gsap.timeline({scrollTrigger:{trigger:m,start:'top 90%',once:true}}); R.meta(tl, m, 0); });
}

/* ---------- full-screen home hero ---------- */
function hero(){
  const h = $('#hero'); if (!h) return;
  const S = $$('.hs', h), N = $$('.hn', h), nm = $('#hsname'), open = $('#hsopen'), par = $('#hpar');
  const D = 6.5; let i = 0, pt = null, inView = true, hold = false;
  const label = n=>{ open.href = N[n].dataset.href; if (!A){ nm.textContent = N[n].dataset.name; return; }
    gsap.to(nm,{yPercent:-100,opacity:0,duration:.3,ease:'power2.in',onComplete:()=>{ nm.textContent = N[n].dataset.name; gsap.fromTo(nm,{yPercent:100,opacity:0},{yPercent:0,opacity:1,duration:.6,ease:'expo.out'}); }}); };
  const kb = s=>{ if (A) gsap.fromTo(s.firstElementChild,{scale:1.08},{scale:1,duration:D+2,ease:'none',overwrite:'auto'}); };
  function run(){
    if (pt) pt.kill(); N.forEach((b,j)=>{ if (j!==i) gsap.set(b.querySelector('.pg b'),{scaleX:0}); });
    if (!A) return;
    pt = gsap.fromTo(N[i].querySelector('.pg b'),{scaleX:0},{scaleX:1,duration:D,ease:'none',onComplete:()=>go((i+1)%S.length,1)});
    if (!inView || hold || document.hidden) pt.pause();
  }
  function go(n, dir){
    if (n===i) return; dir = dir || (n>i?1:-1); const prev = S[i], nx = S[n]; i = n;
    N.forEach((b,j)=>{ b.classList.toggle('on', j===n); b.setAttribute('aria-selected', j===n); });
    S.forEach((s,j)=>s.classList.toggle('on', j===n));
    label(n);
    if (A){
      gsap.set(S,{zIndex:0}); gsap.set(prev,{zIndex:1}); gsap.set(nx,{zIndex:2});
      gsap.fromTo(nx,{xPercent:100*dir},{xPercent:0,duration:1.3,ease:'expo.inOut',overwrite:true});
      gsap.fromTo(nx.firstElementChild,{xPercent:-100*dir},{xPercent:0,duration:1.3,ease:'expo.inOut',overwrite:true});
      gsap.fromTo(prev.firstElementChild,{xPercent:0},{xPercent:-30*dir,duration:1.3,ease:'expo.inOut',overwrite:true,onComplete:()=>gsap.set(prev.firstElementChild,{xPercent:0})});
      kb(nx);
    }
    run();
  }
  N.forEach((b,j)=>{
    b.addEventListener('click', ()=>{ if (j===i) GFX.leave(b.dataset.href); else go(j); });
    if (FINE){ let t; b.addEventListener('pointerenter', ()=>{ t = setTimeout(()=>go(j), 140); }); b.addEventListener('pointerleave', ()=>clearTimeout(t)); }
  });
  const side = $('.h7side', h);
  if (FINE) { side.addEventListener('pointerenter', ()=>{ hold = true; pt && pt.pause(); }); side.addEventListener('pointerleave', ()=>{ hold = false; inView && pt && pt.resume(); }); }
  // swipe on touch screens
  let sx = 0, sy = 0, st = 0, lt;
  h.addEventListener('touchstart', e=>{ const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); h.classList.add('lit'); clearTimeout(lt); }, {passive:true});
  h.addEventListener('touchend', e=>{ const t = e.changedTouches[0], dx = t.clientX-sx, dy = t.clientY-sy; lt = setTimeout(()=>h.classList.remove('lit'), 2600);
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)*1.4 && Date.now()-st < 700 && !e.target.closest('a,button')) go((i + (dx<0?1:-1) + S.length) % S.length, dx<0?1:-1); }, {passive:true});
  addEventListener('keydown', e=>{ if (!inView || /input|textarea|select/i.test(document.activeElement.tagName)) return; if (e.key==='ArrowRight') go((i+1)%S.length,1); if (e.key==='ArrowLeft') go((i-1+S.length)%S.length,-1); });
  document.addEventListener('visibilitychange', ()=>{ if (!pt) return; document.hidden ? pt.pause() : (inView && !hold && pt.resume()); });
  // lazy slides: start loading once the first is on screen
  if (!A){ return; }
  // cursor parallax, transform only
  if (FINE){ const qx = gsap.quickTo(par,'x',{duration:1.2,ease:'power3'}), qy = gsap.quickTo(par,'y',{duration:1.2,ease:'power3'});
    h.addEventListener('pointermove', e=>{ qx((e.clientX/innerWidth-.5)*-26); qy((e.clientY/innerHeight-.5)*-18); }, {passive:true}); }
  ScrollTrigger.create({trigger:h,start:'top top',end:'bottom top',onToggle:s=>{ inView = s.isActive; if (!pt) return; inView && !hold ? pt.resume() : pt.pause(); }});
  gsap.to('#hst',{yPercent:16,ease:'none',scrollTrigger:{trigger:h,start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.h7in',{yPercent:-10,opacity:.2,ease:'none',scrollTrigger:{trigger:h,start:'top top',end:'bottom top',scrub:true}});
  // intro, in step with the preloader
  gsap.set('#hero h1 .ln>span',{yPercent:115}); gsap.set('.h7acts>*, .h7proof, .hs-head, .hn',{opacity:0});
  const w = splitWords($('#hlead')); gsap.set(w,{yPercent:110,opacity:0});
  GFX.onReady(()=>{
    const tl = gsap.timeline({defaults:{ease:'expo.out'},delay:.05});
    tl.fromTo('#hst',{scale:1.16},{scale:1,duration:2.2},0)
      .from('.hs-shade',{opacity:.4,duration:1.6},0)
      .from('#nav .bar',{y:-80,opacity:0,duration:1.1},.1)
      .to('#hero h1 .ln>span',{yPercent:0,duration:1.3,stagger:.1},.15)
      .to(w,{yPercent:0,opacity:1,duration:.9,stagger:{amount:.5}},.45)
      .fromTo('.h7acts>*',{y:24},{y:0,opacity:1,duration:.9,stagger:.08},.8)
      .fromTo('.h7proof',{y:12},{y:0,opacity:1,duration:.8},.95)
      .fromTo('.hs-head, .hn',{x:30},{x:0,opacity:1,duration:.9,stagger:.06},.7)
      .add(()=>{ kb(S[0]); run(); },.9);
  });
}

/* ---------- inner page heads ---------- */
function heads(){
  const ph = $('.ph.v7'); if (!ph || !A) return;
  const h1 = $('h1', ph), lead = $('.lead', ph), rise = $$('[data-r=rise]', ph), img = $('.phbg', ph);
  gsap.set($$('.ln>span', h1),{yPercent:115});
  const w = lead ? splitWords(lead) : []; gsap.set(w,{yPercent:110,opacity:0}); gsap.set(rise,{opacity:0}); gsap.set('.phfoot',{opacity:0});
  if (img){ gsap.to(img,{yPercent:10,ease:'none',scrollTrigger:{trigger:ph,start:'top top',end:'bottom top',scrub:true}}); gsap.to('.ph.v7 .phin',{yPercent:-12,opacity:.25,ease:'none',scrollTrigger:{trigger:ph,start:'top top',end:'bottom top',scrub:true}}); }
  GFX.onReady(()=>{
    const tl = gsap.timeline({defaults:{ease:'expo.out'},delay:.12});
    if (img) tl.fromTo(img,{scale:1.18},{scale:1,duration:2.2},0);
    tl.from('#nav .bar',{y:-80,opacity:0,duration:1.1},.05)
      .to($$('.ln>span', h1),{yPercent:0,duration:1.25,stagger:.09},.2)
      .to(w,{yPercent:0,opacity:1,duration:.85,stagger:{amount:.5}},.5)
      .fromTo(rise,{y:22},{y:0,opacity:1,duration:.8,stagger:.08},.8)
      .to('.phfoot',{opacity:1,duration:1},1);
  });
}

/* ---------- three-step lead form ---------- */
function steps(){
  $$('form[data-steps]').forEach(f=>{
    const P = $$('.stp', f), D = $$('.sd', f), bar = $('.l7bar i', f), back = $('[data-back]', f), next = $('[data-next]', f), sub = $('button[type=submit]', f);
    let k = 0;
    const set = (n, focus)=>{
      const dir = n > k ? 1 : -1; const prev = P[k]; k = n;
      P.forEach((p,j)=>p.classList.toggle('on', j===k));
      D.forEach((d,j)=>{ d.classList.toggle('on', j===k); d.classList.toggle('ok', j<k); });
      if (bar) bar.style.transform = `scaleX(${(k+1)/P.length})`;
      back.style.visibility = k ? 'visible' : 'hidden'; next.hidden = k===P.length-1; sub.hidden = k!==P.length-1;
      if (A && prev !== P[k]) gsap.fromTo(P[k],{x:24*dir,opacity:0},{x:0,opacity:1,duration:.55,ease:'expo.out'});
      if (focus && FINE){ const el = P[k].querySelector('input:not([type=radio]),textarea,select'); if (el) el.focus({preventScroll:true}); }
      if (G) ScrollTrigger.refresh();
    };
    const ok = ()=>{
      const bad = $$('.fd[data-req]', P[k]).filter(fd=>!GFX.check(fd)); bad.forEach(fd=>fd.classList.add('bad'));
      if (bad.length){ const el = bad[0].querySelector('input,textarea,select'); if (el) el.focus(); if (A) gsap.fromTo(P[k],{x:-8},{x:0,duration:.6,ease:'elastic.out(1,.3)'}); }
      return !bad.length;
    };
    next.addEventListener('click', ()=>{ if (ok()) set(k+1, true); });
    back.addEventListener('click', ()=>set(k-1, true));
    D.forEach((d,j)=>d.addEventListener('click', ()=>{ if (j<k) set(j); }));
    f.addEventListener('submit', e=>{ if (k < P.length-1){ e.preventDefault(); e.stopImmediatePropagation(); if (ok()) set(k+1, true); } }, true);
    f.addEventListener('keydown', e=>{ if (e.key==='Enter' && e.target.tagName!=='TEXTAREA' && e.target.tagName!=='BUTTON' && k < P.length-1){ e.preventDefault(); if (ok()) set(k+1, true); } });
    const box = f.closest('[data-fbox]'), again = box && box.querySelector('[data-again]');
    if (again) again.addEventListener('click', ()=>set(0));
    set(0);
  });
}

function init(){
  steps();
  // colour layers of the full-screen images load right after the page, so hover is instant
  const eager = ()=>$$('.hs img[loading=lazy], .phbg img[loading=lazy]').forEach(im=>{ im.loading = 'eager'; });
  document.readyState === 'complete' ? setTimeout(eager, 200) : addEventListener('load', ()=>setTimeout(eager, 200));
  tones(); navInd(); hero(); heads(); blocks();
  preloader();
  if (G) ScrollTrigger.refresh();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
