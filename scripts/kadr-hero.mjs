// Tło pierwszego ekranu: kadr z filmu producenta (hala z rzędem pras) w nocnym, niebieskim tonie strony.
// Odbarwienie, przygaszony ton niebieskiego MÄXX, lekkie rozmycie (kadr ma tylko 720 px, na ekranie jest powiększony, więc
// rozmycie udaje małą głębię ostrości za ostrą oponą) i przyciemnienie. Wynik jest w repo; uruchamiane ręcznie:
//   node scripts/kadr-hero.mjs   → zasoby/obrazy/hero-hala.jpg (potem npm run obrazy / build)
import sharp from "sharp";

const ZRODLO = "zasoby/biblioteka/film/fabryka-hala-prasy-opony.jpg";
const WYNIK = "zasoby/obrazy/hero-hala.jpg";

// Każdy krok osobno: sharp wykonuje operacje jednego potoku we własnej, stałej kolejności.
const szary = await sharp(ZRODLO).grayscale().normalise({ lower: 1, upper: 99 }).toBuffer();
const niebieski = await sharp(szary).tint({ r: 62, g: 98, b: 150 }).toBuffer();
const miekki = await sharp(niebieski).blur(1.3).toBuffer();
await sharp(miekki).linear(0.46, 0).jpeg({ quality: 88, mozjpeg: true }).toFile(WYNIK);
console.log("kadr-hero:", WYNIK);
