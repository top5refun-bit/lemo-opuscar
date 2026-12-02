"""scene04.srt: the narration as a sidecar subtitle file (no burned subtitles). Times from the word timings; each cue holds
max(1.8 s, speech + 0.6 s) where the next line allows.  usage: python tools/srt.py out.srt"""
import sys
C = [(0.11, 0.6, 'Okay.'), (1.04, 2.7, 'Two down, two to go,'), (3.01, 4.95, 'and the final boss is getting closer.'), (5.66, 7.2, 'But first, a quick favor.'),
     (7.64, 10.3, 'Middle children: nobody has ever subscribed to you.'), (10.81, 11.75, "Let's change that."),
     (12.54, 15.75, "Youngest: you've already subscribed to five channels today"), (15.88, 16.85, 'without asking anyone.'), (17.01, 17.95, "One more won't hurt."),
     (18.17, 21.0, 'Firstborns: you subscribed before I even asked.'), (21.22, 22.2, 'Of course you did.'), (22.97, 24.58, 'Alright. Back to the countdown.')]
cues = [[a, b, s] for a, b, s in C]
for i, c in enumerate(cues):
    nxt = cues[i + 1][0] - .05 if i + 1 < len(cues) else 25.38
    c[1] = min(max(c[1] + .6, c[0] + 1.8), max(nxt, c[1]))
ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}'
open(sys.argv[1], 'w').write(''.join(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{s}\n\n' for i, (a, b, s) in enumerate(cues)))
print('srt', len(cues), 'cues')
