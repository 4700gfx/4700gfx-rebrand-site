

const {G,RM,$,$$} = GFX; const A = G && !RM;
const fmt = n => Math.round(n).toLocaleString('en-US');
function setPrices(mode){ $$('#tiers .tier').forEach(el=>{ const a = el.querySelector('.amt'), from = +a.dataset.v, pv = el.dataset.pv, to = mode==='plan' && pv ? +pv : +el.dataset.v; a.dataset.v = to; el.querySelector('.pnote').textContent = mode==='plan' ? (pv ? `${el.dataset.plus==='1' ? 'starting price ' : ''}per milestone, ${el.dataset.pn} milestone payments` : 'paid in full') : (el.dataset.plus==='1' ? 'starting price, one-time' : 'one-time payment'); if (A && from!==to){ const o = {v:from}; gsap.to(o,{v:to,duration:.9,ease:'expo.out',onUpdate:()=>a.textContent = fmt(o.v)}); } else a.textContent = fmt(to); }); }
$('#pay').addEventListener('click', e=>{ const b = e.target.closest('button'); if (!b) return; $$('#pay button').forEach(x=>x.setAttribute('aria-pressed', x===b)); GFX.knob($('#pay')); setPrices(b.dataset.m); });
$('#tiers').addEventListener('scroll', ()=>{ const tl = $('#tiers'), c = tl.children[0]; const i = Math.round(tl.scrollLeft/(c.offsetWidth+10)); $$('#tdots i').forEach((d,j)=>d.classList.toggle('on', j===i)); }, {passive:true});
let cat = 'all';
function filt(){ const q = $('#fq').value.trim().toLowerCase(); let n = 0; $$('#faql .qa').forEach(x=>{ const ok = (cat==='all'||x.dataset.c===cat) && (!q || x.textContent.toLowerCase().includes(q)); x.classList.toggle('hide', !ok); if (ok) n++; }); $('#noq').style.display = n ? 'none' : 'block'; if (G) ScrollTrigger.refresh(); }
$('#fcat').addEventListener('click', e=>{ const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('#fcat .chip').forEach(x=>x.setAttribute('aria-pressed', x===b)); filt(); });
$('#fq').addEventListener('input', filt);
if (A){ gsap.from('#tiers .tier',{y:80,opacity:0,duration:1.1,stagger:.09,ease:'expo.out',delay:.6}); gsap.from('#tiers .span i',{scaleX:0,duration:1.4,stagger:.1,ease:'expo.out',delay:1}); gsap.from('.cmp tbody tr',{x:-20,opacity:0,duration:.7,stagger:.03,ease:'expo.out',scrollTrigger:{trigger:'.cmp',start:'top 80%'}}); }

