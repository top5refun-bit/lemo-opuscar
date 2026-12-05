"""Review sheet: one labelled frame from each of the 44 shots (shot number + time), 11 × 4, 2400 px wide, JPG under 2 MB.
Also the style frame (shot 20 with the Shorts safe zones drawn as thin red lines).
usage (from the library root): .venv/bin/python films/short-01-google/tools/keyframes.py [outdir]"""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'review')
KEY = [0.60, 2.45, 3.40, 5.30, 6.90, 7.90, 8.90, 9.90, 10.80, 11.80, 14.00, 15.85, 16.80, 18.50, 19.30, 20.60, 22.00, 23.40, 26.90, 28.60,
       29.45, 29.98, 33.00, 34.60, 35.70, 36.60, 37.55, 38.15, 38.80, 40.00, 40.80, 43.30, 44.80, 46.15, 48.00, 49.30, 50.00, 51.10,
       51.70, 53.30, 56.70, 60.00, 62.40, 63.667]
tmp = os.path.join(HERE, 'out', 'keys'); os.makedirs(tmp, exist_ok=True); os.makedirs(OUT, exist_ok=True)
still = lambda times, q='', prefix='k_': subprocess.run(['node', 'core/render/still.mjs', HERE, *[f'{t:.3f}' for t in times], '--size', '1080x1920',
                                                      '--out', tmp, '--prefix', prefix] + (['--q', q] if q else []), cwd=LIB, check=True, capture_output=True)
still(KEY)
still([28.60], 'safe=1', 'sf_')
font = ImageFont.truetype(os.path.join(HERE, 'fonts', 'PatrickHand-Regular.ttf'), 30)
cols, tw = 11, 2400 // 11; th = tw * 16 // 9; lab = 40
sheet = Image.new('RGB', (cols * tw, 4 * (th + lab)), (255, 255, 255)); d = ImageDraw.Draw(sheet)
for i, t in enumerate(KEY):
    im = Image.open(os.path.join(tmp, f'k_{t:.3f}.jpg')).convert('RGB').resize((tw - 6, th - 6), Image.LANCZOS)
    x, y = (i % cols) * tw, (i // cols) * (th + lab)
    sheet.paste(im, (x + 3, y + lab)); d.text((x + 8, y + 4), f'{i + 1}   {t:.2f} s', fill=(29, 29, 34), font=font)
q = 90
while True:
    sheet.save(os.path.join(OUT, 'keyframes.jpg'), quality=q, optimize=True)
    if os.path.getsize(os.path.join(OUT, 'keyframes.jpg')) < 1.9e6 or q < 50: break
    q -= 5
Image.open(os.path.join(tmp, 'sf_28.600.jpg')).convert('RGB').save(os.path.join(OUT, 'styleframe.jpg'), quality=92)
print('keyframes.jpg', sheet.size, round(os.path.getsize(os.path.join(OUT, 'keyframes.jpg')) / 1e6, 2), 'MB · q', q, '· styleframe.jpg')
