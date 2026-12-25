# Converts the approved static design (website-redesign/site-v6, "Blueprint", approved Dec 25, 2026) into content for the Next.js app.
# Usage: python3 -I convert.py <design site dir> <next app dir>
import re, sys, os, shutil, json
src, app = sys.argv[1], sys.argv[2]
POST = 'before-hiring-a-web-designer'
ROUTES = {'index': '/', 'about': '/about', 'audit': '/audit', 'book': '/book', 'checklist': '/checklist',
          'contact': '/contact', 'insights': '/insights', 'post': '/insights/' + POST, 'pricing': '/pricing',
          'privacy': '/privacy', 'services': '/services', 'terms': '/terms', 'work': '/work', '404': '/404'}

def fix_links(s):
    s = s.replace('case.html#', '/work/')
    s = re.sub(r'\bcase\.html\b', '/work/nail-canvas', s)
    s = re.sub(r'\b(' + '|'.join(ROUTES) + r')\.html', lambda m: ROUTES[m.group(1)], s)
    s = re.sub(r'(["\'`(])img/', r'\1/img/', s)
    s = re.sub(r'(["\'])assets/', r'\1/assets/', s)
    return s

def patch(path, old, new):
    s = open(path).read(); assert old in s, (path, old[:70]); open(path, 'w').write(s.replace(old, new, 1))

for d in ['content', 'public/js/pages', 'public/assets']:
    shutil.rmtree(f'{app}/{d}', ignore_errors=True); os.makedirs(f'{app}/{d}')
shutil.rmtree(f'{app}/public/img', ignore_errors=True)
shutil.copytree(f'{src}/img', f'{app}/public/img')
LEGAL_NAME = os.environ.get('LEGAL_NAME', '4700 GFX Studios')   # set to "4700 GFX Studios LLC" once Sunbiz shows the LLC
manifest = {}
for f in sorted(os.listdir(src)):
    if not f.endswith('.html'): continue
    name = f[:-5]
    s = open(f'{src}/{f}').read()
    body = s[s.find('>', s.find('<body')) + 1: s.rfind('</body>')]
    scripts = []
    def take(m):
        tag, code = m.group(1), m.group(2)
        if 'src=' in tag: return ''
        if 'type="module"' in tag and 'claude?.hot' in code: return ''   # claude.ai preview helper
        scripts.append(code); return ''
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
    if js.strip(): open(f'{app}/public/js/pages/{name}.js', 'w').write(js)
    manifest[name] = {'route': ROUTES.get(name, '/work/[slug]'), 'js': bool(js.strip()), 'flip': 'Flip.min.js' in s}
css = '\n'.join(open(f'{src}/assets/{c}').read() for c in ['bp.css', 'pages.css'])
open(f'{app}/public/assets/site.css', 'w').write(fix_links(css))
open(f'{app}/public/assets/core.js', 'w').write(fix_links(open(f'{src}/assets/bp.js').read()))
json.dump(manifest, open(f'{app}/content/manifest.json', 'w'), indent=1)

# ---- build patches: clean URLs for the page wipe, and real form sending ----
core = f'{app}/public/assets/core.js'
patch(core, "const here = location.pathname.split('/').pop() || '/';\n  if (/^[a-z0-9-]+\\.html(#.*)?$/i.test(href) && !a.target && !e.metaKey && !e.ctrlKey){",
      "const here = location.pathname;\n  if (/^\\/(?!\\/|api\\/)[^#]*(#.*)?$/.test(href) && !a.target && !e.metaKey && !e.ctrlKey){")
patch(core, "if (msg) msg.textContent = ''; btn.classList.add('busy');\n    setTimeout(()=>{ btn.classList.remove('busy'); box.classList.add('ok'); if (G) ScrollTrigger.refresh(); }, 1100);",
      "if (msg) msg.textContent = ''; btn.classList.add('busy');\n    GFXLead.send(f, location.pathname.slice(1) || 'home').then(ok=>{ btn.classList.remove('busy'); if (!ok){ if (msg) msg.textContent = GFXLead.fail; return; } box.classList.add('ok'); if (G) ScrollTrigger.refresh(); });")
print(json.dumps(manifest))

# ---- speed: start the hero copy at 1% opacity instead of 0 so the browser counts it as painted (same look) ----
patch(f'{app}/public/js/pages/index.js', ".from('[data-hi]',{y:30,opacity:0,", ".from('[data-hi]',{y:30,opacity:0.01,")
# ---- footer: the Instagram account is @4700gfx; the other social links stay "#" until he gives the handles ----
for f in os.listdir(f'{app}/content'):
    p = f'{app}/content/{f}'
    if f.endswith('.html'):
        s = open(p).read().replace('<a href="#">Instagram</a>', '<a href="https://www.instagram.com/4700gfx/" rel="noopener" target="_blank">Instagram</a>')
        open(p, 'w').write(s)
print('speed + footer patches applied')
