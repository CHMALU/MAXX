// Kontrast nagłówka i leadu pierwszego ekranu na filmie w tle (FilmHero) w całej pętli: tekst przezroczysty,
// film zatrzymywany co 1,5 s, tło pod tekstem zmierzone na zrzucie (95. percentyl i najjaśniejszy piksel).
// Cel: lead ≥ 4,5:1 na każdym pikselu tła (WCAG AA), ≥ 5:1 na 95. percentylu (jak poster).
//   node scripts/kontrast-filmu.mjs [adres=http://localhost:8092]   (przez ciezkie.slice, jedna przeglądarka)
import { chromium } from "playwright";
import sharp from "sharp";

const B = process.argv[2] || "http://localhost:8092";
const przegl = await chromium
  .launch({ executablePath: `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome` })
  .catch(() => chromium.launch());
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const jasnosc = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const kontrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
let bledy = 0;

for (const [nazwa, szer, wys] of [["desktop", 1440, 900], ["telefon", 390, 844]]) {
  const ctx = await przegl.newContext({ viewport: { width: szer, height: wys } });
  const s = await ctx.newPage();
  await s.goto(B + "/", { waitUntil: "networkidle" });
  await s.waitForFunction(
    () => {
      const v = document.querySelector("section[aria-labelledby=tytul] video");
      return v && !v.paused && getComputedStyle(v).opacity === "1";
    },
    null,
    { timeout: 15000 },
  );
  const teksty = await s.evaluate(() =>
    [
      ["h1", document.querySelector("#tytul")],
      ["lead", document.querySelector("#tytul + p")],
    ].map(([n, e]) => {
      // Obszar samych liter (Range), nie całego bloku: blok h1 sięga pod oponę obok tekstu.
      const zakres = document.createRange();
      zakres.selectNodeContents(e);
      const linie = [...zakres.getClientRects()].filter((q) => q.width > 1 && !(e.querySelector("span") && q.width >= e.getBoundingClientRect().width - 1));
      const [x0, y0, x1, y1] = [Math.min(...linie.map((q) => q.left)), Math.min(...linie.map((q) => q.top)), Math.max(...linie.map((q) => q.right)), Math.max(...linie.map((q) => q.bottom))];
      const r = { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
      const [cr, cg, cb] = getComputedStyle(e).color.match(/\d+/g).map(Number);
      return { n, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), c: [cr, cg, cb] };
    }),
  );
  await s.addStyleTag({ content: "#tytul, #tytul *, #tytul + p, #tytul + p * { color: transparent !important }" });
  const najgorsze = Object.fromEntries(teksty.map((t) => [t.n, { p95: 99, max: 99, czas: 0 }]));
  for (let czas = 0; czas < 34.8; czas += 1.5) {
    await s.evaluate(async (czas) => {
      const v = document.querySelector("section[aria-labelledby=tytul] video");
      v.pause();
      v.currentTime = czas;
      await new Promise((r) => v.addEventListener("seeked", r, { once: true }));
    }, czas);
    await s.waitForTimeout(80);
    const zrzut = await s.screenshot();
    for (const t of teksty) {
      const { data, info } = await sharp(zrzut)
        .extract({ left: t.x, top: t.y, width: t.w, height: t.h })
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const L = [];
      for (let i = 0; i < data.length; i += info.channels) L.push(jasnosc(data[i], data[i + 1], data[i + 2]));
      L.sort((a, b) => a - b);
      const Lt = jasnosc(...t.c);
      const p95 = kontrast(Lt, L[Math.floor(L.length * 0.95)]);
      const max = kontrast(Lt, L.at(-1));
      if (max < najgorsze[t.n].max) najgorsze[t.n] = { p95, max, czas };
    }
  }
  for (const [n, w] of Object.entries(najgorsze)) {
    const dobrze = w.max >= 4.5 && w.p95 >= 5;
    if (!dobrze) bledy++;
    console.log(
      `${dobrze ? "ok  " : "BŁĄD"} ${nazwa} ${n}: najgorszy kadr ${w.czas.toFixed(1)} s, kontrast ${w.p95.toFixed(2)}:1 (95. percentyl), ${w.max.toFixed(2)}:1 (najjaśniejszy piksel)`,
    );
  }
  await ctx.close();
}
await przegl.close();
process.exit(bledy ? 1 : 0);
