

const {G,RM,$$} = GFX;
if (G && !RM){ gsap.fromTo('#tlf2',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl2',start:'top 75%',end:'bottom 55%',scrub:.6}}); gsap.from('#tl2 .it',{x:-24,opacity:0,duration:1,stagger:.15,ease:'expo.out',scrollTrigger:{trigger:'#tl2',start:'top 80%'}}); $$('.prow .no').forEach(n=>gsap.from(n,{yPercent:60,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:n,start:'top 90%'}})); }

