

const {G,RM,FINE,$,$$} = GFX;
const fmt = n => Math.round(n).toLocaleString('en-US');
function setPrices(mode){
  $$('#tiers .tier').forEach(el=>{
    const a = el.querySelector('.amt'), from = +a.dataset.v, pv = el.dataset.pv, to = mode==='plan' && pv ? +pv : +el.dataset.v;
    a.dataset.v = to; el.querySelector('.pnote').textContent = mode==='plan' ? (pv ? `per payment, ${el.dataset.pn} payments` : 'paid in full') : (el.dataset.plus==='1' ? 'starting price, one-time' : 'one-time payment');
    if (G && !RM && from!==to){ const o = {v:from}; gsap.to(o,{v:to,duration:.9,ease:'expo.out',onUpdate:()=>a.textContent = fmt(o.v)}); gsap.fromTo(el.querySelector('.pr'),{y:10,opacity:.4},{y:0,opacity:1,duration:.6,ease:'expo.out'}); } else a.textContent = fmt(to);
  });
}
$('#pay').addEventListener('click', e=>{ const b = e.target.closest('button'); if (!b) return; $$('#pay button').forEach(x=>x.setAttribute('aria-pressed', x===b)); GFX.knob($('#pay')); setPrices(b.dataset.m); });
$('#tiers').addEventListener('scroll', ()=>{ const tl = $('#tiers'), c = tl.children[0]; const i = Math.round(tl.scrollLeft/(c.offsetWidth+12)); $$('#tdots i').forEach((d,j)=>d.classList.toggle('on', j===i)); }, {passive:true});
if (FINE && G && !RM) $$('#tiers .tier').forEach(el=>{
  const rx = gsap.quickTo(el,'rotationX',{duration:.8,ease:'power3'}), ry = gsap.quickTo(el,'rotationY',{duration:.8,ease:'power3'}), yy = gsap.quickTo(el,'y',{duration:.8,ease:'power3'});
  el.addEventListener('pointermove', e=>{ const r = el.getBoundingClientRect(); ry(((e.clientX-r.left)/r.width-.5)*8); rx(-((e.clientY-r.top)/r.height-.5)*6); yy(-8); });
  el.addEventListener('pointerleave', ()=>{ rx(0); ry(0); yy(0); });
});
// faq filter + search
let cat = 'all';
function filt(){ const q = $('#fq').value.trim().toLowerCase(); let n = 0; $$('#faq .qa').forEach(x=>{ const ok = (cat==='all'||x.dataset.c===cat) && (!q || x.textContent.toLowerCase().includes(q)); x.classList.toggle('hide', !ok); if (ok) n++; }); $('#noq').style.display = n ? 'none' : 'block'; if (G) ScrollTrigger.refresh(); }
$('#fcat').addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('#fcat .chip').forEach(x=>x.setAttribute('aria-pressed', x===b)); filt(); if (G && !RM) gsap.from('#faq .qa:not(.hide)',{y:16,opacity:0,duration:.5,stagger:.04,ease:'expo.out'}); });
$('#fq').addEventListener('input', filt);
if (G && !RM){
  gsap.from('#tiers .tier',{y:80,opacity:0,duration:1.1,stagger:.09,ease:'expo.out',delay:.6});
  gsap.from('#tiers .wkb i',{scaleX:0,duration:1.2,stagger:.1,ease:'expo.out',delay:1});
  $$('#tiers .amt').forEach(a=>{ const o = {v:0}, to = +a.dataset.v; gsap.to(o,{v:to,duration:1.6,ease:'expo.out',delay:.7,onUpdate:()=>a.textContent = fmt(o.v)}); });
  gsap.from('.cmp tbody tr',{x:-20,opacity:0,duration:.7,stagger:.03,ease:'expo.out',scrollTrigger:{trigger:'.cmp',start:'top 80%'}});
  gsap.from('#faq .qa',{y:24,opacity:0,duration:.8,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:'#faq',start:'top 88%'}});
}

