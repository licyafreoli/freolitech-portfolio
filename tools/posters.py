"""Transforma as fotos de tools/capture.mjs nas imagens finais de assets/."""
import os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IN, OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'tools', 'out'), os.path.join(ROOT, 'assets')
for n, q in (('cena', 46), ('cena-m', 46)):
    im = Image.open(os.path.join(IN, n + '.png')).convert('RGB')
    im.save(os.path.join(OUT, n + '.avif'), quality=q, speed=2); im.save(os.path.join(OUT, n + '.webp'), quality=66, method=6)
Image.open(os.path.join(IN, 'compartilhar.png')).convert('RGB').save(os.path.join(OUT, 'compartilhar.jpg'), quality=86, optimize=True, progressive=True)
ic = Image.open(os.path.join(IN, 'icone.png')).convert('RGB')
for s in (180, 192, 512): ic.resize((s, s), Image.LANCZOS).save(os.path.join(OUT, f'icone-{s}.png'), optimize=True)
open(os.path.join(OUT, 'icone.svg'), 'w', encoding='utf-8').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0b2430"/><g fill="none" stroke="#7ff5e6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 50C15 26 28 13 50 12c0 22-13 37-35 38Z" stroke-width="4"/><path d="M15 50 37 26" stroke-width="3.4"/></g></svg>')
for f in ('cena.avif', 'cena.webp', 'cena-m.avif', 'cena-m.webp', 'compartilhar.jpg', 'icone-180.png'): print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')
