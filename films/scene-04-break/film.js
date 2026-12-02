// Unfair Doodle — scene 4: the subscribe break (25.38 s), between #3 THE STUNTMAN and #2 THE PROTOTYPE.
// Reuses the test cut's and scene 3's pieces: the Host, the cast, hostRoll, hostFace, hostAt, the staircase with rank badges, badge, sparklePop, writeOn, tick.
'use strict';
const DUR = 25.38;                                                           // last word ends 24.58 + 0.8 s tail; no inserts
const FY = 1050;
const HX = 1700, HY = 1052, HS = 200;
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
const CUE = { okay: .11, two1: 1.04, down: 1.34, two2: 2.04, go: 2.33, final: 3.21, boss: 3.66, closer: 4.35, but: 5.66, favor: 6.74,
  middle: 7.64, children: 7.88, nobody: 8.64, subscribed1: 9.69, lets: 10.81, that: 11.41, youngest: 12.54, already: 13.63, five: 14.55,
  channels: 14.96, today: 15.38, asking: 15.88, anyone: 16.37, one: 17.01, more: 17.14, hurt: 17.58, firstborns: 18.17, subscribed3: 19.47,
  before: 19.99, asked: 20.62, ofc: 21.22, did: 21.80, alright: 22.97, back: 23.67, countdown: 24.04 };
const S0 = w => w - .1;
// everyone in neutral shirts; the addressed sibling gets coral per shot (shirt override)
CAST.young.shirt = '#DCD5C6'; CAST.mid.shirt = '#E9DFC9'; CAST.first.shirt = '#B9B2A5';

function bg(col) { if (!col) paper(); else { g.fillStyle = col; g.fillRect(-400, -400, W + 800, H + 800); } }
function hostAt(t, o = {}) { host({ x: HX, y: HY, s: HS, mouth: mouthAt(t), blink: blinkAt(t), armT: t, pips: 3, ...o, y: (o.y ?? HY) + 2 * Math.sin(TAU * t / 1.2) }); }
function hostFace(t, o = {}) { const s = o.s || 960; host({ x: 960 + (o.dx || 0), y: 540 + s * 1.19 + (o.dy || 0), s, mouth: mouthAt(t), blink: blinkAt(t), armT: t, pips: 3, ...o }); }
const bob = (t, ph = 0) => 3 * Math.sin(t * 2.6 + ph);
const lip = (t, closed) => mouthAt(t) || closed;
function label(s, x, y, t, t1, o = {}) { writeOn(s, x, y, t, t1, { f: 'hand', size: 48, ...o }); }
// the Host's corner hand (right arm raised in the "wave" pose, held still) with n fingers up
function hostFingers(n, t, o = {}) {
  const hs = o.s ?? HS, b = 2 * Math.sin(TAU * t / 1.2), x = (o.x ?? HX) + .58 * hs, y = (o.y ?? HY) + b - 1.14 * hs, q = hs / HS;
  for (let i = 0; i < n; i++) shp(noodle([x - 10 * q + i * 22 * q, y - 10 * q], [x - 18 * q + i * 34 * q, y - 78 * q], 0, 20 * q, 18 * q), { fill: C.white, lw: LWF + 2, boil: 0 });
  shp(rrP(x - 34 * q, y - 26 * q, 68 * q, 58 * q, 24 * q), { fill: C.white, lw: LWF + 2, boil: 0 });
}
// the Host's arms pushing to the left (for the subscribe button)
const _armPose = armPose;
armPose = (h, s) => h.arms === 'push' ? [[[-.55 * s, .2 * s], [-.92 * s, .22 * s]], [[.1 * s, .38 * s], [-.25 * s, .3 * s]]] : _armPose(h, s);
// the staircase from the test cut (wide), step i = 0 bottom … 3 top, labelled 4-3-2-1
const ST = { x: 140, y: 1040, w: 350, h: 190 };
const stepTop = i => [ST.x + i * ST.w + ST.w / 2, ST.y - (i + 1) * ST.h];
function staircase() { stairs(ST.x, ST.y, ST.w, ST.h, 4, {}); }
// the little ghost: a semi-transparent kid under a bedsheet outline; k = 1 ghost … 0 solid
function ghostKid(x, y, s, t, k, o = {}) {
  const P = actor('mid', { x, y, s, ex: o.ex || 'blank', a: lerp(1, .32, k), shirt: o.coral ? C.coral : undefined, fx: o.fx, bob: bob(t) });
  if (k <= .02) return P;
  const top = P.top - 30 * s / .95, hem = y - 40 * s / .95, L = x - 210 * s / .95, R = x + 210 * s / .95, r = 190 * s / .95;
  const pts = [[L + 10, hem], [L + 20, top + r * 1.05]]; for (let i = 0; i <= 20; i++) { const a = Math.PI + i / 20 * Math.PI; pts.push([x + Math.cos(a) * r, top + r * 1.05 + Math.sin(a) * r * 1.1]); }
  pts.push([R - 10, hem]); for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([lerp(R - 10, L + 10, u), hem + Math.sin(u * Math.PI * 5 + t * 6) * 18 * s]); }
  shp(pts, { fill: `rgba(255,255,255,${.6 * k})`, line: C.ink, alpha: k });
  g.save(); g.globalAlpha = k; for (const sd of [-1, 1]) fillP(ell(x + sd * 64 * s, top + r * .8, 24 * s, 36 * s, 20), C.ink, { boil: 0 }); fillP(ell(x, top + r * 1.35, 20 * s, 28 * s, 20), C.ink, { boil: 0 }); g.restore();
  return P;
}
function checkStamp(x, y, t, t0, sz = 90) { const k = slamK(t, t0, 1.5); if (k <= 0) return; push2(x, y, -.08, () => { strokeP([[-sz * .5, 0], [-sz * .12, sz * .38], [sz * .62, -sz * .55]], 20, { boil: 0 }); }, k); }
function qBadge(x, y, r, t, t0) { badge(x, y, r, '?', inK(t, t0, .25), { id: 'q' + (x | 0), pass: true }); }
function chip(x, y, t, t0, txt = 'SUBSCRIBED', o = {}) {
  const k = inK(t, t0, .25); if (k <= 0) return;
  const w = textW(txt, 'hand', o.size || 40) + 110;
  push2(x, y, o.rot || 0, () => { shp(rrP(-w / 2, -40, w, 80, 40), { fill: C.white, boil: 0 }); shp(ell(-w / 2 + 42, 0, 24, 24, 24), { fill: C.green, lw: LWF, boil: 0 }); strokeP([[-w / 2 + 31, 0], [-w / 2 + 40, 10], [-w / 2 + 54, -10]], 7, { boil: 0, line: C.white }); }, k);
  text(txt, x + 32 * k, y + 2, { f: 'hand', size: o.size || 40, sc: k, rot: o.rot || 0, id: o.id || ('chip' + (x | 0)), pass: o.pass });
}
function phone(x, y, s = 1, a = 0, glow = 0) { push2(x, y, a, () => { shp(rrP(-70, -130, 140, 260, 24), { fill: '#3D3942' }); fillP(rrP(-54, -108, 108, 200, 10), glow ? '#E3EEF2' : '#CFD6DE', { boil: 0 }); fillP(ell(0, 112, 10, 10, 12), C.paper, { boil: 0 }); }, s); }
function counter(x, y, n, k = 1, r = 62) { badge(x, y, r, String(n), k, { id: 'count', fs: 1.0 }); }

// ============ SHOTS ============
// 1  "Okay. Two down, two to go," — the staircase: ghost on 4, stuntman on 3; checks; "?" on 2 and 1; the Host counts on two fingers
function s1(t, t0) {
  bg(); staircase();
  for (let i = 0; i < 4; i++) { const [x, y] = stepTop(i); text(String(4 - i), x + ST.w * .36, y + ST.h * .5, { f: 'badge', size: 60, col: C.mute, id: 'n' + i, pass: true }); }
  const [x0, y0] = stepTop(0), [x1, y1] = stepTop(1), [x2, y2] = stepTop(2), [x3, y3] = stepTop(3);
  ghostKid(x0 - 30, y0, .55, t, 1);
  actor('young', { x: x1 - 20, y: y1, s: .62, ex: 'smug', acc: 'stunt', bob: bob(t, 1) });
  checkStamp(x0 + 110, y0 - 230, t, S0(CUE.down) + .02); checkStamp(x1 + 120, y1 - 250, t, CUE.down + .3);
  qBadge(x2, y2 - 90, 62, t, CUE.two2); qBadge(x3, y3 - 90, 62, t, CUE.go - .05);
  label('2 DOWN', 260, 170, t, CUE.down + .15, { f: 'slam', size: 96, align: 'left' });
  label('2 TO GO', 260, 300, t, CUE.go + .2, { f: 'slam', size: 96, align: 'left', col: C.coral });
  hostAt(t, { arms: 'wave', armT: 0, ex: 'happy', mouth: lip(t, { type: 'grin' }) }); hostFingers(2, t);
}
// 2  "and the final boss is getting closer." — tilt up to step 1: the crowned silhouette; its shadow grows towards the camera; edges darken
function bolt(x, y, s, rot) { push2(x, y, rot, () => shp([[0, -1], [.32, -1], [.12, -.25], [.42, -.25], [-.18, 1], [-.02, .12], [-.32, .12]].map(([a, b]) => [a * s, b * s]), { fill: C.coral, line: C.ink, boil: 0 })); }
function s2(t, t0) {
  bg(); const u = eio(seg(t, t0, t0 + .45)), tc = CUE.closer, gr = eo(seg(t, tc - .2, tc + .9)), sh = shake(t, [tc, tc + .2], 7, 10);
  const [bx, by] = stepTop(3), z = lerp(1, 1.3, u);
  cam({ dx: sh[0], dy: sh[1], s: z, cx: 960, cy: 840, x: bx - 960, y: by - 840 + lerp(520, 0, u) }, () => {
    staircase();
    for (let i = 0; i < 4; i++) { const [x, y] = stepTop(i); text(String(4 - i), x + ST.w * .36, y + ST.h * .5, { f: 'badge', size: 60, col: C.mute, id: 'n' + i, pass: true }); }
    if (t > CUE.boss - .1) { if (fr(t) % 4 < 2) { bolt(bx - 260, by - 330, 100, .25); bolt(bx + 260, by - 360, 90, -.3); } else { bolt(bx - 290, by - 250, 85, -.15); bolt(bx + 280, by - 280, 110, .2); } }
  });
  // the long black shadow, from the feet across the floor towards the camera
  if (gr > 0) { const fx = 960 + sh[0], fy = 840 + sh[1], L = 40 + gr * 420, wv = 70 + gr * 520; shp([[fx - 70, fy + 4], [fx + 70, fy + 4], [fx + wv * .55, fy + L], [fx - wv, fy + L]], { fill: C.black, lw: 0, boil: 0, alpha: .92 }); }
  cam({ dx: sh[0], dy: sh[1], s: z, cx: 960, cy: 840, x: bx - 960, y: by - 840 + lerp(520, 0, u) }, () => {
    const P = actor('first', { x: bx, y: by, s: .56, sil: '#26262D', silLine: '#55555F', armL: 'hip', armR: 'hip' });
    for (const s of [-1, 1]) push2(bx + s * P.R * .36, P.headY - P.R * .05, s * .35, () => fillP(ell(0, 0, P.R * .22, P.R * .07, 20), C.paper, { boil: 0 }));
    crown(bx, P.top - 40, 110, C.mustard);
  });
  // a soft dark vignette closing in from the edges
  const vg = .15 + .75 * gr; if (t > tc - .4) { const gd = g.createRadialGradient(960, 520, lerp(900, 380, gr), 960, 520, 1150); gd.addColorStop(0, 'rgba(17,17,20,0)'); gd.addColorStop(1, `rgba(17,17,20,${vg})`); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gd; g.fillRect(0, 0, W, H); g.restore(); }
}
// 3  "But first, a quick favor." — the Host full-frame, hands pressed together, pleading brows, a sweat drop
function s3(t, t0) {
  bg(); hostFace(t, { s: 880, dy: 40, ex: 'sad', brow: .6, sweat: backO(seg(t, t0 + .2, t0 + .45)), mouth: lip(t, { type: 'frown' }), look: [0, -.2] });
  push2(960, 1050, 0, () => { mitten(-34, 0, -1.75, 88, C.white); push2(34, 0, 0, () => mitten(0, 0, -1.75, 88, C.white), -1, 1); });
}
// 4  "Middle children: nobody has ever subscribed to you." — the coral ghost alone; SUBSCRIBERS: 0; a tumbleweed rolls past
function tumbleweed(x, y, r, a) { push2(x, y, a, () => { for (let i = 0; i < 7; i++) strokeP(arcP(0, 0, r * (.55 + .07 * i), r * (.45 + .08 * i), i * .9, i * .9 + 4.4, 20), 7, { line: '#8F887C', boil: .4 }); }); }
function s4(t, t0) {
  bg();
  ghostKid(700, FY, .95, t, 1, { coral: true, fx: { look: [.6, .2] } });
  label('MIDDLE CHILDREN', 960, 150, t, CUE.children + .25, { f: 'slam', size: 100 });
  const k = inK(t, CUE.subscribed1 - .2, .25);
  if (k > 0) { push2(1350, 540, 0, () => shp(rrP(-300, -70, 600, 140, 26), { fill: C.white }), k); text('SUBSCRIBERS: 0', 1350, 545, { f: 'hand', size: 64, sc: k, id: 'subs0' }); }
  const tw = seg(t, CUE.nobody - .3, CUE.nobody + 1.6); if (tw > 0 && tw < 1) { const x = lerp(2050, -150, tw); tumbleweed(x, 985 - Math.abs(Math.sin(tw * 14)) * 40, 62, -tw * 22); }
}
// 5  "Let's change that." — the Host pushes in a giant SUBSCRIBE button; on "that" it is pressed; the ghost turns solid and smiles
function subButton(x, y, pressed, k = 1, moving = false) {
  push2(x, y, 0, () => {
    shp(rrP(-330, -95, 660, 190, 95), { fill: pressed ? C.ink : C.paper, boil: 0 });
    const bc = pressed ? C.paper : C.ink;                                     // a small bell icon
    push2(-245, 0, 0, () => { shp([...arcP(0, -6, 30, 34, Math.PI, TAU, 14), [34, 26], [-34, 26]], { fill: pressed ? C.ink : C.paper, line: bc, lw: 8, boil: 0 }); fillP(ell(0, 34, 9, 9, 12), bc, { boil: 0 }); });
  }, 1, k);
  text('SUBSCRIBE', x + 55, y + 4, { size: 80, col: pressed ? C.paper : C.ink, sc: 1, id: 'subscribe', pass: moving });
}
function s5(t, t0) {
  bg(); const tp = CUE.that, pressed = t >= tp, slide = eo(seg(t, t0, t0 + .45));
  const solid = ss(seg(t, tp, tp + .3));
  ghostKid(470, FY, .95, t, 1 - solid, { coral: true, ex: pressed ? 'joy' : 'blank', fx: { look: [1, 0] } });
  if (pressed) for (const [x, y, r, d] of [[300, 360, 40, 0], [650, 300, 32, .08], [700, 560, 26, .16], [260, 620, 24, .22]]) sparklePop(t, tp + d, x, y, r, .9);
  const bx = lerp(2300, 1180, slide), sq = pressed ? 1 - .12 * bell(t, tp, tp + .2) : 1;
  subButton(bx, 560, pressed, sq, slide < 1);
  if (pressed) for (const [x, y, r, d] of [[bx - 300, 400, 34, .05], [bx + 320, 420, 28, .12]]) sparklePop(t, tp + d, x, y, r, .8);
  hostAt(t, { x: lerp(2800, HX, slide), arms: 'push', ex: pressed ? 'happy' : 'scheme', mouth: lip(t, { type: 'grin' }) });
}
// 6  "Youngest: you've already subscribed to five channels today without asking anyone." — thumb-tapping, five chips, a counter; mom behind
function s6(t, t0) {
  bg(); const x = 640, s = 1.25, tap = Math.sin(t * 30) > .3 ? 1 : 0, ma = CUE.asking - .1;
  if (t > ma) { const k = inK(t, ma, .3); actor('mom', { x: 260, y: FY + (1 - k) * 400, s: .72, ex: 'nervous', armR: 'up', bob: bob(t) }); if (k > .5) text('?', 330, 360, { size: 150, sc: popK(t, ma + .15), id: 'momQ' }); }
  const G = castGeo('young'), ph = [x + 20, FY + G.headY * s + 300];
  actor('young', { x, y: FY, s, ex: t > CUE.five ? 'joy' : 'smug', fx: { look: [.2, .8] }, acc: 'stuntUp', shirt: C.coral, armL: reachTo('young', x, FY, s, -1, [ph[0] - 70, ph[1] + 60], -20), armR: reachTo('young', x, FY, s, 1, [ph[0] + 40 - tap * 18, ph[1] - 40 + tap * 10], 30), bob: bob(t) });
  phone(ph[0], ph[1], .8, -.08, 1);
  mitten(ph[0] + 40 - tap * 18, ph[1] - 40 + tap * 10, -2.3, 26);
  const slots = [[1080, 300, -.06], [1440, 380, .05], [1100, 560, .04], [1460, 680, -.05], [1120, 820, .03]];
  let n = 0; slots.forEach(([cx, cy, r], i) => { const ti = CUE.five + i * .14; if (t >= ti) n = i + 1; chip(cx, cy, t, ti, 'SUBSCRIBED', { rot: r, id: 'chip' + i }); });
  if (n > 0) counter(ph[0] + 150, ph[1] - 230, n, inK(t, CUE.five, .2), 58);
  label('YOUNGEST', 260, 140, t, CUE.youngest + .3, { f: 'slam', size: 96, align: 'left' });
}
// 7  "One more won't hurt." — close on the phone: one more tap; a sixth chip with sparkles; the grin; the Host shrugs
function s7(t, t0) {
  bg(); const x = 760, s = 2.0, ph = [x + 40, 900], tm = CUE.more - .05, tapped = t > tm, ky = FY + 160;
  actor('young', { x, y: ky, s, ex: tapped ? 'joy' : 'smug', fx: { look: [.2, .8] }, acc: 'stuntUp', shirt: C.coral, armL: reachTo('young', x, ky, s, -1, [ph[0] - 110, ph[1] + 80], -20), armR: reachTo('young', x, ky, s, 1, [ph[0] + 60, ph[1] - 50 + (tapped && t < tm + .12 ? 20 : 0)], 30) });
  phone(ph[0], ph[1], 1.4, -.06, 1);
  mitten(ph[0] + 60, ph[1] - 50 + (tapped && t < tm + .12 ? 20 : 0), -2.3, 42);
  chip(1350, 420, t, tm, 'SUBSCRIBED', { size: 48, id: 'chip6' });
  if (tapped) for (const [px, py, r, d] of [[1100, 300, 40, .05], [1620, 330, 34, .12], [1580, 520, 26, .2]]) sparklePop(t, tm + d, px, py, r, .8);
  counter(ph[0] + 230, ph[1] - 310, tapped ? 6 : 5, tapped ? 1 + .25 * bell(t, tm, tm + .2) : 1, 70);
  hostAt(t, { arms: 'shrug', ex: 'side', look: [-1, 0], mouth: lip(t, { type: 'flat' }) });
}
// 8  "Firstborns: you subscribed before I even asked." — the oldest (coral, tie, glasses, clipboard) already shows the chip; the Host freezes, one finger up
function clipboardAt(x, y, a = -.05) { push2(x, y, a, () => { shp(rrP(-80, -110, 160, 210, 12), { fill: C.tint }); shp(rrP(-34, -126, 68, 34, 10), { fill: C.mute, lw: LWF }); for (let i = 0; i < 4; i++) strokeP([[-52, -60 + i * 36], [i === 3 ? 10 : 52, -60 + i * 36]], 6, { boil: .3 }); }); }
function s8(t, t0) {
  bg(); const x = 760, s = 1.12, cb = [x + 64, FY - 425];
  actor('first', { x, y: FY, s, ex: t > CUE.before ? 'smug' : 'neutral', fx: { look: [1, 0] }, acc: 'glasses', tie: '#5E5A54', shirt: C.coral, armL: reachTo('first', x, FY, s, -1, [cb[0] - 60, cb[1] + 40], -30), bob: bob(t) });
  clipboardAt(cb[0], cb[1]);
  mitten(cb[0] - 60, cb[1] + 40, .3, 22);
  chip(1180, 330, t, CUE.before - .05, 'ALREADY SUBSCRIBED', { size: 46, id: 'already' });
  label('FIRSTBORNS', 260, 140, t, CUE.firstborns + .3, { f: 'slam', size: 96, align: 'left' });
  const frozen = t >= CUE.asked;
  hostAt(t, { x: 1450, s: 240, arms: 'wave', armT: frozen ? 0 : t, ex: frozen ? 'shock' : 'happy', mouth: frozen ? { type: 'o', o: .6 } : lip(t, { type: 'grin' }), blink: frozen ? 0 : blinkAt(t) });
  if (frozen) hostFingers(1, t, { x: 1450, s: 240 });
}
// 9  "Of course you did." — the Host full-frame side-eye, one giant eyebrow; behind, out of focus, the oldest pushes up his glasses
function s9(t, t0) {
  bg(); const push = seg(t, t0 + .3, t0 + .6);
  g.save(); g.filter = 'blur(7px)';
  const x = 360, s = 1.0, G = castGeo('first'), gl = [x + 20, FY + G.headY * s - 6];
  actor('first', { x, y: FY + 60, s, ex: 'smug', fx: { look: [1, 0], eyes: 'closed' }, acc: 'glasses', tie: '#5E5A54', shirt: C.coral, armR: reachTo('first', x, FY + 60, s, 1, [gl[0] + 10, gl[1] + 60 - push * 20], 40) });
  g.restore();
  const tw = t0 + .2;
  hostFace(t, { s: 860, dx: 330, dy: 60, ex: 'side', look: [-1, 0], browR: 1.5 * backO(seg(t, tw, tw + .14), 3), bigR: .45 * ss(seg(t, tw, tw + .1)), browL: -.25, angL: .2, mouth: lip(t, { type: 'flat' }) });
}
// 10  "Alright. Back to the countdown." — a clap, the native roll; the camera whips up to step 2: "?" flips to "#2" with a starburst
function s10(t, t0) {
  const tw = CUE.countdown - .12;
  if (t < tw) {
    bg(); const tc = CUE.alright, clap = t > tc - .08 && t < tc + .12, roll0 = tc + .35;
    if (t < roll0) host({ x: 960, y: 1020, s: 300, pips: 3, arms: clap ? 'rub' : 'shrug', armT: 0, ex: 'happy', mouth: lip(t, { type: 'grin' }), blink: blinkAt(t) });
    else hostRoll({ x: 0, y: 1020, s: 300, pips: 3 }, t, roll0, tw + .3, 960, 2400, 110);
    if (clap) for (const [dx, dy] of [[-120, -60], [120, -60], [0, -130]]) line([960 + dx * .6, 520 + dy * .6], [960 + dx, 520 + dy], 10);
  } else {
    bg(); const u = eo(seg(t, tw, tw + .18)), [sx, sy] = stepTop(2);
    cam({ s: 1.7, cx: 960, cy: 600, x: sx - 960, y: sy - 600 + lerp(-500, 0, u) }, () => { staircase(); for (let i = 0; i < 4; i++) { const [x, y] = stepTop(i); text(String(4 - i), x + ST.w * .36, y + ST.h * .5, { f: 'badge', size: 60, col: C.mute, id: 'n' + i, pass: true }); } });
    if (u < 1) for (let i = 0; i < 6; i++) line([300 + i * 260, 0], [300 + i * 260, 1080], 10, C.tint2);
    const tf = CUE.countdown + .05, fl = seg(t, tf, tf + .24), bxy = [960, 380];
    if (fl >= .5) { push2(bxy[0], bxy[1], (t - tf) * .3, () => starburst(0, 0, 200, 250, 16, C.tint, 11), backO(seg(t, tf + .1, tf + .35))); }
    push2(bxy[0], bxy[1], 0, () => {}, 1);
    g.save(); g.translate(bxy[0], bxy[1]); g.scale(Math.max(.02, Math.abs(Math.cos(Math.PI * fl))), 1); g.translate(-bxy[0], -bxy[1]);
    badge(bxy[0], bxy[1], 130, fl < .5 ? '?' : '#2', 1, { rosette: fl >= .5, fs: .9, id: 'rank2' });
    g.restore();
    if (fl >= 1) for (const [x, y, r, d] of [[700, 240, 40, 0], [1230, 230, 34, .08], [1260, 520, 28, .16], [680, 540, 26, .24]]) sparklePop(t, tf + .25 + d, x, y, r, 1.6);
  }
}

// ============ the cut ============
const SHOTS = [['1', 0, s1], ['2', S0(3.01), s2], ['3', S0(5.66), s3], ['4', S0(7.64), s4], ['5', S0(10.81), s5], ['6', S0(12.54), s6],
  ['7', S0(17.01), s7], ['8', S0(18.17), s8], ['9', S0(21.22), s9], ['10', S0(22.97), s10]].map(([id, t0, f]) => ({ id, t0, f }));
function shotAt(t) { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x.t0) s = x; return s; }

// ============ sound events (no music) ============
(function events() {
  SHOTS.forEach((s, i) => { if (i) ev(s.t0, 'whoosh', { v: .6 }); });
  ev(S0(CUE.down) + .02, 'stamp', { v: .8 }); ev(CUE.down + .3, 'stamp', { v: .8 }); ev(CUE.two2, 'pop', { p: 1.1 }); ev(CUE.go - .05, 'pop', { p: 1.3 });
  ev(CUE.down - .2, 'pencil', { d: .35 }); ev(CUE.go - .3, 'pencil', { d: .45 });
  ev(S0(3.01), 'rumble', { d: 2.4 }); ev(CUE.boss - .05, 'boss'); ev(CUE.closer, 'thud', { v: .6 });
  ev(S0(5.66) + .2, 'ding');
  ev(S0(7.64), 'wind', { d: 3.0 }); ev(CUE.nobody + .6, 'crickets', { d: 1.6 }); ev(CUE.children - .2, 'pencil', { d: .5 }); ev(CUE.subscribed1 - .2, 'pop');
  ev(S0(10.81), 'whoosh', { v: 1 }); ev(CUE.that, 'bigclick'); ev(CUE.that + .05, 'twinkle');
  for (let i = 0; i < 9; i++) ev(S0(12.54) + .3 + i * .3, 'tap', { v: .6 }); [0, 1, 2, 3, 4].forEach(i => ev(CUE.five + i * .14, 'notify', { p: 1 + i * .06 })); ev(CUE.asking, 'pop', { p: .8 }); ev(CUE.youngest - .2, 'pencil', { d: .4 });
  ev(CUE.more - .05, 'tap', { v: 1 }); ev(CUE.more, 'notify', { p: 1.35 }); ev(CUE.more + .05, 'twinkle');
  ev(CUE.firstborns - .2, 'pencil', { d: .4 }); ev(CUE.before - .05, 'tick'); ev(CUE.asked, 'scratch');
  ev(S0(21.22) + .2, 'ding');
  ev(CUE.alright, 'clap'); ev(CUE.alright + .35, 'dice', { d: .55 }); ev(CUE.countdown - .12, 'whoosh', { v: 1 }); ev(CUE.countdown + .17, 'pop', { p: 1.2 }); [0, .12, .2].forEach(d => ev(CUE.countdown + .3 + d, 'twinkle'));
  EV.sort((a, b) => a.t - b.t);
})();

// ============ page contract ============
window.DUR = DUR; window.EV = EV;
window.SHOT_TIMES = SHOTS.map(s => ({ id: s.id, t0: s.t0 }));
window.render = t => {
  TXT = [];
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  toonFrame(t);
  if (QS.get('scene') === 'sheet') drawSheet(t); else { const s = shotAt(t); s.f(t, s.t0); }
  window._txt = TXT; TXT = null;
};
window.TEXTS = t => { window.render(t); return window._txt; };
