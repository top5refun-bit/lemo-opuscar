"""Sound for scene 4 (the subscribe break, 25.38 s): the user's narration + cartoon foley. NO MUSIC.
Foley comes from the page's events ($OUT/events.json), one sound per event type (the table in the loop below); the sounds shared
with the test cut (whoosh, pop, slam, dice clatter, stamp + choir, scanner, ticks, drum roll, cymbal…) are made the same way.
Voice: compressed; foley sits ~9 dB (RMS) under the voice, as in the test cut. Out: $OUT/mix.wav (48 kHz stereo, un-normalised;
tools/master.py sets −14 LUFS / −1 dBTP).
Run:  "$LIB/.venv/bin/python" mix.py      (LIB = the library folder)
"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, clack, whoosh, pop, thump, ding, creak, rumble, noise, t_, env_exp, norm

OUT = os.environ.get('OUT') or os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
D = json.load(open(os.path.join(OUT, 'events.json')))
DUR = float(D['dur']); N = int(round(DUR * SR)) + SR // 2
EV = D['ev']
S.seed(7); rng = np.random.default_rng(5)

fx = np.zeros((N, 2), np.float32)
def pitch(x, p):
    if abs(p - 1) < 1e-3: return x
    n = int(len(x) / p); return np.interp(np.arange(n) * p, np.arange(len(x)), x).astype(np.float32)
def fade(x, a=.01, r=.05): tt = np.arange(len(x)) / SR; d = len(x) / SR; return x * np.minimum(1, np.minimum(tt / a, (d - tt) / r))
def slap(v=1): d = .12; return norm(hp(noise(d), 1500) * env_exp(d, .012)) * v
def scratch(d, v=1, lo=2400, hi=6500):
    x = bp(noise(d), lo, hi); tt = t_(d); m = .55 + .45 * np.sign(np.sin(2 * np.pi * (7 + 3 * rng.random()) * tt)); m = lp(m, 40)
    return norm(x * m * np.minimum(1, np.minimum(tt / .02, (d - tt) / .05))) * v
def glide(d, f0, f1, v=1, vib=0, shape=None, wave='sine'):
    tt = t_(d); f = f0 * (f1 / f0) ** (tt / d) * (1 + vib * np.sin(2 * np.pi * 7 * tt)); ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) if wave == 'sine' else np.sign(np.sin(2 * np.pi * ph)) * .5 + np.sin(2 * np.pi * ph) * .5
    e = shape(tt) if shape else np.minimum(1, np.minimum(tt / .01, (d - tt) / .05)); return (x * e * v).astype(np.float32)
def clatter(d):
    out = np.zeros(int((d + .2) * SR), np.float32); t = 0
    while t < d: c = clack(1.4 + .4 * rng.random(), .5 + .5 * rng.random()); at = int(t * SR); out[at:at + len(c)] += c[:len(out) - at]; t += .05 + .07 * rng.random()
    return norm(out) * .8
def choir(d=1.3):
    tt = t_(d); out = np.zeros_like(tt)
    for f0 in (261.6, 329.6, 392.0, 523.3):
        for det in (-.004, .004):
            f = f0 * (1 + det) * (1 + .006 * np.sin(2 * np.pi * 5.2 * tt)); ph = np.cumsum(f) / SR; out += 2 * (ph % 1) - 1
    v = sum(a * bp(out, fc * .85, fc * 1.15) for fc, a in [(730, 1), (1090, .6), (2440, .25)])
    return norm(v * np.minimum(1, tt / .12) * np.minimum(1, (d - tt) / .4)) * .9
def scanhum(d):
    tt = t_(d); x = .5 * np.sin(2 * np.pi * 120 * tt) + .25 * np.sin(2 * np.pi * 240 * tt) + .15 * bp(noise(d), 800, 3000) * (.5 + .5 * np.sin(2 * np.pi * 3 * tt))
    return norm(x * np.minimum(1, np.minimum(tt / .1, (d - tt) / .1))) * .6
def beep(p=1, v=1): d = .09; tt = t_(d); return (np.sign(np.sin(2 * np.pi * 1000 * p * tt)) * .3 + np.sin(2 * np.pi * 1000 * p * tt) * .7) * np.minimum(1, (d - tt) / .01) * v
def bonk(): d = .45; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(330 * (1 - .45 * tt / d)) / SR) * env_exp(d, .09) + .4 * hp(noise(d), 2000) * env_exp(d, .004))
def boing(): return glide(.6, 180, 420, .8, vib=.08, shape=lambda tt: np.exp(-tt / .25))
def glock(ps, dt=.06, v=.6): return S.render([(i * dt, 'glockenspiel', p, .5, v, -.2 + .1 * i, .6) for i, p in enumerate(ps)], dur=.4 + len(ps) * dt + .5, master=False)
def drumroll(d): x = S.render([(0, 'snare', 'roll', d, .75, 0, 1)], dur=d + .3, master=False); return x * np.linspace(.35, 1, len(x))[:, None]
# scene 3 sounds
def unroll(d): x = bp(noise(d), 700, 6000); tt = t_(d); m = .5 + .5 * np.abs(np.sin(2 * np.pi * 9 * tt)) * (.6 + .4 * rng.random()); return norm(fade(x * lp(m, 30), .03, .15)) * .7
def wind(d): x = lp(noise(d), 900); tt = t_(d); return norm(fade(x * (.6 + .4 * np.sin(2 * np.pi * .8 * tt)), .2, .3)) * .8
def flap(): d = .09; return norm(bp(noise(d), 500, 3000) * env_exp(d, .02))
def buzzer(): return norm(lp(glide(.38, 110, 100, 1, wave='square'), 2500)) * .8
def megaphone():
    d = .7; tt = t_(d); x = sum(2 * ((f * tt) % 1) - 1 for f in (220, 277, 330)); x = np.clip(bp(x, 400, 3200) * 3, -1, 1)
    return norm(fade(x * (1 + .3 * np.sin(2 * np.pi * 6 * tt)), .02, .15))
def splash():
    d = 1.0; n = int(d * SR); x = bp(noise(d), 300, 7000) * env_exp(d, .25); th = thump(1, 60)[:n]; x[:len(th)] += .6 * th; return norm(x)
def sneeze():
    a = bp(noise(.3), 600, 2500) * np.linspace(.1, .6, int(.3 * SR)); b = hp(noise(.25), 1200) * env_exp(.25, .06)
    return norm(np.concatenate([a, np.zeros(int(.05 * SR)), b * 1.6]))
def clank(p=1): d = .5; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * p * tt) * env_exp(d, tau) for f, a, tau in [(520, 1, .2), (1170, .7, .12), (1780, .5, .08), (2630, .3, .05)]))
def squelch(): d = .5; tt = t_(d); x = lp(noise(d), 1200) * (.5 + .5 * np.sin(2 * np.pi * 18 * tt)); return norm(fade(x + .5 * glide(d, 300, 90), .01, .15))
def whistle(): d = .55; tt = t_(d); return norm(fade(np.sin(2 * np.pi * 2800 * tt) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 28 * tt))) + .1 * bp(noise(d), 2500, 4000), .01, .08)) * .7
def whistle2(): return np.concatenate([glide(.28, 1400, 1500, .6), glide(.36, 1750, 1650, .6)])
def yawn():
    d = 1.1; tt = t_(d); f = 190 * (1 - .35 * tt / d); ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1
    v = sum(a * bp(x, fc * .85, fc * 1.15) for fc, a in [(700, 1), (1100, .5)]); return norm(v * np.sin(np.pi * tt / d) ** 1.5) * .8
def rustle(): d = .5; x = hp(noise(d), 2500) * (np.random.default_rng(3).random(int(d * SR)) > .7); return norm(fade(lp(x, 9000), .01, .1)) * .7
def meter(p=1): return glide(.5 * p, 300, 900 * p, .6, wave='square') * .5
def crickets(d):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(int(d / .5)):
        for j in range(3):
            at = int((k * .5 + j * .055 + .02 * rng.random()) * SR); dd = .035; tt = t_(dd)
            ch = np.sin(2 * np.pi * 4600 * tt) * np.sin(np.pi * tt / dd) * (.6 + .4 * np.sin(2 * np.pi * 120 * tt))
            out[at:at + len(ch)] += ch[:len(out) - at] * (.8 if k % 2 else .55)
    return norm(out) * .5
def boss():
    return S.render([(0, 'timpani', 43, 1.2, .95, 0, 1), (0, 'bassoon_stac', 'C2', .5, .9, -.2, .8), (0, 'bassoon_stac', 'D#2', .5, .9, .2, .8), (0, 'contrabass_pizz', 36, .6, .9, 0, .9), (.02, 'crash', None, None, .5, 0, .4)], dur=1.6, master=False)
def notify(p=1): return np.concatenate([glide(.07, 1568 * p, 1568 * p, .7, shape=lambda tt: np.exp(-tt / .05)), glide(.16, 2093 * p, 2093 * p, .7, shape=lambda tt: np.exp(-tt / .08))])
def tap(): d = .03; return norm(hp(noise(d), 2500) * env_exp(d, .004)) * .6
def scratch2(): d = .45; tt = t_(d); f = 900 * (1 + .8 * np.sin(2 * np.pi * 7 * tt) * np.exp(-tt * 3)); x = bp(noise(d), 300, 3000) * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(f) / SR)); return norm(fade(x, .005, .08))
def clap(): d = .15; return norm(bp(noise(d), 900, 4500) * env_exp(d, .025) + .3 * bp(noise(d), 300, 900) * env_exp(d, .05))
def bigclick(): return norm(np.pad(click(.5, 1), (0, int(.3 * SR))) [:int(.3 * SR)] + .8 * thump(1, 80)[:int(.3 * SR)])
def put(x, t, g=1.0, pan=0.0):
    if x.ndim == 2: i = int(round(t * SR)); n = min(len(x), N - i); fx[i:i + n] += (x[:n] * g).astype(np.float32) if n > 0 else 0
    else: add(fx, x.astype(np.float32), t, g, pan)

for e in EV:
    t, k, v, p = e['t'], e['type'], e.get('v', 1.0), e.get('p', 1.0)
    if k == 'whoosh': put(whoosh(.28, 1), t - .12, .32 * v, .2 * np.sin(t))
    elif k == 'whip': put(whoosh(.18, 1), t - .06, .4)
    elif k == 'zoom': put(pitch(whoosh(.22, 1), 1.4), t - .05, .3)
    elif k == 'slide': put(lp(bp(noise(e.get('d', .6)), 300, 2500), 2500) * np.sin(np.linspace(0, np.pi, int(e.get('d', .6) * SR))) ** .5, t, .35)
    elif k == 'slide2': put(lp(bp(noise(.32), 500, 4000), 4000) * np.sin(np.linspace(0, np.pi, int(.32 * SR))), t, .3)
    elif k == 'thud': put(thump(1, 65), t, .7 * v)
    elif k == 'slam': put(thump(1, 60), t + .12, .8 * v); put(slap(), t + .12, .45 * v)
    elif k == 'pop': put(pitch(pop(1), p), t, .35)
    elif k == 'twinkle': put(glock([96, 100, 103], .05, .45), t, .5)
    elif k == 'dice': put(clatter(e.get('d', .4)), t, .45)
    elif k == 'clatter': put(clatter(e.get('d', .4)), t, .4)
    elif k == 'clack': put(clack(p, 1), t, .5)
    elif k == 'stamp': put(thump(1, 52), t, .9 * v); put(click(.45, 1), t, .35 * v); put(slap(), t, .3 * v)
    elif k == 'ding': put(ding(1), t, .35)
    elif k == 'pencil': put(scratch(e.get('d', .4)), t, .2, .25)
    elif k == 'pen': put(scratch(e.get('d', .8), 1, 3000, 8000), t, .2, .3)
    elif k == 'bonk': put(bonk(), t, .65)
    elif k == 'beep': put(beep(p, 1), t, .14 * v)
    elif k == 'choir': put(choir(1.3), t, .4)
    elif k == 'boing': put(boing(), t, .35)
    elif k == 'scanhum': put(scanhum(e.get('d', 1.8)), t, .35)
    elif k == 'tick': put(click(1.6, 1), t, .5); put(glock([88], .05, .5), t, .35)
    elif k == 'spot': put(thump(1, 90), t, .5); put(click(.6, 1), t, .4)
    elif k == 'drumroll': put(drumroll(e.get('d', 1.2)), t, .7)
    elif k == 'cymbal': put(S.render([(0, 'crash', None, None, .85, 0, 1)], dur=2.5, master=False), t + .08, .55)
    elif k == 'squeak': put(glide(.18, 1800, 2600, 1, vib=.1), t, .25)
    elif k == 'unroll': put(unroll(max(.3, e.get('d', 1))), t, .3, .2)
    elif k == 'slidewhistle': put(glide(.55, 400, 1600, 1, vib=.03), t, .3)
    elif k == 'flap': put(flap(), t, .35, -.2 + .4 * rng.random())
    elif k == 'meter': put(meter(p), t, .3)
    elif k == 'wind': put(wind(e.get('d', 1)), t, .45)
    elif k == 'buzzer': put(buzzer(), t, .4)
    elif k == 'megaphone': put(megaphone(), t, .45)
    elif k == 'splash': put(splash(), t, .6)
    elif k == 'sneeze': put(sneeze(), t, .45 * v)
    elif k == 'clank': put(clank(p), t, .35)
    elif k == 'door': put(creak(1), t, .35); put(thump(1, 110), t + .35, .3)
    elif k == 'squelch': put(squelch(), t, .45)
    elif k == 'whistle': put(whistle(), t, .3)
    elif k == 'whistle2': put(whistle2(), t, .3)
    elif k == 'yawn': put(yawn(), t, .4)
    elif k == 'rustle': put(rustle(), t, .4)
    elif k == 'rumble': put(rumble(e.get('d', 2), 1), t, .5)
    elif k == 'boss': put(boss(), t, .9)
    elif k == 'crickets': put(crickets(e.get('d', 1.6)), t, .3, .3)
    elif k == 'bigclick': put(bigclick(), t, .7)
    elif k == 'tap': put(tap(), t, .35 * v, .2)
    elif k == 'notify': put(notify(p), t, .3, .3 * np.sin(t * 7))
    elif k == 'scratch': put(scratch2(), t, .45)
    elif k == 'clap': put(clap(), t, .6)
fx = S.room(fx, size=.15, mix=.06)

# ================= voice =================
vo, _ = sf.read(os.path.join(OUT, 'vo_edit.wav'), dtype='float32')
v = np.zeros(N, np.float32); v[:min(N, len(vo))] = vo[:N]
v = hp(v, 70).astype(np.float32)
v = compress(v, thr=.18, ratio=3.5, att=.004, rel=.09)
def rms(x): return float(np.sqrt(np.mean(x ** 2) + 1e-12))
speech = np.abs(v) > 1e-3; vr = rms(v[speech])
mix = np.stack([v, v], 1) + fx * (vr / max(rms(fx), 1e-6)) * 10 ** (-9 / 20)
mix = limit(mix, .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
print('mix.wav', round(len(mix) / SR, 2), 's · voice rms', round(20 * np.log10(vr), 1), 'dB · no music')
print('instruments:', S.credits(['glockenspiel', 'crash', 'timpani', 'bassoon_stac', 'contrabass_pizz']))
