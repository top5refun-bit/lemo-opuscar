"""Review sheet: one labelled frame from each of the 44 shots (shot number + time), 11 × 4, 2400 px wide, JPG under 2 MB.
Also the style frame (shot 20 with the Shorts safe zones drawn as thin red lines) and loop_check.jpg: frame 0 and the last
frame (63.667 s) side by side, with their pixel difference (the loop needs it to be 0).
usage (from the library root): .venv/bin/python films/short-01-google/tools/keyframes.py [outdir]"""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'review')
KEY = [0.60, 2.45, 3.40, 5.30, 6.90, 7.90, 8.62, 9.90, 10.80, 11.80, 14.00, 15.85, 16.80, 18.50, 19.30, 20.60, 22.00, 23.40, 26.90, 28.60,
       29.45, 30.02, 33.00, 34.60, 35.70, 36.60, 37.55, 38.15, 38.80, 40.00, 40.66, 43.30, 44.80, 46.15, 48.00, 49.30, 50.00, 51.10,
       51.70, 53.30, 56.70, 60.00, 62.40, 63.667]
tmp = os.path.join(HERE, 'out', 'keys'); os.makedirs(tmp, exist_ok=True); os.makedirs(OUT, exist_ok=True)
still = lambda times, q='', prefix='k_': subprocess.run(['node', 'core/render/still.mjs', HERE, *[f'{t:.3f}' for t in times], '--size', '1080x1920',
                                                      '--out', tmp, '--prefix', prefix] + (['--q', q] if q else []), cwd=LIB, check=True, capture_output=True)
still(KEY)
still([28.60], 'safe=1', 'sf_')
LAST = f'{(round(63.70 * 30) - 1) / 30:.6f}'
subprocess.run(['node', 'core/render/still.mjs', HERE, '0', LAST, '--size', '1080x1920', '--out', tmp, '--prefix', 'loop_'], cwd=LIB, check=True, capture_output=True)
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
import numpy as np
a, b = [Image.open(os.path.join(tmp, f'loop_{x}.jpg')).convert('RGB') for x in ('0', LAST)]
diff = np.abs(np.asarray(a, np.int16) - np.asarray(b, np.int16)); md, nz = float(diff.mean()), int((diff.max(2) > 0).sum())
lw, lh = 720, 1280; loop = Image.new('RGB', (lw * 2 + 30, lh + 70), (255, 255, 255)); dl = ImageDraw.Draw(loop)
for i, (im, lab_) in enumerate([(a, 'first frame  0.000 s (shot 1)'), (b, f'last frame  {float(LAST):.3f} s (shot 44)')]):
    loop.paste(im.resize((lw, lh), Image.LANCZOS), (i * (lw + 30), 60)); dl.text((i * (lw + 30) + 8, 12), lab_, fill=(29, 29, 34), font=font)
dl.text((lw - 90, 12), f'diff {nz} px', fill=(224, 32, 27), font=font)
loop.save(os.path.join(OUT, 'loop_check.jpg'), quality=90)
print('loop_check.jpg · pixels that differ:', nz, '· mean abs diff', round(md, 4))
print('keyframes.jpg', sheet.size, round(os.path.getsize(os.path.join(OUT, 'keyframes.jpg')) / 1e6, 2), 'MB · q', q, '· styleframe.jpg')
