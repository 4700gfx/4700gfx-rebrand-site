

const {G,RM,$,$$} = GFX;
const S = $$('#sheets .sheet');
if (G && !RM){
  const pos = [{rotation:-10,x:-90,y:16},{rotation:2,x:0,y:-6},{rotation:12,x:90,y:20}];
  S.forEach((s,i)=>gsap.set(s,{...pos[i],zIndex:i}));
  gsap.from(S,{y:200,opacity:0,rotation:0,duration:1.3,stagger:.12,ease:'expo.out',delay:.7});
  const rows = $$('#sheets .sheet:nth-child(2) .r');
  const tick = ()=>{ rows.forEach(r=>r.classList.remove('ok')); rows.forEach((r,i)=>setTimeout(()=>r.classList.add('ok'), 400+i*450)); };
  setTimeout(()=>{ tick(); setInterval(tick, 5200); }, 1800);
  if (GFX.FINE) $('#sheets').addEventListener('pointermove', e=>{ const r = e.currentTarget.getBoundingClientRect(), px = (e.clientX-r.left)/r.width-.5; S.forEach((s,i)=>gsap.to(s,{x:(i-1)*(90+px*40),rotation:(i-1)*(10+px*6),duration:.8,ease:'power3'})); });
} else S.forEach((s,i)=>{ s.style.transform = `translateX(${(i-1)*60}px) rotate(${(i-1)*8}deg)`; s.style.zIndex = i; });

