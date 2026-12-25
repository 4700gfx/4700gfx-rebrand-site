

const {G,RM,$,$$} = GFX;
const dn = ['Mo','Tu','We','Th','Fr','Sa','Su'];
let h = dn.map(d=>`<span>${d}</span>`).join('');
const start = 4; // Jan 1, 2027 is a Friday
for (let i=0;i<start;i++) h += '<span></span>';
for (let d=1; d<=31; d++){ const wd = (start+d-1)%7; const av = wd<5 && d>4 && d%3!==0; h += `<button type="button" ${av?'class="av"':'disabled'} data-d="${d}">${d}</button>`; }
$('#dg').innerHTML = h;
const times = ['10:00 AM','11:30 AM','1:00 PM','3:30 PM','5:00 PM'];
function pick(b){
  $$('#dg button').forEach(x=>x.classList.toggle('sel', x===b));
  const dt = new Date(2027,0,+b.dataset.d); $('#dsel').textContent = dt.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  $('#slots').innerHTML = times.map(t=>`<button type="button" class="sl">${t}</button>`).join('');
  if (G && !RM) gsap.from('#slots .sl',{x:20,opacity:0,duration:.5,stagger:.05,ease:'expo.out'});
}
$('#dg').addEventListener('click', e=>{ const b = e.target.closest('button.av'); if (b) pick(b); });
$('#slots').addEventListener('click', e=>{ const b = e.target.closest('.sl'); if (!b) return; $$('#slots .sl').forEach(x=>{ x.classList.toggle('sel', x===b); x.textContent = x===b ? b.textContent.replace(/ · .*/,'') + ' · Confirm' : x.textContent.replace(/ · .*/,''); }); });
pick($('#dg button.av'));
if (G && !RM) gsap.from('#dg > *',{scale:.6,opacity:0,duration:.5,stagger:.01,ease:'back.out(2)',delay:.9});

