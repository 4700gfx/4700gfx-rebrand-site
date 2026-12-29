# Makes the 720px phone copies of every site image (public/img/s and public/img/g/s). Run after adding or changing an image.
import glob, os, sys
from PIL import Image
root = sys.argv[1] if len(sys.argv) > 1 else '.'
for d in [f'{root}/public/img', f'{root}/public/img/g']:
    os.makedirs(f'{d}/s', exist_ok=True)
    for f in glob.glob(f'{d}/*.webp'):
        im = Image.open(f); w, h = im.size
        im.resize((720, round(h * 720 / w)), Image.LANCZOS).save(f'{d}/s/{os.path.basename(f)}', 'WEBP', quality=74, method=6)
print('phone images written')
