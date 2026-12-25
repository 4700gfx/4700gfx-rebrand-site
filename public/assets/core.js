/* 4700 GFX design preview: shared behaviour for inner pages */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const FINE = matchMedia('(pointer: fine)').matches;
const $ = (s,c=document) => c.querySelector(s), $$ = (s,c=document) => [...c.querySelectorAll(s)];
const ck = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
window.GFX = {RM, G, FINE, $, $$, ck};
if (G) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ignoreMobileResize:true}); }
if (!G || RM) document.documentElement.classList.add('nojs');

/* page wipe in and out */
const wipe = $('#wipe');
function leave(href){
  if (!wipe || RM || !G){ location.href = href; return; }
  gsap.timeline({onComplete:()=>{ location.href = href; }})
    .set(wipe,{display:'grid',yPercent:100})
    .to(wipe,{yPercent:0,duration:.6,ease:'expo.inOut'})
    .fromTo('#wipe img',{opacity:0,scale:.9},{opacity:1,scale:1,duration:.35,ease:'power2.out'},'-=.2');
}
if (wipe){
  if (G && !RM){ gsap.set(wipe,{display:'grid',yPercent:0}); gsap.to('#wipe img',{opacity:0,duration:.25,delay:.1}); gsap.to(wipe,{yPercent:-100,duration:.8,ease:'expo.inOut',delay:.2,onComplete:()=>gsap.set(wipe,{display:'none'})}); }
  else wipe.style.display = 'none';
}
window.GFX.leave = leave;
document.addEventListener('click', e=>{ const c = e.target.closest('[data-href]'); if (!c || e.target.closest('a,button')) return; leave(c.dataset.href); });
addEventListener('pageshow', e=>{ if (e.persisted && wipe) wipe.style.display='none'; });

/* nav */
const nav = $('#nav'), mm = $('#mm'), mb = $('#mb');
let lastY = 0;
function onScroll(y){
  if (nav){ if (!nav.classList.contains('open')) nav.classList.toggle('up', y > lastY && y > 200); nav.classList.toggle('sc', y > 40); }
  lastY = y;
  const bar = $('#mbar'); if (bar) bar.classList.toggle('show', y > innerHeight*.4);
}
const hl = $('.nl .hl');
if (hl) $$('.nl a').forEach(a=>a.addEventListener('pointerenter', ()=>{ hl.style.opacity = 1; hl.style.width = a.offsetWidth+'px'; hl.style.transform = `translateX(${a.offsetLeft}px)`; }));
if ($('.nl')) $('.nl').addEventListener('pointerleave', ()=>hl.style.opacity = 0);
function setMenu(o){
  nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o);
  if (!G || RM){ mm.style.height = o ? 'auto' : '0'; return; }
  if (o){ gsap.to(mm,{height:'auto',duration:.7,ease:'expo.out'}); gsap.fromTo('#mm .big2, #mm .row',{y:30,opacity:0},{y:0,opacity:1,duration:.7,stagger:.05,ease:'expo.out',delay:.05}); }
  else gsap.to(mm,{height:0,duration:.5,ease:'expo.inOut'});
}
if (mb) mb.addEventListener('click', ()=>setMenu(!nav.classList.contains('open')));

/* smooth scroll */
let lenis = null;
if (!RM && typeof Lenis !== 'undefined'){
  lenis = new Lenis({lerp:.09, smoothWheel:true});
  if (G){ lenis.on('scroll', e=>{ ScrollTrigger.update(); onScroll(e.scroll); }); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0); }
}
addEventListener('scroll', ()=>{ if (!lenis) onScroll(scrollY); }, {passive:true});
window.GFX.lenis = lenis;
document.addEventListener('click', e=>{
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#')){
    if (href.length < 2){ e.preventDefault(); return; }
    const t = document.querySelector(href); if (!t) return;
    e.preventDefault(); if (nav && nav.classList.contains('open')) setMenu(false);
    if (lenis) lenis.scrollTo(t,{offset:-80,duration:1.3}); else t.scrollIntoView({behavior:RM?'auto':'smooth'});
    return;
  }
  if (/^\/(?!\/|api\/)[^#]*(#.*)?$/.test(href) && href.split('#')[0] !== location.pathname && !a.target && !e.metaKey && !e.ctrlKey){ e.preventDefault(); leave(href); }
});
const tt = $('#tt'); if (tt) tt.addEventListener('click', ()=> lenis ? lenis.scrollTo(0,{duration:1.6}) : scrollTo({top:0,behavior:'smooth'}));

/* clock */
const clk = ()=>{ const c = $('#clock'); if (!c) return; try{ c.textContent = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'}).format(new Date()); }catch(e){} };
clk(); setInterval(clk, 15000);

/* spotlight borders */
function bindSpots(){ $$('.spot').forEach(el=>{ if (el._s) return; el._s = 1; el.addEventListener('pointermove', e=>{ const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX-r.left)+'px'); el.style.setProperty('--my', (e.clientY-r.top)+'px'); }); }); }
bindSpots(); window.GFX.bindSpots = bindSpots;

/* segmented knobs */
function knob(seg){
  const k = seg.querySelector('.kn'); if (!k) return;
  const on = seg.querySelector('[aria-pressed=true]') || seg.querySelector('input:checked')?.closest('label');
  if (!on || getComputedStyle(k).display==='none') return;
  k.style.width = on.offsetWidth+'px'; k.style.transform = `translateX(${on.offsetLeft-5}px)`;
}
window.GFX.knob = knob;
const knobs = ()=>$$('.seg').forEach(knob);
$$('.seg').forEach(sg=>sg.addEventListener('change', ()=>knob(sg)));
addEventListener('resize', knobs); addEventListener('load', knobs); document.fonts && document.fonts.ready.then(knobs); knobs();

/* chips that toggle */
$$('.chips[data-toggle]').forEach(c=>c.addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (!b) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed')!=='true'); if (G && !RM) gsap.fromTo(b,{scale:.94},{scale:1,duration:.5,ease:'back.out(3)'}); }));

/* FAQ accordion */
$$('.qa > button').forEach(b=>b.addEventListener('click', ()=>{
  const qa = b.parentElement, a = qa.querySelector('.ans'), open = !qa.classList.contains('open');
  qa.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  if (G && !RM){ gsap.to(a,{height:open?'auto':0,duration:.6,ease:'expo.out',onComplete:()=>ScrollTrigger.refresh()}); if (open) gsap.fromTo(a.firstElementChild,{y:-10,opacity:0},{y:0,opacity:1,duration:.6,ease:'expo.out'}); }
  else a.style.height = open ? 'auto' : '0';
}));

/* forms (preview only) */
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const rules = { name:v=>v.trim().length>1, email:emailOk, package:v=>!!v, details:v=>v.trim().length>=20, message:v=>v.trim().length>=10, phone:v=>v.replace(/\D/g,'').length>=10, site:v=>/\.[a-z]{2,}/i.test(v.trim()) };
const fieldOf = fd => fd.querySelector('input,select,textarea');
function check(fd){ const k = fd.dataset.req || fd.dataset.opt; const v = fieldOf(fd).value; const ok = rules[k] ? rules[k](v) : !!v.trim(); fd.classList.toggle('val', ok && v!==''); if (ok) fd.classList.remove('bad'); return ok; }
$$('form[data-form]').forEach(f=>{
  const box = f.closest('[data-fbox]'), req = $$('[data-req]', f), bar = $('.fprog i', f), txt = $('.fpt', f), btn = $('button[type=submit]', f), msg = $('.fmsg', f);
  const progress = ()=>{ if (!bar) return; const done = req.filter(fd=>rules[fd.dataset.req](fieldOf(fd).value)).length; bar.style.transform = `scaleX(${done/req.length})`; txt.textContent = done===req.length ? 'Ready to send' : `${done} of ${req.length} required`; };
  $$('.fd', f).forEach(fd=>{ const el = fieldOf(fd); ['input','change'].forEach(ev=>el.addEventListener(ev, ()=>{ check(fd); progress(); })); el.addEventListener('blur', ()=>{ if (fd.dataset.req && el.value && !check(fd)) fd.classList.add('bad'); }); });
  $$('textarea[maxlength]', f).forEach(t=>{ const c = t.parentElement.querySelector('.cnt'); t.addEventListener('input', ()=>{ if (c) c.textContent = `${t.value.length} / ${t.maxLength}`; }); });
  f.addEventListener('submit', e=>{
    e.preventDefault();
    const bad = req.filter(fd=>!check(fd)); bad.forEach(fd=>fd.classList.add('bad'));
    if (bad.length){ if (msg) msg.textContent = bad.length===1 ? 'One detail still needs a look.' : `${bad.length} details still need a look.`; fieldOf(bad[0]).focus(); if (G && !RM) gsap.fromTo(f,{x:-8},{x:0,duration:.6,ease:'elastic.out(1,.3)'}); return; }
    if (msg) msg.textContent = ''; btn.classList.add('busy'); btn.disabled = true;
    GFXLead.send(f, location.pathname.slice(1) || 'home').then(ok=>{ btn.classList.remove('busy'); btn.disabled = false; if (!ok){ if (msg) msg.textContent = GFXLead.fail; return; } box.classList.add('ok'); if (G && !RM) gsap.from($$('.done > *, .lmdone > *', box),{y:18,opacity:0,duration:.6,stagger:.08,ease:'power3.out'}); f.reset(); $$('.fd', f).forEach(fd=>fd.classList.remove('val','bad')); $$('.chip', f).forEach(c=>c.setAttribute('aria-pressed','false')); progress(); knobs(); });
  });
  const again = box && $('[data-again]', box); if (again) again.addEventListener('click', ()=>box.classList.remove('ok'));
  progress();
});

/* cursor and magnetic buttons */
if (FINE && G && !RM){
  const cur = $('#cur'), dot = $('#dot');
  if (cur){
    const cx = gsap.quickTo(cur,'x',{duration:.5,ease:'power3'}), cy = gsap.quickTo(cur,'y',{duration:.5,ease:'power3'});
    const dx = gsap.quickTo(dot,'x',{duration:.1}), dy = gsap.quickTo(dot,'y',{duration:.1});
    addEventListener('pointermove', e=>{ cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener('pointerover', e=>{ const v = e.target.closest('[data-cur]'); const h = e.target.closest('a,button,.chip,label,input,select,textarea'); cur.classList.toggle('view', !!v); cur.classList.toggle('hov', !v && !!h); if (v) cur.querySelector('span').textContent = v.dataset.cur; });
  }
  $$('.mag').forEach(m=>{
    const xt = gsap.quickTo(m,'x',{duration:.6,ease:'elastic.out(1,.4)'}), yt = gsap.quickTo(m,'y',{duration:.6,ease:'elastic.out(1,.4)'});
    m.addEventListener('pointermove', e=>{ const r = m.getBoundingClientRect(); xt((e.clientX-r.left-r.width/2)*.25); yt((e.clientY-r.top-r.height/2)*.35); });
    m.addEventListener('pointerleave', ()=>{ xt(0); yt(0); });
  });
}

/* shared motion */
if (G && !RM){
  gsap.to('#bg .o1',{yPercent:40,ease:'none',scrollTrigger:{start:0,end:'max',scrub:1.2}});
  gsap.to('#bg .o2',{yPercent:-30,ease:'none',scrollTrigger:{start:0,end:'max',scrub:1.2}});
  // page hero intro
  const ph = $('.ph');
  if (ph){
    const tl = gsap.timeline({defaults:{ease:'expo.out'},delay:.45});
    tl.from('#bg .gr',{opacity:0,duration:1.6,ease:'power2.out'},0)
      .from('.ph h1 .ln>span',{yPercent:110,duration:1.2,stagger:.08},.05)
      .from('.ph [data-in]',{y:28,opacity:0,duration:1,stagger:.07},.3)
      .from('#nav',{yPercent:-160,duration:1.1},.1);
  }
  // headings with line masks
  $$('h2').forEach(h=>{ const l = h.querySelectorAll('.ln>span'); if (l.length && !h.closest('.ph')) gsap.from(l,{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}}); });
  // generic reveals
  $$('[data-rv]').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  $$('[data-st]').forEach(el=>gsap.from(el.children,{y:40,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
  $$('.eye').forEach(el=>{ if (el.closest('.ph')) return; gsap.from(el,{y:20,opacity:0,duration:.9,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}}); });
  $$('[data-n]').forEach(el=>{ const end = +el.dataset.n, d = +(el.dataset.d||0), s = el.dataset.s||'', p = el.dataset.p||'', o = {v:+(el.dataset.f||0)}; gsap.to(o,{v:end,duration:2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%',once:true},onUpdate:()=>el.textContent = p+o.v.toFixed(d)+s}); });
  const hg = $('#huge'); if (hg){ hg.innerHTML = [...hg.textContent].map(c=>c===' '?' ':`<span>${c}</span>`).join(''); gsap.from('#huge span',{yPercent:100,opacity:0,duration:1.2,stagger:.03,ease:'expo.out',scrollTrigger:{trigger:hg,start:'top 95%'}}); }
  const bh = $('#bh'); if (bh) gsap.fromTo(bh,{scale:.84},{scale:1,ease:'none',scrollTrigger:{trigger:bh,start:'top bottom',end:'center 55%',scrub:true}});
  addEventListener('load', ()=>ScrollTrigger.refresh());
}
})();
