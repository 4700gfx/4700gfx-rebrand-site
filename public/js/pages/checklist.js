

const {G,RM,FINE,$,$$} = GFX; const S = $$('#sheets .sheet');
const K = innerWidth<600 ? 34 : 70; const pos = [{rotation:-8,x:-K,y:14},{rotation:2,x:0,y:-6},{rotation:9,x:K,y:18}];
if (G && !RM){
  S.forEach((s,i)=>gsap.set(s,{...pos[i],zIndex:i})); gsap.from(S,{y:200,opacity:0,rotation:0,duration:1.3,stagger:.12,ease:'expo.out',delay:.7});
  const rows = $$('#sheets .sheet:nth-child(2) .r'); const tick = ()=>{ rows.forEach(r=>r.classList.remove('ok')); rows.forEach((r,i)=>setTimeout(()=>r.classList.add('ok'), 400+i*450)); };
  setTimeout(()=>{ tick(); setInterval(tick, 5200); }, 1800);
  if (FINE) $('#sheets').addEventListener('pointermove', e=>{ const r = e.currentTarget.getBoundingClientRect(), px = (e.clientX-r.left)/r.width-.5; S.forEach((s,i)=>gsap.to(s,{x:(i-1)*(K+px*40),rotation:(i-1)*(9+px*6),duration:.8,ease:'power3'})); });
} else S.forEach((s,i)=>{ s.style.transform = `translateX(${pos[i].x}px) rotate(${pos[i].rotation}deg)`; s.style.zIndex = i; });

