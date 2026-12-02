"""Voice edit for scene 3 (#3 The Youngest).
in:  audio/vo_03_youngest.mp3 (the user's recording, 118.54 s), $OUT/robot/robot.wav (Kokoro, voice/robot.json)
out: $OUT/vo_edit.wav (48 kHz mono, film clock), $OUT/robot_fx.wav, $OUT/env.json (the Host's lip-sync, 30 fps)
Edits on the original clock: +0.4 s at 4.20 · +0.8 s at 94.68 · the narrator's "Initiating sibling scan" (101.30–103.20)
silenced and replaced by the robot line inside the 1.9 s SIBLING SCAN block · +0.5 s at 117.35 · a 1.0 s tail after 118.38."""
import json, os, subprocess
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('OUT') or os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
SR = 48000
INSERTS = [(4.20, .4), (94.68, .8), (117.35, .5)]
REPLACE = (101.30, 103.20)
END, TAIL = 118.38, 1.0
def T(o): return o + sum(d for at, d in INSERTS if o >= at)

tmp = os.path.join(OUT, 'vo_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(HERE, 'audio', 'vo_03_youngest.mp3'), '-ar', str(SR), '-ac', '1', tmp], check=True)
x, _ = sf.read(tmp, dtype='float32'); os.remove(tmp)
a, b = int(REPLACE[0] * SR), int(REPLACE[1] * SR); f = int(.01 * SR)
x[a - f:a] *= np.linspace(1, 0, f); x[a:b] = 0; x[b:b + f] *= np.linspace(0, 1, f)
x = x[:int(round((END + .12) * SR))]                       # the last word, then the edit's own tail
parts, last = [], 0
for at, d in INSERTS:
    i = int(round(at * SR)); parts += [x[last:i], np.zeros(int(round(d * SR)), np.float32)]; last = i
parts.append(x[last:])
vo = np.concatenate(parts)
dur = T(END) + TAIL; vo = np.pad(vo, (0, max(0, int(round(dur * SR)) - len(vo))))[:int(round(dur * SR))]
sf.write(os.path.join(OUT, 'vo_edit.wav'), vo, SR)

# robot: the same treatment as the test cut (ring modulator 55 Hz + 8 kHz sample-and-hold + 5-bit crush + 6 ms comb)
r, sr = sf.read(os.path.join(OUT, 'robot', 'robot.wav'), dtype='float32'); r = soxr.resample(r, sr, SR)
t = np.arange(len(r)) / SR; y = .55 * r * np.sin(2 * np.pi * 55 * t) + .45 * r
hold = SR // 8000; y = np.repeat(y[::hold], hold)[:len(y)]; q = 2 ** 5; y = np.round(y * q) / q
d = int(.006 * SR); c = y.copy(); c[d:] += .5 * y[:-d]; y = c / (np.abs(c).max() + 1e-9) * .9
sf.write(os.path.join(OUT, 'robot_fx.wav'), y.astype(np.float32), SR)

fps, hop = 30, SR // 30; n = len(vo) // hop
rms = np.array([np.sqrt(np.mean(vo[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
db = 20 * np.log10(rms + 1e-6); ref = np.percentile(db[db > -45], 90)
v = np.convolve(np.clip((db - (ref - 26)) / 26, 0, 1), [.25, .5, .25], 'same')
json.dump({'fps': fps, 'v': [round(float(a), 3) for a in v]}, open(os.path.join(OUT, 'env.json'), 'w'))
print('vo_edit', round(len(vo) / SR, 2), 's · robot', round(len(y) / SR, 2), 's · robot block', round(T(REPLACE[0]), 2), '–', round(T(REPLACE[1]), 2))
