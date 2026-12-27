

const {G,RM,$,$$} = GFX; const L = $$('#toc a'); if (G) $$('#art h2').forEach((h,i)=>ScrollTrigger.create({trigger:h,start:'top 45%',onToggle:s=>{ if (s.isActive) L.forEach((l,j)=>l.classList.toggle('on',j===i)); }}));
if (G) gsap.to('#rp',{scaleX:1,ease:'none',scrollTrigger:{trigger:'#art',start:'top 120px',end:'bottom bottom',scrub:.3}});

