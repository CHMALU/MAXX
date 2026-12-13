// Cień opony na „podłodze” pierwszego ekranu, jak na stronie z 2023: z oryginału z cieniem (zasoby/oryginaly/opona-maxx.png,
// 2039×1343) zostaje sam cień, bo opona bez cienia (zasoby/obrazy/opona-maxx.png, 896×1318) leży w nim w punkcie (510, 3)
// i jest wycinana z kanału alfa. Wycięcie jest poszerzone (na krawędzi opony oryginał jest kryjący, a opona bez cienia
// półprzezroczysta), więc dziurę pod oponą zalewamy wartością cienia z lewej strony w tym samym wierszu: bez tego między
// cieniem a oponą prześwituje tło (jasna obwódka wzdłuż dolnego konturu). Potem rozmycie Gaussa: cień w oryginale ma
// twardą górną krawędź i ostry „ogonek” przy styku z podłożem, a na ciemnej hali ma być miękki. Zapis w połowie
// rozdzielczości (cień jest miękki). Wynik w repo; ręcznie:
//   node scripts/cien-opony.mjs [wynik.png]   → zasoby/obrazy/opona-cien.png i położenie względem opony (do StronaGlowna)
import sharp from "sharp";

const ORYGINAL = "zasoby/oryginaly/opona-maxx.png";
const OPONA = "zasoby/obrazy/opona-maxx.png";
const WYNIK = process.argv[2] || "zasoby/obrazy/opona-cien.png";
const [OX, OY] = [510, 3]; // położenie opony w oryginale (zgodność pikseli sprawdzona)
const R = 6; // poszerzenie wycięcia opony (px oryginału)
const SIGMA = Number(process.env.SIGMA || 24); // rozmycie (px oryginału; opona ma 896 px szerokości)
const MARGINES = Math.ceil(SIGMA * 3); // miejsce na rozmycie wokół cienia

const o = await sharp(ORYGINAL).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = o.info;
// Maska opony na płótnie oryginału. Każdy krok osobno: sharp wykonuje operacje jednego potoku we własnej kolejności.
const alfa = await sharp(OPONA).extractChannel("alpha").toBuffer();
const naPlotnie = await sharp(alfa)
  .extend({ left: OX, top: OY, right: W - OX - 896, bottom: H - OY - 1318, background: "#000000" })
  .toBuffer();
const m = await sharp(naPlotnie).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
if (m.info.width !== W || m.info.height !== H || m.info.channels !== 1) throw new Error(`maska ${JSON.stringify(m.info)}`);
// Poszerzenie: maksimum w oknie ±R px, osobno w poziomie i w pionie.
const poz = new Uint8Array(W * H);
const t = new Uint8Array(W * H);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    let v = 0;
    for (let d = Math.max(0, x - R); d <= Math.min(W - 1, x + R); d++) v = Math.max(v, m.data[y * W + d]);
    poz[y * W + x] = v;
  }
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    let v = 0;
    for (let d = Math.max(0, y - R); d <= Math.min(H - 1, y + R); d++) v = Math.max(v, poz[d * W + x]);
    t[y * W + x] = v;
  }
// Sam cień (krycie oryginału poza oponą), a pod oponą wartość ostatniego piksela cienia na lewo w tym samym wierszu,
// wygaszana z odległością od konturu (ZALEW px): po rozmyciu nie ma jasnej szczeliny po lewej, a przy prawym konturze
// opony (na jasnym tle hali) nie powstaje ciemna obwódka.
const ZALEW = 70;
const a = new Float32Array(W * H);
for (let y = 0; y < H; y++) {
  let zLewej = 0;
  let od = 0;
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const k = t[i] / 255;
    const cien = o.data[i * 4 + 3] * (1 - k);
    if (k === 0) {
      zLewej = cien;
      od = 0;
    } else od++;
    a[i] = Math.max(cien, zLewej * k * Math.exp(-od / ZALEW));
  }
}
// Granice cienia przed rozmyciem: wiersze i kolumny z co najmniej 20 pikselami > 8 poza oponą (resztki krawędzi pomijamy).
const wiersze = new Uint32Array(H);
const kolumny = new Uint32Array(W);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++)
    if (t[y * W + x] === 0 && a[y * W + x] > 8) {
      wiersze[y]++;
      kolumny[x]++;
    }
const pelne = (tab) => [...tab.keys()].filter((k) => tab[k] >= 20);
// Płótno z marginesem na rozmycie, także poza oryginałem (cień dochodzi do jego lewej krawędzi; tam zera, nie powielenie).
const y0 = Math.min(...pelne(wiersze)) - MARGINES;
const y1 = Math.max(...pelne(wiersze)) + MARGINES;
const x0 = Math.min(...pelne(kolumny)) - MARGINES;
const x1 = Math.max(...pelne(kolumny)) + MARGINES;
const szer = x1 - x0 + 1;
const wys = y1 - y0 + 1;
const kanal = Buffer.alloc(szer * wys);
for (let y = 0; y < wys; y++)
  for (let x = 0; x < szer; x++) {
    const [X, Y] = [x + x0, y + y0];
    if (X >= 0 && X < W && Y >= 0 && Y < H) kanal[y * szer + x] = Math.round(a[Y * W + X]);
  }
const rozmyty = await sharp(kanal, { raw: { width: szer, height: wys, channels: 1 } })
  .blur(SIGMA)
  .extractChannel(0) // sharp zapisuje rozmyty obraz jednokanałowy jako sRGB (3 kanały)
  .raw()
  .toBuffer({ resolveWithObject: true });
if (rozmyty.info.channels !== 1) throw new Error(`rozmycie: ${rozmyty.info.channels} kanały`);
const rgba = Buffer.alloc(szer * wys * 4); // kolor czarny, tylko krycie
for (let i = 0; i < szer * wys; i++) rgba[i * 4 + 3] = rozmyty.data[i];
await sharp(rgba, { raw: { width: szer, height: wys, channels: 4 } })
  .resize({ width: Math.round(szer / 2) })
  .png()
  .toFile(WYNIK);
const pr = (n) => `${Math.round(n * 1000) / 10}%`;
console.log(
  `cien-opony: ${WYNIK} (${szer}×${wys} → połowa, sigma ${SIGMA}); względem opony 896×1318: left ${pr((x0 - OX) / 896)}, top ${pr((y0 - OY) / 1318)}, width ${pr(szer / 896)}`,
);
