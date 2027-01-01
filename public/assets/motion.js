/* 4700 GFX · extra motion: blueprint label lines, client words, FAQ rows, package lists, article notes and the footer.
   Transform and opacity only, each plays once as it scrolls in, and none of it runs for reduced motion. */
(function(){
if (!window.GFX) return;
const {G,RM,$$} = GFX;
if (!G || RM) return;
const once = (trigger, start) => ({trigger, start: start || 'top 88%', once: true});
// leave alone anything the page already animates
const taken = el => !!el.closest('[data-st],[data-rv],.mosaic,.wgrid,.bento,.hero7,.ph,.gh,#pre,#mm');

function init(){
  /* blueprint labels: the rule after each section label draws across */
  $$('[data-meta] > i').forEach(i=>{ if (i.closest('.hero7,.ph,#pre')) return; gsap.fromTo(i,{scaleX:0},{scaleX:1,duration:1.4,ease:'expo.inOut',delay:.15,scrollTrigger:once(i.parentElement,'top 92%')}); });

  /* client words: cards rise in turn, then each card's stars fill one by one */
  $$('.voices').forEach(v=>{
    const cols = [...v.children].filter(c=>!taken(c));
    if (!cols.length) return;
    gsap.from(cols,{y:46,opacity:0,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:once(v)});
    $$('.vc', v).forEach(c=>{ const s = $$('.stars svg', c); if (s.length) gsap.from(s,{scale:0,rotation:-45,opacity:0,transformOrigin:'50% 50%',duration:.55,stagger:.06,ease:'back.out(3)',scrollTrigger:once(c,'top 84%')}); });
  });

  /* FAQ rows slide up one after another */
  $$('[data-one]').forEach(list=>{
    const rows = [...list.children].filter(r=>r.classList.contains('qa') && !taken(r) && getComputedStyle(r).display !== 'none');
    if (!rows.length) return;
    gsap.from(rows,{y:26,opacity:0,duration:.8,stagger:.06,ease:'expo.out',scrollTrigger:once(list,'top 86%')});
  });

  /* package cards: what's included ticks in line by line */
  $$('.tier').forEach(t=>{ const li = $$('li', t); if (li.length) gsap.from(li,{x:-14,opacity:0,duration:.6,stagger:.05,ease:'expo.out',delay:.35,scrollTrigger:once(t,'top 80%')}); });

  /* articles: section titles, notes and pull quotes ease up as you read */
  $$('.art').forEach(a=>{
    $$(':scope > h2', a).forEach(h=>gsap.from(h,{y:22,opacity:0,duration:.9,ease:'expo.out',scrollTrigger:once(h,'top 90%')}));
    $$(':scope > .callout, :scope > .pq, :scope > figure', a).forEach(n=>gsap.from(n,{y:26,opacity:0,duration:1,ease:'expo.out',scrollTrigger:once(n,'top 90%')}));
  });

  /* footer: columns and the bottom line rise as the footer comes up */
  $$('footer .ft').forEach(ft=>{
    gsap.from(ft.children,{y:34,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:once(ft,'top 94%')});
    const fb = ft.parentElement.querySelector('.fb'); if (fb) gsap.from(fb,{opacity:0,duration:1.2,ease:'power2.out',scrollTrigger:once(fb,'top 99%')});
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
