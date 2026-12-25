

const {G,RM,$,$$} = GFX;
if (G && !RM){
  const ps = $$('.pil');
  ps.forEach((p,i)=>{ if (ps[i+1]){ const st = {trigger:ps[i+1],start:'top bottom',end:'top 30%',scrub:.6}; gsap.to(p,{scale:.9,opacity:.5,ease:'none',scrollTrigger:st}); } gsap.from(p.querySelector('.pn2'),{yPercent:40,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:p,start:'top 85%'}}); });
  gsap.fromTo('#tlf2',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl2',start:'top 75%',end:'bottom 55%',scrub:.6}});
  gsap.from('#tl2 .it',{x:-24,opacity:0,duration:1,stagger:.15,ease:'expo.out',scrollTrigger:{trigger:'#tl2',start:'top 80%'}});
}

