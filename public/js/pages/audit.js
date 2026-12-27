

const {G,RM,$} = GFX;
if (G && !RM){ const tc = {v:0}; gsap.timeline({repeat:-1,repeatDelay:1,delay:1}).fromTo('.ascene .tagx',{scale:0,opacity:0},{scale:1,opacity:1,stagger:.8,duration:.6,ease:'back.out(2)'},.4).fromTo('#tlf',{scaleX:0},{scaleX:1,duration:4,ease:'none'},0).to(tc,{v:300,duration:4,ease:'none',onUpdate:()=>{ const s = Math.round(tc.v); $('#tc').textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} / 5:00`; }},0).to('.ascene .tagx',{opacity:0,duration:.4},4.4); }

