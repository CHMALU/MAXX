// Film w tle pierwszego ekranu: pętla z filmu producenta (public/film/maxx-fabryka.mp4) w tym samym nocnym,
// niebieskim tonie co poster (zasoby/obrazy/hero-hala.jpg ze scripts/kadr-hero.mjs).
//
// Pętla zaczyna się dokładnie od kadru postera (322,48 s: aleja z prasami), więc zdjęcie zamienia się w film
// bez skoku, i biegnie przez prasy, formy i hale do cięcia przed zbliżeniem pracownika (357,36 s). Wcześniej
// (od 4:38) są uścisk dłoni i portret patrzący w kamerę: pod nagłówkiem odciągałyby uwagę od opony. Złączenie:
// ostatnie 0,8 s (szeroka hala) przenika się w pierwsze 0,8 s ujęcia postera, więc pętla nie ma szarpnięcia.
//
// Ton: krzywa szarość → kolor dopasowana do postera (mediana koloru postera dla każdej wartości szarości tego
// samego kadru po rozmyciu), zapisana jako 1D LUT ze ściśniętymi światłami; potem to samo dla każdej klatki
// (szarość, rozmycie 1,3, LUT).
// Bez dźwięku. Wyniki w public/film/ (w repo), uruchamiane ręcznie:
//   systemd-run --user --scope --slice=ciezkie.slice node scripts/film-hero.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const FILM = "public/film/maxx-fabryka.mp4";
const POSTER = "zasoby/obrazy/hero-hala.jpg";
const START = 321.68; // cięcie: początek ujęcia postera
const KADR_POSTERA = 322.48; // pierwszy kadr pętli = poster
const KONIEC = 357.36; // cięcie: następne ujęcie już nie wchodzi
const PRZENIKANIE = KADR_POSTERA - START; // 0,8 s
const DLUGOSC = KONIEC - KADR_POSTERA;
// Telefon (poniżej 48rem): środek kadru, który i tak widać przy object-cover w pionowym ekranie (szerokość
// 360 z 720, od x = 200); położenie w CSS: object-[57.5%_70%] (odpowiada object-[56%_70%] pełnego kadru).
const TELEFON_KADR = "crop=360:406:200:0";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "film-hero-"));
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" });

// 1. Krzywa tonu z kadru postera.
const szara = path.join(tmp, "szara.png");
ff("-ss", String(KADR_POSTERA), "-i", FILM, "-frames:v", "1", "-vf", "format=gray,gblur=sigma=1.3", szara);
const g = await sharp(szara).greyscale().raw().toBuffer();
const p = await sharp(POSTER).removeAlpha().raw().toBuffer();
if (g.length * 3 !== p.length) throw new Error("kadr i poster mają różne wymiary");
const kubelki = Array.from({ length: 256 }, () => [[], [], []]);
for (let i = 0; i < g.length; i++) for (let k = 0; k < 3; k++) kubelki[g[i]][k].push(p[i * 3 + k]);
const mediana = (a) => a.sort((x, y) => x - y)[a.length >> 1];
const znane = [];
const lut = new Array(256);
for (let v = 0; v < 256; v++) {
  if (kubelki[v][0].length < 8) continue;
  lut[v] = kubelki[v].map(mediana);
  znane.push(v);
}
for (let v = 0; v < 256; v++) {
  if (lut[v]) continue;
  let lo = znane.findLast((z) => z < v);
  let hi = znane.find((z) => z > v);
  if (lo === undefined) [lo, hi] = [znane[0], znane[3]];
  if (hi === undefined) [lo, hi] = [znane.at(-4), znane.at(-1)];
  lut[v] = [0, 1, 2].map((k) => lut[lo][k] + ((lut[hi][k] - lut[lo][k]) * (v - lo)) / (hi - lo));
}
for (let k = 0; k < 3; k++) {
  const kan = lut.map((c) => Math.min(255, Math.max(0, c[k])));
  for (let v = 0; v < 256; v++) {
    const okno = kan.slice(Math.max(0, v - 3), v + 4);
    lut[v][k] = okno.reduce((s, x) => s + x, 0) / okno.length;
    if (v > 0) lut[v][k] = Math.max(lut[v][k], lut[v - 1][k]);
  }
}
// Przygaszone światła: jasne kadry (okna hali, 25 s pętli) obniżały kontrast leadu pod nagłówkiem do 4,7:1
// (cel ≥ 5:1 jak na posterze). Szarość powyżej kolana idzie o połowę wolniej; w kadrze postera to tylko ~7 % pikseli
// (światła), więc przejście z postera w film zostaje niewidoczne.
const KOLANO = 150;
const SPADEK = 0.5;
const kompresja = (v) => Math.round(v <= KOLANO ? v : KOLANO + (v - KOLANO) * SPADEK);
const cube = path.join(tmp, "hero.cube");
fs.writeFileSync(
  cube,
  "LUT_1D_SIZE 256\n" + lut.map((_, v) => lut[kompresja(v)].map((x) => (x / 255).toFixed(6)).join(" ")).join("\n") + "\n",
);

// 2. Pętla: ciało od kadru postera do końca, a w jego ostatnich 0,8 s przenikanie w początek ujęcia postera.
const graf = (kadr) =>
  `[0:v]format=gray,gblur=sigma=1.3,format=rgb24,lut1d=file=${cube},split[a][b];` +
  `[a]trim=end=${PRZENIKANIE.toFixed(2)},setpts=PTS-STARTPTS[glowa];` +
  `[b]trim=start=${PRZENIKANIE.toFixed(2)},setpts=PTS-STARTPTS[cialo];` +
  `[cialo][glowa]xfade=transition=fade:duration=${PRZENIKANIE.toFixed(2)}:offset=${(DLUGOSC - PRZENIKANIE).toFixed(2)}` +
  `${kadr ? "," + kadr : ""},format=yuv420p[v]`;
const wejscie = ["-ss", String(START), "-t", (KONIEC - START).toFixed(2), "-i", FILM];
const wspolne = ["-map", "[v]", "-an", "-r", "25", "-g", "75"];
const h264 = (crf) => ["-c:v", "libx264", "-preset", "veryslow", "-crf", String(crf), "-profile:v", "high", "-movflags", "+faststart"];
const vp9 = (crf) => ["-c:v", "libvpx-vp9", "-crf", String(crf), "-b:v", "0", "-deadline", "good", "-cpu-used", "1", "-row-mt", "1"];

const wyniki = [
  ["public/film/hero-hala-720.mp4", null, h264(25)],
  ["public/film/hero-hala-720.webm", null, vp9(35)],
  ["public/film/hero-hala-360.mp4", TELEFON_KADR, h264(27)],
  ["public/film/hero-hala-360.webm", TELEFON_KADR, vp9(38)],
];
for (const [plik, kadr, kodek] of wyniki) {
  ff(...wejscie, "-filter_complex", graf(kadr), ...wspolne, ...kodek, plik);
  console.log(`film-hero: ${plik} ${(fs.statSync(plik).size / 1024).toFixed(0)} KiB`);
}
fs.rmSync(tmp, { recursive: true });
