

const {G,RM} = GFX;
if (G && !RM){ gsap.from('.fwrap',{y:80,opacity:0,scale:.97,duration:1.2,ease:'expo.out',delay:.8}); gsap.from('[data-form] > *',{y:20,opacity:0,duration:.8,stagger:.05,ease:'expo.out',delay:1}); }

