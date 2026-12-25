

const {G,RM,$,$$} = GFX;
$('#pc').addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (!b) return; $$('#pc .chip').forEach(x=>x.setAttribute('aria-pressed', x===b)); const c = b.dataset.c; let n = 0; $$('#pg .pcard').forEach(p=>{ const ok = c==='all' || p.dataset.c===c; p.classList.toggle('hide', !ok); if (ok) n++; }); $('#pcount').textContent = n + (n===1?' post':' posts'); if (G && !RM) gsap.fromTo('#pg .pcard:not(.hide)',{y:30,opacity:0},{y:0,opacity:1,duration:.7,stagger:.06,ease:'expo.out'}); if (G) ScrollTrigger.refresh(); });
if (G && !RM){ gsap.from('#pg .pcard',{y:60,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'#pg',start:'top 88%'}}); }

