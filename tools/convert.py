# Converts the approved static design (website-redesign/site-v7, Blueprint + polish pass, approved Dec 27, 2026)
# into content for the Next.js app, then fills in the site details Shekelton gave on Dec 27.
# Usage: python3 -I convert.py <design site dir> <next app dir> [founder photo]
import re, sys, os, shutil, json
src, app = sys.argv[1], sys.argv[2]
photo = sys.argv[3] if len(sys.argv) > 3 else None
POST = 'before-hiring-a-web-designer'
ROUTES = {'index': '/', 'about': '/about', 'audit': '/audit', 'book': '/book', 'checklist': '/checklist',
          'contact': '/contact', 'insights': '/insights', 'post': '/insights/' + POST, 'pricing': '/pricing',
          'privacy': '/privacy', 'services': '/services', 'terms': '/terms', 'work': '/work', '404': '/404',
          'post-enterprises': '/insights/4700-enterprises-seo-results', 'post-five-seconds': '/insights/what-you-do-in-five-seconds',
          'post-nail-canvas': '/insights/nail-canvas-online-booking', 'post-restaurant': '/insights/restaurant-website-checks',
          'post-template-costs': '/insights/what-templates-cost-later', 'post-web-words': '/insights/domain-hosting-seo-explained',
          'guides': '/guides', 'plan': '/guides/plan', 'setup': '/guides/setup', 'trends': '/guides/trends'}

# ---- details from Shekelton (Dec 27, 1:17 PM ET) ----
CALENDLY = 'https://calendly.com/4700gfx/4700-gfx-discovery-maintenance-kick-off-call'
EMAIL = '4700gfx@gmail.com'
TIKTOK = 'https://www.tiktok.com/@4700gfx'
THREADS = 'https://www.threads.com/@4700gfx'
LEGAL_NAME = os.environ.get('LEGAL_NAME', '4700 GFX Studios')   # "4700 GFX Studios LLC" once Sunbiz shows the LLC

def fix_links(s):
    s = s.replace('case.html#', '/work/')
    s = re.sub(r'\bcase\.html\b', '/work/nail-canvas', s)
    s = re.sub(r'\b(' + '|'.join(sorted(ROUTES, key=len, reverse=True)) + r')\.html', lambda m: ROUTES[m.group(1)], s)
    s = re.sub(r'(["\'`(])img/', r'\1/img/', s)
    s = re.sub(r'(["\'`(])guides/([A-Za-z0-9-]+\.pdf)', r'\1/guides/\2', s)
    s = re.sub(r'(["\'])assets/', r'\1/assets/', s)
    return s

def patch(path, old, new, required=True):
    s = open(path).read()
    if old not in s:
        assert not required, (path, old[:80]); return False
    open(path, 'w').write(s.replace(old, new)); return True

for d in ['content', 'public/js/pages', 'public/assets', 'public/guides']:
    shutil.rmtree(f'{app}/{d}', ignore_errors=True); os.makedirs(f'{app}/{d}')
shutil.rmtree(f'{app}/public/img', ignore_errors=True)
shutil.copytree(f'{src}/img', f'{app}/public/img')
for f in os.listdir(f'{src}/guides'):
    shutil.copy(f'{src}/guides/{f}', f'{app}/public/guides/{f}')

manifest, head_js, pre_js = {}, set(), set()
for f in sorted(os.listdir(src)):
    if not f.endswith('.html'): continue
    name = f[:-5]
    s = open(f'{src}/{f}').read()
    bstart = s.find('>', s.find('<body')) + 1
    for m in re.finditer(r'<script([^>]*)>(.*?)</script>', s[:bstart], re.S):
        if 'src=' not in m.group(1): head_js.add(m.group(2).strip())
    body = s[bstart: s.rfind('</body>')]
    first_src = re.search(r'<script[^>]*src=', body)
    cut = first_src.start() if first_src else len(body)
    inline_pre, scripts = [], []
    def take(m):
        tag, code = m.group(1), m.group(2)
        if 'src=' in tag: return ''
        if 'type="module"' in tag and 'claude?.hot' in code: return ''   # claude.ai preview helper
        (inline_pre if m.start() < cut else scripts).append(code); return ''
    body = re.sub(r'<script([^>]*)>(.*?)</script>', take, body, flags=re.S)
    body = fix_links(body).replace('4700 GFX Studios LLC', LEGAL_NAME)
    if LEGAL_NAME == '4700 GFX Studios':
        body = body.replace(f'launches with this site, as {LEGAL_NAME}.', 'launches with this site.')
    js = fix_links('\n;\n'.join(x for x in scripts if x.strip()))
    js = re.sub(r'^document\.title = .*$', '', js, flags=re.M)   # titles come from Next.js metadata
    if name == 'case':
        old = "let key = location.hash.slice(1); if (!P[key]) key = 'nail-canvas';"
        assert old in js
        js = js.replace(old, "let key = (document.getElementById('gfx-page')||{}).dataset?.slug || location.hash.slice(1); if (!P[key]) key = 'nail-canvas';")
        js = js.replace("addEventListener('hashchange', ()=>{ if (P[location.hash.slice(1)]) location.reload(); });", '')
    open(f'{app}/content/{name}.html', 'w').write(body.strip() + '\n')
    if inline_pre: pre_js.add('\n;\n'.join(fix_links(x) for x in inline_pre))
    if js.strip(): open(f'{app}/public/js/pages/{name}.js', 'w').write(js)
    manifest[name] = {'route': ROUTES.get(name, '/work/[slug]'), 'js': bool(js.strip()), 'flip': 'Flip.min.js' in s}
assert len(head_js) <= 1 and len(pre_js) == 1, 'pages carry different inline scripts'
open(f'{app}/content/tints.js', 'w').write(pre_js.pop())
open(f'{app}/content/head.js', 'w').write(head_js.pop() if head_js else '')
css = '\n'.join(open(f'{src}/assets/{c}').read() for c in ['bp.css', 'pages.css', 'v7.css'])
open(f'{app}/public/assets/site.css', 'w').write(fix_links(css))
open(f'{app}/public/assets/core.js', 'w').write(fix_links(open(f'{src}/assets/bp.js').read()))
open(f'{app}/public/assets/v7.js', 'w').write(fix_links(open(f'{src}/assets/v7.js').read()))

# ---- build patches: clean URLs for the page wipe, and real form sending ----
core = f'{app}/public/assets/core.js'
patch(core, "const here = location.pathname.split('/').pop() || '/';\n  if (/^[a-z0-9-]+\\.html(#.*)?$/i.test(href) && !a.target && !e.metaKey && !e.ctrlKey){",
      "const here = location.pathname;\n  if (/^\\/(?!\\/|api\\/|guides\\/[^#]*\\.pdf)[^#]*(#.*)?$/.test(href) && !a.target && !e.metaKey && !e.ctrlKey){")
patch(core, "if (msg) msg.textContent = ''; btn.classList.add('busy');\n    setTimeout(()=>{ btn.classList.remove('busy'); box.classList.add('ok'); if (G) ScrollTrigger.refresh(); }, 1100);",
      "if (msg) msg.textContent = ''; btn.classList.add('busy');\n    GFXLead.send(f, location.pathname.split('/').pop() || 'home').then(ok=>{ btn.classList.remove('busy'); if (!ok){ if (msg) msg.textContent = GFXLead.fail; return; } box.classList.add('ok'); if (G) ScrollTrigger.refresh(); });")

# ---- accessibility fixes carried over from main (commit 4ad4036): skip link, closed menu out of the tab order, Escape closes it ----
patch(core, "function setMenu(o){\n", "if (mm) mm.inert = true;   // closed menu stays out of the tab order and screen readers\nfunction setMenu(o){\n  if (mm) mm.inert = !o;\n", required=False)
patch(core, "if (mb) mb.addEventListener('click', ()=>setMenu(!nav.classList.contains('open')));\n",
      "if (mb) mb.addEventListener('click', ()=>setMenu(!nav.classList.contains('open')));\naddEventListener('keydown', e=>{ if (e.key === 'Escape' && nav && nav.classList.contains('open')){ setMenu(false); mb.focus(); } });\n", required=False)
open(f'{app}/public/assets/site.css', 'a').write("\n.skip{position:fixed;left:12px;top:12px;z-index:130;padding:12px 18px;border-radius:999px;background:var(--w);color:#0A0A08;font:600 15px Rajdhani,sans-serif;letter-spacing:.04em;transform:translateY(-160%);transition:transform .3s var(--out)}\n.skip:focus{transform:none}\nmain:focus{outline:0}\n")

# ---- site details ----
mail = f'<a href="mailto:{EMAIL}">{EMAIL}</a>'
CAL_EMBED = (f'<div class="cal card calbox" id="cal" data-rv>'
             f'<div class="calendly-inline-widget" data-resize="true" data-url="{CALENDLY}?hide_gdpr_banner=1&amp;hide_event_type_details=1&amp;background_color=16160f&amp;text_color=e8e8e8&amp;primary_color=7a9299"></div>'
             f'<p class="calnote">Calendar not loading? <a class="tl" href="{CALENDLY}" target="_blank" rel="noopener">Open it on Calendly</a></p></div>')
# the calendar grows to fit what Calendly shows, so phones get no inner scroll box
open(f'{app}/public/assets/site.css', 'a').write(
    "\n.cal.calbox{display:block;padding:0;overflow:hidden}\n.calbox .calendly-inline-widget{width:100%;min-width:0;height:700px;transition:height .35s var(--out)}\n.calbox .calendly-inline-widget iframe{width:100%!important;height:100%!important;display:block}\n.calbox .calnote{padding:14px 18px;margin:0}\n"
    "@media (max-width:760px){.cal.calbox{margin-inline:calc(var(--pad)*-1 + 6px)}.calbox .calendly-inline-widget{height:760px}}\n")
open(f'{app}/public/js/calendly-fit.js', 'w').write(
    "// Sizes the Calendly calendar on /book to the height Calendly reports, so it fits any screen without a scroll box inside it.\n"
    "addEventListener('message', e => {\n"
    "  if (e.origin !== 'https://calendly.com' || !e.data || e.data.event !== 'calendly.page_height') return;\n"
    "  const h = parseInt(e.data.payload && e.data.payload.height, 10);\n"
    "  const box = document.querySelector('.calbox .calendly-inline-widget');\n"
    "  if (box && h > 300 && h < 3000) { box.style.height = h + 'px'; if (window.ScrollTrigger) ScrollTrigger.refresh(); }\n"
    "});\n")
for f in os.listdir(f'{app}/content'):
    if not f.endswith('.html'): continue
    p = f'{app}/content/{f}'; s = open(p).read()
    s = s.replace('<span class="fill">Business email to add</span>', mail)
    s = s.replace('within 2 business days', 'within 1 to 3 business days')
    s = s.replace('<span class="fill">Turnaround to confirm</span>', 'Within 1 to 3 business days of your request.')
    s = s.replace('<span class="fill">length</span>&nbsp;minutes', '30&nbsp;minutes')
    s = s.replace('Growth: 3 payments of $500', 'Growth: 3 milestone payments of $500')
    s = re.sub(r'Scale: 4 (milestone )?payments of \$(625|500)\b(?!\+)', 'Scale: 4 milestone payments of $500+', s)   # his words Dec 27: "4 x 500+"
    s = s.replace('<td>4 x $500</td>', '<td>4 x $500+</td>')
    assert '$625' not in s, f
    s = s.replace(' Scale payment plan amount to confirm. <span class="fill">4 x $625 or 4 x $500</span>', '')
    s = s.replace('<a class="soc na" href="#" aria-label="TikTok: link to add" title="TikTok: link to add">',
                  f'<a class="soc" href="{TIKTOK}" target="_blank" rel="noopener" aria-label="4700 GFX on TikTok">')
    s = s.replace('<a class="soc na" href="#" aria-label="Threads: link to add" title="Threads: link to add">',
                  f'<a class="soc" href="{THREADS}" target="_blank" rel="noopener" aria-label="4700 GFX on Threads">')
    s = re.sub(r'<a class="soc na" href="#" aria-label="Facebook: link to add" title="Facebook: link to add">.*?</a>', '', s, flags=re.S)  # no Facebook page given
    s = re.sub(r'<a href="#"([^>]*)>TikTok</a>', f'<a href="{TIKTOK}" target="_blank" rel="noopener"\\1>TikTok</a>', s)
    s = re.sub(r'<a href="#"([^>]*)>Threads</a>', f'<a href="{THREADS}" target="_blank" rel="noopener"\\1>Threads</a>', s)
    s = re.sub(r'<a href="#"[^>]*>Facebook</a>', '', s)
    if '<main>' in s:
        s = '<a class="skip" href="#main">Skip to content</a>' + s.replace('<main>', '<main id="main" tabindex="-1">', 1)
    s = s.replace('class="stars" aria-label="5 out of 5"', 'class="stars" role="img" aria-label="5 out of 5"')
    if f == 'post-restaurant.html':   # post grew from five checks to seven
        s = s.replace('The free audit checks all five on a real phone', 'The free audit checks all seven on a real phone')
    if f == 'services.html':   # the design's tool-icon section closes one div too many; browsers drop it, React's hydration doesn't
        bad = '</small></span></div></div></div></div></div></div></div></section><section class="lead7'
        assert bad in s; s = s.replace(bad, '</small></span></div></div></div></div></div></div></section><section class="lead7')
    if f == 'book.html':
        s2 = re.sub(r'<div class="cal card" id="cal" data-rv>.*?<p class="calnote">.*?</p>\s*</div>', CAL_EMBED, s, count=1, flags=re.S)
        assert s2 != s, 'scheduler not found'; s = s2
    if f == 'about.html' and photo and 'founder.webp' not in s:
        s2 = re.sub(r'(<div class="found" data-clip>(?:<span class="cnr c\d"></span>)+)<div>.*?Founder photo.*?</p></div>',
                    r'\1<img src="/img/founder.webp" alt="The founder of 4700 GFX Studios" width="900" height="900" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">', s, count=1, flags=re.S)
        assert s2 != s, 'founder photo block not found'; s = s2
    open(p, 'w').write(s)
# he approved all draft copy on Dec 27 (6:27 PM ET): drop the draft markers
for f in os.listdir(f'{app}/content'):
    if not f.endswith('.html'): continue
    p = f'{app}/content/{f}'; s = open(p).read()
    for old in ['<span class="pill"><span class="fill">Draft for your review</span></span>', '<span class="pill"><span class="fill">Draft to review before launch</span></span>',
                ' <span class="fill">Draft for your review</span>', '<span class="fill">Draft for your review</span>', ' <span class="fill">draft date</span>']:
        s = s.replace(old, '')
    s = s.replace('Last updated: January 1, 2027', 'Last updated: December 27, 2026')
    s = re.sub(r'<p[^>]*><span class="fill">All seven posts are drafts for your review</span></p>', '', s)
    s = s.replace('<div><small>Timeline</small><b><span class="fill">to add</span></b></div>', '')   # Brave Guidance build time not known yet
    open(p, 'w').write(s)
# the scheduler preview script has nothing left to draw once the real calendar is in
if os.path.exists(f'{app}/public/js/pages/book.js'): os.remove(f'{app}/public/js/pages/book.js')
cj = f'{app}/public/js/pages/case.js'
s = open(cj).read()
i = s.index('"brave": {'); j = s.index('}', i)
seg = s[i:j].replace('"time": "[FILL]"', '"time": "About 3 weeks"').replace('"pkg": "[FILL]"', '"pkg": "Launch"').replace('"pages": "[FILL]"', '"pages": "Single page"').replace('"live": ""', '"live": "brave-guidance.com"')
assert '"live": "brave-guidance.com"' in seg
open(cj, 'w').write(s[:i] + seg + s[j:])
patch(f'{app}/public/js/pages/pricing.js', "(pv ? `per milestone, ${el.dataset.pn} milestone payments` : 'paid in full')",
      "(pv ? `${el.dataset.plus==='1' ? 'starting price ' : ''}per milestone, ${el.dataset.pn} milestone payments` : 'paid in full')")
if photo and not os.path.exists(f'{src}/img/founder.webp'):
    from PIL import Image
    Image.open(photo).convert('RGB').resize((900, 900), Image.LANCZOS).save(f'{app}/public/img/founder.webp', quality=82)
json.dump(manifest, open(f'{app}/content/manifest.json', 'w'), indent=1)
print(json.dumps(manifest))
