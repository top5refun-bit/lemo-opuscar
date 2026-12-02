// Unfair Doodle — scene 3: "#3 The Youngest — THE STUNTMAN" (121.08 s). Every shot is a function of film time t.
// Reuses the test cut's pieces as they are (hostAt, hostFace, rankCard, wipe, stingFinePrint, stingScan, checklist, spotScene, sibs).
'use strict';
// original voice clock → film clock (+0.4 s at 4.20, +0.8 s at 94.68, +0.5 s at 117.35; the robot replaces 101.30–103.20 in place)
const T = o => +(o + (o >= 4.20 ? .4 : 0) + (o >= 94.68 ? .8 : 0) + (o >= 117.35 ? .5 : 0)).toFixed(3);
const DUR = +(T(118.38) + 1.0).toFixed(2);                                   // 121.08
const FY = 1050;
const HX = 1665, HY = 1052, HS = 200;
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
// the subject of this scene wears coral; the middle kid goes back to sand
CAST.young.shirt = C.coral; CAST.mid.shirt = '#E9DFC9';
// spoken cue words (original clock; read from the recording's speech segments)
const CUE = {
  three: 4.95, youngest: 6.0, baby: 7.05, nine: 9.9, bill: 12.65, different: 15.55, sevenHundred: 17.4, tenSix: 21.5, steal: 23.6, pullOff: 28.3,
  rule: 30.4, suggestion: 31.75, twentyFour: 35.2, oneHalf: 37.8, dangerous: 39.2, waiver: 43.15, bigger: 47.4, stronger: 48.3, braver: 50.4,
  invisible: 55.7, y1989: 57.5, hayFever: 61.4, older: 63.6, freeTraining: 69.9, germShield: 73.3, snot: 76.15, gross: 80.9, effective: 81.9,
  kid3: 83.75, bedtimes: 87.0, organic: 88.7, freedom: 91.35, fine: 93.75, money: 95.15, iq: 97.4, closet: 99.6,
  easy: 105.5, couldnt: 109.0, nickname: 110.5, translation: 112.45, favorite: 113.75, nobody: 114.4, stuntman: 117.75,
};
const C3 = { sand: '#E9DFC9', blue: '#CFD6DE', germ: '#BFCAD6' };

function bg(col) { if (!col) paper(); else { g.fillStyle = col; g.fillRect(-400, -400, W + 800, H + 800); } }
function hostAt(t, o = {}) { host({ x: HX, y: HY, s: HS, mouth: mouthAt(t), blink: blinkAt(t), armT: t, pips: 3, ...o, y: (o.y ?? HY) + 2 * Math.sin(TAU * t / 1.2) }); }
function hostFace(t, o = {}) { const s = o.s || 960; host({ x: 960 + (o.dx || 0), y: 540 + s * 1.19 + (o.dy || 0), s, mouth: mouthAt(t), blink: blinkAt(t), armT: t, pips: 3, ...o }); }
const bob = (t, ph = 0) => 3 * Math.sin(t * 2.6 + ph);
const popIn = (t, t0) => inK(t, t0, .28);
const lip = (t, closed) => mouthAt(t) || closed;
function label(s, x, y, t, t1, o = {}) { writeOn(s, x, y, t, t1, { f: 'hand', size: 48, ...o }); }
function slam(s, x, y, t, t0, o = {}) { text(s, x, y, { size: o.size || 140, sc: slamK(t, t0, o.s0 || 1.3), col: o.col || C.coral, outline: o.col === C.paper ? 0 : 14, oc: o.oc || C.ink, rot: o.rot ?? -.04 }); }
function cross(x, y, r, p) { strokePart([[x - r, y - r], [x + r, y + r]], clamp(p * 2), 12, C.ink); strokePart([[x + r, y - r], [x - r, y + r]], clamp(p * 2 - 1), 12, C.ink); }
function wipe(t, t0, A, B, d = .2) {
  if (t < t0) return A();
  const u = eo(seg(t, t0, t0 + d)); if (u >= 1) return B();
  A(); const x = W * (1 - u); g.save(); g.beginPath(); g.rect(x, 0, W, H); g.clip(); g.translate(x * .35, 0); B(); g.restore(); line([x, -20], [x, H + 20], 18);
}
function rankCard(t, tBadge, tTitle, n, title, x = 210, y = 175) {
  badge(x, y, 92, '#' + n, inK(t, tBadge, .3), { rosette: true, fs: .9, id: 'rank' });
  writeOn(title, x + 135, y + 6, t, tTitle, { f: 'slam', size: 100, align: 'left' });
}
function miniRank() { badge(150, 112, 52, '#3', 1, { rosette: true, fs: .9, id: 'rank' }); text('THE YOUNGEST', 222, 116, { size: 58, align: 'left' }); }
// props
function prop(kind, x, y, s = 1, a = 0, o = {}) {
  push2(x, y, a, () => {
    if (kind === 'lolly') { shp(rrP(-9, 0, 18, 300, 9), { fill: C.white }); shp(ell(0, -10, 120, 120, 60), { fill: C.white, shade: () => { const P = []; for (let i = 0; i <= 90; i++) { const u = i / 90, r = 110 * u; P.push([Math.cos(u * 18) * r, -10 + Math.sin(u * 18) * r]); } strokeP(P, 14, { line: C.coral === o.c ? C.coral : '#D9A7A0', boil: .3 }); } }); }
    if (kind === 'phone') { shp(rrP(-70, -130, 140, 260, 24), { fill: '#3D3942' }); fillP(rrP(-54, -108, 108, 200, 10), '#CFD6DE', { boil: 0 }); fillP(ell(0, 112, 10, 10, 12), C.paper, { boil: 0 }); }
    if (kind === 'skate') { shp(rrP(-160, -16, 320, 32, 16), { fill: C.tint }); shp(ell(-100, 30, 22, 22, 20), { fill: C.paper }); shp(ell(100, 30, 22, 22, 20), { fill: C.paper }); }
    if (kind === 'candy') { [[-60, 20, '#F0C9C2'], [0, -10, C.white], [60, 18, '#D7E4E8'], [-25, -45, '#E9DFC9'], [35, -50, '#F0C9C2']].forEach(([cx, cy, f], i) => { push2(cx, cy, i * .7, () => { shp([[-48, -14], [-30, 0], [-48, 14]], { fill: f }); shp([[48, -14], [30, 0], [48, 14]], { fill: f }); shp(ell(0, 0, 32, 24, 24), { fill: f }); }); }); }
    if (kind === 'bat') { shp(spl([[-14, -170], [14, -170], [20, 60], [10, 140], [-10, 140], [-20, 60]]), { fill: '#D8B98C' }); }
    if (kind === 'helmet') { shp([...arcP(0, 0, 90, 80, Math.PI, TAU, 24), [96, 10], [-96, 10]], { fill: C.white, shade: () => fillP(rectP(-14, -90, 28, 100), C.coral, { boil: 0 }) }); }
    if (kind === 'ball') { shp(ell(0, 0, 70, 44, 40), { fill: '#C9A27A' }); strokeP([[-30, 0], [30, 0]], 8); for (let i = -2; i <= 2; i++) strokeP([[i * 12, -9], [i * 12, 9]], 6); }
    if (kind === 'megaphone') { shp([[0, -30], [210, -95], [210, 95], [0, 30]], { fill: C.white }); shp(ell(210, 0, 26, 95, 30), { fill: C.tint }); shp(rrP(-40, -26, 50, 52, 12), { fill: C.tint2 }); }
    if (kind === 'mug') { shp(spl([[38, -30], [66, -26], [66, 10], [38, 14]], false), { closed: false, lw: LW }); shp(rrP(-40, -50, 80, 96, 12), { fill: C.white }); }
  }, s);
}
function sofa(x, y, w = 980) { shp(rrP(x - w / 2, y - 300, w, 220, 50), { fill: C.tint2 }); shp(rrP(x - w / 2 - 50, y - 200, 120, 200, 40), { fill: C.tint2 }); shp(rrP(x + w / 2 - 70, y - 200, 120, 200, 40), { fill: C.tint2 }); shp(rrP(x - w / 2 + 40, y - 110, w - 80, 110, 30), { fill: '#C6BEAE' }); }
function pollen(t, x, y, n = 14) { for (let i = 0; i < n; i++) { const a = hash(i) * TAU, r = 60 + hash(i + 9) * 160; fillP(ell(x + Math.cos(a + t * .4) * r, y + Math.sin(a * 1.3 + t * .5) * r * .6, 10, 10, 10), '#B7AE98', { boil: 0 }); } }
function germ(x, y, r, t, ph = 0) { const P = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, rr = r * (1 + .18 * Math.sin(i * 3 + t * 6 + ph)); P.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } shp(spl(P), { fill: C3.germ }); dotP(x - r * .3, y - r * .1, r * .12); dotP(x + r * .3, y - r * .1, r * .12); }
function speed(x, y, n, len, dir = 1, t = 0) { for (let i = 0; i < n; i++) { const yy = y + (i - (n - 1) / 2) * 70, ph = (t * 6 + i * .3) % 1; strokeP([[x - dir * ph * 80, yy], [x - dir * (len + ph * 80), yy]], LW, { boil: 0 }); } }

function recruit(x, y, ph, i) {                                    // a friendly immune cell doing push-ups: white blob, tiny helmet, determined face
  const up = .5 + .5 * ph, by = y - 70 - up * 40;
  for (const sd of [-1, 1]) { shp(noodle([x + sd * 50, by + 10], [x + sd * 70, y], sd * 10, 20, 18), { fill: C.white }); shp(ell(x + sd * 74, y - 4, 18, 10, 16), { fill: C.white, lw: LWF }); }
  shp(ell(x, by, 78, 62 - 6 * ph, 40), { fill: C.white });
  shp([...arcP(x - 6, by - 38, 52, 40, Math.PI, TAU, 18), [x + 52, by - 34], [x - 64, by - 34]], { fill: '#8F887C' });
  push2(x + 10, by + 4, 0, () => { dotP(-16, 0, 5); dotP(16, 0, 5); strokeP([[-28, -14], [-8, -6]], 7); strokeP([[28, -14], [8, -6]], 7); strokeP([[-12, 22], [12, 22]], 7); });
  line([x - 110, y + 8], [x + 110, y + 8], 8, C.tint2);
}
function sofaBack(x, y, w = 980) { shp(rrP(x - w / 2, y - 300, w, 220, 50), { fill: C.tint2 }); shp(rrP(x - w / 2 - 50, y - 200, 120, 200, 40), { fill: C.tint2 }); shp(rrP(x + w / 2 - 70, y - 200, 120, 200, 40), { fill: C.tint2 }); }
function sofaFront(x, y, w = 980) { shp(rrP(x - w / 2 + 40, y - 110, w - 80, 130, 30), { fill: '#C6BEAE' }); shp(rrP(x - w / 2 - 50, y - 200, 120, 220, 40), { fill: C.tint2 }); shp(rrP(x + w / 2 - 70, y - 200, 120, 220, 40), { fill: C.tint2 }); }
// ============ SHOTS ============
// 1  "And the next one?" — full-frame Host, side-eye, one giant eyebrow up
function s1(t, t0) { bg(); const tw = .55; hostFace(t, { ex: 'side', look: [1, 0], browR: 1.6 * backO(seg(t, tw, tw + .14), 3), bigR: .45 * ss(seg(t, tw, tw + .1)), browL: -.25, angL: .2 }); }
// 2  "The one your parents let get away with everything." — lollipop, parents shrugging; on "everything" a phone, a skateboard, candy pop in
function s2(t, t0) {
  bg(); const te = T(3.4);
  actor('mom', { x: 470, y: FY, s: .74, ex: 'happy', armL: 'shrug', armR: 'shrug', bob: bob(t) });
  actor('dad', { x: 1450, y: FY, s: .74, ex: 'happy', armL: 'shrug', armR: 'shrug', bob: bob(t, 1) });
  const x = 960, s = 1.25, L = reachTo('young', x, FY, s, 1, [x + 170, FY - 330], 30);
  prop('lolly', x + 175, FY - 640, .95);
  actor('young', { x, y: FY, s, ex: 'joy', armR: L, armL: 'hang', bob: bob(t, 2) });
  [['phone', 700, 420, .85, -.2], ['skate', 1250, 960, 1, .1], ['candy', 1300, 470, 1, 0]].forEach(([k, px, py, sc, a], i) => { const p = inK(t, te + i * .12, .28); if (p > 0) prop(k, px, py, sc * p, a); });
}
// 3  "Number three." — the Host rolls across and lands on "three" with 3 pips on top
function s3(t, t0) {
  bg(); const land = T(CUE.three), s = 300, y = 1000;
  if (t < land) hostRoll({ x: 0, y: 1040, s: 340, pips: 2 }, t, t0, land, -340, 960, 110);
  else { host({ x: 960, y: 1040, s: 380, pips: 3, pipS: 1.4, squash: bell(t, land, land + .14) * .9, mouth: lip(t, 0), brow: .95 * backO(seg(t, land, land + .2)), eyeS: .8, arms: 'shrug', armT: t }); sparklePop(t, land + .05, 1250, 380, 40, .6); sparklePop(t, land + .12, 680, 420, 30, .6); }
}
// 4  rank card: #3 THE YOUNGEST; the shirt flashes; a pacifier pops in on "baby"; the Host points
function s4(t, t0) {
  bg(); const tf = T(CUE.youngest), tb = T(CUE.baby);
  const xs = [400, 790, 1160];
  actor('first', { x: xs[0], y: FY, s: .85, ex: 'neutral', bob: bob(t) });
  actor('mid', { x: xs[1], y: FY, s: .85, ex: 'neutral', bob: bob(t, 1) });
  const fl = t >= tf ? 1 + .08 * bell(t, tf, tf + .25) : 1;
  actor('young', { x: xs[2], y: FY, s: .95 * fl, shirt: t < tf ? '#DCD5C6' : C.coral, ex: t >= tb ? 'neutral' : 'joy', acc: t >= tb && inK(t, tb, .2) > .5 ? 'pacifier' : null, fx: t >= tb ? { mouth: { type: 'line', w: .1 } } : {}, bob: bob(t, 2) });
  if (t >= tf) for (const [dx, dy, r, d] of [[-150, -480, 40, 0], [160, -440, 32, .08], [190, -280, 24, .16]]) sparklePop(t, tf + d, xs[2] + dx, FY + dy, r, .6);
  rankCard(t, t0 + .05, tf + .3, 3, 'THE YOUNGEST');
  hostAt(t, { arms: 'pointL', look: [-1, 0], brow: .5 });
}
// 5  "The one who got a phone at nine," — proudly holds up a huge phone
function s5(t, t0) {
  bg(); miniRank(); const x = 820, s = 1.3;
  const T1 = [x + 260, FY - 640], A = reachTo('young', x, FY, s, 1, T1, 30);
  actor('young', { x, y: FY, s, ex: 'joy', armR: A, armL: 'hip', bob: bob(t) });
  prop('phone', T1[0] + 30, T1[1] - 90, 1.25 * popIn(t, t0 + .15), .12);
  label('AGE 9', 420, 330, t, T(CUE.nine) - .05, { f: 'slam', size: 110, col: C.coral });
  hostAt(t, { ex: 'side', look: [-1, -.2] });
}
// 6  "…while the oldest had to wait until they could pay the bill themselves." — the grown-up oldest, a bill unrolls to the floor
function s6(t, t0) {
  bg(); const x = 760, s = 1.12, hand = [x + 210, FY - 470];
  const u = eo(seg(t, t0 + .3, T(CUE.bill))), u1 = clamp(u / .35), u2 = clamp((u - .35) / .65), floor = FY - 30;
  const bot = lerp(hand[1] + 60, floor, u1);
  shp(rectP(hand[0] - 70, hand[1] - 20, 140, bot - hand[1] + 20), { fill: C.white, boil: .3, shade: () => { for (let yy = hand[1] + 30; yy < bot - 20; yy += 34) line([hand[0] - 45, yy], [hand[0] + 20 + hash(yy) * 25, yy], 5, C.tint2); } });
  if (u2 > 0) {
    const ex = lerp(hand[0], 1640, u2), ey = lerp(floor, 1140, u2), wv = lerp(70, 230, u2);
    shp([[hand[0] - 70, floor], [hand[0] + 70, floor], [ex + wv, ey], [ex - wv, ey]], { fill: C.white, boil: .3, shade: () => { for (let k = 1; k < 12; k++) { const q = k / 12 * u2, cx = lerp(hand[0], 1640, q), cy = lerp(floor, 1140, q), w2 = lerp(70, 230, q); line([cx - w2 * .6, cy], [cx + w2 * .3, cy], 5, C.tint2); } } });
  }
  if (u < 1) { const tx = u2 > 0 ? lerp(hand[0], 1640, u2) : hand[0], ty = u2 > 0 ? lerp(floor, 1140, u2) : bot; shp(ell(tx, ty, u2 > 0 ? lerp(80, 240, u2) : 80, 26 + 20 * u2, 30), { fill: C.white }); }
  actor('first', { x, y: FY, s, ex: 'sad', acc: 'bags', tie: '#5E5A54', armR: reachTo('first', x, FY, s, 1, hand, 20), fx: { mouth: { type: 'wavy' } }, bob: bob(t) });
  label('PHONE BILL', 1360, 300, t, T(CUE.bill) + .25, { f: 'slam', size: 96, col: C.ink });
  hostAt(t, { ex: 'wince', mouth: lip(t, { type: 'grit' }) });
}
// 7  "And honestly?" — Host close-up leans in, eyebrows down, serious
function s7(t, t0) { bg(); hostFace(t, { s: 1000, dy: 40 * eo(seg(t, t0, t0 + .3)), ang: .35, brow: -.2, look: [0, .1], mouth: lip(t, { type: 'flat' }) }); }
// 8  "The baby is built different." — flexes a tiny arm; sparkles; zoom punch on "different"
function s8(t, t0) {
  bg(); const td = T(CUE.different);
  cam({ s: punch(t, td, .12), cy: 560 }, () => {
    actor('young', { x: 860, y: FY + 40, s: 1.5, ex: t > td - .3 ? 'smug' : 'joy', armR: { h: [-.55, -.75], bend: 90 }, armL: 'hip', bob: bob(t) });
    for (const [x, y, r, d] of [[1180, 420, 44, 0], [1250, 600, 30, .1], [1060, 330, 26, .2]]) sparklePop(t, td - .25 + d, x, y, r, .9);
  });
  slam('BUILT DIFFERENT', 960, 160, t, td - .1, { size: 130 });
}
// 9  ~700 baseball brothers — diamond lines, two brothers in caps, a fan of caps
function diamond(cx, cy, r, o = {}) { const P = [[cx, cy - r * .45], [cx + r, cy], [cx, cy + r * .45], [cx - r, cy]]; shp(P, { fill: o.fill || '#EFE8D8', lw: LW, boil: .4 }); for (const [x, y] of P) push2(x, y, 0, () => shp([[0, -16], [26, 0], [0, 16], [-26, 0]], { fill: C.white, lw: LWF })); }
function s9(t, t0) {
  bg(); diamond(960, 990, 640);
  const tc = T(CUE.sevenHundred) - .3;
  for (let row = 0; row < 3; row++) for (let i = 0; i < 15; i++) {
    const k = popIn(t, tc + (row * 15 + i) * .012); if (k <= 0) continue;
    const x = 140 + i * 117 + (row % 2) * 58, y = 400 + row * 82, cap = (i + row) % 3 ? '#7E786E' : '#3D3942';
    push2(x, y, 0, () => { shp(rrP(-30, 20, 60, 70, 24), { fill: ['#CEC7B8', '#DCD5C6', '#B9B2A5', '#CFD6DE'][(i + row * 2) % 4], lw: 9 }); shp(ell(0, 0, 34, 33, 30), { fill: SKIN, lw: 9 }); dotP(-12, 4, 4); dotP(12, 4, 4); shp(spl([[-34, -8], [-30, -34], [30, -34], [34, -8]]), { fill: cap, lw: 9 }); shp(rrP(4, -14, 44, 11, 5), { fill: cap, lw: 7 }); }, k);
  }
  actor('broBig', { x: 780, y: FY - 30, s: .92, ex: 'smug', armL: 'hip', bob: bob(t) });
  actor('broLit', { x: 1090, y: FY - 30, s: 1.05, ex: 'joy', armR: 'wave', bob: bob(t, 2) });
  label('~700 BROTHERS', 960, 150, t, T(CUE.sevenHundred) + .35, { f: 'slam', size: 110 });
  label('PRO BASEBALL', 960, 250, t, T(18.9), { size: 48, col: C.mute });
}
// 10  "…ten point six times more likely to try to steal a base." — little brother dives head-first, dust cloud
function s10(t, t0) {
  bg(); const sh = shake(t, [T(CUE.steal) + .3], 8);
  cam({ dx: sh[0], dy: sh[1] }, () => {
    push2(300, 900, 0, () => shp([[0, -40], [110, 0], [0, 40], [-110, 0]], { fill: C.white }));
    push2(1640, 900, 0, () => shp([[0, -40], [110, 0], [0, 40], [-110, 0]], { fill: C.white }));
    actor('broBig', { x: 300, y: 905, s: .85, ex: 'shocked', armL: 'up', armR: 'up' });
    const u = eo(seg(t, T(CUE.steal) - .8, T(CUE.steal) + .3)), hx = lerp(560, 1250, u), sliding = t > T(CUE.steal) - .8;
    if (sliding) {
      const pf = [[-300, 20, 110, 80], [-460, -20, 90, 70], [-600, 30, 80, 60], [-230, -80, 70, 55]].map(([dx, dy, rx, ry], i) => [hx + dx, 860 + dy, rx * (1 + .1 * Math.sin(t * 9 + i)), ry]);
      cloud(pf); speed(hx - 400, 700, 3, 240, 1, t);
      actor('broLit', { x: hx, y: 860 + 450 * 1.15 * .28, s: 1.15, rot: Math.PI / 2 - .05, ex: 'joy', armL: 'up', armR: 'up', legL: [-10, -20], legR: [20, 0] });
    } else actor('broLit', { x: 560, y: 905, s: 1.05, ex: 'smug', fx: { look: [1, 0] }, armR: 'hip', bob: bob(t) });
  });
  slam('10.6x', 960, 190, t, T(CUE.tenSix) - .1, { size: 170 });
  label('TRIES TO STEAL', 960, 330, t, T(CUE.steal) + .25, { size: 60 });
}
// 11  "Ten point six!" — Host full-frame, shocked; "10.6x!" bigger behind him
function s11(t, t0) { bg(); text('10.6x!', 560, 300, { size: 300, col: C.coral, outline: 18, sc: slamK(t, t0 + .05, 1.15), rot: -.12 }); cam({ s: punch(t, t0 + .15, .12) }, () => hostFace(t, { s: 860, dx: 300, dy: 80, ex: 'shock', mouth: lip(t, { type: 'o', o: 1 }), blink: 0 })); }
// 12  "…about three times more likely to actually pull it off." — the umpire: SAFE!
function s12(t, t0) {
  bg(); const tp = T(CUE.pullOff);
  push2(1180, 960, 0, () => shp([[0, -50], [150, 0], [0, 50], [-150, 0]], { fill: C.white }));
  cloud([[1060, 930, 120, 70], [1240, 920, 100, 60], [1150, 880, 90, 60]]);
  actor('broLit', { x: 1180, y: 960, s: 1.05, ex: t > tp ? 'joy' : 'shocked', armL: 'up', armR: 'up', bob: bob(t) });
  const safe = t > tp - .15;
  actor('umpire', { x: 560, y: FY, s: .82, ex: safe ? 'angry' : 'neutral', fx: { mouth: { type: safe ? 'D' : 'line', o: .9 } }, armL: safe ? { h: [-1, -.08], bend: 0 } : 'hang', armR: safe ? { h: [-1, -.08], bend: 0 } : 'hang', acc: 'capDark' });
  slam('SAFE!', 560, 180, t, tp - .1, { size: 150, col: C.ink, oc: C.ink });
  label('3x', 900, 190, t, tp + .45, { f: 'slam', size: 110, col: C.coral });
  hostAt(t, { ex: 'happy', mouth: lip(t, { type: 'grin' }) });
}
// 13  "They see a rule and think: that's more of a suggestion." — NO RUNNING; "NO" scribbled out; the kid runs past
function s13(t, t0) {
  bg(); const tr = T(CUE.rule), tsu = T(CUE.suggestion);
  shp(rrP(988, 330, 24, FY - 330 - 10, 10), { fill: C.tint2 });
  const k = popIn(t, tr - .15); push2(1000, 300, 0, () => shp(rrP(-270, -95, 540, 190, 20), { fill: C.white }), k);
  if (k > 0) text('NO RUNNING', 1000, 305, { size: 84, sc: k });
  const nw = textW('NO RUNNING', 'slam', 84), now = textW('NO', 'slam', 84), nx = 1000 - nw / 2;
  const ts = tsu - .5; if (t > ts) scribble(nx - 4, 305, now + 8, 60, seg(t, ts, ts + .45), 4, 12, C.ink);
  const run = seg(t, tsu + .1, tsu + .9), x = run > 0 ? lerp(560, 2200, ei(run)) : 560, st = run > 0 ? Math.sin(t * 22) : 0;
  const crayon = reachTo('young', x, FY, 1.15, 1, [x + 220, FY - 430], 20);
  actor('young', { x, y: FY - Math.abs(st) * 16, s: 1.15, ex: run > 0 ? 'joy' : 'smug', fx: { look: [1, -.3] }, armR: run > 0 ? 'wave' : crayon, legL: [st * 40, -Math.max(0, st) * 40], legR: [-st * 40, -Math.max(0, -st) * 40], bob: bob(t) });
  if (run <= 0) push2(x + 240, FY - 450, -.6, () => shp(rrP(-14, -60, 28, 120, 10), { fill: C.coral }));
  if (run > 0) speed(x - 250, 700, 3, 220, 1, t);
}
// 14  "And it's not just baseball." — the kid drops the bat and grabs a helmet
function s14(t, t0) {
  const B = () => {
    bg(); const tdrop = t0 + .5, x = 860, s = 1.3, dropped = t > tdrop;
    const fall = seg(t, tdrop, tdrop + .35);
    prop('bat', dropped ? lerp(x + 230, x + 420, fall) : x + 230, dropped ? lerp(FY - 460, FY - 40, ei(fall)) : FY - 460, 1, dropped ? lerp(.3, 1.5, ei(fall)) : .3);
    const grab = seg(t, tdrop + .2, tdrop + .55);
    const hp = [lerp(1350, x - 230, eo(grab)), lerp(FY - 120, FY - 470, eo(grab))];
    actor('young', { x, y: FY, s, ex: grab > 0 ? 'joy' : 'smug', armR: dropped ? 'hang' : reachTo('young', x, FY, s, 1, [x + 230, FY - 460], 0), armL: grab > 0 ? reachTo('young', x, FY, s, -1, [hp[0] + 60, hp[1] + 60], 0) : 'hang', bob: bob(t) });
    prop('helmet', hp[0], hp[1], 1.1, grab > 0 ? -.2 : 0);
    hostAt(t, { ex: 'side', look: [-1, -.1] });
  };
  wipe(t, t0, () => s13(t, t0 - .01), B, .22);
}
// 15  navy data beat: 24 studies, danger meters, 1.5x, DANGEROUS SPORTS
function meter(x, y, h, fill, k) { shp(rrP(x - 45, y - h, 90, h, 20), { fill: '#1C2750', line: C.paper, lw: 10 }); if (k > 0) fillP(rrP(x - 33, y - 12 - (h - 24) * k, 66, (h - 24) * k, 14), fill, { boil: 0 }); }
function s15(t, t0) {
  bg(C.navy); const t24 = T(CUE.twentyFour), th = T(CUE.oneHalf);
  const stack = popIn(t, t24 - .2), phase2 = t > T(36.9);
  if (!phase2) {
    for (let i = 0; i < 10; i++) push2(960 + (hash(i) - .5) * 40, 820 - i * 34 * stack, (hash(i + 3) - .5) * .12, () => shp(rrP(-230, -22, 460, 44, 6), { fill: C.white, lw: 10 }));
    if (stack > 0) label('24 STUDIES', 960, 300, t, t24 + .35, { f: 'slam', size: 120, col: C.paper });
  } else {
    const k = eo(seg(t, T(36.9), T(37.4))), k2 = eo(seg(t, th - .2, th + .5));
    actor('first', { x: 470, y: FY, s: .95, ex: 'nervous', bob: bob(t) });
    actor('young', { x: 1330, y: FY, s: 1.2, ex: 'joy', bob: bob(t, 2) });
    meter(760, 900, 520, C.paper, .4 * k);
    meter(1040, 900, 520, C.coral, .4 * k + .2 * k2);
    slam('1.5x', 1040, 220, t, th - .1, { size: 140, oc: C.paper });
    label('DANGEROUS SPORTS', 960, 110, t, T(CUE.dangerous) + .3, { f: 'slam', size: 84, col: C.paper });
  }
}
// 16 Skydiving · 17 Rugby · 18 Waiver
function s16(t, t0) {
  bg('#E9EEF0'); const yy = 540 + Math.sin(t * 3) * 12;
  for (let i = 0; i < 7; i++) { const x = 200 + i * 250, ph = ((t * 1.6 + i * .37) % 1); strokeP([[x, 1100 - ph * 1400], [x, 1100 - ph * 1400 - 160]], LW, { boil: 0, line: '#B9C3CA' }); }
  cloud([[300, 900 - (t - t0) * 400 % 1200, 120, 60], [420, 880 - (t - t0) * 400 % 1200, 90, 50]], C.white);
  push2(960, yy, 0, () => shp(rrP(-120, -260, 240, 220, 40), { fill: C.tint2 }));
  actor('young', { x: 960, y: yy + 280, s: 1.3, ex: 'joy', acc: 'stunt', armL: 'wave', armR: 'wave', legL: [-60, -40], legR: [60, -40] });
  slam('SKYDIVING', 960, 150, t, t0 + .1, { size: 130, col: C.ink, oc: C.ink });
}
function s17(t, t0) {
  bg(); const u = eo(seg(t, t0, t0 + .35)), sh = shake(t, [t0 + .05], 10);
  cam({ dx: sh[0], dy: sh[1] }, () => {
    cloud([[700, 900, 220, 130], [1000, 940, 240, 120], [1280, 900, 200, 130], [850, 800, 170, 110], [1150, 800, 160, 100]], '#DCD5C6');
    for (const [x, y, a] of [[600, 820, -.6], [1360, 830, .5], [1000, 760, .1]]) push2(x, y, a, () => shp(noodle([0, 0], [0, -150], 10, 34, 30), { fill: SKIN }));
    actor('young', { x: 960, y: lerp(1200, FY - 230, u), s: 1.25, ex: 'joy', armL: 'up', armR: reachTo('young', 960, lerp(1200, FY - 230, u), 1.25, 1, [1180, lerp(1200, FY - 230, u) - 500], 0) });
    prop('ball', 1200, lerp(1200, FY - 230, u) - 520, 1.2, -.4);
  });
  slam('RUGBY', 960, 185, t, t0 + .05, { size: 140, col: C.ink, s0: 1.2 });
}
function s18(t, t0) {
  bg(); const tw = T(CUE.waiver), x = 600, s = 1.15;
  const u = eo(seg(t, t0 + .1, t0 + .8)), top = 330, bot = lerp(500, 1200, u);
  shp(rectP(880, top, 480, bot - top), { fill: C.white, boil: .3, shade: () => { for (let yy = top + 150; yy < bot; yy += 40) line([920, yy], [1280 - hash(yy) * 120, yy], 5, C.tint2); } });
  label('WAIVER', 1120, top + 70, t, tw + .25, { f: 'slam', size: 90 });
  const sg = seg(t, tw - .3, tw + .6), pen = [920 + sg * 200, 760 + Math.sin(sg * 30) * 12];
  if (sg > 0) scribble(920, 760, 200, 40, sg, 7, 8, C.ink);
  actor('young', { x, y: FY, s, ex: 'joy', armR: reachTo('young', x, FY, s, 1, pen, 20), bob: bob(t) });
  push2(pen[0] + 10, pen[1] - 50, .5, () => shp(rrP(-10, -60, 20, 110, 8), { fill: '#3D3942' }));
  hostAt(t, { ex: 'side', look: [-1, 0], mouth: lip(t, { type: 'flat' }) });
}
// 19  the theory — a house cutaway; the youngest between two tall siblings; BIGGER X, STRONGER X
function house(cx, w, top, bot) { shp([[cx - w / 2, bot], [cx - w / 2, top + 200], [cx, top], [cx + w / 2, top + 200], [cx + w / 2, bot]], { fill: '#FBF6EC' }); }
function s19(t, t0) {
  bg(); house(820, 1160, 120, FY + 20);
  actor('first', { x: 470, y: FY, s: .95, ex: 'smug', armL: 'hip', bob: bob(t) });
  actor('mid', { x: 1170, y: FY, s: 1.05, ex: 'smug', armR: 'hip', bob: bob(t, 1) });
  actor('young', { x: 820, y: FY, s: .95, ex: t > T(CUE.stronger) ? 'sad' : 'nervous', fx: { look: [0, -.6] }, bob: bob(t, 2) });
  const bw = textW('BIGGER', 'slam', 66), sw = textW('STRONGER', 'slam', 66);
  label('BIGGER', 1420, 300, t, T(CUE.bigger) + .2, { f: 'slam', size: 66, align: 'left' }); if (t > T(CUE.bigger) + .2) cross(1420 + bw + 45, 300, 30, seg(t, T(CUE.bigger) + .2, T(CUE.bigger) + .45));
  label('STRONGER', 1420, 420, t, T(CUE.stronger) + .2, { f: 'slam', size: 66, align: 'left' }); if (t > T(CUE.stronger) + .2) cross(1420 + sw + 45, 420, 30, seg(t, T(CUE.stronger) + .2, T(CUE.stronger) + .45));
  hostAt(t, { ex: 'sad', look: [-1, -.2] });
}
// 20  "So you win by being braver." — chest puffed, towel cape
function s20(t, t0) {
  bg(); const tb = T(CUE.braver);
  actor('young', { x: 860, y: FY, s: 1.45, ex: 'smug', fx: { look: [-.5, -.4] }, armL: 'hip', armR: 'hip', cape: t, sq: -.15 * bell(t, tb - .2, tb + .3), bob: bob(t) });
  label('BRAVER', 1380, 360, t, tb + .3, { f: 'slam', size: 120 });
  if (t > tb + .3) tick(1640, 350, 90, seg(t, tb + .3, tb + .55), C.ink, 16);
  hostAt(t, { ex: 'happy', mouth: lip(t, { type: 'grin' }) });
}
// 21  "Or louder." — megaphone, sound lines, shake
function s21(t, t0) {
  bg(); const sh = shake(t, [t0 + .15, t0 + .3], 10);
  cam({ dx: sh[0], dy: sh[1] }, () => {
    const x = 640, s = 1.4, mp = [x + 260, FY - 520];
    for (let i = 0; i < 4; i++) { const r = 120 + i * 90 + ((t * 300) % 90); strokeP(arcP(mp[0] + 260, mp[1], r * .6, r, -.7, .7, 16), LW, { boil: 0 }); }
    prop('megaphone', mp[0] - 20, mp[1], 1.1, -.08);
    actor('young', { x, y: FY, s, ex: 'angry', fx: { mouth: { type: 'D', o: 1 } }, armR: reachTo('young', x, FY, s, 1, [mp[0] - 50, mp[1] + 10], 0), armL: 'hip' });
  });
  slam('LOUDER', 1340, 170, t, t0 + .05, { size: 150 });
}
// 22  "Or by doing the thing nobody else will." — pool edge, the two older siblings hesitate; cannonball, splash
function s22(t, t0) {
  bg(); const water = 860;
  shp(rectP(-50, water, W + 100, 300), { fill: C3.blue, lw: LW, boil: .5 });
  shp(rectP(-50, water - 60, 620, 60), { fill: C.white });
  actor('first', { x: 220, y: water - 60, s: .8, ex: 'nervous', armL: 'hang', armR: 'hang' });
  actor('mid', { x: 450, y: water - 60, s: .85, ex: 'nervous', fx: { look: [1, .3] } });
  const tj = t0 + .2, u = seg(t, tj, tj + .9), x = lerp(620, 1250, u), y = water - 60 - Math.sin(Math.PI * u) * 420 + (u >= 1 ? 400 : 0);
  if (u < 1) actor('young', { x, y: y + 120, s: 1.1, ex: 'joy', rot: u * 1.2, armL: 'hug', armR: { h: [-.6, .45], bend: 40, front: 1 }, legL: [20, -140, -40], legR: [40, -140, -40] });
  if (u > .85) { const k = backO(seg(t, tj + .8, tj + 1.05)) * (1 - .1 * seg(t, tj + 1.05, tj + 2)); cloud([[1250, water - 40, 160 * k, 220 * k], [1100, water, 120 * k, 120 * k], [1400, water, 130 * k, 130 * k], [1250, water - 260 * k, 90 * k, 110 * k]], '#E6ECF1'); }
  hostAt(t, { ex: 'shock', look: [-1, -.3] });
}
// 23  "But the weirdest perk is invisible." — Host close-up whispering, INVISIBLE in dashed outline letters
function s23(t, t0) {
  bg(); hostFace(t, { s: 820, dx: 470, dy: 60, ex: 'scheme', look: [-1, 0], mouth: lip(t, { type: 'grin' }) });
  mitten(1270, 860, -.9, 82, C.white);
  const k = seg(t, T(CUE.invisible) - .3, T(CUE.invisible) + .2);
  if (k > 0) {
    g.save(); g.letterSpacing = '18px'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = font('badge', 130);
    const fit = Math.min(1, 780 / g.measureText('INVISIBLE').width); g.font = font('badge', 130 * fit); g.letterSpacing = (18 * fit) + 'px';
    const tw = g.measureText('INVISIBLE').width, x0 = 120, y0 = 470;
    g.globalAlpha = k; g.fillStyle = '#EFE9DC'; g.fillText('INVISIBLE', x0, y0);
    g.fillStyle = '#E6DFD0'; g.fillText('INVISIBLE', x0, y0); g.setLineDash([20, 9]); g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = C.ink; g.strokeText('INVISIBLE', x0, y0); g.restore();
    note('INVISIBLE', 'INVISIBLE', x0, y0 - 60, x0 + tw, y0 + 60);
  }
}
// 24  1989 — the researcher compares a big family (fine) with a lone kid sneezing in pollen
function s24(t, t0) {
  bg(); const ty = T(CUE.y1989);
  const k = popIn(t, ty - .15); push2(960, 200, -.04, () => { shp(rrP(-150, -110, 300, 220, 16), { fill: C.white }); fillP(rectP(-150, -110, 300, 54), C.coral, { boil: 0 }); shp(rrP(-150, -110, 300, 220, 16), { fill: null }); }, k);
  if (k > 0) text('1989', 960, 232, { size: 100, sc: k });
  actor('researcher', { x: 1000, y: FY, s: .82, ex: 'neutral', acc: 'glasses', fx: { look: [t > T(60) ? 1 : -1, 0] }, armL: 'point', bob: bob(t) });
  [['first', 170], ['mid', 360], ['young', 540], ['f2', 720]].forEach(([w, x], i) => actor(w, { x, y: FY, s: .78, ex: 'happy', bob: bob(t, i) }));
  const sneeze = Math.floor((t - t0) / 1.3) % 2 === 1;
  pollen(t, 1530, 560, 18);
  actor('f1', { x: 1530, y: FY, s: .95, ex: sneeze ? 'shocked' : 'nervous', fx: sneeze ? { eyes: 'closed', mouth: { type: 'o', o: 1 } } : {}, tilt: sneeze ? -.2 : 0 });
  label('LESS HAY FEVER', 450, 380, t, T(CUE.hayFever) + .3, { f: 'slam', size: 76 });
}
// 25  "…mostly the older siblings doing the work." — hard hats, sweating, pointing
function s25(t, t0) {
  bg();
  actor('first', { x: 400, y: FY, s: .95, ex: 'nervous', acc: 'hard', armR: 'point', bob: bob(t) });
  actor('mid', { x: 740, y: FY, s: 1.0, ex: 'nervous', acc: 'hard', armR: { h: [-.95, -.15], bend: 0 }, bob: bob(t, 1) });
  actor('young', { x: 1250, y: FY, s: 1.1, ex: 'joy', fx: { eyes: 'closed' }, armL: 'hip', armR: 'hip', bob: bob(t, 2) });
  label('OLDER SIBLINGS', 560, 300, t, T(CUE.older) + .3, { f: 'slam', size: 80 });
  if (t > T(CUE.older) + .3) arrow([560, 360], [520, 420], [560, 470], seg(t, T(CUE.older) + .3, T(CUE.older) + .5), 10);
  hostAt(t, { ex: 'side', look: [-1, 0] });
}
// 26  big brother brings a cold home; germs fly to the youngest; a shield outline forms
function s26(t, t0) {
  bg(); const tsn = t0 + 1.6, tf = T(CUE.freeTraining);
  shp(rectP(80, 300, 330, FY - 300), { fill: '#E8E0CE' }); shp(rectP(110, 330, 270, FY - 330), { fill: C.paper });
  const walk = seg(t, t0, t0 + 1.2), bx = lerp(240, 560, walk), st = walk > 0 && walk < 1 ? Math.sin(t * 14) : 0;
  push2(bx - 70, FY - 520, 0, () => shp(rrP(-60, -110, 120, 200, 24), { fill: '#8F887C' }));
  const sn = t > tsn && t < tsn + .5;
  actor('first', { x: bx, y: FY - Math.abs(st) * 10, s: 1.0, ex: sn ? 'shocked' : 'nervous', fx: sn ? { eyes: 'closed', mouth: { type: 'o', o: 1 } } : { blush: 1 }, legL: [st * 30, -Math.max(0, st) * 30], legR: [-st * 30, -Math.max(0, -st) * 30] });
  for (let i = 0; i < 6; i++) { const u = seg(t, tsn + i * .12, tsn + i * .12 + 1.4); if (u > 0 && u < 1) germ(lerp(640, 1220, u), lerp(560, 640 + 60 * Math.sin(i), u) - Math.sin(Math.PI * u) * 160, 28, t, i); }
  actor('young', { x: 1290, y: FY, s: 1.1, ex: t > tsn + .4 ? 'shocked' : 'neutral', bob: bob(t, 2) });
  const sp = seg(t, tf - .5, tf + .2);
  if (sp > 0) { const P = [[1290, 700], [1380, 720], [1370, 820], [1290, 870], [1210, 820], [1200, 720], [1290, 700]]; strokePart(P, sp, 14, '#5E7488'); }
  label('FREE TRAINING', 1000, 220, t, tf + .3, { f: 'slam', size: 100, col: C.coral });
  hostAt(t, { ex: 'wince', mouth: lip(t, { type: 'grit' }) });
}
// 27  "…a germ shield, built entirely out of their siblings' snot." — a big translucent shield; on "snot" it drips
function s27(t, t0) {
  bg(); const x = 700, s = 1.25, sx = 1060, sy = 600;
  actor('young', { x, y: FY, s, ex: 'joy', armR: reachTo('young', x, FY, s, 1, [sx - 120, sy + 40], 0), bob: bob(t) });
  shp(spl([[sx, sy - 260], [sx + 220, sy - 200], [sx + 210, sy + 60], [sx, sy + 260], [sx - 210, sy + 60], [sx - 220, sy - 200]]), { fill: 'rgba(191,202,214,.78)' });
  const td = T(CUE.snot);
  for (let i = 0; i < 3; i++) { const u = seg(t, td + i * .15, td + i * .15 + .8); if (u > 0) { const dx = sx - 120 + i * 120, L = 40 + u * 120; shp(spl([[dx - 18, sy + 120 - i * 40], [dx + 18, sy + 120 - i * 40], [dx + 10, sy + 120 - i * 40 + L * .7], [dx, sy + 120 - i * 40 + L], [dx - 10, sy + 120 - i * 40 + L * .7]]), { fill: '#BFCAD6' }); } }
  slam('GERM SHIELD', 1060, 170, t, T(CUE.germShield) - .1, { size: 130 });
  hostAt(t, { ex: 'wince', mouth: lip(t, { type: 'grit' }) });
}
// 28  boot camp: immune-cell blobs doing push-ups; the older siblings in drill-sergeant hats yell
function s28(t, t0) {
  bg(); const k = popIn(t, t0 + .1);
  push2(960, 170, 0, () => { shp(rrP(-260, -70, 520, 140, 14), { fill: C.white }); }, k); if (k > 0) text('BOOT CAMP', 960, 176, { size: 90, sc: k });
  for (let i = 0; i < 4; i++) recruit(720 + i * 225, 990, Math.sin(t * 6 + i * .9), i);
  actor('first', { x: 270, y: FY, s: .92, ex: 'angry', fx: { mouth: { type: 'D', o: 1 } }, acc: 'drill', armR: 'point' });
  actor('mid', { x: 520, y: FY, s: .95, ex: 'angry', fx: { mouth: { type: 'D', o: .8 } }, acc: 'drill', armR: 'hip' });
  hostAt(t, { ex: 'scheme', mouth: lip(t, { type: 'grin' }) });
}
// 29  "Gross. But effective." — Host full-frame: a wince, then a thumbs-up
function s29(t, t0) {
  bg(); const te = T(CUE.effective) - .1, up = t > te;
  hostFace(t, { s: 900, dy: 60, ex: up ? 'happy' : 'wince', mouth: up ? lip(t, { type: 'grin' }) : { type: 'grit' }, blink: 0 });
  if (up) { const k = backO(seg(t, te, te + .2)); push2(1700, 840, 0, () => { shp(noodle([-30, -40], [-36, -190], 0, 62, 56), { fill: C.white }); shp(rrP(-90, -60, 180, 150, 50), { fill: C.white }); for (let i = 0; i < 3; i++) strokeP([[-10, -14 + i * 36], [80, -14 + i * 36]], LWF); }, k); sparklePop(t, te + .1, 1760, 560, 50, .8); }
}
// 30  "And by kid number three, your parents are tired." — the sofa, eye bags, mugs, zzz
function s30(t, t0) {
  bg(); sofaBack(960, FY - 20);
  actor('mom', { x: 770, y: FY + 120, s: .8, rot: -.22, ex: 'blank', acc: 'bags', fx: { eyes: 'closed' }, tilt: -.35, armR: reachTo('mom', 770, FY + 120, .8, 1, [880, 760], 0) });
  actor('dad', { x: 1150, y: FY + 130, s: .8, rot: .2, ex: 'blank', acc: 'bags', fx: { eyes: 'closed', mouth: { type: 'o', o: .5 } }, tilt: .3, armL: reachTo('dad', 1150, FY + 130, .8, -1, [1040, 770], 0) });
  sofaFront(960, FY - 20);
  prop('mug', 900, 730, .9); prop('mug', 1020, 740, .9, 0);
  for (let i = 0; i < 3; i++) { const u = ((t - t0) * .5 + i / 3) % 1; text('z', 1280 + u * 120, 380 - u * 200, { f: 'slam', size: 50 + 30 * u, id: 'z' + i, pass: true, a: 1 - u }); }
  label('KID #3', 560, 260, t, T(CUE.kid3) + .3, { f: 'slam', size: 110 });
  hostAt(t, { ex: 'sad', look: [-1, 0] });
}
// 31  "They've stopped enforcing bedtimes. … organic snacks." — the BEDTIME clock tips over; ORGANIC swapped for candy
function s31(t, t0) {
  bg(); const tb = T(CUE.bedtimes), to = T(CUE.organic);
  const tip = eo(seg(t, tb, tb + .5)) * 1.3;
  push2(500, FY - 20, tip, () => { shp(rrP(-14, -520, 28, 520, 10), { fill: C.tint2 }); shp(ell(0, -620, 150, 150, 60), { fill: C.white }); strokeP([[0, -620], [0, -720]], LW); strokeP([[0, -620], [70, -620]], LW); });
  label('BEDTIME', 500, 270, t, tb + .2, { f: 'slam', size: 90 });
  const sw = eo(seg(t, to - .2, to + .3));
  push2(1250, lerp(760, 1400, sw), 0, () => { shp(rrP(-160, -200, 320, 360, 30), { fill: '#D9E2CF' }); });
  if (sw < 1) text('ORGANIC', 1250, lerp(760, 1400, sw) - 20, { size: 64, id: 'ORGANIC', pass: sw > 0 });
  if (sw > 0) { push2(1250, lerp(1400, 760, sw), 0, () => shp(rrP(-160, -200, 320, 360, 30), { fill: '#F0C9C2' })); prop('candy', 1250, lerp(1400, 760, sw) - 20, .9); }
  if (t > to - .2 && sw < 1) cross(1250, 740, 120, seg(t, to - .3, to));
  hostAt(t, { ex: 'side', look: [-1, 0] });
}
// 32  "That's not neglect. That's freedom." — on top of a cushion tower, arms wide; zoom punch on "freedom"
function s32(t, t0) {
  bg(); const tf = T(CUE.freedom);
  cam({ s: punch(t, tf, .12), cx: 760, cy: 520 }, () => {
    [[760, 1010, 520], [740, 890, 470], [780, 770, 430], [750, 650, 380]].forEach(([x, y, w], i) => shp(rrP(x - w / 2, y - 60, w, 120, 50), { fill: i % 2 ? C.tint : C.tint2 }));
    actor('young', { x: 760, y: 600, s: 1.05, ex: 'joy', armL: { h: [-1, -.35], bend: 0 }, armR: { h: [-1, -.35], bend: 0 }, cape: t, bob: bob(t) });
    for (let i = 0; i < 4; i++) { const ph = (t * 2 + i * .25) % 1; strokeP([[1200 - ph * 300, 320 + i * 90], [1050 - ph * 300, 320 + i * 90]], LW, { boil: 0 }); }
  });
  slam('FREEDOM', 1400, 180, t, tf - .1, { size: 150, s0: 1.12 });
}
// 33  "Now it's time for…" — Host centre frame, rubbing hands, eyebrows wiggle
function s33(t, t0) { bg(); const w = Math.sin((t - t0) * 15); hostFace(t, { s: 900, arms: 'rub', armT: t, brow: .35 + .4 * w, ex: 'scheme', mouth: lip(t, { type: 'grin' }), look: [.5, -.1] }); }
// 34  STING: THE FINE PRINT (exactly as in the test cut)
function stingFinePrint(t, ts, n = 3) {
  bg(); const sh = shake(t, [ts], 10, 8);
  cam({ dx: sh[0], dy: sh[1] }, () => {
    const dy = lerp(-1150, 0, eo(seg(t, ts - .3, ts - .08)));
    g.save(); g.translate(0, dy);
    push2(760, 560, -.02, () => {
      shp(rrP(-340, -480, 680, 1060, 14), { fill: C.white, boil: .3 });
      text('CONTRACT', 0, -395, { f: 'hand', size: 56, col: C.mute, id: false });
      for (let i = 0; i < 17; i++) { const y = -320 + i * 42, w = 470 - (i % 4 === 3 ? 180 : 0) - hash(i) * 60; line([-235, y], [-235 + w, y], 6, C.tint2); }
      if (t >= ts) push2(0, 180, -.12, () => { rrect(-320, -72, 640, 144, 16); fillStroke(null, 12, C.coral); rrect(-300, -52, 600, 104, 10); fillStroke(null, 5, C.coral); text('THE FINE PRINT', 0, 6, { size: 74, col: C.coral, id: 'finePrint' }); }, 1 + .15 * (1 - eo(seg(t, ts, ts + .1))));
    });
    g.restore();
    const down = seg(t, ts - .14, ts), up = seg(t, ts + .12, ts + .4);
    if (t > ts - .14 && up < 1) {
      const y = lerp(-300, 690, ei(down)) - eo(up) * 1100;
      push2(760, y, -.12, () => { shp(rrP(-150, -40, 300, 60, 10), { fill: C.coral, boil: 0 }); shp(rrP(-110, -130, 220, 95, 12), { fill: C.tint, boil: 0 }); shp(rrP(-40, -310, 80, 185, 30), { fill: C.tint2, boil: 0 }); shp(ell(0, -330, 62, 62, 40), { fill: C.tint2, boil: 0 }); });
    }
    for (const [x, y, r, d] of [[360, 600, 38, .1], [1150, 690, 44, .18], [420, 830, 24, .3], [1120, 520, 28, .4]]) sparklePop(t, ts + d, x, y, r, 1.4);
    const tm = T(94.1) - .15, mag = t > tm;
    host({ x: 1520, y: 1040, s: 280, pips: n, mouth: mouthAt(t), blink: blinkAt(t), arms: mag ? 'mag' : 'rest', prop: mag ? 'mag' : null, brow: mag ? .9 * backO(seg(t, tm, tm + .2)) : .3, look: [-.6, 0], armT: t });
  });
}
// 35  the fine print, written under the lens; on "closet" cut to the hand-me-down sweater
const FINE = [['- LESS MONEY FOR SCHOOL', CUE.money], ['- A FEW IQ POINTS BEHIND', CUE.iq], ['- HAND-ME-DOWNS', CUE.closet]];
function fineLines(t, x, y0, dy, size) {
  FINE.forEach(([s, w], i) => writeOn(s, x, y0 + i * dy, t, T(w) + .25, { f: 'hand', size, align: 'left', d: .55 }));
  const ue = T(CUE.closet) + .7, ws = textW(FINE[2][0], 'hand', size), p = seg(t, ue - .4, ue);
  if (p > 0) strokePart(quadPts([x + size * .55, y0 + 2 * dy + size * .5], [x + ws / 2, y0 + 2 * dy + size * .62], [x + ws, y0 + 2 * dy + size * .45]), p, size * .1, C.coral);
}
function s35(t, t0) {
  const tc = T(CUE.closet) + 1.1;
  if (t < tc) {
    bg(); push2(960, 560, -.01, () => shp(rrP(-860, -500, 1720, 1100, 14), { fill: C.white, boil: .3 }));
    for (let i = 0; i < 13; i++) { const y = 150 + i * 66; if (i % 3 === 1) continue; line([220, y], [220 + 820 + hash(i + 9) * 260, y], 5, C.tint); }
    fineLines(t, 200, 300, 200, 92);
    let k = 0; FINE.forEach(([s, w], i) => { if (t > T(w) - .45) k = i; });
    const t1 = T(FINE[k][1]) + .25, ws = textW(FINE[k][0], 'hand', 92), u = eio(seg(t, t1 - .55, t1)), lx = 200 + ws * u + 40, ly = 300 + k * 200, px = lx + 30 * Math.sin(t * 5), py = ly + 10;
    shp(noodle([px + 108, py + 108], [px + 230, py + 230], 0, 34, 34), { fill: C.ink, lw: 0, boil: 0 }); shp(ell(px, py, 150, 150, 60), { lw: 20, boil: 0 });
    hostAt(t, { look: [-.8, -.2], ex: 'scheme', mouth: lip(t, { type: 'grin' }) });
  } else {
    bg(); const x = 760, s = 1.55;
    actor('young', { x, y: FY, s, ex: 'sad', fx: { look: [0, .5] }, sweater: 1, armL: 'hang', armR: 'hang' });
    for (const sd of [-1, 1]) { const sh = shoulderW('young', x, FY, s, sd); shp(noodle([sh[0] + sd * 6, sh[1] + 10], [sh[0] + sd * 70, FY + 40], sd * -24, 70, 84), { fill: '#B9B2A5', shade: () => { for (let k = 0; k < 9; k++) strokeP([[sh[0] - 200, sh[1] + 70 + k * 70], [sh[0] + 200, sh[1] + 70 + k * 70]], 4, { boil: .3, line: '#A39C8F' }); } }); }
    text('- HAND-ME-DOWNS', 1300, 300, { f: 'hand', size: 80 });
    hostAt(t, { ex: 'sad', look: [-1, 0] });
  }
}
// 36  STING: SIBLING SCAN (exactly as in the test cut), on the youngest, banner number 3
function stingScan(t, t0, n = 3, who = 'young') {
  bg(C.black);
  const S = 1.2, x = 960, y = 1040, tp = seg(t, t0 + .15, t0 + 1.45), sy = lerp(200, 1050, tp);
  actor(who, { x, y, s: S, sil: '#2C2C33', silLine: '#43434C' });
  if (tp > 0) {
    g.save(); g.beginPath(); g.rect(0, 0, W, sy); g.clip(); actor(who, { x, y, s: S, sil: '#2C2C33', silLine: C.green }); g.restore();
    if (tp < 1) for (const [o, w] of [[0, 9], [-16, 5], [-30, 3]]) line([360, sy + o], [1560, sy + o], w, C.green);
  }
  g.save(); g.strokeStyle = C.green; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath();
  for (const [bx, by, sx, sy2] of [[600, 300, 1, 1], [1320, 300, -1, 1], [600, 1020, 1, -1], [1320, 1020, -1, -1]]) { g.moveTo(bx, by + sy2 * 70); g.lineTo(bx, by); g.lineTo(bx + sx * 70, by); }
  g.stroke(); g.restore();
  for (let i = 0; i < 4; i++) if (t > t0 + .25 + i * .38) circle(1420, 360 + i * 50, 11, (fr(t) + i) % 6 < 3 ? C.green : '#1E3A28', 0);
  const k = popK(t, t0 + .05, .22);
  if (k > 0) {
    g.save(); g.translate(960, 150); g.scale(k, k);
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 330, -28); g.lineTo(sd * 420, -28); g.lineTo(sd * 385, 12); g.lineTo(sd * 420, 52); g.lineTo(sd * 330, 52); g.closePath(); fillStroke('#2A8A57', 8, C.black); }
    rrect(-360, -62, 720, 112, 8); fillStroke(C.green, 8, C.black); circle(-360, -6, 54, C.paper, 10, C.black);
    g.restore();
    text(String(n), 960 - 360 * k, 150 - 3 * k, { f: 'badge', size: 62, sc: k, col: C.black, id: 'scanN', pass: true });
    text('SIBLING SCAN', 960 + 30 * k, 150 - 4 * k, { size: 76, sc: k, col: C.black });
  }
}
// 37-38  the checklist: each line written, then ticked in green; the youngest acts each one
const CHECK = [['1. "YOU HAVE IT SO EASY"', CUE.easy], ['2. DID IT ON A DARE', CUE.couldnt], ['3. BABY NICKNAME', CUE.nickname]];
function checklist(t, x, y0, dy) {
  CHECK.forEach(([s, w], i) => {
    const tw = T(w), y = y0 + i * dy, pb = seg(t, tw - .55, tw - .3);
    if (pb > 0) { const b = 66, P = [[x, y - b / 2], [x + b, y - b / 2], [x + b, y + b / 2], [x, y + b / 2], [x, y - b / 2]]; strokePart(P, pb, 9, C.ink); }
    writeOn(s, x + 100, y, t, tw - .02, { f: 'hand', size: 66, align: 'left', d: .45 });
    tick(x + 34, y - 4, 72, seg(t, tw, tw + .22), C.green, 15);
  });
}
function s37(t, t0, two) {
  bg(); const tz = T(CUE.translation), z = two ? punch(t, tz, .12) : 1;
  cam({ s: z, cx: 900, cy: 540 }, () => {
    if (two) {
      const look = t > T(CUE.nobody) - .1;
      actor('mom', { x: 170, y: FY, s: .6, ex: 'blank', fx: look ? { look: [-1, -.3], mouth: { type: 'o', o: .3 } } : {}, tilt: look ? -.15 : 0 });
      actor('dad', { x: 600, y: FY, s: .6, ex: 'blank', fx: look ? { look: [1, -.3], mouth: { type: 'o', o: .3 } } : {}, tilt: look ? .15 : 0 });
    }
    const i = two ? 3 : t > T(CUE.nickname) - .4 ? 2 : t > T(CUE.couldnt) - .6 ? 1 : 0;
    const ex = two ? 'joy' : ['side', 'smug', 'happy'][i], fx = two ? {} : [{ look: [0, -1] }, { look: [-.6, -.2] }, { blush: 1, eyes: 'closed' }][i];
    actor('young', { x: 390, y: FY, s: 1.15, ex, fx, bob: bob(t) });
    checklist(t, 680, 250, 160);
    if (two) writeOn('= THE FAVORITE', 680, 760, t, T(CUE.favorite) + .35, { f: 'slam', size: 84, align: 'left', col: C.coral, d: .6 });
  });
  hostAt(t, { look: [-.9, -.3], ex: two && t > T(CUE.nobody) ? 'side' : undefined, brow: .3 });
}
// 39  reveal: black, spotlight on the youngest standing on step 3; drum roll; the Host peeks from the corner
function spotOn(step) {
  bg(C.black); const sx0 = 330, sw = 330, sh = 170, top = [sx0 + step * sw + sw / 2, 1030 - (step + 1) * sh];
  const cone = [[top[0] - 140, -20], [top[0] + 140, -20], [top[0] + 380, 1100], [top[0] - 380, 1100]];
  g.save(); g.beginPath(); cone.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip(); paper(); stairs(sx0, 1030, sw, sh, 4, { fill: C.paper }); for (let i = 0; i < 4; i++) badge(sx0 + i * sw + sw / 2, 1030 - i * sh - sh / 2, 44, String(4 - i), 1, { id: 'st' + i, pass: true }); g.restore();
  g.save(); g.beginPath(); g.rect(0, 0, W, H); cone.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip('evenodd');
  g.fillStyle = C.black; g.fillRect(0, 0, W, H); g.strokeStyle = '#2E2E35'; g.lineWidth = 12; for (let i = 0; i < 4; i++) g.strokeRect(sx0 + i * sw, 1030 - (i + 1) * sh, sw * (4 - i), sh); g.restore();
  return top;
}
function s39(t, t0) {
  const [x, y] = spotOn(1), jit = t > T(116.5) ? (hash(fr(t) * 3.3) - .5) * 8 : 0;
  actor('young', { x: x + jit, y, s: .95, ex: t > T(116.5) ? 'shocked' : 'smug', fx: { blink: blinkAt(t) }, acc: 'stunt', bob: bob(t) });
  const pk = eo(seg(t, t0 + .4, t0 + .8));
  host({ x: -130 + 330 * pk, y: 1180, s: 300, rot: .35, pips: 3, mouth: mouthAt(t), blink: blinkAt(t), look: [1, -.2], ex: t > T(117.0) ? 'shock' : 'side', sweat: t > T(117.0) ? 1 : 0 });
}
// 40  "the stuntman." — jumps off step 3 into a superhero landing; #3 badge, starburst, sparkles; THE STUNTMAN
function s40(t, t0) {
  bg(); const tl = t0 + .45, sh = shake(t, [tl, T(CUE.stuntman) - .05], 10);
  cam({ dx: sh[0], dy: sh[1] }, () => {
    for (let i = 3; i >= 0; i--) { g.beginPath(); g.rect(-60, 1030 - (i + 1) * 150, 680 - i * 170, 150); fillStroke(C.paper, 12); }     // the staircase rises to the left
    for (let i = 0; i < 4; i++) badge(620 - i * 170 - 85, 1030 - i * 150 - 75, 36, String(4 - i), 1, { id: 'sb' + i, pass: true });
    const u = seg(t, t0, tl), x = lerp(365, 600, u), y = u < 1 ? lerp(730, FY, ei(u)) - Math.sin(Math.PI * u) * 260 : FY;
    if (u < 1) actor('young', { x, y, s: 1.0, ex: 'joy', acc: 'stunt', armL: 'up', armR: 'up', legL: [-20, -40], legR: [30, -20] });
    else { const sq = bell(t, tl, tl + .2); actor('young', { x: 600, y: FY, s: 1.1, sq: .6 * sq + .25, ex: 'smug', acc: 'stunt', fx: { look: [1, -.2] }, armR: { h: [.25, 1.05], bend: 0 }, armL: { h: [-.9, -.2], bend: 20 }, legL: [-80, -10, 40], legR: [70, -60, -40] }); cloud([[480, FY - 10, 90, 40], [720, FY - 10, 90, 40]]); }
  });
  const tb = tl + .1, k = slamK(t, tb);
  if (k > 0) { push2(1300, 360, (t - tb) * .25, () => starburst(0, 0, 210, 265, 16, C.tint, 11), k); badge(1300, 360, 145, '#3', k, { rosette: true, fs: .85, id: 'rank' }); }
  text('THE STUNTMAN', 1325, 780, { size: 100, sc: slamK(t, T(CUE.stuntman) - .1, 1.1), col: C.coral, outline: 16, rot: -.04 });
  for (const [x, y, r, d] of [[980, 600, 44, .05], [1620, 600, 38, .12], [1560, 170, 32, .2], [1030, 190, 28, .28], [1700, 900, 26, .36], [900, 900, 30, .44]]) sparklePop(t, T(CUE.stuntman) + d, x, y, r, 2.2);
}

// ============ the cut ============
const S0 = o => T(o) - .1;
const SHOTS = [
  ['1', 0, s1], ['2', S0(1.47), s2], ['3', S0(3.88), s3], ['4', S0(5.64), s4], ['5', S0(8.50), s5], ['6', S0(10.15), s6], ['7', S0(13.28), s7],
  ['8', S0(14.24), s8], ['9', S0(16.24), s9], ['10', S0(20.31), s10], ['11', S0(24.61), s11], ['12', S0(25.94), s12], ['13', S0(29.31), s13],
  ['14', S0(32.70), s14], ['15', S0(34.17), s15], ['16', S0(40.54), s16], ['17', S0(41.44), s17], ['18', S0(42.03), s18], ['19', S0(43.90), s19],
  ['20', S0(49.18), s20], ['21', S0(51.17), s21], ['22', S0(52.00), s22], ['23', S0(54.33), s23], ['24', S0(56.63), s24], ['25', S0(62.40), s25],
  ['26', S0(65.91), s26], ['27', S0(72.33), s27], ['28', S0(76.88), s28], ['29', S0(80.86), s29], ['30', S0(82.98), s30], ['31', S0(85.89), s31],
  ['32', S0(89.71), s32], ['33', S0(92.24), s33], ['34', S0(93.53), (t) => stingFinePrint(t, T(CUE.fine))], ['35', S0(94.82), s35],
  ['36', T(101.30), (t, t0) => stingScan(t, t0)], ['37', S0(103.35), (t, t0) => s37(t, t0, false)], ['38', S0(112.29), (t, t0) => s37(t, t0, true)],
  ['39', S0(115.67), s39], ['40', S0(117.37), s40],
].map(([id, t0, f]) => ({ id, t0, f }));
function shotAt(t) { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x.t0) s = x; return s; }

// ============ sound events (no music: the foley and the stings carry the film) ============
(function events() {
  SHOTS.forEach((s, i) => { if (i && !['36', '14', '34'].includes(s.id)) ev(s.t0, 'whoosh', { v: .7 }); });
  ev(.55, 'ding');
  [0, 1, 2].forEach(i => ev(T(3.4) + i * .12, 'pop', { p: 1 + i * .15 }));
  ev(S0(3.88), 'dice', { d: T(CUE.three) - S0(3.88) }); ev(T(CUE.three), 'clack', { p: .8 }); ev(T(CUE.three), 'thud', { v: .6 });
  ev(S0(5.64) + .05, 'slam', { v: 1 }); ev(T(CUE.youngest), 'twinkle'); ev(T(CUE.baby), 'squeak'); ev(T(CUE.youngest) - .3, 'pencil', { d: .6 });
  ev(S0(8.50) + .15, 'pop'); ev(T(CUE.nine) - .2, 'pencil', { d: .4 });
  ev(S0(10.15) + .3, 'unroll', { d: T(CUE.bill) - S0(10.15) - .3 }); ev(T(CUE.bill) - .2, 'pencil', { d: .45 });
  ev(T(CUE.different), 'zoom'); ev(T(CUE.different) - .1, 'slam', { v: .9 }); ev(T(CUE.different) - .25, 'twinkle');
  for (let i = 0; i < 6; i++) ev(T(CUE.sevenHundred) - .3 + i * .13, 'pop', { p: 1 + i * .08 }); ev(T(CUE.sevenHundred) - .2, 'pencil', { d: .6 });
  ev(T(CUE.tenSix) - .1, 'slam', { v: .9 }); ev(T(CUE.steal) - .8, 'whoosh', { v: 1 }); ev(T(CUE.steal) - .1, 'slide', { d: .6 }); ev(T(CUE.steal) + .3, 'thud', { v: .7 });
  ev(S0(24.61) + .05, 'slidewhistle'); ev(S0(24.61) + .15, 'zoom');
  ev(T(CUE.pullOff) - .1, 'slam', { v: 1 }); ev(T(CUE.pullOff), 'ding');
  ev(T(CUE.rule) - .15, 'pop'); ev(T(CUE.suggestion) - .5, 'pencil', { d: .45 }); ev(T(CUE.suggestion) + .1, 'whoosh', { v: 1 });
  ev(S0(32.70), 'whip'); ev(S0(32.70) + .5, 'clack', { p: .7 }); ev(S0(32.70) + .85, 'clack', { p: .6 });
  for (let i = 0; i < 4; i++) ev(T(CUE.twentyFour) - .2 + i * .06, 'flap'); ev(T(36.9), 'meter'); ev(T(CUE.oneHalf) - .2, 'meter', { p: 1.3 }); ev(T(CUE.oneHalf) - .1, 'slam', { v: .8 });
  ev(S0(40.54), 'wind', { d: 1.0 }); ev(S0(41.44) + .05, 'thud', { v: 1 }); ev(T(CUE.waiver) - .3, 'pen', { d: .9 }); ev(S0(42.03) + .1, 'unroll', { d: .7 });
  ev(T(CUE.bigger) + .2, 'buzzer'); ev(T(CUE.stronger) + .2, 'buzzer');
  ev(T(CUE.braver) + .3, 'pop'); ev(S0(51.17) + .1, 'megaphone'); ev(S0(52.00) + .25, 'whoosh', { v: .8 }); ev(S0(52.00) + 1.1, 'splash');
  ev(T(CUE.invisible) - .3, 'whoosh', { v: .35 }); ev(T(CUE.y1989) - .15, 'pop'); for (const k of [1, 3]) ev(S0(56.63) + 1.3 * k, 'sneeze', { v: .5 });
  ev(S0(62.40) + .3, 'clank'); ev(S0(62.40) + 1.4, 'clank', { p: 1.2 });
  ev(S0(65.91), 'door'); ev(S0(65.91) + 1.6, 'sneeze', { v: 1 }); ev(S0(65.91) + 2.1, 'boing'); ev(T(CUE.freeTraining) - .3, 'pencil', { d: .5 });
  ev(T(CUE.germShield) - .1, 'slam', { v: .8 }); ev(T(CUE.snot), 'squelch');
  ev(S0(76.88) + .1, 'whistle'); ev(S0(76.88) + 1.8, 'whistle');
  ev(T(CUE.gross), 'bonk'); ev(T(CUE.effective) - .1, 'ding');
  ev(S0(82.98) + .4, 'yawn'); ev(T(CUE.kid3) - .2, 'pencil', { d: .5 });
  ev(T(CUE.bedtimes), 'clatter', { d: .4 }); ev(T(CUE.organic) - .2, 'rustle');
  ev(T(CUE.freedom), 'zoom'); ev(T(CUE.freedom) - .1, 'slam', { v: .9 });
  ev(S0(93.53), 'slide2'); ev(T(CUE.fine), 'stamp', { v: 1.3 }); ev(T(CUE.fine) + .02, 'choir'); ev(T(94.1) - .15, 'twinkle');
  FINE.forEach(([s, w]) => ev(T(w) + .25 - .55, 'pencil', { d: .55 })); ev(T(CUE.closet) + .3, 'pencil', { d: .4 });
  ev(T(101.30), 'scanhum', { d: 1.9 }); [0, 1, 2, 3].forEach(i => ev(T(101.30) + .25 + i * .38, 'beep', { v: .8, p: i === 3 ? 1.5 : 1 }));
  CHECK.forEach(([s, w]) => { ev(T(w) - .55, 'pencil', { d: .25 }); ev(T(w) - .47, 'pencil', { d: .45 }); ev(T(w), 'tick'); });
  ev(T(CUE.translation), 'zoom'); ev(T(CUE.nobody), 'whistle2'); ev(T(CUE.favorite) + .35 - .6, 'pencil', { d: .6 });
  ev(S0(115.67), 'spot'); ev(T(116.4), 'drumroll', { d: T(117.37) - T(116.4) });
  ev(S0(117.37), 'cymbal'); ev(S0(117.37) + .45, 'thud', { v: 1 }); ev(T(CUE.stuntman) - .1, 'slam', { v: 1.1 }); [0, .12, .2, .28].forEach(d => ev(T(CUE.stuntman) + d, 'twinkle'));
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
