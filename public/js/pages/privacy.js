
const {G,$$} = GFX; const L = $$('#toc a'); if (G) $$('.legal h2').forEach((h,i)=>ScrollTrigger.create({trigger:h,start:'top 45%',onToggle:s=>{ if (s.isActive) L.forEach((l,j)=>l.classList.toggle('on',j===i)); }}));
