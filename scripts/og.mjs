// Obrazy udostępniania (Open Graph, 1200×630) w barwach v2: noc #0b0c10, niebieskie światło i logo MÄXX z 2023
// (#2c6cb8, public/logo-2026.svg), Lato (krój strony). Główna: kadr hali z pierwszego ekranu (zasoby/obrazy/hero-hala.jpg)
// i opona w świetle; model: nazwa w Lato 900 i bieżnik cięty prawą i dolną krawędzią (jak karty bieżników).
// Wynik jest w repo; uruchamiane ręcznie (sharp + librsvg, Lato z systemu: /usr/share/fonts/truetype/lato):
//   node scripts/og.mjs   → public/og/*.jpg (pl), public/og/en/*.jpg, public/og/de/*.jpg
// Ikony strony robi scripts/og.py.
import fs from "node:fs";
import sharp from "sharp";
import { MODELE } from "../src/dane/modele.ts";

const W = 1200;
const H = 630;
const NOC = "#0b0c10";
const TEKST = "#f3f4f6";
const CICHY = "#a8adb8";
const MARKA = "#2c6cb8";

// Teksty jak w src/i18n/slownik.ts (os.nazwa, glowna.h1); skrypt działa bez aliasów „@/”, więc kopia tutaj.
const JEZYKI = {
  pl: {
    katalog: "public/og",
    tytul: ["Opony", "ciężarowe"],
    podtytul: (n) => `${n} bieżników, importer w Żarach`,
    os: { prowadząca: "oś prowadząca", napędowa: "oś napędowa", naczepa: "naczepa", wszystkie: "wszystkie osie" },
  },
  en: {
    katalog: "public/og/en",
    tytul: ["Truck", "tyres"],
    podtytul: (n) => `${n} tread patterns, importer in Poland`,
    os: { prowadząca: "steer axle", napędowa: "drive axle", naczepa: "trailer", wszystkie: "all positions" },
  },
  de: {
    katalog: "public/og/de",
    tytul: ["LKW-", "Reifen"],
    podtytul: (n) => `${n} Profile, Importeur in Polen`,
    os: { prowadząca: "Lenkachse", napędowa: "Antriebsachse", naczepa: "Trailer", wszystkie: "alle Positionen" },
  },
};
const KOLEJNOSC_OSI = ["prowadząca", "napędowa", "naczepa", "wszystkie"];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const wielka = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Logo 2023 (niebieskie) jako grupa SVG: ścieżki z public/logo-2026.svg, przeskalowane do wysokości 42 px.
const logoSvg = fs.readFileSync("public/logo-2026.svg", "utf8");
const logoTresc = logoSvg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const logo = (x, y, wys) => {
  const s = wys / 30; // viewBox 70 70 166 30
  return `<g transform="translate(${x} ${y}) scale(${s}) translate(-70 -70)">${logoTresc}</g>`;
};

/** Tło i teksty jako SVG (librsvg renderuje Lato z fontconfig). */
function warstwaTekstu({ tytul, waga, stopien, podtytul, yTytulu }) {
  const linie = tytul
    .map((l, i) => `<tspan x="72" y="${yTytulu + i * Math.round(stopien * 1.04)}">${esc(l)}</tspan>`)
    .join("");
  const yPod = yTytulu + (tytul.length - 1) * Math.round(stopien * 1.04) + 64;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  ${logo(72, 64, 42)}
  <text font-family="Lato" font-weight="${waga}" font-size="${stopien}" fill="${TEKST}" letter-spacing="${waga >= 900 ? 1 : -0.5}">${linie}</text>
  <text x="72" y="${yPod}" font-family="Lato" font-weight="400" font-size="34" fill="${CICHY}">${esc(podtytul)}</text>
  <rect x="72" y="548" width="120" height="4" rx="2" fill="${MARKA}"/>
</svg>`);
}

/** Noc z niebieskim światłem (gradient radialny o niskiej nieprzezroczystości) w miejscu produktu. */
const tlo = (cx, cy, r, krycie) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><radialGradient id="s" cx="${cx}" cy="${cy}" r="${r}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${MARKA}" stop-opacity="${krycie}"/><stop offset="1" stop-color="${MARKA}" stop-opacity="0"/>
  </radialGradient></defs>
  <rect width="${W}" height="${H}" fill="${NOC}"/><rect width="${W}" height="${H}" fill="url(#s)"/>
</svg>`);

/** Bieżnik: szerokość 720, od x=560 i y=110, cięty prawą i dolną krawędzią; górna krawędź wygasa (jak w kartach). */
async function bieznik(plik) {
  const szer = 720;
  const img = await sharp(`zasoby/obrazy/${plik}.png`).resize({ width: szer }).ensureAlpha().toBuffer({ resolveWithObject: true });
  const wys = img.info.height;
  const maska = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${szer}" height="${wys}">
  <defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/>
  <stop offset="0.26" stop-color="#fff" stop-opacity="1"/></linearGradient></defs>
  <rect width="${szer}" height="${wys}" fill="url(#m)"/></svg>`);
  const zMaska = await sharp(img.data).composite([{ input: maska, blend: "dest-in" }]).png().toBuffer();
  const x = 560;
  const y = 110;
  // Przycięcie do płótna (sharp nie przyjmuje nakładki wychodzącej poza krawędź).
  return {
    input: await sharp(zMaska).extract({ left: 0, top: 0, width: W - x, height: Math.min(wys, H - y) }).toBuffer(),
    left: x,
    top: y,
  };
}

async function glowna(j, t) {
  // Kadr hali z pierwszego ekranu po prawej, wygaszony do nocy w stronę tekstu i krawędzi.
  const hala = await sharp("zasoby/obrazy/hero-hala.jpg").resize({ width: 820, height: H, fit: "cover", position: "centre" }).toBuffer();
  const maskaHali = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="820" height="${H}">
  <defs><radialGradient id="h" cx="0.58" cy="0.5" r="0.62"><stop offset="0.35" stop-color="#fff" stop-opacity="1"/>
  <stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="820" height="${H}" fill="url(#h)"/></svg>`);
  const halaMaska = await sharp(hala).ensureAlpha().composite([{ input: maskaHali, blend: "dest-in" }]).png().toBuffer();
  const opona = await sharp("zasoby/obrazy/opona-maxx.png").resize({ height: 470 }).toBuffer({ resolveWithObject: true });
  const cien = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><radialGradient id="c"><stop offset="0" stop-color="#000" stop-opacity="0.9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="${880}" cy="${80 + 470 - 6}" rx="${opona.info.width * 0.55}" ry="16" fill="url(#c)"/></svg>`);
  await sharp(tlo(880, 330, 420, 0.3))
    .composite([
      { input: halaMaska, left: W - 820, top: 0 },
      { input: cien, left: 0, top: 0 },
      { input: opona.data, left: Math.round(880 - opona.info.width / 2), top: 80 },
      {
        input: warstwaTekstu({ tytul: t.tytul, waga: 400, stopien: 84, podtytul: t.podtytul(MODELE.length), yTytulu: 262 }),
        left: 0,
        top: 0,
      },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${t.katalog}/maxx.jpg`);
}

async function model(m, t) {
  const osie = KOLEJNOSC_OSI.filter((o) => m.rozmiary.some((r) => r.osie.includes(o)));
  await sharp(tlo(960, 400, 520, 0.34))
    .composite([
      await bieznik(m.obraz),
      {
        input: warstwaTekstu({
          tytul: [m.nazwa],
          waga: 900,
          stopien: 112,
          podtytul: wielka(osie.map((o) => t.os[o]).join(", ")),
          yTytulu: 318,
        }),
        left: 0,
        top: 0,
      },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${t.katalog}/${m.slug}.jpg`);
}

let n = 0;
for (const [j, t] of Object.entries(JEZYKI)) {
  fs.mkdirSync(t.katalog, { recursive: true });
  await glowna(j, t);
  n++;
  for (const m of MODELE) {
    await model(m, t);
    n++;
  }
}
console.log(`og: ${n} obrazów`);
