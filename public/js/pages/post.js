

const {G,RM,$,$$} = GFX;
const links = $$('#toc a');
if (G){
  gsap.to('#rp',{scaleX:1,ease:'none',scrollTrigger:{trigger:'#art',start:'top 120px',end:'bottom bottom',scrub:.3}});
  $$('#art h2').forEach((h,i)=>ScrollTrigger.create({trigger:h,start:'top 45%',onEnter:()=>links.forEach((l,j)=>l.classList.toggle('on',j===i)),onEnterBack:()=>links.forEach((l,j)=>l.classList.toggle('on',j===i))}));
  if (!RM) $$('#art > *').forEach(el=>gsap.from(el,{y:24,opacity:0,duration:.9,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
}

