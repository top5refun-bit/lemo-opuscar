"""Burned-in captions for Short #1 (1–4 words at a time) and the matching .srt.
Chunk start times come from the forced-alignment word times (the brief) and are snapped to the voice, forwards only (a caption
may come a few frames late, never before its word): a start in a pause, or just after one, moves to the speech onset; a start
inside speech moves to the next gap between words within 0.15 s (a dip at least 8 dB under the syllable that follows).
A chunk stays up until the next one starts, or until 0.25 s after its speech when a pause of more than 0.4 s follows.
out: captions.js (CAPS = [[t0, t1, text], …], read by the page) and $OUT/short01.srt (or the path given)
usage: python tools/captions.py [out.srt]"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('OUT') or os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DUR, LAST = 63.70, 63.62          # the last caption leaves before the loop point, so the last frame matches the first
# (time, text, anchored): anchored = a word time from the alignment (kept as is)
CH = [(0.11, 'Imagine someone', 1), (0.85, 'offers you', 0), (1.80, 'all of Google.', 0), (2.67, 'Every search.', 0),
      (3.55, 'Every "how long', 0), (4.10, 'do I boil', 0), (4.70, 'an egg."', 0), (5.48, 'For under', 0), (5.95, 'a million dollars.', 0),
      (7.20, 'And you go...', 0), (8.52, 'nah.', 1), (9.17, 'One guy', 0), (9.60, 'actually did that.', 0), (10.39, 'Twice.', 1),
      (11.02, '1999.', 1), (12.05, 'Two Stanford students,', 0), (13.20, 'Larry and Sergey,', 0), (14.25, 'have a search engine', 0),
      (15.15, 'called Google.', 0), (16.08, 'Their master plan?', 0), (16.95, 'Sell it...', 1), (17.43, 'and go back', 0),
      (17.85, 'to homework.', 0), (18.87, 'Yes.', 1), (19.62, 'They chose homework.', 0), (20.95, 'So they walk', 0),
      (21.40, 'into Excite,', 0), (22.30, 'the number two', 0), (22.95, 'search engine', 0), (23.55, 'at the time,', 0),
      (24.27, 'and offer', 0), (24.70, 'the whole thing', 0), (25.40, 'for one', 0), (26.05, 'million dollars.', 0),
      (27.23, 'The CEO,', 0), (28.06, 'George Bell,', 1), (28.85, 'says...', 0), (29.62, 'nah.', 1), (30.10, 'So an investor', 0),
      (30.95, 'haggles them down', 0), (31.73, 'to seven hundred', 0), (32.40, 'fifty grand.', 0), (33.33, 'At this point', 0),
      (33.90, "it's not a deal.", 0), (34.97, "It's a garage sale.", 0), (35.97, 'George says...', 0), (37.09, 'nah.', 1),
      (37.72, 'Again.', 1), (38.36, 'Why?', 1), (38.95, "Larry's one", 0), (39.55, 'condition:', 0), (40.23, 'Excite throws out', 0),
      (41.15, 'its own', 0), (41.50, 'search engine', 0), (42.33, 'and runs Google', 0), (43.05, 'instead.', 0), (43.70, "That's like", 0),
      (44.05, 'selling you a car...', 0), (45.05, 'if you push yours', 0), (45.80, 'off a cliff first.', 0), (46.85, 'So George', 0),
      (47.40, 'keeps his car.', 0), (48.40, 'And how did', 0), (48.80, 'that work out?', 0), (49.45, '2001.', 1),
      (50.30, "Excite's parent", 0), (50.90, 'company?', 0), (51.34, 'Bankrupt.', 1), (51.90, 'Excite sells', 0),
      (52.55, 'for ten million.', 0), (53.60, 'And Google today?', 0), (54.60, 'About three', 0), (55.30, 'point six', 0),
      (56.07, 'trillion.', 1), (57.07, 'Nearly five', 0), (57.65, 'million times', 0), (58.45, 'what George', 0),
      (59.10, 'said nah to.', 0), (60.33, 'So next time', 0), (60.95, "you're about to", 0), (61.95, 'say nah...', 1),
      (62.73, 'imagine this.', 1)]

tmp = os.path.join(OUT, 'cap_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(HERE, 'audio', 'vo_short_google.mp3'), '-ar', '48000', '-ac', '1', tmp], check=True)
x, SR = sf.read(tmp, dtype='float32'); os.remove(tmp)
hop = SR // 100; e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
db = 20 * np.log10(e + 1e-6); thr = np.percentile(db[db > -50], 90) - 30
speech = db > thr
def onset_after(t):
    i = int(t * 100)
    while i < len(speech) and not speech[i]: i += 1
    return i / 100
def snap(t):
    i = int(round(t * 100))
    if not speech[min(i, len(speech) - 1)]: j = onset_after(t); return j if j - t < .45 else t
    for k in range(i, max(0, i - 7), -1):                     # just after a pause: back to that onset (it is this word)
        if not speech[k]: return (k + 1) / 100
    for j in range(i, i + 15):                                # the next gap between words
        if db[j] <= db[j - 1] and db[j] <= db[j + 1] and db[j + 1:j + 13].max() - db[j] >= 8: return (j + 1) / 100
    return t
starts = []
for t, s, anch in CH:
    v = t if anch else snap(t)
    if starts and v < starts[-1] + .25: v = starts[-1] + .25
    starts.append(round(v, 2))
caps = []
for i, (t0, (t, s, a)) in enumerate(zip(starts, CH)):
    nxt = starts[i + 1] if i + 1 < len(starts) else LAST
    # end of this chunk's speech: the last speech frame before the next start
    j = int(nxt * 100) - 1
    while j > t0 * 100 and not speech[min(j, len(speech) - 1)]: j -= 1
    end_sp = j / 100
    t1 = nxt if nxt - end_sp <= .4 else end_sp + .25
    caps.append([t0, round(min(t1, LAST), 2), s])
open(os.path.join(HERE, 'captions.js'), 'w').write(
    '// captions.js: written by tools/captions.py (burned-in captions, 1–4 words, timed to the voice). Do not edit by hand.\n'
    "'use strict';\nconst CAPS = " + json.dumps(caps, ensure_ascii=False).replace('], [', '],\n  [') + ';\n')
srt = sys.argv[1] if len(sys.argv) > 1 else os.path.join(OUT, 'short01.srt')
ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}'
open(srt, 'w').write(''.join(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{s}\n\n' for i, (a, b, s) in enumerate(caps)))
print('captions', len(caps), '→ captions.js,', srt)
