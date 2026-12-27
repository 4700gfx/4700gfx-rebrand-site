

const {G,RM,$,$$} = GFX; const A = G && !RM;
const cards = $$('#wgrid > *');
$('#flt').addEventListener('click', e=>{
  const b = e.target.closest('.chip'); if (!b) return; $$('#flt .chip').forEach(x=>x.setAttribute('aria-pressed', x===b));
  const f = b.dataset.f, st = A && window.Flip ? Flip.getState(cards) : null; let n = 0;
  cards.forEach(c=>{ const show = f==='all' || c.dataset.cat===f; c.classList.toggle('hide', !show); if (show && (f==='wip' || !c.classList.contains('wip'))) n++; });
  $('#fcount').textContent = f==='wip' ? n + ' in progress' : n + (n===1?' project':' projects');
  if (st) Flip.from(st,{duration:.7,ease:'expo.out',absolute:true,onEnter:el=>gsap.fromTo(el,{opacity:0,scale:.92},{opacity:1,scale:1,duration:.6}),onLeave:el=>gsap.to(el,{opacity:0,scale:.92,duration:.3})});
  if (G) setTimeout(()=>ScrollTrigger.refresh(), 800);
});

