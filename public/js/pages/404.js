

const {G,RM,FINE,$,$$} = GFX;
if (G && !RM){
  gsap.from('#b4 span',{yPercent:100,opacity:0,rotation:()=>gsap.utils.random(-20,20),duration:1.4,stagger:.12,ease:'expo.out',delay:.6});
  gsap.from('.e404 h1, .e404 .big, .e404 .acts',{y:30,opacity:0,duration:1,stagger:.1,ease:'expo.out',delay:1});
  if (FINE) addEventListener('pointermove', e=>{ const x = e.clientX/innerWidth-.5, y = e.clientY/innerHeight-.5; $$('#b4 span').forEach((s,i)=>gsap.to(s,{x:x*(20+i*14),y:y*(16+i*10),duration:1,ease:'power3'})); });
}

