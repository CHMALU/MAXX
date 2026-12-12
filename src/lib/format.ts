import type { Rozmiar } from "@/dane/typy";
import type { Jezyk } from "@/i18n/adresy";

const NBSP = "\u00a0";
const BRAK = "–";
const LOCALE: Record<Jezyk, string> = { pl: "pl-PL", en: "en-GB", de: "de-DE" };

/** „315/80R22.5” → „315/80 R22.5” (twarda spacja; kropka zostaje we wszystkich językach, bo to oznaczenie z boku opony). */
export const pokazRozmiar = (r: string) => r.replace(/R/, `${NBSP}R`);

/** Liczby w tekście: pl „15,5”, en „15.5”, de „15,5”; tysiące: pl „4000”, en „4,000”, de „4.000”. */
export const liczba = (n: number, j: Jezyk = "pl") =>
  n.toLocaleString(LOCALE[j], { minimumFractionDigits: n % 1 ? 1 : 0 });

export const glebokosc = (r: Rozmiar, j: Jezyk = "pl") =>
  r.glebokosc == null ? BRAK : `${liczba(r.glebokosc, j)}${NBSP}mm`;
export const halas = (r: Rozmiar) => (r.halas == null ? BRAK : `${r.halas}${NBSP}dB`);
export const indeks = (r: Rozmiar) => (r.indeksAlt ? `${r.indeks} (${r.indeksAlt})` : r.indeks);

/** Odmiana liczebnika po polsku: odmiana(5, ["rozmiar", "rozmiary", "rozmiarów"]) → „5 rozmiarów”. */
export function odmiana(n: number, [jeden, kilka, wiele]: [string, string, string]) {
  const j = n % 10;
  const d = n % 100;
  if (n === 1) return `${n}${NBSP}${jeden}`;
  if (j >= 2 && j <= 4 && (d < 12 || d > 14)) return `${n}${NBSP}${kilka}`;
  return `${n}${NBSP}${wiele}`;
}

/** Odmiana w en i de (dwie formy): dwieFormy(1, ["size", "sizes"]) → „1 size”. */
export const dwieFormy = (n: number, [jeden, wiele]: [string, string]) => `${n}${NBSP}${n === 1 ? jeden : wiele}`;

/** Liczba różnych rozmiarów (ten sam rozmiar w kilku wersjach PR liczy się raz). */
export const ileRozmiarow = (rozmiary: Rozmiar[]) => new Set(rozmiary.map((r) => r.rozmiar)).size;

/** Średnica obręczy: „22.5” → pl i de „22,5″”, en „22.5″”. */
export const cale = (obrecz: string, j: Jezyk = "pl") => `${j === "en" ? obrecz : obrecz.replace(".", ",")}″`;

/** Zakres średnic obręczy „17,5–22,5″” (en „17.5–22.5″”). */
export const zakresCali = (od: string, d: string, j: Jezyk = "pl") =>
  od === d ? cale(od, j) : `${j === "en" ? od : od.replace(".", ",")}–${cale(d, j)}`;

/** Zakres średnic obręczy modelu, np. „17,5–22,5″”. */
export function zakresObreczy(rozmiary: Rozmiar[], j: Jezyk = "pl") {
  const sr = [...new Set(rozmiary.map((r) => r.rozmiar.split("R")[1]))].sort((a, b) => parseFloat(a) - parseFloat(b));
  return zakresCali(sr[0], sr.at(-1)!, j);
}

/** Kotwica wiersza rozmiaru: „315/80R22.5” → „r-315-80r22-5”. */
export const kotwicaRozmiaru = (r: string) => `r-${r.toLowerCase().replace(/[/.]/g, "-")}`;

/** Kotwica grupy obręczy: „22.5” → „obrecz-22-5”. */
export const kotwicaObreczy = (o: string) => `obrecz-${o.replace(".", "-")}`;

/** Porządek rozmiarów: obręcz, szerokość, profil („13R22.5” ma szerokość 13 cali i trafia na początek grupy). */
export function porzadekRozmiarow(a: string, b: string) {
  const [sa, ra] = a.split("R");
  const [sb, rb] = b.split("R");
  const [wa, pa = 0] = sa.split("/").map(parseFloat);
  const [wb, pb = 0] = sb.split("/").map(parseFloat);
  return parseFloat(ra) - parseFloat(rb) || wa - wb || pa - pb;
}
