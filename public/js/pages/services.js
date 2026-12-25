

const {G,RM,$,$$} = GFX;
const links = $$('#sidx a');
if (G){ $$('.svc').forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:st=>{ if (st.isActive){ links.forEach((l,j)=>l.classList.toggle('on', j===i)); const l = links[i]; if (innerWidth<=900) l.parentElement.scrollTo({left:l.offsetLeft-12,behavior:'smooth'}); } }})); }
if (G && !RM){
  $$('.svc').forEach(s=>{
    gsap.from(s.querySelector('.num'),{yPercent:40,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:s,start:'top 85%'}});
    gsap.to(s.querySelector('.num'),{yPercent:-30,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:true}});
    gsap.from(s.querySelectorAll('.big, .art2, .clist li, .fits'),{y:30,opacity:0,duration:1,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:s.querySelector('.big'),start:'top 88%'}});
  });
  gsap.from('.a-brand i',{scaleY:0,duration:1,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'.a-brand',start:'top 90%'}});
  gsap.from('.a-shop .pc2',{y:40,opacity:0,duration:.9,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.a-shop',start:'top 90%'}});
  gsap.fromTo('.a-seo .arc',{attr:{'stroke-dashoffset':402}},{attr:{'stroke-dashoffset':32},duration:2,ease:'expo.out',scrollTrigger:{trigger:'.a-seo',start:'top 90%'}});
  gsap.from('.a-seo .bars b',{scaleX:0,transformOrigin:'0 50%',duration:1.6,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.a-seo',start:'top 90%'}});
}

