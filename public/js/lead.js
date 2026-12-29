/* Sends a site form to /api/lead. Used by core.js and the home page. */
window.GFXLead = {
  // Names the form in the lead email subject: the page for audit, contact, book and the guides, "project" for the start-a-project form on other pages.
  kind(){ const pg = location.pathname.split('/').pop() || 'home'; return ['audit','checklist','contact','book','home','guides','plan','setup','trends'].includes(pg) ? pg : 'project'; },
  fail: "That didn't send. Please try again, or message @4700gfx on Instagram.",
  collect(form){
    const out = {};
    form.querySelectorAll('input,select,textarea').forEach(el=>{
      if (el.type === 'hidden' && el.name !== 'company_site') return;
      if ((el.type === 'checkbox' || el.type === 'radio') && !el.checked) return;
      const v = (el.value || '').trim(); if (!v) return;
      let key = el.name || el.id;
      const lb = el.id && form.querySelector(`label[for="${el.id}"]`);
      if (lb) key = lb.textContent.replace(/\*|optional/gi,'').trim() || key;
      out[key] = v.slice(0, 2000);
    });
    const scope = form.closest('section') || form;
    const chips = [...scope.querySelectorAll('.chip[aria-pressed="true"]')].map(c=>c.textContent.trim());
    if (chips.length) out['Picked'] = chips.join(', ');
    return out;
  },
  async send(form, kind){
    try {
      // Add where the visitor came from (UTM tags or referrer), so each lead email names its source.
      const src = (window.GFXTrack && window.GFXTrack.source()) || {};
      const fields = Object.assign(this.collect(form), src);
      const r = await fetch('/api/lead', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ kind, page: location.pathname, fields }) });
      if (r.ok && window.GFXTrack) window.GFXTrack.lead(kind);
      return r.ok;
    } catch { return false; }
  }
};
document.querySelectorAll('form').forEach(f=>{
  const hp = document.createElement('input');
  hp.type = 'text'; hp.name = 'company_site'; hp.tabIndex = -1; hp.autocomplete = 'off';
  hp.setAttribute('aria-hidden','true'); hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
  f.appendChild(hp);
});
