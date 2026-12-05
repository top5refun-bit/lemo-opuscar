// Shorts safe zones (replaces the 5 % rule for vertical films): every text box the page reports (window.TEXTS) must sit inside
// x 80–960, y 220–1500 on every frame (the right 120 px, the bottom 420 px and the top 220 px are covered by YouTube's UI),
// and no other (settled) text may overlap the caption pill (captions keep their own place at y ≈ 1390). Texts marked pass are
// moving (flying in, falling, under a camera move) or hidden behind a prop.
// LIB=<library> node tools/safecheck.mjs <this folder>
const LIB = process.env.LIB || '/home/user/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const dir = process.argv[2];
const { page, browser } = await openDemo(dir, { w: 1080, h: 1920, gl: false });
const res = await page.evaluate(() => {
  const out = [], seen = new Set(), x0 = 80, x1 = 960, y0 = 220, y1 = 1500;
  const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  for (let t = 0; t < window.DUR; t += 1 / 30) {
    const T = window.TEXTS(t) || [], cap = T.find(b => String(b.id).startsWith('cap:'));
    for (const b of T) {
      const isCap = String(b.id).startsWith('cap:');
      if (!b.pass) {
        const bad = b.x0 < x0 - 1 || b.x1 > x1 + 1 || b.y0 < y0 - 1 || b.y1 > y1 + 1;
        if (bad && !seen.has(b.id)) { seen.add(b.id); out.push(`${t.toFixed(2)}s  outside the zone: "${b.text}"  [${b.x0 | 0}, ${b.y0 | 0}] – [${b.x1 | 0}, ${b.y1 | 0}]`); }
      }
      if (cap && !isCap && !b.pass && hit(b, { x0: cap.x0 - 36, x1: cap.x1 + 36, y0: cap.y0 - 14, y1: cap.y1 + 14 }) && !seen.has('cap/' + b.id)) {
        seen.add('cap/' + b.id); out.push(`${t.toFixed(2)}s  under the caption: "${b.text}"  [${b.x0 | 0}, ${b.y0 | 0}] – [${b.x1 | 0}, ${b.y1 | 0}]`);
      }
    }
  }
  return out;
});
console.log(res.length ? 'safe-zone problems:\n' + res.join('\n') : 'all text inside the Shorts safe zone (x 80–960, y 220–1500), none under the captions');
await browser.close(); closeServer?.(); process.exit(res.length ? 1 : 0);
