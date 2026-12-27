#!/usr/bin/env bash
# Regenerates the Next.js content from the approved design folder. Usage: build-from-design.sh <design site dir> <next app dir> [founder photo]
set -euo pipefail
T="$(cd "$(dirname "$0")" && pwd)"
python3 -I "$T/convert.py" "$1" "$2" ${3:-}
node "$T/prerender-case.mjs" "$2"
# Brave Guidance build time is not known yet, so its Timeline stat stays off the case study
python3 -I -c "import sys;p=sys.argv[1];s=open(p).read();open(p,'w').write(s.replace('<div><small>Timeline</small><b><span class=\"fill\">to add</span></b></div>',''))" "$2/content/case-brave.html"
python3 -I -c "
from PIL import Image; import sys
p=sys.argv[1]+'/public/img/logo.png'; Image.open(p).convert('RGBA').quantize(colors=128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(p, optimize=True)" "$2"
for f in "$2"/public/assets/core.js "$2"/public/js/pages/*.js; do node --check "$f"; done
echo "content rebuilt"
