

const {G,RM,FINE,MOB,$,$$} = GFX;
const A = G && !RM;
/* process: one scrubbed timeline */
const H = $$('.stage h3'), PM = $$('.pm'), SC = $$('.sc'), ND = $$('.pnode'), pn = $('#pn');
let cur = 0;
if (A) H.forEach((h,j)=>{ if (j) gsap.set(h.children,{yPercent:110}); });
function show(i){
  if (i===cur) return; const prev = cur; cur = i;
  H.forEach((h,j)=>h.setAttribute('aria-hidden', j!==i));
  ND.forEach((n,j)=>n.classList.toggle('on', j<=i));
  if (!A){ PM.forEach((p,j)=>p.classList.toggle('on',j===i)); SC.forEach((s,j)=>s.classList.toggle('on',j===i)); return; }
  const dir = i>prev ? 1 : -1;
  H.forEach((h,j)=>{ if (j!==i && j!==prev) gsap.set(h.children,{yPercent:110,overwrite:true}); });
  gsap.to(H[prev].children,{yPercent:-110*dir,duration:.5,stagger:.02,ease:'power3.in',overwrite:true});
  gsap.fromTo(H[i].children,{yPercent:110*dir},{yPercent:0,duration:.8,stagger:.03,ease:'expo.out',overwrite:true,delay:.15});
  gsap.to(pn,{yPercent:-25*i,duration:.8,ease:'expo.out',overwrite:true});
  PM.forEach((p,j)=>{ if (j!==i){ gsap.killTweensOf(p); gsap.set(p,{autoAlpha:0}); p.classList.remove('on'); } });
  PM[i].classList.add('on'); gsap.fromTo(PM[i],{autoAlpha:0,y:16*dir},{autoAlpha:1,y:0,duration:.7,ease:'expo.out',overwrite:true});
  SC.forEach((sc,j)=>{ if (j!==i){ gsap.killTweensOf(sc); gsap.to(sc,{autoAlpha:0,duration:.3,ease:'power2.in',overwrite:true}); } });
  SC[i].classList.add('on'); gsap.fromTo(SC[i],{autoAlpha:0,scale:1.03},{autoAlpha:1,scale:1,duration:.7,ease:'expo.out',delay:.15,overwrite:true});
  enter(i);
}
let loop = null;
function enter(i){
  if (!A) return;
  if (loop) loop.kill(); loop = null;
  if (i===0){ const tc = {v:0}; loop = gsap.timeline({repeat:-1,repeatDelay:.8})
    .fromTo('[data-s="0"] .tagx',{scale:0,opacity:0},{scale:1,opacity:1,stagger:.7,duration:.5,ease:'back.out(2)'},.3)
    .fromTo('#tlf',{scaleX:0},{scaleX:1,duration:3.6,ease:'none'},0)
    .to(tc,{v:300,duration:3.6,ease:'none',onUpdate:()=>{ const s = Math.round(tc.v); $('#tc').textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} / 5:00`; }},0)
    .to('[data-s="0"] .tagx',{opacity:0,duration:.3},4); }
  if (i===1){ gsap.fromTo('[data-s="1"] path',{strokeDashoffset:120,strokeDasharray:'120 120'},{strokeDashoffset:0,duration:1.2,ease:'expo.out',onComplete:()=>gsap.set('[data-s="1"] path:not(.s)',{strokeDasharray:'4 4'})}); gsap.fromTo('[data-s="1"] .nd',{scale:0,opacity:0},{scale:1,opacity:1,duration:.6,stagger:.08,ease:'back.out(2)',delay:.2}); gsap.fromTo('[data-s="1"] .qt',{y:20,opacity:0},{y:0,opacity:1,duration:.8,ease:'expo.out',delay:.7}); }
  if (i===2){ gsap.fromTo('[data-s="2"] .cl i',{scaleX:0},{scaleX:1,duration:.5,stagger:.06,ease:'power2.out'}); gsap.fromTo('[data-s="2"] .prev img',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.6,ease:'expo.inOut',delay:.3}); gsap.fromTo('[data-s="2"] .dv',{y:10,opacity:0},{y:0,opacity:1,stagger:.1,duration:.5,delay:.8}); }
  if (i===3){ const o = {v:0}; gsap.fromTo('#arc',{attr:{'stroke-dashoffset':327}},{attr:{'stroke-dashoffset':327*(1-.92)},duration:1.6,ease:'expo.out'}); gsap.to(o,{v:92,duration:1.6,ease:'expo.out',onUpdate:()=>$('#sc').textContent = Math.round(o.v)}); gsap.fromTo('.mt i em',{scaleX:0},{scaleX:(k,el)=>+el.style.transform.match(/[\d.]+/)[0],duration:1.4,stagger:.12,ease:'expo.out'}); }
}
if (A){
  ScrollTrigger.create({trigger:'#ptrack',start:'top top',end:'bottom bottom',scrub:true,
    onUpdate:s=>{ gsap.set('#rail',{scaleX:s.progress}); show(Math.min(3,Math.floor(s.progress*4))); }});
  ScrollTrigger.create({trigger:'#ptrack',start:'top 60%',once:true,onEnter:()=>enter(0)});
  gsap.from('.scene',{clipPath:'inset(0 0 100% 0 round 20px)',duration:1.4,ease:'expo.inOut',scrollTrigger:{trigger:'#ptrack',start:'top 70%'}});
} else { gsap && null; }

/* pricing */
const fmt = n => Math.round(n).toLocaleString('en-US');
function setPrices(mode){
  $$('#tiers .tier').forEach(el=>{
    const a = el.querySelector('.amt'), from = +a.dataset.v, pv = el.dataset.pv, to = mode==='plan' && pv ? +pv : +el.dataset.v;
    a.dataset.v = to; el.querySelector('.pnote').textContent = mode==='plan' ? (pv ? `per milestone, ${el.dataset.pn} milestone payments` : 'paid in full') : (el.dataset.plus==='1' ? 'starting price, one-time' : 'one-time payment');
    if (A && from!==to){ const o = {v:from}; gsap.to(o,{v:to,duration:.9,ease:'expo.out',onUpdate:()=>a.textContent = fmt(o.v)}); } else a.textContent = fmt(to);
  });
}
$('#pay').addEventListener('click', e=>{ const b = e.target.closest('button'); if (!b) return; $$('#pay button').forEach(x=>x.setAttribute('aria-pressed', x===b)); GFX.knob($('#pay')); setPrices(b.dataset.m); });
$('#tiers').addEventListener('scroll', ()=>{ const tl = $('#tiers'), c = tl.children[0]; const i = Math.round(tl.scrollLeft/(c.offsetWidth+10)); $$('#tdots i').forEach((d,j)=>d.classList.toggle('on', j===i)); }, {passive:true});
if (A){
  gsap.from('#tiers .tier',{y:80,opacity:0,duration:1.1,stagger:.09,ease:'expo.out',scrollTrigger:{trigger:'#tiers',start:'top 85%'}});
  gsap.from('#tiers .span i',{scaleX:0,duration:1.4,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#tiers',start:'top 80%'}});
  gsap.from('.ckmini .r',{x:30,opacity:0,duration:.8,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.ckmini',start:'top 85%',onEnter:()=>$$('.ckmini .r').forEach((r,i)=>setTimeout(()=>r.classList.add('ok'),600+i*300))}});
} else $$('.ckmini .r').forEach(r=>r.classList.add('ok'));

