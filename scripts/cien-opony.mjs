// Cień opony na „podłodze” pierwszego ekranu, jak na stronie z 2023: z oryginału z cieniem (zasoby/oryginaly/opona-maxx.png,
// 2039×1343) zostaje sam cień, bo opona bez cienia (zasoby/obrazy/opona-maxx.png, 896×1318) leży w nim w punkcie (510, 3)
// i jest wycinana z kanału alfa. Cień jest miękki, więc zapisany w połowie rozdzielczości. Wynik w repo; ręcznie:
//   node scripts/cien-opony.mjs   → zasoby/obrazy/opona-cien.png i położenie względem opony (procenty do StronaGlowna)
import sharp from "sharp";

const ORYGINAL = "zasoby/oryginaly/opona-maxx.png";
const OPONA = "zasoby/obrazy/opona-maxx.png";
const WYNIK = "zasoby/obrazy/opona-cien.png";
const [OX, OY] = [510, 3]; // położenie opony w oryginale (zgodność pikseli sprawdzona)

const o = await sharp(ORYGINAL).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = o.info;
// Maska opony na płótnie oryginału, poszerzona o 6 px: na krawędzi opony oryginał jest kryjący, a opona bez cienia
// półprzezroczysta, więc bez poszerzenia zostaje ciemny kontur (oponę i tak rysujemy na wierzchu).
// Każdy krok osobno: sharp wykonuje operacje jednego potoku we własnej, stałej kolejności.
const alfa = await sharp(OPONA).extractChannel("alpha").toBuffer();
const naPlotnie = await sharp(alfa)
  .extend({ left: OX, top: OY, right: W - OX - 896, bottom: H - OY - 1318, background: "#000000" })
  .toBuffer();
const m = await sharp(naPlotnie).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
if (m.info.width !== W || m.info.height !== H || m.info.channels !== 1) throw new Error(`maska ${JSON.stringify(m.info)}`);
// Poszerzenie: maksimum w oknie ±6 px, osobno w poziomie i w pionie.
const R = 6;
const poz = new Uint8Array(W * H);
const t = { data: new Uint8Array(W * H) };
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
    t.data[y * W + x] = v;
  }
const cien = Buffer.alloc(W * H * 4);
// Granice cienia: wiersze i kolumny z co najmniej 20 pikselami kryjącymi > 8 (pojedyncze resztki krawędzi pomijamy).
const wiersze = new Uint32Array(H);
const kolumny = new Uint32Array(W);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const a = Math.round(o.data[i + 3] * (1 - t.data[y * W + x] / 255));
    cien[i + 3] = a; // kolor czarny, tylko krycie
    if (a > 8) {
      wiersze[y]++;
      kolumny[x]++;
    }
  }
}
const pelne = (tab) => [...tab.keys()].filter((k) => tab[k] >= 20);
const [y0, y1] = [Math.min(...pelne(wiersze)), Math.max(...pelne(wiersze))];
const [x0, x1] = [Math.min(...pelne(kolumny)), Math.max(...pelne(kolumny))];
const szer = x1 - x0 + 1;
const wys = y1 - y0 + 1;
await sharp(cien, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left: x0, top: y0, width: szer, height: wys })
  .resize({ width: Math.round(szer / 2) })
  .png()
  .toFile(WYNIK);
const pr = (n) => `${Math.round(n * 1000) / 10}%`;
console.log(
  `cien-opony: ${WYNIK} (${szer}×${wys} → połowa); względem opony 896×1318: left ${pr((x0 - OX) / 896)}, top ${pr((y0 - OY) / 1318)}, width ${pr(szer / 896)}`,
);
