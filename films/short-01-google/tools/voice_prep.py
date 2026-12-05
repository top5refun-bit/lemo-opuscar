"""Voice for Short #1 (He Said Nah to Google): the user's recording exactly as it is, 63.70 s, no inserts and no tail
(the Short loops, so the film is as long as the voice).
out: $OUT/vo_edit.wav (48 kHz mono), $OUT/env.json (the Host's lip-sync, 30 fps), $OUT/speech.json (speech/silence runs, for checks)"""
import json, os, subprocess
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('OUT') or os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
SR = 48000; DUR = 63.70
tmp = os.path.join(OUT, 'vo_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(HERE, 'audio', 'vo_short_google.mp3'), '-ar', str(SR), '-ac', '1', tmp], check=True)
x, _ = sf.read(tmp, dtype='float32'); os.remove(tmp)
n = int(round(DUR * SR)); vo = np.pad(x, (0, max(0, n - len(x))))[:n]
sf.write(os.path.join(OUT, 'vo_edit.wav'), vo, SR)
fps, hop = 30, SR // 30; m = len(vo) // hop
rms = np.array([np.sqrt(np.mean(vo[i * hop:(i + 1) * hop] ** 2)) for i in range(m)])
db = 20 * np.log10(rms + 1e-6); ref = np.percentile(db[db > -45], 90)
v = np.convolve(np.clip((db - (ref - 26)) / 26, 0, 1), [.25, .5, .25], 'same')
json.dump({'fps': fps, 'v': [round(float(a), 3) for a in v]}, open(os.path.join(OUT, 'env.json'), 'w'))
on = db > ref - 30; runs = []; s = None
for i, b in enumerate(on):
    if b and s is None: s = i
    if not b and s is not None: runs.append([round(s / fps, 3), round(i / fps, 3)]); s = None
if s is not None: runs.append([round(s / fps, 3), round(m / fps, 3)])
json.dump(runs, open(os.path.join(OUT, 'speech.json'), 'w'))
print('vo_edit', round(len(vo) / SR, 2), 's · peak', round(20 * np.log10(np.abs(x).max()), 1), 'dBFS ·', len(runs), 'speech runs')
