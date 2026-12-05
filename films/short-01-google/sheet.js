// sheet.js — the Short's model sheet (?scene=sheet): the Host's new faces and the cast of Short #1
'use strict';
function drawSheet(t) {
  toonFrame(0); paper();
  text('SHORT #1 — CAST', TX, 120, { size: 64, id: false });
  const HF = [['sly', 'sly'], ['dead', 'dead stare'], ['flat', 'flat'], ['sigh', 'sigh'], ['wince', 'wince'], ['teach', 'teacher']];
  HF.forEach(([e, l], i) => { const x = 190 + (i % 3) * 350, y = 250 + Math.floor(i / 3) * 360; g.save(); g.beginPath(); g.rect(x - 160, y, 320, 300); g.clip(); host({ x: x - 10, y: y + 170 + 1.19 * 240, s: 240, ex: e, pips: 'hair' }); g.restore(); text(l, x, y + 320, { f: 'hand', size: 40, id: false }); });
  const y = 1700;
  actor('larry', { x: 150, y, s: .78, ex: 'happy', hood: true, long: HOODL, pack: PACKL });
  actor('sergey', { x: 390, y, s: .78, ex: 'joy', hood: true, long: HOODS, pack: PACKS });
  actor('george', { x: 650, y, s: .8, ex: 'nah', blazer: BLAZER, long: BLAZER, armL: 'cross', armR: 'cross' });
  actor('investor', { x: 900, y, s: .78, ex: 'happy', acc: 'glasses', tie: '#6F6A62', blazer: SUIT, long: SUIT });
  ['larry', 'sergey', 'george', 'investor'].forEach((l, i) => text(l, [150, 390, 650, 900][i], 1770, { f: 'hand', size: 40, id: false }));
}
