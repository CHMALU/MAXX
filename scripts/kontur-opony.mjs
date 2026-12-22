// Wygładza kontur opony pierwszego ekranu (zasoby/obrazy/opona-maxx.png; wycięcie z 2023 r. było kanciaste, co widać
// dopiero przy oponie na całą wysokość). Promień alfy co 0,25° w układzie elipsy, wygładzenie, cofnięcie tam, gdzie
// gładka krzywa wyszłaby poza oponę, nowa alfa z krawędzią 1,5 px. Uruchamiać raz, na oryginale (git show v2):
//   node scripts/kontur-opony.mjs <wejście.png> <wyjście.png>
import sharp from "sharp";
const [we, wy] = process.argv.slice(2);
const { data: d, info } = await sharp(we).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const al = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : d[(y * w + x) * 4 + 3]);
let [x0, x1, y0, y1] = [w, 0, h, 0];
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (al(x, y) > 128) {
  x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
}
const [cx, cy, rx, ry] = [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2];
const N = 1440;
const r = Array.from({ length: N }, (_, i) => {
  const k = (i * 2 * Math.PI) / N;
  let t = 1.35;
  while (t > 0.5 && al(Math.round(cx + rx * t * Math.cos(k)), Math.round(cy + ry * t * Math.sin(k))) < 200) t -= 0.0005;
  return t;
});
const gauss = (v, s) => {
  const wagi = Array.from({ length: 8 * s + 1 }, (_, i) => Math.exp(-0.5 * ((i - 4 * s) / s) ** 2));
  const suma = wagi.reduce((a, b) => a + b);
  return v.map((_, i) => wagi.reduce((a, q, k) => a + q * v[(i + k - 4 * s + N) % N], 0) / suma);
};
const SIG = Number(process.env.SIGMA || 14);
const g0 = gauss(r, SIG);
const nadmiar = g0.map((v, i) => Math.max(0, v - r[i]));
const cof = gauss(nadmiar.map((_, i) => Math.max(...Array.from({ length: 2 * SIG + 1 }, (_, k) => nadmiar[(i + k - SIG + N) % N]))), SIG);
const g = g0.map((v, i) => v - cof[i]);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const [dx, dy] = [(x - cx) / rx, (y - cy) / ry];
  const p = ((Math.atan2(dy, dx) / (2 * Math.PI) + 1) % 1) * N;
  const i = Math.floor(p) % N;
  const gr = g[i] + (g[(i + 1) % N] - g[i]) * (p - Math.floor(p));
  const odl = (gr - Math.hypot(dx, dy)) * Math.min(rx, ry);
  const q = (y * w + x) * 4 + 3;
  d[q] = Math.round(Math.min(d[q], Math.max(0, Math.min(1, odl / 1.5)) * 255));
}
const strata = r.map((v, i) => (v - g[i]) * rx);
console.log(`cofnięcie krawędzi: średnio ${(strata.reduce((a, b) => a + b) / N).toFixed(1)} px, najwięcej ${Math.max(...strata).toFixed(1)} px`);
await sharp(d, { raw: { width: w, height: h, channels: 4 } }).png({ compressionLevel: 9 }).toFile(wy);
