"""Voice for scene 4 (the subscribe break): the user's recording as it is, plus a 0.8 s tail after the last word (24.58);
no inserts. Peak-limited later by the master (the file peaks at −0.4 dBFS).
out: $OUT/vo_edit.wav (48 kHz mono), $OUT/env.json (the Host's lip-sync, 30 fps)"""
import json, os, subprocess
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('OUT') or os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
SR = 48000; END, TAIL = 24.58, .8
tmp = os.path.join(OUT, 'vo_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(HERE, 'audio', 'vo_04_break.mp3'), '-ar', str(SR), '-ac', '1', tmp], check=True)
x, _ = sf.read(tmp, dtype='float32'); os.remove(tmp)
n = int(round((END + TAIL) * SR)); vo = np.pad(x, (0, max(0, n - len(x))))[:n]
f = int(.15 * SR); vo[int(END * SR) + int(.12 * SR):] *= 0; vo[int(END * SR):int(END * SR) + int(.12 * SR)] *= np.linspace(1, 0, int(.12 * SR))
sf.write(os.path.join(OUT, 'vo_edit.wav'), vo, SR)
fps, hop = 30, SR // 30; m = len(vo) // hop
rms = np.array([np.sqrt(np.mean(vo[i * hop:(i + 1) * hop] ** 2)) for i in range(m)])
db = 20 * np.log10(rms + 1e-6); ref = np.percentile(db[db > -45], 90)
v = np.convolve(np.clip((db - (ref - 26)) / 26, 0, 1), [.25, .5, .25], 'same')
json.dump({'fps': fps, 'v': [round(float(a), 3) for a in v]}, open(os.path.join(OUT, 'env.json'), 'w'))
print('vo_edit', round(len(vo) / SR, 2), 's · peak', round(20 * np.log10(np.abs(x).max()), 1), 'dBFS')
