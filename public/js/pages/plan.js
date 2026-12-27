

const {G,RM,FINE,$,$$} = GFX; const A = G && !RM;
/* tick boxes: live score, per-section counts, saved on this device */
$$('[data-score]').forEach(sc=>{
  const root = sc.closest('.ckwrap, .wkwrap, .stgwrap') || sc.parentElement;
  const boxes = $$('input[data-t]', root), total = boxes.length, key = 'gfx7-'+location.pathname.split('/').pop();
  const num = $$('[data-sn]', root), bars = $$('.sbar i', root), arc = $('.rf', root), bands = $$('.band7', root);
  let shown = 0;
  try{ const s = JSON.parse(localStorage.getItem(key)||'[]'); boxes.forEach(b=>{ if (s.includes(b.dataset.t)) b.checked = true; }); }catch(e){}
  const upd = (anim)=>{
    const n = boxes.filter(b=>b.checked).length;
    const tw = v=>num.forEach(x=>x.textContent = Math.round(v));
    if (A && anim){ const o = {v:shown}; gsap.to(o,{v:n,duration:.6,ease:'expo.out',onUpdate:()=>tw(o.v)}); } else tw(n);
    shown = n; bars.forEach(b=>b.style.transform = `scaleX(${n/total})`);
    if (arc) arc.style.strokeDashoffset = 327*(1-n/total);
    let hit = false; bands.forEach(b=>{ const on = !hit && n >= +b.dataset.min; if (on) hit = true; b.classList.toggle('on', on); });
    $$('[data-sec], [data-week]', root).forEach(s=>{ const bx = $$('input[data-t]', s), k = bx.filter(b=>b.checked).length, c = $('[data-sc]', s); if (c) c.textContent = `${k}/${bx.length}`; s.classList.toggle('full', k===bx.length); });
    try{ localStorage.setItem(key, JSON.stringify(boxes.filter(b=>b.checked).map(b=>b.dataset.t))); }catch(e){}
  };
  boxes.forEach(b=>b.addEventListener('change', ()=>{ upd(true); if (A && b.checked) gsap.fromTo(b.nextElementSibling,{scale:.6},{scale:1,duration:.5,ease:'back.out(3)'}); }));
  const rs = $('[data-reset]', root); if (rs) rs.addEventListener('click', ()=>{ boxes.forEach(b=>b.checked = false); upd(true); });
  upd(false);
});
/* sticky rails follow the scroll */
const rail = $$('.wrail .rw'), wk = $$('[data-week]');
if (G && rail.length) wk.forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:t=>{ if (t.isActive) rail.forEach((r,j)=>{ r.classList.toggle('on', j===i); r.classList.toggle('past', j<i); }); },onUpdate:t=>{ const r = rail[i] && rail[i].querySelector('i'); if (r) r.style.transform = innerWidth>1000 ? `scaleY(${t.progress})` : `scaleX(${t.progress})`; }}));
const sch = $$('.schips .sch'), stg = $$('.stg');
if (G && sch.length) stg.forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 60%',end:'bottom 60%',onToggle:t=>{ if (t.isActive){ sch.forEach((c,j)=>c.classList.toggle('on', j===i)); const c = sch[i], p = c.parentElement; p.scrollTo({left:c.offsetLeft - p.clientWidth/2 + c.offsetWidth/2, behavior:'smooth'}); } }}));
if (A) $$('.stg .ln7').forEach(l=>gsap.fromTo(l,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:l.closest('.stg'),start:'top 65%',end:'bottom 65%',scrub:true}}));
/* trend cards: tabs */
$$('[data-tr]').forEach(c=>{ const bt = $$('.trt button', c), ps = $$('.trp p', c);
  bt.forEach(b=>b.addEventListener('click', ()=>{ const k = +b.dataset.p; bt.forEach((x,j)=>x.classList.toggle('on', j===k)); ps.forEach((p,j)=>p.classList.toggle('on', j===k)); if (A) gsap.fromTo(ps[k],{y:10,opacity:0},{y:0,opacity:1,duration:.5,ease:'expo.out'}); }));
  if (FINE) bt.forEach(b=>b.addEventListener('pointerenter', ()=>b.click())); });
/* page fans: spread with the cursor, drift with the scroll */
if (A){
  $$('.ghr .fan').forEach(f=>{ gsap.to(f,{yPercent:-8,ease:'none',scrollTrigger:{trigger:f.closest('section'),start:'top top',end:'bottom top',scrub:true}});
    if (FINE){ const host = f.closest('.gh'), rx = gsap.quickTo(f,'rotationY',{duration:1,ease:'power3'}), ry = gsap.quickTo(f,'rotationX',{duration:1,ease:'power3'});
      gsap.set(f,{transformPerspective:1200}); host.addEventListener('pointermove', e=>{ const r = host.getBoundingClientRect(); rx(((e.clientX-r.left)/r.width-.5)*10); ry(-((e.clientY-r.top)/r.height-.5)*8); }); host.addEventListener('pointerleave', ()=>{ rx(0); ry(0); }); } });
  $$('.cks, .wkb, .tr7, .stg').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  $$('.tks').forEach(t=>gsap.from(t.children,{x:-16,opacity:0,duration:.7,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:t,start:'top 88%'}}));
}

