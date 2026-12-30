"""Gera as imagens do site a partir dos originais em src/art.

    python tools/images.py

Cada imagem sai em AVIF (leve) e WebP (reserva para navegadores antigos) em assets/.
As `peek-*` são os recortes que a lanterna ilumina dentro dos cards.
Precisa de: pip install pillow (13 ou mais novo)."""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'src', 'art'), os.path.join(ROOT, 'assets')
os.makedirs(os.path.join(OUT, 'logos'), exist_ok=True)

def save(im, name, q):
    im.save(os.path.join(OUT, name + '.avif'), quality=q, speed=3)
    im.save(os.path.join(OUT, name + '.webp'), quality=min(90, q + 22), method=6)

def fit(im, w, h):
    k = min(1, w / im.width, h / im.height)
    return im if k == 1 else im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)

total = 0
for folder, _, files in os.walk(SRC):
    for f in sorted(files):
        rel = os.path.relpath(os.path.join(folder, f), SRC).replace('\\', '/')
        name = os.path.splitext(rel)[0]
        if name.startswith('licya-retrato'): continue
        im = Image.open(os.path.join(folder, f))
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        save(fit(im, 400, 400) if name.startswith('logos/') else fit(im, 1152, 1280), name, 58 if name.startswith('logos/') else 56)

# recortes iluminados pela lanterna (proporção do palco do card)
PEEKS = { 'fruttiva':None, 'cm-site':None, 'reis':None, 'aurora':None, 'meta':None, 'grupo':None, 'aguas':(0, 720, 1206, 1440) }
for name, box in PEEKS.items():
    im = Image.open(os.path.join(SRC, name + '.webp')).convert('RGB')
    if box: im = im.crop(box)
    save(fit(im, 760, 760), 'peek-' + name, 48)

portrait = Image.open(os.path.join(SRC, 'licya-retrato.jpg')).convert('RGB')
save(portrait, 'licya-retrato', 60); save(portrait.resize((520, 650), Image.LANCZOS), 'licya-retrato-520', 58)

for folder, _, files in os.walk(OUT):
    for f in files:
        if f.endswith('.avif'): total += os.path.getsize(os.path.join(folder, f))
print('AVIF no total: %d KB' % (total / 1024))
