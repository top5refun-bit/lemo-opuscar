// Unfair Doodle Vertical — Short #1 "He Said Nah to Google. Twice." (1080×1920, 63.70 s, loops: the last frame matches the first).
// Same Host, cast construction, fonts and colours as the Unfair Doodle scenes; 44 shots, a cut every 0.6–2.5 s; no music.
// Reuses: host2 (the Host), hostRoll, hostFace, hostAt (corner moved to the bottom-left), spotScene, badge, starburst, sparklePop,
// writeOn, slamK, punch, shake. New here: the NAH stamp, the gift box, captions (captions.js, switch ?captions=0).
'use strict';
const DUR = 63.70;
const CX = 540, TX = 520;                                  // picture centre; text centre (the text-safe zone is x 80–960)
const FY = 1300;                                           // feet line of full-body shots (no ground drawn): every body stays above the captions (y ≥ 1320)
const HX = 230, HY = 1472, HS = 205;                       // the Host's corner: bottom-left, x 60–400, y 1100–1480, ~30 % of the width
const EV = []; const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
const CAPS_ON = QS.get('captions') !== '0';
const HOODL = '#B9B2A5', HOODS = '#CEC7B8', PACKL = '#7E786E', PACKS = '#A39C8F', BLAZER = '#57525E', SUIT = '#A39C8F', BOXC = '#D9CFBD', CARC = '#B9B2A5';

const fitSize = (s, f, size, maxW) => Math.min(size, size * maxW / textW(s, f, size));
const words = s => s.toUpperCase().replace(/[^A-Z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const STOP = new Set(words('a an the of to and for it i do so is its at this that you your their they his what with in on into'));
function bg(col) { if (!col) paper(); else { g.fillStyle = col; g.fillRect(-400, -400, W + 800, H + 800); } }
function hostAt(t, o = {}) { host({ x: HX, y: HY, s: HS, blink: blinkAt(t), armT: t, pips: 'hair', ...o, y: (o.y ?? HY) + 2 * Math.sin(TAU * t / 1.2) }); }
// full-frame close-up: the die's front face is s wide (900 = 83 % of the frame width), its centre at (505 + dx, cy)
function hostFace(t, o = {}) { const s = o.s || 900, cy = o.cy ?? 820; host({ x: 505 + (o.dx || 0), y: cy + 1.19 * s, s, blink: blinkAt(t), armT: t, pips: 'hair', ...o }); }
const bob = (t, ph = 0) => 3 * Math.sin(t * 2.6 + ph);
// the Host never lip-syncs (the narrator is off screen): its mouth comes from the expression preset
function label(s, x, y, t, t1, o = {}) { writeOn(s, x, y, t, t1, { f: 'hand', size: 64, ...o }); }
function title(s, y, t, t1, o = {}) { writeOn(s, o.x ?? TX, y, t, t1, { f: 'slam', size: 110, outline: o.outline ?? 0, oc: C.paper, ...o }); }
function slamText(s, x, y, t, t0, o = {}) { const k = slamK(t, t0, o.s0 ?? 1.3); if (k > 0) text(s, x, y, { size: 120, sc: k, ...o, pass: o.pass || k > 1.001 }); }   // still landing: moving
function popText(s, x, y, t, t0, o = {}) { const k = popK(t, t0); if (k > 0) text(s, x, y, { size: 110, sc: k, ...o }); }
function speedV(x0, x1, t, col = C.tint2) { for (let i = 0; i < 7; i++) { const x = lerp(x0, x1, i / 6), ph = (t * 7 + i * .37) % 1; line([x, -100 + ph * 400], [x, 600 + ph * 900], 9, col); } }
function speedH(y0, y1, t, col = C.tint2) { for (let i = 0; i < 8; i++) { const y = lerp(y0, y1, i / 7), ph = (t * 7 + i * .41) % 1; line([-200 + ph * 300, y], [500 + ph * 700, y], 9, col); } }
// the Host's arms holding a box (hands at the box's sides) and wagging a finger
const _armPose = armPose;
armPose = (h, s) => h.arms === 'box' ? [[[-.66 * s, .34 * s], [-.38 * s, .44 * s]], [[.66 * s, .34 * s], [.38 * s, .44 * s]]]
  : h.arms === 'none' ? [null, null] : _armPose(h, s);

// ============ props ============
function glove(x, y, a, r = 60, finger = false, col = C.white) {   // a glove; finger: a fist with the index finger up (local −y)
  if (!finger) { push2(x, y, a, () => mitten(0, 0, -Math.PI / 2, r, col)); return; }
  push2(x, y, a, () => {
    shp(noodle([-r * .5, -r * .5], [-r * .5, -r * 1.95], 0, r * .5, r * .46), { fill: col, lw: LWF + 2, boil: 0 });
    shp(rrP(-r * .95, -r * .75, r * 1.9, r * 1.6, r * .55), { fill: col, lw: LWF + 2, boil: 0 });
    for (const k of [0, 1]) strokeP([[r * .05 + k * r * .38, -r * .7], [r * .05 + k * r * .38, -r * .3]], LWF * .8, { boil: 0 });
    shp(noodle([-r * .7, r * .2], [r * .25, -r * .05], -r * .1, r * .42, r * .38), { fill: col, lw: LWF + 1, boil: 0 });
  });
}
// the gift box: centre x, top y (lid top), w, h; o.lid: {dy, dx, rot} offset of the lid; o.tag: show the GOOGLE tag; o.open: lid gone
function giftBox(x, top, w, h, o = {}) {
  const lidH = h * .2, by = top + lidH * .8, bh = h - lidH * .8;
  shp(rrP(x - w / 2, by, w, bh, 16), { fill: BOXC, shade: () => { fillP(rectP(x + w * .22, by - 20, w, bh + 40), shade(BOXC), { boil: .3 }); fillP(rectP(x - w * .07, by - 20, w * .14, bh + 40), C.white, { boil: 0 }); strokeP([[x - w * .07, by], [x - w * .07, by + bh]], LWF); strokeP([[x + w * .07, by], [x + w * .07, by + bh]], LWF); } });
  if (o.open) { shp(rrP(x - w / 2 + 18, by + 4, w - 36, 26, 10), { fill: '#3D3942', lw: LWF }); }
  const L = o.lid || {}; if (!o.open || L.dy) push2(x + (L.dx || 0), top + (L.dy || 0) + lidH / 2, L.rot || 0, () => {
    shp(rrP(-w * .54, -lidH / 2, w * 1.08, lidH, 14), { fill: BOXC, shade: () => { fillP(rectP(w * .25, -lidH, w, lidH * 2), shade(BOXC), { boil: .3 }); fillP(rectP(-w * .07, -lidH, w * .14, lidH * 2), C.white, { boil: 0 }); strokeP([[-w * .07, -lidH / 2], [-w * .07, lidH / 2]], LWF); strokeP([[w * .07, -lidH / 2], [w * .07, lidH / 2]], LWF); } });
    for (const sd of [-1, 1]) shp(spl([[0, -lidH * .45], [sd * w * .1, -lidH * 1.35], [sd * w * .24, -lidH * 1.5], [sd * w * .27, -lidH * .95], [sd * w * .12, -lidH * .55]]), { fill: C.white });
    shp(ell(0, -lidH * .5, w * .055, lidH * .3, 20), { fill: C.white });
  });
  if (o.tag) {                                               // the tag hangs from the bow on a string, to the left
    const k = o.tag === true ? 1 : o.tag, tx = x - w * .38, ty = top + h * .02, sw = Math.sin((o.t || 0) * 2.2) * .04;
    strokeP(quadPts([x - w * .03, top - lidH * .2], [x - w * .3, top - lidH * .1], [tx + 70, ty - 50], 12), 6);
    push2(tx, ty, -.16 + sw, () => {
      shp([[-120, -46], [80, -46], [120, 0], [80, 46], [-120, 46]].map(([a, b]) => [a, b]), { fill: C.white, boil: 0 });
      shp(ell(88, 0, 9, 9, 14), { fill: C.paper, lw: 6, boil: 0 });
      text('GOOGLE', -18, 3, { f: 'slam', size: 50, id: 'tag', pass: o.pass });
    }, k);
  }
}
function iconBadge(x, y, r, icon, k) {
  if (k <= 0) return;
  push2(x, y, 0, () => {
    shp(ell(0, 0, r, r, 40), { fill: C.mustard, boil: 0 });
    const q = r / 80;
    if (icon === 'mag') { shp(ell(-8 * q, -8 * q, 30 * q, 30 * q, 30), { fill: C.white, lw: LWF + 2, boil: 0 }); shp(noodle([14 * q, 14 * q], [38 * q, 38 * q], 0, 16 * q, 16 * q), { fill: C.white, lw: LWF, boil: 0 }); }
    if (icon === 'pin') { shp(spl([[0, 44 * q], [-30 * q, 0], [-26 * q, -30 * q], [0, -44 * q], [26 * q, -30 * q], [30 * q, 0]]), { fill: C.white, lw: LWF + 2, boil: 0 }); shp(ell(0, -14 * q, 11 * q, 11 * q, 20), { fill: C.mustard, lw: LWF, boil: 0 }); }
    if (icon === 'mail') { shp(rrP(-40 * q, -28 * q, 80 * q, 56 * q, 6 * q), { fill: C.white, lw: LWF + 2, boil: 0 }); strokeP([[-38 * q, -24 * q], [0, 6 * q], [38 * q, -24 * q]], LWF, { boil: 0 }); }
    if (icon === 'play') { shp(rrP(-42 * q, -30 * q, 84 * q, 60 * q, 16 * q), { fill: C.white, lw: LWF + 2, boil: 0 }); shp([[-10 * q, -16 * q], [18 * q, 0], [-10 * q, 16 * q]], { fill: C.ink, lw: LWF * .6, boil: 0 }); }
  }, k);
}
// a search bar (white pill, magnifier). o.txt: typed text (left-aligned after the icon); o.cursor; o.lines: scribbled fake query
function searchBar(x, y, w, h, o = {}) {
  push2(x, y, o.rot || 0, () => {
    shp(rrP(-w / 2, -h / 2, w, h, h / 2), { fill: C.white, boil: 0 });
    const r = h * .2, mx = -w / 2 + h * .5; shp(ell(mx - r * .2, -r * .2, r, r, 24), { lw: LWF, boil: 0 }); strokeP([[mx + r * .55, r * .55], [mx + r * 1.15, r * 1.15]], LWF + 2, { boil: 0 });
    if (o.lines) { const n = o.lines; strokeP([[-w / 2 + h * 1.05, 0], [-w / 2 + h * 1.05 + n * (w - h * 1.6), 0]], 8, { boil: 0, line: C.mute }); }
  }, o.sc || 1, o.sc || 1);
  if (o.txt !== undefined) {
    const x0 = x - w / 2 + h * 1.0, s = o.txt;
    if (s) text(s, x0, y + 3, { f: 'hand', size: o.size || 56, align: 'left', id: 'typed' });
    if (o.cursor) { const cw = s ? textW(s, 'hand', o.size || 56) : 0; line([x0 + cw + 8, y - h * .26], [x0 + cw + 8, y + h * .26], 6); }
  }
}
// a price tag: centre (x, y), w × h, hole at the top centre; rot; draws its contents via fn (local, centre origin)
function priceTag(x, y, w, h, rot, fn, o = {}) {
  push2(x, y, rot, () => {
    const P = [[-w / 2, -h / 2 + 50], [-w / 2 + 50, -h / 2], [w / 2 - 50, -h / 2], [w / 2, -h / 2 + 50], [w / 2, h / 2], [-w / 2, h / 2]];
    shp(rounded(P, 18), { fill: C.white, boil: 0, shade: o.cut ? () => fillP(rectP(o.cut, -h, w, h * 2), C.paper, { boil: 0 }) : null });
    shp(ell(0, -h / 2 + 40, 16, 16, 18), { fill: C.paper, lw: LWF, boil: 0 });
    if (fn) fn();
  });
}
// the NAH stamp: a rubber stamp comes down, slams at t0 (imprint, coral), lifts away. size = letter height
function nahStamp(x, y, t, t0, size = 200, rot = -.1, o = {}) {
  const tw = textW('NAH', 'slam', size), bw = tw + size * .55, bh = size * 1.15;
  if (t >= t0) {
    const k = slamK(t, t0, o.s0 ?? 1.25);
    push2(x, y, rot, () => { shp(rrP(-bw / 2, -bh / 2, bw, bh, size * .12), { fill: null, lw: Math.max(10, size * .07), line: C.coral, boil: 0 }); }, k);
    text('NAH', x, y + size * .04, { size, col: C.coral, rot, sc: k, id: o.id || 'nah', pass: o.pass || k > 1.001 });
  }
  // the stamp itself: wooden knob + dark rubber block, down for 0.12 s, then up and away
  const down = t < t0 ? ei(seg(t, t0 - .14, t0)) : 1 - eo(seg(t, t0 + .08, t0 + .34));
  if (down > 0 && !o.noTool) {
    const yy = lerp(y - 1500, y - bh * .05, down);
    push2(x, yy, rot, () => {
      shp(rrP(-bw * .55, -bh * .62, bw * 1.1, bh * .34, 14), { fill: '#3D3942', boil: 0 });
      shp(rrP(-bw * .5, -bh * .86, bw, bh * .26, 18), { fill: '#8F887C', boil: 0 });
      shp(rrP(-bw * .09, -bh * 1.8, bw * .18, bh * 1.0, bw * .05), { fill: '#8F887C', boil: 0 });
      shp(ell(0, -bh * 1.9, bw * .2, bh * .2, 30), { fill: '#8F887C', boil: 0 });
    });
  }
}
function monitor(x, y, w, h, fn, o = {}) {                // a chunky old computer monitor (centre of the screen at x, y)
  push2(x, y, o.rot || 0, () => {
    if (o.stand !== false) { shp(rrP(-w * .16, h * .5, w * .32, h * .18, 10), { fill: '#CEC7B8' }); shp(rrP(-w * .3, h * .64, w * .6, h * .08, 10), { fill: '#CEC7B8' }); }
    shp(rrP(-w / 2, -h / 2, w, h * 1.04, w * .06), { fill: '#DCD5C6', shade: () => fillP(rectP(w * .34, -h, w, h * 2), shade('#DCD5C6'), { boil: .3 }) });
    shp(rrP(-w * .4, -h * .38, w * .8, h * .68, w * .05), { fill: o.screen || '#4E4A54' });
    shp(ell(w * .36, h * .43, w * .025, w * .025, 14), { fill: C.mustard, lw: LWF });
    if (fn) fn();
  }, o.sc || 1);
}
function keyboard(x, y, w) { shp(rrP(x - w / 2, y - 55, w, 110, 18), { fill: '#DCD5C6' }); for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) fillP(rrP(x - w / 2 + 24 + i * (w - 48) / 11, y - 38 + r * 26, (w - 48) / 11 - 8, 18, 4), '#B9B2A5', { boil: 0 }); }
function calCard(x, y, w, h, txt, k = 1, o = {}) {        // a calendar card with two rings; k = flip (scale y)
  if (k <= 0) return;
  const fill = o.dark ? '#2B2B31' : C.white, ln = o.dark ? C.paper : C.ink;
  push2(x, y, o.rot || 0, () => {
    shp(rrP(-w / 2, -h / 2, w, h, 22), { fill, line: ln, boil: 0 });
    shp(rectP(-w / 2 + 8, -h / 2 + 6, w - 16, h * .2), { fill: o.dark ? '#3A3A42' : C.tint, lw: 0, boil: 0 });
    for (const sd of [-1, 1]) shp(rrP(sd * w * .28 - 11, -h / 2 - 34, 22, 64, 11), { fill: o.dark ? '#2B2B31' : C.white, line: ln, lw: LWF, boil: 0 });
  }, 1, k);
  text(txt, x, y + h * .12 * k, { f: 'badge', size: o.size || 170, col: ln, sc: 1, id: o.id || 'cal ' + txt, a: k > .5 ? 1 : 0, pass: o.pass });
}
function thoughtCloud(x, y, w, h, tx, ty, k = 1) {
  if (k <= 0) return;
  push2(x, y, 0, () => {
    const P = []; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; P.push([Math.cos(a) * w * .38, Math.sin(a) * h * .3, w * .2 + 18 * (i % 2), h * .3]); }
    cloud(P, C.white);
  }, k);
  const dx = tx - x, dy = ty - y; [[.62, 34], [.78, 24], [.9, 15]].forEach(([u, r]) => shp(ell(x + dx * u, y + dy * u, r * k, r * k, 20), { fill: C.white, lw: LWF }));
}
function scroll(x, y, w, k = 1) {                          // a rolled-up plan (closed scroll)
  push2(x, y, -.12, () => { shp(rrP(-w / 2, -48, w, 96, 48), { fill: C.white }); shp(ell(-w / 2 + 48, 0, 30, 46, 24), { fill: C.tint, lw: LWF }); strokeP([[-w * .15, -48], [-w * .15, 48]], LWF); }, k);
}
function books(x, y, s = 1) {                              // a stack of four textbooks (local centre x, bottom y)
  const B = [[0, 160, '#8F887C'], [8, 150, '#DCD5C6'], [-6, 166, '#B9B2A5'], [4, 140, '#CEC7B8']];
  B.forEach(([dx, w, col], i) => { const yy = y - (i + 1) * 46 * s; shp(rrP(x + (dx - w / 2) * s, yy, w * s, 44 * s, 8 * s), { fill: col, shade: () => fillP(rectP(x + (dx + w * .3) * s, yy - 10, 400, 80 * s), C.white, { boil: 0 }) }); });
}
function heartP(x, y, r, a = 1) { push2(x, y, 0, () => shp(spl([[0, r * .9], [-r * 1.05, -r * .05], [-r * .95, -r * .85], [-r * .35, -r * .95], [0, -r * .45], [r * .35, -r * .95], [r * .95, -r * .85], [r * 1.05, -r * .05]]), { fill: '#F2B4A4', lw: LWF, alpha: a })); }
// the office tower: x0..x0+w, top..bottom; o.line (outline colour), o.fill, o.door, o.sign
function tower(x0, top, w, bottom, o = {}) {
  const ln = o.line || C.ink, fill = o.fill || '#DCD5C6', win = o.win || '#B9B2A5';
  shp(rectP(x0, top, w, bottom - top), { fill, line: ln, shade: () => fillP(rectP(x0 + w * .72, top - 10, w, bottom - top + 20), o.fill ? '#232328' : shade(fill), { boil: .3 }) });
  shp(rectP(x0 - 24, top - 40, w + 48, 44), { fill, line: ln });
  const cols = 4, gw = (w - 80) / cols, gy = o.gridBottom ?? (o.door ? bottom - 880 : bottom - 40);
  for (let y = top + 50; y + 110 < gy; y += 150) for (let i = 0; i < cols; i++) shp(rrP(x0 + 40 + i * gw + 14, y, gw - 28, 100, 8), { fill: win, line: ln, lw: LWF, boil: .4 });
  if (o.door) {
    const dx = x0 + w / 2;
    shp(rectP(dx - 190, bottom - 640, 380, 640), { fill: o.fill ? '#3A3A42' : '#CFD6DE', line: ln });
    strokeP([[dx, bottom - 640], [dx, bottom]], LWF, { line: ln }); for (const sd of [-1, 1]) strokeP([[dx + sd * 30, bottom - 330], [dx + sd * 30, bottom - 250]], LW, { line: ln });
  }
  if (o.sign) { const dx = x0 + w / 2, sy = o.door ? bottom - 800 : top + 140; shp(rrP(dx - 290, sy - 72, 580, 144, 20), { fill: o.fill ? '#2B2B31' : C.white, line: ln, boil: 0 }); }
}
function desk(y0, y1) { shp(rrP(60, y0, 960, 60, 10), { fill: '#A39C8F' }); shp(rectP(90, y0 + 56, 900, y1 - y0 - 56), { fill: '#CEC7B8', shade: () => { fillP(rectP(700, y0, 400, y1), shade('#CEC7B8'), { boil: .3 }); strokeP([[540, y0 + 60], [540, y1]], LWF); for (const sd of [-1, 1]) strokeP([[540 + sd * 120, y0 + 140], [540 + sd * 60, y0 + 140]], LW); } }); }
function chairBack(x, top, w, h, col = '#8F887C') { shp(rrP(x - w / 2, top, w, h, w * .22), { fill: col, shade: () => { fillP(rectP(x + w * .22, top - 10, w, h + 20), shade(col), { boil: .3 }); } }); }
function scissors(x, y, a, s, open) {                      // giant scissors: pivot at (x, y), blades towards local +x
  push2(x, y, a, () => {
    for (const sd of [-1, 1]) push2(0, 0, sd * open, () => {
      shp(spl([[0, -sd * 14], [s * .55, -sd * 30], [s * 1.05, -sd * 6], [s * .5, sd * 14], [0, sd * 12]]), { fill: '#ECE8DF', boil: 0 });
      shp(ell(-s * .32, sd * 34, s * .16, s * .11, 28), { fill: null, lw: 22, line: '#3D3942', boil: 0 });
    });
    shp(ell(0, 0, 12, 12, 14), { fill: C.ink, lw: 0, boil: 0 });
  });
}
function dumpster(x0, top, w, h) { shp(rectP(x0, top, w, h), { fill: '#6F6A62', shade: () => { fillP(rectP(x0 + w * .75, top - 10, w, h + 20), shade('#6F6A62'), { boil: .3 }); for (let i = 1; i < 6; i++) strokeP([[x0 + w * i / 6, top + 30], [x0 + w * i / 6, top + h - 30]], LWF, { line: '#4E4A44' }); } }); shp(rrP(x0 - 30, top - 30, w + 60, 50, 14), { fill: '#7E786E' }); for (const sd of [0, 1]) shp(ell(x0 + 60 + sd * (w - 120), top + h + 18, 34, 34, 20), { fill: '#3D3942' }); }
// an engine block: centre x, top y; o.shiny (the new one), o.mood, o.label
function engine(x, top, o = {}) {
  const w = 440, h = 260, col = o.shiny ? '#ECE8DF' : '#8F887C';
  for (let i = 0; i < 3; i++) shp(rrP(x - w * .36 + i * w * .26, top - 58, w * .2, 70, 14), { fill: col });
  shp(rrP(x - w / 2, top, w, h, 30), { fill: col, shade: () => { fillP(rectP(x + w * .26, top - 20, w, h + 40), shade(col), { boil: .3 }); if (o.shiny) for (const k of [0, 1]) fillP([[x - w * .38 + k * 60, top + 20], [x - w * .3 + k * 60, top + 20], [x - w * .44 + k * 60, top + h - 20], [x - w * .52 + k * 60, top + h - 20]], C.white, { boil: 0 }); } });
  shp(rrP(x - 150, top + 168, 300, 70, 14), { fill: C.white, lw: LWF });
  push2(x, top + 70, 0, () => faceP(84, o.mood || 'angry', o.fx || {}));
  if (o.label) text(o.label, x, top + 205, { f: 'hand', size: 56, id: 'eng ' + o.label, pass: o.pass });
}
function hook(x, y, open = 0, y0 = -40) { strokeP([[x, y0], [x, y - 40]], LW, { boil: 0 }); shp(rrP(x - 34, y - 70, 68, 60, 12), { fill: '#7E786E', boil: 0 }); push2(x, y, open * .8, () => strokeP(arcP(10, 30, 40, 40, -Math.PI * .5, Math.PI * .85, 16), LW + 4, { boil: 0 })); }
const CARS = .95;                                          // George's old car: one size in shots 34 and 35
function car(x, y, s = 1, o = {}) {                       // a boxy old car: centre x, wheel bottom y
  push2(x, y, o.rot || 0, () => {
    const col = o.col || CARC;
    shp(spl([[-200, -210], [-150, -300], [130, -300], [190, -200], [-200, -200]].map(([a, b]) => [a, b])), { fill: col });
    shp(rrP(-160, -284, 140, 80, 12), { fill: '#DCD5C6', lw: LWF }); shp(rrP(0, -284, 130, 80, 12), { fill: '#DCD5C6', lw: LWF });
    shp(rrP(-300, -210, 600, 150, 40), { fill: col, shade: () => { fillP(rectP(120, -260, 300, 260), shade(col), { boil: .3 }); strokeP([[-290, -150], [290, -150]], LWF); } });
    shp(rrP(-300, -110, 70, 40, 12), { fill: '#F2E2B6', lw: LWF }); shp(rrP(240, -110, 60, 36, 12), { fill: '#DCD5C6', lw: LWF });
    for (const sd of [-1, 1]) { shp(ell(sd * 175, -52, 58, 58, 30), { fill: '#3D3942' }); shp(ell(sd * 175, -52, 22, 22, 18), { fill: '#CEC7B8', lw: LWF }); }
  }, s);
}
function cliff(topY, edgeX, o = {}) {                      // a plateau to the left, falling away at edgeX
  shp([[-60, topY], [edgeX - 20, topY], [edgeX + 10, topY + 40], [edgeX - 10, topY + 160], [edgeX + 30, topY + 330], [edgeX + 5, topY + 560], [edgeX + 40, 2100], [-60, 2100]], { fill: '#E7E1D4', shade: () => { fillP([[edgeX - 120, topY + 60], [edgeX + 60, topY], [edgeX + 80, 2200], [edgeX - 60, 2200]], '#D6CFC0', { boil: .3 }); strokeP([[60, topY + 120], [220, topY + 140]], LWF); strokeP([[300, topY + 300], [420, topY + 290]], LWF); } });
}
function keys(x, y, a, s = 1) {                             // a key ring with two keys and a fob with a tiny car
  push2(x, y, a, () => {
    shp(ell(0, 0, 26, 26, 24), { fill: null, lw: LWF + 2, boil: 0 });
    for (const [dx, r] of [[-18, .25], [18, -.2]]) push2(dx * .6, 24, r, () => { shp([[-12, 0], [12, 0], [10, 90], [24, 100], [6, 112], [10, 128], [-10, 130], [-12, 0]], { fill: '#ECE8DF', lw: LWF, boil: 0 }); });
    push2(-50, 40, .2, () => { shp(rrP(-34, 0, 68, 96, 20), { fill: '#3D3942', lw: LWF, boil: 0 }); push2(0, 54, 0, () => car(0, 0, .09, { col: C.white }), 1); });
  }, s);
}
function rainCloud(x, y, t, s = 1) {
  cloud([[x - 100 * s, y, 80 * s, 60 * s], [x, y - 30 * s, 100 * s, 72 * s], [x + 100 * s, y, 80 * s, 60 * s], [x, y + 20 * s, 130 * s, 50 * s]], '#A29C90');
  for (let i = 0; i < 9; i++) { const ph = (t * 1.8 + hash(i * 3.7)) % 1, xx = x + (i - 4) * 28 * s, yy = y + 70 * s + ph * 260 * s; line([xx, yy], [xx - 6, yy + 34 * s], 6, '#CFD6DE'); }
}
function spotV(t, x = CX) {                                // black ground, a spotlight cone from the top onto a pool at FY
  bg(C.black); const cone = [[x - 120, -20], [x + 120, -20], [x + 380, FY + 40], [x - 380, FY + 40]];
  g.save(); g.beginPath(); cone.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.ellipse(x, FY + 30, 380, 90, 0, 0, Math.PI); g.closePath(); g.clip(); paper(); g.restore();
}

// ============ SHOTS ============
// 1 / 44  the Host's sly grin, pushing the gift box up into frame (the loop: shot 44's last frame = shot 1's first frame)
const B0 = 1230, B1 = 1110;                              // box top on frame 1, and where it settles
const LASTF = (Math.round(DUR * FPS) - 1) / FPS;          // time of the last frame (63.667 s): it draws frame 0
function giftShot(t, top, o = {}) {
  bg(); hostFace(t, { s: 880, cy: 650, ex: 'sly', arms: 'box', blink: 0 });
  giftBox(CX, top, 640, 480, { tag: true, t: o.tt ?? t, pass: o.pass });
  for (const sd of [-1, 1]) glove(CX + sd * 300, top + 300, sd * .5, 66);
}
function s1(t, t0) { const top = t < .02 ? B0 : lerp(B0, B1, backO(seg(t, 0, .5), 1.6)); giftShot(t, top); }
function s44(t, t0) {
  TB.k = ((Math.floor((t - LASTF) * 12 + 1e-6) % 3) + 3) % 3;      // the boil phase of frame 0, so the last frame is frame 0
  const u = seg(t, t0, LASTF), top = lerp(2000, B0, 1 - (1 - u) ** 1.6);
  giftShot(t, top, { tt: t - LASTF, pass: t < LASTF - .5 / FPS });
}
// 2  the lid pops off; four icons burst up in an arc; ALL OF IT
function s2(t, t0) {
  bg(); const tl = 1.80, ti = 2.12, top = 1060, u = seg(t, tl, tl + .4);
  giftBox(CX, top, 760, 560, { open: t >= tl, lid: t >= tl ? { dy: -1600 * eo(u), rot: .35 * eo(u) } : null });
  for (const sd of [-1, 1]) glove(CX + sd * 360, top + 360, sd * .5, 74);
  [['mag', 200, 800], ['pin', 400, 650], ['mail', 680, 650], ['play', 880, 800]].forEach(([ic, x, y], i) => {
    const a = ti + i * .07, k = seg(t, a, a + .3); if (t < a) return;
    const xx = lerp(CX, x, eo(k)), yy = lerp(top + 40, y, eo(k)) - Math.sin(Math.PI * k) * 90;
    iconBadge(xx, yy, 92, ic, backO(seg(t, a, a + .22)));
  });
  popText('ALL OF IT', TX, 330, t, 1.86, { size: 130 });
}
// 3  a tower of search bars stacks from the bottom to the top
function s3(t, t0) {
  bg(); const n = 11;                                        // the stack stops under the title (clear paper behind EVERY SEARCH)
  for (let k = 0; k < n; k++) {
    const a = 2.68 + k * .06, y = 1840 - k * 126; if (t < a) continue;
    const u = seg(t, a, a + .1), yy = lerp(y - 700, y, ei(u)), sq = bell(t, a + .1, a + .2) * .12;
    searchBar(CX + (hash(k * 2.3) - .5) * 90, yy, 780, 104, { rot: (hash(k * 5.1) - .5) * .06, lines: .25 + .6 * hash(k * 1.7), sc: 1 + sq });
  }
  title('EVERY SEARCH', 330, t, 2.98, { outline: 26, size: 120 });
}
// 4  one search bar; "how long do I boil an egg" types in on the words; an egg sweats in a pot
const TYPE = [['how ', 4.08], ['long ', 4.27], ['do ', 4.46], ['I ', 4.58], ['boil ', 4.70], ['an ', 4.96], ['egg', 5.08]];
function typed(t) { let s = ''; for (const [w, a] of TYPE) { if (t < a) break; const n = Math.ceil(clamp((t - a) / .16) * w.length); s += w.slice(0, n); if (n < w.length) break; } return s; }
function s4(t, t0) {
  bg(); searchBar(CX, 700, 980, 160, { txt: typed(t), size: 64, cursor: fr(t) % 16 < 9 || t < 5.2 });
  const k = inK(t, 4.45, .3); if (k <= 0) return;
  push2(CX, 1180, 0, () => {
    const eggY = -150 + Math.sin(t * 9) * 6;
    shp(ell(0, eggY, 92, 118, 40), { fill: C.white, shade: () => fillP(ell(40, eggY + 30, 70, 100, 30), '#EFE9DC', { boil: 0 }) });
    push2(0, eggY + 10, 0, () => faceP(70, 'nervous', { look: [0, -.4] }));
    for (const sd of [-1, 1]) sweatP(sd * 100, eggY - 60 + Math.sin(t * 6 + sd) * 8, .7);
    shp(rrP(-260, -40, 520, 240, 40), { fill: '#8F887C', shade: () => fillP(rectP(120, -80, 300, 400), shade('#8F887C'), { boil: .3 }) });
    shp(rrP(-290, -64, 580, 50, 24), { fill: '#A39C8F' });
    for (const sd of [-1, 1]) shp(rrP(sd * 290 - (sd > 0 ? 0 : 90), -40, 90, 34, 16), { fill: '#6F6A62' });
    for (let i = 0; i < 4; i++) { const ph = (t * 1.6 + i * .27) % 1; if (ph < .7) shp(ell(-120 + i * 80, -70 - ph * 160, 12 + 8 * ph, 12 + 8 * ph, 14), { fill: C.white, lw: LWF }); }
  }, k * 1.25);
}
// 5  a giant price tag swings in on a string; UNDER; $1,000,000 (coral)
function s5(t, t0) {
  bg(); const u = t - t0, th = 1.05 * Math.exp(-u * 2.6) * Math.cos(u * 6.2), px = CX, py = -140, L = 820;
  const hx = px + Math.sin(th) * L, hy = py + Math.cos(th) * L;
  strokeP([[px, py], [hx, hy]], 7, { boil: 0 });
  priceTag(hx, hy + 190, 860, 330, -th * .6, () => {
    writeOn('$1,000,000', 0, 30, t, 6.40, { size: 128, col: C.coral, id: 'price', d: .55, pass: Math.abs(th) > .04 });
  });
  title('UNDER', 420, t, 5.70, { size: 120, outline: 22 });
}
// 6  the Host's dead stare, held through the pause
function s6(t, t0) { bg(); const z = 1 + .04 * ss(seg(t, t0, 8.45)); cam({ s: z, cy: 800 }, () => hostFace(t, { ex: 'dead', blink: t > 7.9 ? 0 : blinkAt(t) })); }
// 7  nah: one finger flicks the box away; the NAH stamp
function s7(t, t0) {
  bg(); const tf = 8.53, fl = seg(t, tf, tf + .45), x = 330, y = 1300, s = 430;
  const jab = bell(t, tf - .06, tf + .1) * 26;              // the finger jabs forward on the flick
  host({ x: x + jab, y, s, ex: 'flat', arms: 'point', blink: 0, pips: 'hair' });
  const bx = 895 + 640 * fl, by = 925 - 220 * eo(fl);   // the box sits at the fingertip, then spins away off the right edge
  if (fl < 1) push2(bx, by, 3.2 * ei(fl), () => giftBox(0, -105, 260, 210, { tag: false }));
  if (t > tf && t < tf + .4) for (const [dx, dy] of [[-40, -70], [-70, 0], [-40, 70]]) line([bx - 150 + dx * .4, by + dy * .4], [bx - 150 + dx, by + dy], 9);
  nahStamp(TX, 320, t, 8.60, 170);
}
// 8  black, spotlight: George pops up, arms crossed, the "nah" face; ONE GUY
function george(x, y, s, o = {}) { return actor('george', { x, y, s, ex: 'nah', blazer: BLAZER, long: BLAZER, ...o }); }
function s8(t, t0) {
  spotV(t); const k = inK(t, 9.14, .28);
  george(CX, FY + (1 - k) * 900, 1.22, { armL: 'cross', armR: 'cross', bob: bob(t) });
  title('ONE GUY', 300, t, 9.58, { col: C.paper, outline: 14, oc: C.black, size: 124 });
}
ARM.cross = { h: [.68, .42], bend: 46, front: 1 };
// 9  Twice: zoom punch on George; x2 (coral)
function s9(t, t0) {
  const sh = shake(t, [10.39], 8);
  cam({ s: punch(t, 10.39, .14), cx: CX, cy: 640, dx: sh[0], dy: sh[1] }, () => { spotV(t); george(CX, FY, 1.22, { armL: 'cross', armR: 'cross' }); });
  slamText('x2', 800, 470, t, 10.40, { size: 190, col: C.coral, s0: 1.3 });
}
// 10  1999: an old computer pops in; the calendar card flips
function s10(t, t0) {
  bg(); const k = inK(t, 11.02, .28), kk = inK(t, 11.1, .28);
  if (k > 0) monitor(CX, 820, 620, 460, () => { if (fr(t) % 20 < 12) fillP(rectP(-200, -120, 34, 50), '#E3EEF2', { boil: 0 }); }, { sc: k });
  if (kk > 0) push2(CX, 1215, 0, () => keyboard(0, 0, 760), kk);
  const f = seg(t, 11.12, 11.32); calCard(CX, 400, 420, 260, '1999', f < 1 ? Math.abs(Math.cos(Math.PI * f * 1.5)) * (f > 0 ? 1 : 0) : 1, { id: 'cal1999' });
}
// the two students
function larry(x, y, s, o = {}) { return actor('larry', { x, y, s, ex: 'happy', hood: true, long: HOODL, pack: PACKL, ...o }); }
function sergey(x, y, s, o = {}) { return actor('sergey', { x, y, s, ex: 'happy', hood: true, long: HOODS, pack: PACKS, ...o }); }
// 11  Larry and Sergey pop up with backpacks; labels on their names
function s11(t, t0) {
  bg(); const a = inK(t, 12.06, .28), b = inK(t, 12.18, .28);
  if (a > 0) larry(290, FY + (1 - a) * 1000, 1.2, { ex: 'joy', armR: 'wave', bob: bob(t) });
  if (b > 0) sergey(790, FY + (1 - b) * 1000, 1.2, { ex: 'happy', armL: 'wave', bob: bob(t, 2) });
  label('STANFORD STUDENTS', TX, 255, t, 12.95, { size: 60 });
  label('LARRY', 200, 345, t, 13.40, { size: 68 });
  label('SERGEY', 860, 345, t, 13.85, { size: 68 });
}
// 12  they hold up a monitor; "Google" writes in its search box; sparkles
function s12(t, t0) {
  bg();
  monitor(CX, 410, 600, 400, () => {
    fillP(rrP(-230, -140, 460, 250, 18), '#ECE8DF', { boil: 0 });
    shp(rrP(-200, -20, 400, 84, 42), { fill: C.white, lw: LWF, boil: 0 });
    writeOn('Google', 0, -80, t, 15.62, { size: 90, d: .5, id: 'google' });
  }, { stand: false, screen: '#ECE8DF' });
  const bk = a => ({ ...a, front: 0 });
  larry(250, FY, 1.0, { ex: 'joy', armL: bk(reachTo('larry', 250, FY, 1, -1, [255, 590], -20)), armR: bk(reachTo('larry', 250, FY, 1, 1, [330, 620], 20)) });
  sergey(820, FY, 1.0, { ex: 'joy', armL: bk(reachTo('sergey', 820, FY, 1, -1, [750, 620], -20)), armR: bk(reachTo('sergey', 820, FY, 1, 1, [825, 590], 20)) });
  for (const [x, y, r, d] of [[180, 260, 44, 0], [900, 300, 38, .08], [140, 560, 30, .16], [930, 620, 28, .24]]) sparklePop(t, 15.6 + d, x, y, r, .9);
}
// 13  one thought bubble: a rolled plan, MASTER PLAN; Sergey taps his temple
function s13(t, t0) {
  bg(); const k = inK(t, 16.05, .3);
  larry(290, FY, 1.0, { ex: 'happy', fx: { look: [.6, -.5] }, bob: bob(t) });
  const tap = Math.sin(t * 16) > 0 ? 0 : 8;
  sergey(790, FY, 1.0, { ex: 'smug', fx: { look: [-.5, -.5] }, armR: { h: [.16, -.9 + tap / 260], bend: -60, front: 1 }, bob: bob(t, 2) });
  thoughtCloud(CX, 360, 860, 330, 760, 560, k);
  if (k > .2) { scroll(CX, 350, 520, k); label('MASTER PLAN', CX - 10, 352, t, 16.55, { f: 'slam', size: 62, rot: -.12 }); }
}
// 14  the plan unrolls downwards: 1. SELL IT · 2. HOMEWORK ♥; the two cheer below it
function s14(t, t0) {
  bg(); const u = eo(seg(t, t0, t0 + .4)), bot = lerp(300, 780, u);
  shp(rectP(130, 250, 820, bot - 250), { fill: C.white, boil: .3, shade: () => { for (let y = 300; y < bot; y += 70) strokeP([[130, y], [950, y]], 3, { boil: 0, line: '#E7E1D4' }); } });
  shp(rrP(100, 222, 880, 56, 28), { fill: C.tint });
  shp(rrP(100, bot - 30, 880, 66, 33), { fill: C.tint });
  g.save(); g.beginPath(); g.rect(0, 0, W, bot - 32); g.clip();
  writeOn('1. SELL IT', TX, 405, t, 17.22, { f: 'slam', size: 104 });
  writeOn('2. HOMEWORK', TX, 570, t, 18.22, { f: 'slam', size: fitSize('2. HOMEWORK', 'slam', 96, 720), d: .6 });
  g.restore();
  const hk = inK(t, 18.25, .3); if (hk > 0) push2(TX, 690, 0, () => heartP(0, 0, 52), hk);
  const look = { look: [0, -1] };
  larry(250, FY, .66, { ex: 'joy', fx: look, armR: 'wave', bob: bob(t) }); sergey(830, FY, .66, { ex: 'joy', fx: look, armL: 'wave', bob: bob(t, 2) });
}
// 15  the Host: flat, half-lidded
function s15(t, t0) { bg(); hostFace(t, { ex: 'flat', blink: 0 }); }
// 16  they hug stacks of textbooks, hearts float up; zoom punch on "homework"; THEY CHOSE HOMEWORK
function s16(t, t0) {
  bg();
  cam({ s: punch(t, 20.25, .1), cy: 900 }, () => {
    for (let i = 0; i < 6; i++) { const ph = (t * .5 + i / 6) % 1, x = [230, 400, 690, 860, 320, 760][i] + Math.sin(t * 3 + i) * 20; heartP(x, 900 - ph * 380, 34 + 10 * (i % 2), clamp(Math.sin(Math.PI * ph) * 1.5)); }
    const held = G => books(0, G.neckY + G.c.th * 1.02, 1.35);
    larry(290, FY, 1.0, { ex: 'content', armL: 'hug', armR: 'hug', held, bob: bob(t) });
    sergey(790, FY, 1.0, { ex: 'content', armL: 'hug', armR: 'hug', held, bob: bob(t, 2) });
  });
  title('THEY CHOSE', 290, t, 19.98, { size: 108 }); title('HOMEWORK', 420, t, 20.28, { size: 120 });
}
// 17  whip-pan: the EXCITE tower; the two walk in at the bottom
function s17(t, t0) {
  bg(); const u = eo(seg(t, t0, t0 + .2)), ox = 1100 * (1 - u);
  cam({ x: -ox }, () => {
    tower(120, -100, 840, FY, { door: true, sign: true });
    writeOn('EXCITE', CX, FY - 800, t, 21.70, { f: 'slam', size: 120, d: .45, pass: u < 1 });
    const w = seg(t, t0 + .1, 22.3), y = lerp(FY, FY - 40, w);
    larry(420, y, lerp(1.0, .9, w), { back: true, legL: [0, -Math.max(0, Math.sin(t * 12)) * 26], legR: [0, -Math.max(0, -Math.sin(t * 12)) * 26] });
    sergey(670, y, lerp(1.04, .94, w), { back: true, legL: [0, -Math.max(0, -Math.sin(t * 12)) * 26], legR: [0, -Math.max(0, Math.sin(t * 12)) * 26] });
  });
  if (u < 1) speedH(300, 1500, t);
}
// 18  fast tilt up the tower to a #2 rosette on the roof; starburst
function s18(t, t0) {
  bg(); const u = eio(seg(t, t0, 22.56)), dy = 1700 * u;
  cam({ y: -dy }, () => { tower(120, -760, 840, FY, { door: true, sign: true }); text('EXCITE', CX, FY - 800, { size: 120, id: 'excite18', pass: true }); strokeP([[CX, -800], [CX, -1080]], LW); });
  if (u > 0 && u < 1) speedV(100, 980, t);
  const tb = 22.59, k = slamK(t, tb, 1.4);
  if (k > 0) { push2(CX, 560, (t - tb) * .4, () => starburst(0, 0, 230, 290, 16, C.tint, 11), backO(seg(t, tb, tb + .3))); badge(CX, 560, 150, '#2', k, { rosette: true, fs: .9, id: 'rank2' }); }
  for (const [x, y, r, d] of [[260, 330, 40, 0], [820, 340, 34, .1], [850, 760, 30, .2], [230, 780, 26, .3]]) sparklePop(t, tb + .15 + d, x, y, r, 1.2);
}
// 19  inside: the desk from the front; the two students slide the giant price tag across it; $1,000,000 re-writes
function s19(t, t0) {
  bg(); chairBack(CX, 420, 520, 560);                         // the CEO's chair, still empty (George comes in shot 20)
  desk(860, 1250);
  // the two students (back view, in front of the desk) slide the giant price tag across it in two pushes
  const p1 = eo(seg(t, 24.27, 24.8)), p2 = eo(seg(t, 25.15, 25.6)), sc = 1.22 - .12 * p1 - .1 * p2, ty = 860 - 100 * sc - 40 * p1 - 30 * p2;
  push2(CX, ty, -.03 * (1 - p2), () => priceTag(0, 0, 470, 210, 0, () => writeOn('$1,000,000', 0, 14, t, 26.42, { size: 60, col: C.coral, id: 'price19', d: .4 })), sc);
  const eL = [CX - 222 * sc, ty + 78 * sc], eR = [CX + 222 * sc, ty + 78 * sc], lean = 4 * Math.sin(t * 7);
  const bk = a => ({ ...a, front: 0 });
  larry(165, FY, 1.05, { back: true, long: HOODL, armR: bk(reachTo('larry', 165, FY, 1.05, 1, eL, 30)), bob: lean });
  sergey(915, FY, 1.05, { back: true, long: HOODS, armL: bk(reachTo('sergey', 915, FY, 1.05, -1, eR, -30)), bob: -lean });
}
// 20  George behind the desk in a big chair, fingers steepled; GEORGE BELL, CEO   (the style frame)
function georgeDesk(t, o = {}) {
  chairBack(CX, 380, 680, 760);
  const s = 1.72, y = 1640, x = CX;
  george(x, y, s, { ex: o.ex || 'nah', fx: o.fx, armL: reachTo('george', x, y, s, -1, [x - 20, 930], 40), armR: reachTo('george', x, y, s, 1, [x + 20, 930], -40), bob: bob(t) });
  desk(1060, 1800);
  monitor(215, 920, 280, 190, () => fillP(rrP(-100, -38, 200, 40, 20), C.white, { boil: 0 }), { screen: '#ECE8DF' });
}
function s20(t, t0) {
  bg(); georgeDesk(t);
  priceTag(800, 990, 330, 140, .05, () => text('$1,000,000', 0, 20, { size: 46, col: C.coral, id: 'price20' }));
  label('GEORGE BELL, CEO', TX, 310, t, 28.45, { size: 72, d: .55 });
}
// 21  close-up: George's eyes slowly narrow to the "nah" face
function s21(t, t0) {
  bg(); chairBack(CX, 300, 900, 1500);
  const lid = .55 * ss(seg(t, 28.85, 29.45));
  george(CX, 760 + 614 * 3.5, 3.5, { ex: 'nah', fx: { lid, eyes: 'half', look: [0, .1], brow: { raise: lerp(.1, -.35, lid / .55) } } });
}
// 22  nah: the stamp slams on the price tag; the Host in the corner rolls and lands on ONE
function cornerRoll(t, tr) {
  const t1 = tr + .32, ts = t1 + .1, H = { x: HX, y: HY, s: HS, pips: 1 };
  if (t < t1) { hostRoll(H, t, tr, t1, -260, HX, 60); return; }
  const sg = t > ts, u = seg(t, ts, ts + .7);              // lands on ONE (one big pip on top), then a long sigh with a breath puff
  hostAt(t, { ...H, pipS: 2.4, ex: sg ? 'sigh' : 'neutral', arms: sg ? 'shrug' : 'rest', blink: 0, look: sg ? [0, .3] : [.3, .2],
    squash: bell(t, t1, t1 + .14) * .5 + (sg ? .14 * Math.sin(Math.PI * u) : 0), mouth: sg ? { type: 'o', o: .35 } : { type: 'flat' } });
  if (sg && u < 1) { const k = Math.sin(Math.PI * u); cloud([[HX + 150 + 30 * u, HY - 175 - 40 * u, 26 * k, 20 * k], [HX + 150 + 50 * u, HY - 205 - 60 * u, 18 * k, 14 * k]], C.white); }
}
function s22(t, t0) {
  bg();
  priceTag(CX, 760, 860, 560, -.03, () => { text('$1,000,000', 0, -90, { size: 120, col: C.coral, id: 'price22' }); });
  nahStamp(TX, 900, t, 29.62, 170, -.12);
  cornerRoll(t, 29.56);
}
// 23  the investor snips the tag with giant scissors; $750,000; -25%; INVESTOR
function s23(t, t0) {
  bg(); const k = inK(t, 30.1, .28), ts = 31.40, cut = t >= ts;
  const fall = seg(t, ts, ts + .7);
  priceTag(CX, 430, 820, 260, 0, () => {
    text('$1,000,000', -95, -30, { size: 78, col: t > 31.75 ? C.mute : C.coral, id: 'p1m' });
    if (t > 31.75) strokeP([[-330, -26], [lerp(-330, 140, eio(seg(t, 31.75, 31.9))), -34]], 12, { boil: 0 });
    writeOn('$750,000', -95, 72, t, 32.92, { size: 96, col: C.coral, id: 'p750', d: .8 });
  }, { cut: cut ? 220 : null });
  if (cut && fall < 1) push2(CX + 315 + fall * 60, 430 + 700 * ei(fall), fall * 1.6, () => shp(rounded([[-95, -130], [45, -130], [95, -80], [95, 130], [-95, 130]], 18), { fill: C.white, boil: 0 }));
  const inv = k > 0 ? actor('investor', { x: 560, y: FY + (1 - k) * 800, s: 1.0, ex: 'happy', acc: 'glasses', tie: '#6F6A62', blazer: SUIT, long: SUIT, armR: reachTo('investor', 560, FY, 1, 1, [745, 640], -40), bob: bob(t) }) : null;
  if (k > 0) { const op = cut ? (t < ts + .15 ? 0 : .35 * ss(seg(t, ts + .3, ts + .6))) : .38 * (.5 + .5 * Math.cos(t * 9)); scissors(770, 610 + (1 - k) * 800, -.75, 230, op); }
  label('INVESTOR', 220, 760, t, 30.55, { size: 64 });
  popText('-25%', 800, 720, t, ts + .05, { size: 84 });
}
// 24  the Host winces
function s24(t, t0) { bg(); hostFace(t, { ex: 'wince', sweat: backO(seg(t, t0 + .15, t0 + .4)) }); }
// 25  hard cut: the yard sale. A folding table, the box GOOGLE $750K, the students in lawn chairs, waving
function lawnChair(x, top) { shp(rrP(x - 130, top, 260, 380, 30), { fill: C.white, shade: () => { for (let i = 0; i < 6; i++) fillP(rectP(x - 130, top + 20 + i * 64, 260, 30), '#DCD5C6', { boil: 0 }); } }); }
function saleBox(x, top, w, h, o = {}) {
  shp([[x - w / 2, top], [x - w * .62, top - h * .22], [x - w * .1, top - h * .16], [x, top]], { fill: '#CEC7B8' });
  shp([[x + w / 2, top], [x + w * .62, top - h * .22], [x + w * .1, top - h * .16], [x, top]], { fill: '#B9B2A5' });
  shp(rectP(x - w / 2, top, w, h), { fill: '#DCD5C6', shade: () => { fillP(rectP(x + w * .3, top - 10, w, h + 20), shade('#DCD5C6'), { boil: .3 }); fillP(rectP(x - w * .08, top - 10, w * .16, h * .3), '#ECE8DF', { boil: 0 }); } });
  if (o.txt !== false) { text('GOOGLE', x, top + h * (o.y1 || .38), { size: o.s1 || 60, id: 'box google', pass: o.pass }); text('$750K', x, top + h * (o.y2 || .72), { size: o.s2 || 72, col: C.coral, id: 'box 750', pass: o.pass }); }
}
function saleTable(x0, x1, top) { shp(rrP(x0, top, x1 - x0, 300, 12), { fill: C.white, shade: () => { for (let i = 0; i < 8; i++) fillP(rectP(x0 + 20 + i * (x1 - x0) / 8, top, (x1 - x0) / 16, 300), '#ECE8DF', { boil: 0 }); } }); }
function s25(t, t0) {
  bg();
  strokeP([[CX, 400], [CX, 760]], 22);
  shp(rrP(170, 250, 700, 170, 16), { fill: C.white, boil: 0 }); text('YARD SALE', TX, 340, { size: 110, id: 'yard' });
  lawnChair(260, 620); lawnChair(830, 620);
  const wv = Math.sin(t * 14) * .25;
  larry(260, 1300, .9, { ex: 'joy', armR: { h: [.5 + wv, -.85], bend: -30 } });
  sergey(820, 1300, .92, { ex: 'joy', armL: { h: [-.5 - wv, -.85], bend: 30 } });
  saleTable(90, 990, 1000);
  saleBox(CX, 760, 330, 240);
}
// 26  George walks past the table, glances at the box without stopping
function s26(t, t0) {
  bg(); const w = seg(t, t0, 37.05), x = lerp(-60, 1200, w), sw = Math.sin(t * 11);
  saleTable(70, 560, 960); saleBox(300, 760, 260, 200, { s1: 48, s2: 56, y1: .36, y2: .74 });
  const glance = x > 420 && x < 840;
  george(x, FY, 1.25, { ex: glance ? 'nah' : 'neutral', fx: { look: glance ? [-1, -.2] : [1, 0], lid: glance ? .45 : 0 }, legL: [sw * 40, -Math.max(0, sw) * 30], legR: [-sw * 40, -Math.max(0, -sw) * 30], armL: { h: [-.18 - sw * .25, .96], bend: -8 }, armR: { h: [.18 - sw * .25, .96], bend: 8 }, bob: Math.abs(sw) * -8 });
}
// 27  nah again: the stamp slams on the box; the Host rolls in the corner, lands on ONE again
function s27(t, t0) { bg(); saleBox(CX, 620, 640, 520, { s1: 100, s2: 110, y1: .22, y2: .46 }); nahStamp(CX, 1010, t, 37.09, 140, .08); cornerRoll(t, 37.07); }
// 28  the Host: a long sigh; NAH x2
function s28(t, t0) {
  bg(); hostFace(t, { cy: 1010, ex: 'sigh', ang: .22, brow: -.3, blink: 0, mouth: { type: 'o', o: .45 } });
  slamText('NAH x2', TX, 340, t, 37.74, { size: 124, col: C.coral, outline: 22, oc: C.paper, s0: 1.2 });
}
// 29  curious: one giant eyebrow shoots up; WHY?
function s29(t, t0) { bg(); const k = backO(seg(t, 38.34, 38.5), 3); hostFace(t, { cy: 1010, look: [.3, -.2], browR: 1.6 * k, bigR: .5 * k, browL: -.2, angL: .2, mouth: { type: 'o', o: .5 } }); popText('WHY?', TX, 340, t, 38.36, { size: 130, outline: 22, oc: C.paper }); }
// 30  Larry: one finger up, very serious; a mustard badge "1"; 1 CONDITION
function s30(t, t0) {
  bg(); const x = 430, s = 1.2;
  const P = larry(x, FY, s, { ex: 'serious', armR: { h: [-.6, -.42], bend: 25 }, bob: bob(t) });
  const [hx, hy] = P.hand(1); glove(hx + 6, hy - 4, .05, 52, true, SKIN);
  badge(845, 520, 88, '1', inK(t, 39.15, .28), { id: 'badge1' });
  title('1 CONDITION', 290, t, 39.75, { size: 104 });
}
ARM.up = { h: [-.12, -1], bend: 10 };
// 31  the grumpy EXCITE engine hangs from a crane hook, drops into a dumpster; THROW IT OUT (the boom stays under the title)
function crane(xEnd) {                                      // a crane boom reaching in from the left, under the title
  shp(rectP(-80, 396, xEnd + 140, 68), { fill: C.mustard, boil: 0, shade: () => { for (let x = -60; x < xEnd + 40; x += 68) strokeP([[x, 404], [x + 34, 456], [x + 68, 404]], LWF * .8, { boil: 0 }); } });
}
function s31(t, t0) {
  bg(); const tr = 40.66, f = seg(t, tr, tr + .3), top = 600 + 360 * ei(f) + Math.sin(t * 3) * 6 * (1 - f);
  const sh = shake(t, [tr + .3], 10);
  cam({ dx: sh[0], dy: sh[1] }, () => {
    crane(CX);
    hook(CX, t < tr ? top - 70 : 600 - 70 + 40 * eo(seg(t, tr, tr + .3)), t < tr ? 0 : 1, 464);
    engine(CX, top, { mood: 'angry', label: 'EXCITE', pass: t > tr });
    dumpster(170, 880, 740, 380);
    if (t > tr + .3) { const d = seg(t, tr + .3, tr + 1.0), k = backO(seg(t, tr + .3, tr + .45), 1.6) * (1 - ss(seg(d, .6, 1))); if (k > .02) cloud([[CX - 260 - 120 * d, 850 - 40 * d, 90 * k, 60 * k], [CX - 90, 820 - 70 * d, 110 * k, 80 * k], [CX + 90, 825 - 60 * d, 100 * k, 74 * k], [CX + 260 + 120 * d, 850 - 40 * d, 90 * k, 60 * k]]); }
  });
  title('THROW IT OUT', 290, t, 40.64, { size: 104, outline: 22 });   // complete on "throws" (40.64)
}
// 32  the shiny GOOGLE engine lowers into the empty spot; sparkles
function s32(t, t0) {
  bg(); const u = eo(seg(t, t0, 42.85)), top = lerp(540, 800, u), seat = t > 42.85;
  shp(rrP(200, 1080, 680, 90, 20), { fill: '#8F887C' }); for (const sd of [-1, 1]) shp(rrP(CX + sd * 290 - 30, 940, 60, 160, 18), { fill: '#A39C8F' });
  for (let i = 0; i < 4; i++) shp(ell(260 + i * 186, 1125, 14, 14, 14), { fill: '#3D3942', lw: LWF });
  crane(CX); hook(CX, top - 70, seat ? .6 : 0, 464);
  engine(CX, top + (seat ? bell(t, 42.85, 42.97) * 10 : 0), { shiny: true, mood: 'joy', label: 'GOOGLE', pass: u < 1 });
  for (const [x, y, r, d] of [[220, 760, 44, 0], [880, 720, 38, .08], [180, 1020, 30, .16], [900, 1000, 30, .24], [CX, 300, 34, .3]]) sparklePop(t, 42.9 + d, x, y, r, .8);
}
// 33  the cliff: Larry dangles the keys of a new car in front of George
function s33(t, t0) {
  bg(); cliff(1150, 880);
  const lx = 250, gx = 690, kx = 470, ky = 700 + Math.sin(t * 5) * 8;
  larry(lx, 1150, .95, { ex: 'smug', fx: { look: [1, 0] }, armR: reachTo('larry', lx, 1150, .95, 1, [kx - 10, ky - 30], -30), bob: bob(t) });
  george(gx, 1150, 1.0, { ex: 'neutral', fx: { look: [-1, .3] }, bob: bob(t, 2) });
  keys(kx, ky, Math.sin(t * 5) * .3, 1.0);
  sparklePop(t, 44.48, kx - 40, ky + 90, 34, .8);
}
// 34  George's old car at the edge, George beside it; Larry points down the cliff; OFF A CLIFF; George's jaw drops
function s34(t, t0) {
  bg(); cliff(1150, 900); const teeter = Math.sin(t * 7) * .02, drop = t > 45.99;
  car(690, 1150, CARS, { rot: teeter });
  george(175, 1150, .95, { ex: drop ? 'shocked' : 'neutral', fx: drop ? { mouth: { type: 'D', o: 1.6, w: 1.1 }, look: [1, .2] } : { look: [1, .1] }, armL: drop ? { h: [-.62, .42], bend: -30 } : 'hang', armR: drop ? { h: [-.62, .42], bend: -30 } : 'hang', sq: drop ? -.08 * bell(t, 45.99, 46.25) : 0, bob: bob(t) });
  larry(415, 1150, .9, { ex: drop ? 'serious' : 'smug', fx: { look: [1, .3] }, armR: t > 45.9 ? reachTo('larry', 415, 1150, .9, 1, [640, 820], 0) : 'hang', bob: bob(t, 2) });
  if (drop) arrow([930, 1080], [1010, 1250], [950, 1450], seg(t, 45.99, 46.2), 12);
  title('OFF A CLIFF', 300, t, 46.02, { size: 112 });
}
// 35  George hugs his old car on the cliff top, smug, polishing it with his sleeve
function s35(t, t0) {
  bg(); cliff(1260, 1000);
  const x = 600, y = 1260, s = 1.1, cy = 1260 - 300 * CARS;   // the same car, at the same size as shot 34
  george(x, y, s, { ex: 'content' });
  car(CX, 1260, CARS);
  const rub = Math.sin(t * 10) * 60, sL = shoulderW('george', x, y, s, -1), sR = shoulderW('george', x, y, s, 1);
  shp(noodle(sL, [330, cy + 30], -30, 44, 40), { fill: BLAZER }); mitten(330, cy + 30, 2.6, 32);
  shp(noodle(sR, [700 + rub, cy + 50], 30, 44, 40), { fill: BLAZER }); mitten(700 + rub, cy + 50, .2, 32);
  if (Math.abs(rub) > 50) sparklePop(t, t - .01, 760, cy + 20, 22, .2);
  for (const [px, py, r, d] of [[200, 760, 36, 0], [930, 820, 30, .1]]) sparklePop(t, 47.9 + d, px, py, r, .9);
}
// 36  the Host's side-eye; the cream behind darkens to black
function s36(t, t0) {
  bg(); const d = ss(seg(t, 48.6, 49.2)); if (d > 0) { g.save(); g.globalAlpha = d; g.fillStyle = C.black; g.fillRect(0, 0, W, H); g.restore(); }
  hostFace(t, { ex: 'side' });
}
// 37  2001: a calendar card slams on black
function s37(t, t0) { bg(C.black); const sh = shake(t, [49.47], 8); const k = slamK(t, 49.47, 1.3); if (k > 0) push2(CX + sh[0], 700 + sh[1], 0, () => calCard(0, 0, 520, 320, '2001', 1, { dark: true, size: 190, id: 'cal2001' }), k); }
// 38  the Excite tower on black, wobbling, losing air like a balloon
function s38(t, t0) {
  bg(C.black); const u = seg(t, t0, 51.3), wob = Math.sin(t * 9) * .05 * (.3 + u);
  push2(CX, 1340, wob, () => { tower(-300, -1000, 600, 0, { line: C.paper, fill: '#2B2B31', win: '#3A3A42', sign: true }); text('EXCITE', 0, -860, { size: 100, col: C.paper, id: 'excite38', pass: true }); }, 1 + .1 * u, 1 - .32 * ei(u));
  for (let i = 0; i < 3; i++) { const ph = (t * 2.5 + i / 3) % 1; strokeP([[CX + 320 + ph * 90, 600 + i * 70], [CX + 360 + ph * 120, 600 + i * 70]], 7, { line: C.paper, boil: 0, alpha: 1 - ph }); }
}
// 39  BANKRUPT: full-screen coral beat, cream slam, shake
function s39(t, t0) { bg(C.coral); const sh = shake(t, [51.34], 10, 8); slamText('BANKRUPT', TX + sh[0], 560 + sh[1], t, 51.34, { size: 138, col: C.paper, s0: 1.08 }); }
// 40  the tiny deflated tower in a cardboard box, tag $10,000,000; $10M
function s40(t, t0) {
  bg();
  push2(CX + 30, 960, -.42 + Math.sin(t * 2) * .03, () => { shp(spl([[-80, 0], [-84, -200], [-60, -330], [10, -380], [80, -330], [84, -150], [80, 0]]), { fill: '#DCD5C6' }); for (let r = 0; r < 4; r++) for (const sd of [-1, 1]) fillP(rrP(sd * 34 - 22, -320 + r * 72 + Math.abs(sd) * 0, 44, 34, 6), '#B9B2A5', { boil: .3 }); shp(rrP(-70, -390, 140, 44, 10), { fill: C.white, lw: LWF }); }, 1);
  saleBox(CX, 920, 520, 330, { txt: false });
  strokeP(quadPts([CX + 240, 960], [CX + 330, 1000], [CX + 260, 1110], 10), 6);
  priceTag(CX + 150, 1190, 380, 130, .08, () => text('$10,000,000', 0, 18, { f: 'hand', size: 54, id: 'tag10' }));
  slamText('$10M', TX, 420, t, 52.87, { size: 210, col: C.coral, s0: 1.25 });
}
// 41  the navy data beat: a tiny $750K bar; on "trillion" the GOOGLE bar shoots up and the camera tilts after it
const BASEY = 1250, GBX = 730, GBW = 210;                  // the Google bar stands at the right (x 730–940): the numbers go on the navy to its left
function barH(t) { if (t < 53.96) return 0; if (t < 55.15) return 260 * backO(seg(t, 53.96, 54.25), 2); return 260 + 16000 * ei(seg(t, 55.15, 56.3)) ** 1.3 + (t > 56.3 ? (t - 56.3) * 4000 : 0); }
function camUp(t) { const top = BASEY - barH(t); return Math.max(0, 360 - top); }
function dataScene(t, dy, o = {}) {
  bg(C.navy);
  cam({ y: -dy }, () => {
    for (let i = 0; i < 40; i++) { const x = 60 + hash(i * 3.1) * 960, y = BASEY - 300 - hash(i * 7.7) * 16000; if (y + dy > -60 && y + dy < 1980) sparkle(x, y, 10 + 10 * hash(i), C.paper, i); }
    line([110, BASEY], [970, BASEY], 10, C.paper);
    const tx = o.tinyX ?? 240;
    shp(rectP(tx, BASEY - 18, 100, 18), { fill: C.paper, line: C.paper, lw: 6, boil: 0 });
    text('$750K', tx + 50, BASEY - 64, { f: 'hand', size: 60, col: C.paper, id: 'b750', pass: dy > 1 });
    const h = o.h ?? barH(t), bx = GBX, bw = GBW;
    if (h > 0) shp(rectP(bx, BASEY - h, bw, h), { fill: C.paper, line: C.paper, lw: 6, boil: 0, shade: () => fillP(rectP(bx + bw * .7, BASEY - h - 10, bw, h + 20), '#E3DDCF', { boil: 0 }) });
    if (!o.noLabel) text('GOOGLE', bx + bw / 2, BASEY + 38, { f: 'slam', size: 50, col: C.paper, id: 'gbar', pass: dy > 1 });
  });
}
function s41(t, t0) {
  const dy = camUp(t); dataScene(t, dy);
  if (t > 55.15 && t < 56.5) speedV(GBX - 20, GBX + GBW + 20, t, '#3A4A7E');
  if (t >= 56.07) {                                          // on the navy beside the bar (x 80 … GBX − 30), never over it
    const cx = (80 + GBX - 30) / 2, mw = GBX - 30 - 80 - 20;
    slamText('$3.6', cx, 400, t, 56.07, { size: fitSize('$3.6', 'slam', 200, mw), col: C.coral, outline: 16, oc: C.paper, s0: 1.08 });
    slamText('TRILLION', cx, 570, t, 56.12, { size: fitSize('TRILLION', 'slam', 140, mw), col: C.coral, outline: 14, oc: C.paper, s0: 1.08 });
  }
}
// 42  tilt back down to the tiny bar: George tiny beside it, a rain cloud; ≈ 4,800,000x; a tiny sad "nah"
function s42(t, t0) {
  const u = eio(seg(t, t0, 57.35)), dy = lerp(5200, 0, u);
  dataScene(t, dy, { h: 30000, tinyX: 500, noLabel: true });
  if (u > 0 && u < 1) speedV(100, 980, t, '#3A4A7E');
  if (u >= 1) {
    george(300, BASEY, .9, { ex: t > 59.6 ? 'sadnah' : 'sad', fx: { look: [.3, .2] }, bob: bob(t) });
    rainCloud(300, 470, t, .95);
    // ≈ 4,800,000x: one line, centred on the navy left of the Google bar (x 80–700) (the ≈ is drawn as two waves, the font's glyph looks odd)
    const s = '4,800,000x', ww = 64, gap = 22, cx = (80 + GBX - 30) / 2, fs = fitSize(s, 'slam', 96, GBX - 30 - 80 - 20 - ww - gap), tw = textW(s, 'slam', fs), x0 = cx - (ww + gap + tw) / 2, y = 300;
    const ap = seg(t, 57.2, 57.4); for (const d of [-14, 14]) { const P = []; for (let i = 0; i <= 16; i++) { const v = i / 16; P.push([x0 + v * ww, y + d + Math.sin(v * TAU) * 9]); } strokePart(P, ap, 10, C.paper); }
    writeOn(s, x0 + ww + gap, y, t, 58.0, { f: 'slam', size: fs, col: C.paper, d: .6, align: 'left' });
  }
}
// 43  the Host wags one finger like a teacher; on "nah" a tiny NAH stamp hovers in and the Host pushes it away
function s43(t, t0) {
  bg(); hostFace(t, { ex: 'teach', arms: 'none' });
  const wag = Math.sin((t - t0) * TAU * 2.2) * .32;
  shp(noodle([760, 1560], [820, 1260], 30, 60, 60), { fill: C.ink, lw: 0, boil: 0 });
  glove(820, 1240, wag, 70, true);
  const ts = 62.12, push = seg(t, 62.32, 62.6);
  if (t > ts) {
    const x = lerp(230, -340, ei(push)), y = 1100 + Math.sin(t * 9) * 10, k = backO(seg(t, ts, ts + .2), 2.4);
    push2(x, y, -.15, () => { shp(rrP(-80, -40, 160, 50, 12), { fill: '#3D3942', boil: 0 }); shp(rrP(-14, -130, 28, 92, 10), { fill: '#8F887C', boil: 0 }); shp(ell(0, -134, 36, 30, 20), { fill: '#8F887C', boil: 0 }); }, k);
    text('NAH', x, y + 50, { size: 62, col: C.coral, sc: k, rot: -.15, id: 'tinynah', pass: push > 0 });
    if (push > 0 || t > 62.24) { const gx = lerp(470, x + 120, eo(seg(t, 62.24, 62.34))); shp(noodle([300, 1700], [gx, 1180], -30, 60, 60), { fill: C.ink, lw: 0, boil: 0 }); glove(gx, 1160, -1.3, 74); }
  }
}

// ============ the cut ============
const SHOTS = [[1, 0, s1], [2, 1.70, s2], [3, 2.65, s3], [4, 3.52, s4], [5, 5.45, s5], [6, 7.17, s6], [7, 8.45, s7], [8, 9.10, s8], [9, 10.35, s9],
  [10, 11.00, s10], [11, 12.00, s11], [12, 14.20, s12], [13, 15.98, s13], [14, 16.90, s14], [15, 18.70, s15], [16, 19.55, s16], [17, 20.90, s17],
  [18, 22.30, s18], [19, 24.05, s19], [20, 27.15, s20], [21, 28.75, s21], [22, 29.55, s22], [23, 30.05, s23], [24, 33.25, s24], [25, 34.90, s25],
  [26, 35.88, s26], [27, 37.05, s27], [28, 37.65, s28], [29, 38.30, s29], [30, 38.92, s30], [31, 40.20, s31], [32, 42.30, s32], [33, 43.60, s33],
  [34, 45.00, s34], [35, 46.80, s35], [36, 48.30, s36], [37, 49.45, s37], [38, 50.25, s38], [39, 51.30, s39], [40, 51.88, s40], [41, 53.55, s41],
  [42, 56.95, s42], [43, 60.30, s43], [44, 62.68, s44]].map(([id, t0, f]) => ({ id: String(id), t0, f }));
function shotAt(t) { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x.t0) s = x; return s; }

// ============ captions (own layer, ?captions=0 turns them off) ============
const CAP_Y = 1390, CAP_SIZE = 64;
function captionAt(t) { for (const c of CAPS) if (t >= c[0] && t < c[1]) return c; return null; }
function drawCaption(t) {
  const c = captionAt(t); if (!c) return;
  // a slam, title or label already showing the same words: no caption (the picture says it)
  const shown = new Set(words((TXT || []).filter(b => !String(b.id).startsWith('cap:')).map(b => b.text).join(' ')));
  const need = words(c[2]).filter(w => !STOP.has(w)); if (need.length && need.every(w => shown.has(w))) return;
  const s = c[2].toUpperCase(), k = lerp(.86, 1, eo(seg(t, c[0], c[0] + .08))), w = textW(s, 'hand', CAP_SIZE) + 72, h = 98;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  push2(TX, CAP_Y, 0, () => { rrect(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = C.ink; g.fill(); }, k);
  text(s, TX, CAP_Y + 3, { f: 'hand', size: CAP_SIZE, col: C.paper, sc: k, id: 'cap:' + s });
  g.restore();
}

// ============ sound events (no music) ============
(function events() {
  const quiet = new Set(['6', '15', '21', '24', '26', '36', '28', '29', '43']);
  SHOTS.forEach((s, i) => { if (i && !quiet.has(s.id)) ev(s.t0, 'whoosh', { v: .45 }); });
  ev(0, 'whoosh', { v: .6 }); ev(.05, 'rustle');                                                   // 1
  ev(1.80, 'pop', { p: .8 }); [0, 1, 2, 3].forEach(i => ev(2.12 + i * .07, 'pop', { p: 1 + i * .12 })); ev(1.86, 'pop', { p: 1.3 });   // 2
  for (let k = 0; k < 15; k++) ev(2.78 + k * .048, 'click', { p: 1 + (k % 3) * .1 });               // 3
  TYPE.forEach(([w, a]) => { for (let i = 0; i < w.trim().length; i++) ev(a + i * .16 / w.length, 'type'); }); ev(4.5, 'pop'); ev(4.7, 'blub'); ev(5.05, 'blub', { p: 1.2 });   // 4
  ev(5.47, 'creak'); ev(5.70, 'pencil', { d: .35 }); ev(6.40, 'register');                         // 5
  ev(8.05, 'cricket');                                                                              // 6
  ev(8.53, 'flick'); ev(8.60, 'stamp'); ev(8.64, 'buzzer');                                         // 7
  ev(9.12, 'spot'); ev(9.15, 'pop', { p: .9 }); ev(9.3, 'pencil', { d: .3 });                       // 8
  ev(10.39, 'zoom'); ev(10.40, 'slam', { v: .7 });                                                  // 9
  ev(11.02, 'pop'); ev(11.1, 'pop', { p: 1.2 }); ev(11.12, 'modem'); ev(11.15, 'flap');             // 10
  ev(12.06, 'pop'); ev(12.18, 'pop', { p: 1.2 }); ev(12.6, 'pencil', { d: .35 }); ev(13.1, 'pencil', { d: .3 }); ev(13.55, 'pencil', { d: .3 });   // 11
  ev(15.15, 'pencil', { d: .45 }); ev(15.6, 'twinkle');                                             // 12
  ev(16.05, 'pop', { p: 1.1 }); ev(16.3, 'unroll', { d: .5 });                                      // 13
  ev(16.9, 'unroll', { d: .45 }); ev(16.95, 'pencil', { d: .3 }); ev(17.9, 'pencil', { d: .35 }); ev(18.25, 'pop', { p: 1.3 });   // 14
  ev(19.0, 'cricket');                                                                              // 15
  ev(19.7, 'aww'); ev(20.25, 'zoom'); ev(19.6, 'pencil', { d: .4 }); ev(20.0, 'pencil', { d: .3 }); // 16
  ev(20.88, 'whip'); ev(21.30, 'pencil', { d: .4 }); ev(21.85, 'door');                            // 17
  ev(22.30, 'tilt'); ev(22.59, 'slam', { v: .6 }); ev(22.62, 'ding');                               // 18
  ev(24.27, 'slide', { d: .5 }); ev(25.15, 'slide', { d: .45 }); ev(26.0, 'pencil', { d: .4 }); ev(26.43, 'register');   // 19
  ev(27.2, 'creak'); ev(28.0, 'pencil', { d: .5 });                                                 // 20
  ev(29.60, 'stamp'); ev(29.64, 'buzzer'); ev(29.56, 'dice', { d: .3 }); ev(29.88, 'clack');        // 22
  ev(30.1, 'pop'); ev(30.3, 'pencil', { d: .3 }); ev(31.40, 'snip'); ev(31.75, 'pencil', { d: .2 }); ev(32.2, 'pencil', { d: .7 }); ev(31.45, 'pop', { p: 1.3 });   // 23
  ev(33.35, 'bonk');                                                                                // 24
  ev(35.0, 'chirp'); ev(35.4, 'chirp', { p: 1.15 });                                                // 25
  for (let i = 0; i < 4; i++) ev(36.0 + i * .285, 'step');                                          // 26
  ev(37.07, 'stamp'); ev(37.11, 'buzzer'); ev(37.07, 'dice', { d: .3 }); ev(37.39, 'clack');        // 27
  ev(37.8, 'sigh');                                                                                 // 28
  ev(38.36, 'ding');                                                                                // 29
  ev(39.15, 'pop'); ev(39.35, 'pencil', { d: .4 });                                                 // 30
  ev(40.2, 'whirr', { d: .5 }); ev(40.66, 'clank', { p: 1.2 }); ev(40.96, 'crash'); ev(40.5, 'pencil', { d: .45 });   // 31
  ev(42.3, 'whirr', { d: .5 }); ev(42.86, 'clunk'); ev(42.9, 'twinkle');                            // 32
  ev(43.7, 'jingle'); ev(44.48, 'jingle');                                                          // 33
  ev(45.1, 'creak'); ev(45.6, 'pencil', { d: .4 }); ev(45.99, 'scratch');                           // 34
  for (let i = 0; i < 5; i++) ev(46.95 + i * .315, 'squeak'); ev(47.9, 'twinkle');                  // 35
  ev(48.75, 'ominous');                                                                             // 36
  ev(49.47, 'slam');                                                                                // 37
  ev(50.3, 'hiss', { d: 1.0 });                                                                     // 38
  ev(51.34, 'slam', { v: 1 }); ev(51.36, 'crashc');                                                 // 39
  ev(52.87, 'slam', { v: .5 }); ev(52.95, 'trombone');                                              // 40
  ev(53.96, 'pop', { p: .9 }); ev(55.15, 'rocket', { d: 1.4 }); ev(56.07, 'slam', { v: .8 });       // 41
  ev(56.95, 'tilt'); ev(57.35, 'rain', { d: 2.9 }); ev(57.4, 'pencil', { d: .6 });                  // 42
  for (let i = 0; i < 9; i++) ev(60.42 + i * .227, 'tick'); ev(62.12, 'pop'); ev(62.32, 'whoosh', { v: .5 });   // 43
  ev(62.95, 'whoosh', { v: .6 }); ev(63.2, 'rustle');                                               // 44
  EV.sort((a, b) => a.t - b.t);
})();

// ============ page contract ============
window.DUR = DUR; window.EV = EV;
window.SHOT_TIMES = SHOTS.map(s => ({ id: s.id, t0: s.t0 }));
window.render = t => {
  TXT = [];
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  toonFrame(t);
  if (QS.get('scene') === 'sheet') drawSheet(t); else { const s = shotAt(t); s.f(t, s.t0); if (CAPS_ON) drawCaption(t); }
  if (QS.get('safe') === '1') safeGuides();
  window._txt = TXT; TXT = null;
};
window.TEXTS = t => { window.render(t); return window._txt; };
// the Shorts safe zones as thin red lines (review frames only)
function safeGuides() {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = '#E0201B'; g.lineWidth = 3; g.setLineDash([]);
  g.strokeRect(80, 220, 880, 1280);
  g.setLineDash([16, 12]); g.beginPath(); g.moveTo(0, 300); g.lineTo(W, 300); g.moveTo(0, 1450); g.lineTo(W, 1450); g.stroke();
  g.setLineDash([]); g.fillStyle = 'rgba(224,32,27,.10)'; g.fillRect(960, 0, 120, H); g.fillRect(0, 1500, 960, 420); g.fillRect(0, 0, 960, 220);
  g.strokeRect(60, 1100, 340, 380);
  g.font = '28px "Patrick Hand"'; g.fillStyle = '#E0201B'; g.textAlign = 'left';
  g.font = '34px "Patrick Hand"'; g.fillText('text: x 80–960, y 220–1500 (solid)', 40, 1560); g.fillText('faces / action: y 300–1450 (dashed)', 40, 1605); g.fillText("host's corner: x 60–400, y 1100–1480", 40, 1650); g.fillText('captions: y ≈ 1390', 40, 1695);
  g.restore();
}
