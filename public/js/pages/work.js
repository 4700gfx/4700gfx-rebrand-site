

const {G,RM,$,$$} = GFX;
const cards = $$('#wgrid > article');
function apply(f){
  const st = G && !RM && window.Flip ? Flip.getState(cards) : null;
  let n = 0;
  cards.forEach(c=>{ const show = f==='all' || c.dataset.cat===f || c.classList.contains('soon') && f==='all'; c.classList.toggle('hide', !show); if (show && !c.classList.contains('soon')) n++; });
  $('#fcount').textContent = n + (n===1?' project':' projects');
  if (st) Flip.from(st,{duration:.7,ease:'expo.out',scale:true,absolute:true,onEnter:el=>gsap.fromTo(el,{opacity:0,scale:.9},{opacity:1,scale:1,duration:.6,ease:'expo.out'}),onLeave:el=>gsap.to(el,{opacity:0,scale:.9,duration:.4})});
  if (G) setTimeout(()=>ScrollTrigger.refresh(), 800);
}
$('#flt').addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (!b) return; $$('#flt .chip').forEach(x=>x.setAttribute('aria-pressed', x===b)); apply(b.dataset.f); });
if (G && !RM){
  if (window.Flip) gsap.registerPlugin(Flip);
  gsap.from('#wgrid > article',{y:80,opacity:0,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#wgrid',start:'top 85%'}});
  $$('.wcard .wimg img').forEach(im=>gsap.fromTo(im,{yPercent:-4,scale:1.08},{yPercent:4,scale:1.08,ease:'none',scrollTrigger:{trigger:im,start:'top bottom',end:'bottom top',scrub:.8}}));
}

