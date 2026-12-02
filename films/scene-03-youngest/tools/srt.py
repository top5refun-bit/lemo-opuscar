"""scene03.srt: the narration as a sidecar subtitle file (nothing is burned into the picture). Cue times are the shot list's word
times (original clock) moved to the film clock; each cue holds max(1.8 s, speech + 0.6 s) where the next line allows.
usage: python tools/srt.py out.srt"""
import sys
T = lambda o: o + (.4 if o >= 4.20 else 0) + (.8 if o >= 94.68 else 0) + (.5 if o >= 117.35 else 0)
C = [(0.23, 1.21, 'And the next one?'), (1.49, 3.89, 'The one your parents let get away with everything.'), (4.59, 5.20, 'Number three.'),
     (5.66, 7.48, 'The youngest. The baby.'), (8.50, 10.10, 'The one who got a phone at nine,'),
     (10.15, 12.88, 'while the oldest had to wait until they could pay the bill themselves.'), (13.31, 14.20, 'And honestly?'),
     (14.24, 15.87, 'The baby is built different.'), (16.24, 19.96, 'Researchers looked at around 700 brothers who played Major League Baseball.'),
     (20.31, 24.10, 'The younger brothers were 10.6 times more likely to try to steal a base.'), (24.61, 25.50, '10.6!'),
     (25.94, 28.84, 'And they were about three times more likely to actually pull it off.'), (29.31, 32.35, "They see a rule and think: that's more of a suggestion."),
     (32.73, 33.90, "And it's not just baseball."), (34.18, 36.9, 'A review of 24 studies found that later-borns'),
     (36.9, 40.21, 'were about 1.5 times more likely to do dangerous sports.'), (40.55, 41.23, 'Skydiving.'), (41.43, 41.81, 'Rugby.'),
     (42.07, 43.52, 'Basically anything with a waiver.'), (43.92, 44.64, "Here's the theory."),
     (45.06, 48.79, "When you're the smallest kid in the house, you can't win by being bigger or stronger."), (49.18, 50.79, 'So you win by being braver.'),
     (51.18, 51.68, 'Or louder.'), (51.94, 53.92, 'Or by doing the thing nobody else will.'), (54.38, 56.19, 'But the weirdest perk is invisible.'),
     (56.65, 59.3, 'Back in 1989, a British researcher noticed'), (59.3, 61.94, 'that kids from bigger families got less hay fever.'),
     (62.17, 65.56, 'Later research showed it was mostly the older siblings doing the work.'), (65.92, 66.68, 'The leading theory?'),
     (67.01, 71.29, 'Every cold your big brother brought home from school was free training for your immune system.'),
     (71.63, 76.51, "So the youngest gets a germ shield, built entirely out of their siblings' snot."),
     (76.83, 80.49, 'Your immune system went to boot camp, and your siblings were the drill sergeants.'), (80.74, 82.58, 'Gross. But effective.'),
     (83.01, 85.54, 'And by kid number three, your parents are tired.'), (85.92, 89.37, "They've stopped enforcing bedtimes. They've stopped buying the organic snacks."),
     (89.76, 91.75, "That's not neglect. That's freedom."), (92.21, 93.37, "Now it's time for..."), (93.52, 94.51, 'the fine print.'),
     (94.85, 96.65, 'Less money spent on your education.'), (96.85, 98.97, 'A couple of IQ points behind the oldest.'), (99.13, 101.19, 'And a closet full of hand-me-downs.'),
     ('robot', 0, '[ROBOT] Initiating sibling scan.'), (103.37, 105.77, 'Someone has told you "you have it so easy."'),
     (106.15, 109.39, "You've done something dangerous just because an older sibling said you couldn't."), (109.77, 111.98, 'Your baby nickname still follows you around.'),
     (112.32, 113.98, "Translation: you're the favorite."), (114.36, 115.35, 'Nobody will admit it.'), (115.71, 117.19, 'Youngest... you are...'), (117.41, 118.40, 'the stuntman.')]
cues = []
for a, b, s in C:
    if a == 'robot': t0, t1 = T(101.30) + .1, T(101.30) + 1.62
    else: t0, t1 = T(a), T(b)
    cues.append([t0, t1, s])
for i, c in enumerate(cues):
    nxt = cues[i + 1][0] - .05 if i + 1 < len(cues) else T(118.38) + 1.0
    c[1] = min(max(c[1] + .6, c[0] + 1.8), max(nxt, c[1]))
ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}'
open(sys.argv[1], 'w').write(''.join(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{s}\n\n' for i, (a, b, s) in enumerate(cues)))
print('srt', len(cues), 'cues')
