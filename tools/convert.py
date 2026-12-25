# Converts the approved static design (website-redesign/site) into content for the Next.js app.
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

os.makedirs(f'{app}/content', exist_ok=True)
os.makedirs(f'{app}/public/js/pages', exist_ok=True)
os.makedirs(f'{app}/public/assets', exist_ok=True)
shutil.copytree(f'{src}/img', f'{app}/public/img', dirs_exist_ok=True)
manifest = {}
for f in sorted(os.listdir(src)):
    if not f.endswith('.html'): continue
    name = f[:-5]
    s = open(f'{src}/{f}').read()
    head = s[:s.find('<body')]
    body = s[s.find('>', s.find('<body')) + 1: s.rfind('</body>')]
    styles = re.findall(r'<style>(.*?)</style>', head, re.S)
    # drop vendor CDN scripts and the claude.ai preview state helper; keep page scripts in order
    scripts = []
    def take(m):
        tag, code = m.group(1), m.group(2)
        if 'src=' in tag: return ''
        if 'type="module"' in tag and 'claude?.hot' in code: return ''
        scripts.append(code); return ''
    body = re.sub(r'<script([^>]*)>(.*?)</script>', take, body, flags=re.S)
    body = fix_links(body)
    js = fix_links('\n;\n'.join(scripts))
    if name == 'case':
        js = js.replace("let key = location.hash.slice(1); if (!P[key]) key = 'nail-canvas';",
                        "let key = (document.getElementById('gfx-page')||{}).dataset?.slug || location.hash.slice(1); if (!P[key]) key = 'nail-canvas';")
        js = js.replace("addEventListener('hashchange', ()=>{ if (P[location.hash.slice(1)]) location.reload(); });", '')
        assert 'dataset?.slug' in js
    open(f'{app}/content/{name}.html', 'w').write(body.strip() + '\n')
    if js.strip(): open(f'{app}/public/js/pages/{name}.js', 'w').write(js)
    if styles: open(f'{app}/public/assets/{name}.css', 'w').write(fix_links('\n'.join(styles)))
    manifest[name] = {'route': ROUTES.get(name, '/work/[slug]'), 'css': bool(styles), 'js': bool(js.strip()),
                      'site_css': 'assets/site.css' in head, 'flip': 'Flip.min.js' in s, 'body_class': re.search(r'<body([^>]*)>', s).group(1).strip()}
shutil.copy(f'{src}/assets/site.css', f'{app}/public/assets/site.css')
core = open(f'{src}/assets/core.js').read()
open(f'{app}/public/assets/core.js', 'w').write(fix_links(core))
json.dump(manifest, open(f'{app}/content/manifest.json', 'w'), indent=1)
print(json.dumps(manifest, indent=1))

# ---- build patches: clean URLs for the page wipe, and real form sending ----
def patch(path, old, new):
    s = open(path).read(); assert old in s, (path, old[:60]); open(path, 'w').write(s.replace(old, new, 1))
core_p = f'{app}/public/assets/core.js'
patch(core_p, "if (/^[a-z0-9-]+\\.html(\\?[^#]*)?(#.*)?$/i.test(href) && !href.startsWith(location.pathname.split('/').pop()+'#')",
      "if (/^\\/(?!\\/|api\\/)[^#]*(#.*)?$/.test(href) && href.split('#')[0] !== location.pathname")
patch(core_p, "setTimeout(()=>{ btn.classList.remove('busy'); btn.disabled = false; box.classList.add('ok');",
      "GFXLead.send(f, location.pathname.slice(1) || 'home').then(ok=>{ btn.classList.remove('busy'); btn.disabled = false; if (!ok){ if (msg) msg.textContent = GFXLead.fail; return; } box.classList.add('ok');")
patch(core_p, "progress(); knobs(); }, 1200);", "progress(); knobs(); });")
idx = f'{app}/public/js/pages/index.js'
patch(idx, "const pg = e.target.closest('a[href$=\".html\"], a[href*=\".html?\"]');",
      "const pg = [...[e.target.closest('a[href^=\"/\"]')]].find(a=>a && !/^\\/(\\/|api\\/)/.test(a.getAttribute('href')) && a.getAttribute('href').split('#')[0] !== location.pathname);")
patch(idx, "function submitBusy(btn, then){ btn.classList.add('busy'); btn.disabled = true; setTimeout(()=>{ btn.classList.remove('busy'); btn.disabled = false; then(); }, 1200); }",
      "function submitBusy(btn, then, f, kind, out){ btn.classList.add('busy'); btn.disabled = true; GFXLead.send(f, kind).then(ok=>{ btn.classList.remove('busy'); btn.disabled = false; if (ok) then(); else if (out) out.textContent = GFXLead.fail; }); }")
patch(idx, "progress(); knob($('#tln')); });\n});", "progress(); knob($('#tln')); }, $('#af'), 'audit', $('#fm'));\n});")
patch(idx, "ease:'power3.out'}); });\n});\nprogress();", "ease:'power3.out'}); }, $('#lf'), 'checklist');\n});\nprogress();")
patch(idx, "$('#nm').textContent = /.+@.+\\..+/.test(v) ? 'Preview only, so nothing was sent. In the build this goes to Formspree.' : 'Enter an email address.';",
      "if (!/.+@.+\\..+/.test(v)){ $('#nm').textContent = 'Enter an email address.'; return; } $('#nm').textContent = 'Sending...'; GFXLead.send($('#nf'), 'checklist-footer').then(ok=>{ $('#nm').textContent = ok ? 'Thanks. The checklist is on its way to your inbox.' : GFXLead.fail; if (ok) $('#nf').reset(); });")
print('patched')

# ---- production copy fixes ----
# Legal name: the LLC isn't filed yet, so the site says "4700 GFX Studios". Set LEGAL_NAME once Sunbiz shows the LLC.
LEGAL_NAME = os.environ.get('LEGAL_NAME', '4700 GFX Studios')
for f in os.listdir(f'{app}/content'):
    if not f.endswith('.html'): continue
    p = f'{app}/content/{f}'; s = open(p).read()
    s = s.replace('<div id="rv">Design preview · draft copy</div>', '')   # preview badge
    s = s.replace('4700 GFX Studios LLC', LEGAL_NAME)
    s = s.replace(f'launches with this site, as {LEGAL_NAME}.', 'launches with this site.') if LEGAL_NAME == '4700 GFX Studios' else s
    open(p, 'w').write(s)
print('copy fixed; legal name =', LEGAL_NAME)
