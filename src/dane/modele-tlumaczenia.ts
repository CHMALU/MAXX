// Tłumaczenia opisów modeli z src/dane/modele.ts (klucz: slug). Liczby i oznaczenia zostają w modele.ts.
// Polskie pole `zastosowanie` pochodzi z ikon przeznaczenia w prospekcie 2025, s. 8 („Fernverkehr”, „Nahverkehr”,
// „Baustelle”). de: „Fern- und Regionalverkehr” (Nahverkehr to w prospekcie tylko podpis ikony, w zdaniu brzmi jak
// komunikacja miejska), trzy zastosowania bez podwójnego „und” („… sowie auf Baustellen”).
// en: long-haul / regional / construction use.
// Teksty en i de do przejrzenia przez native speakera z branży (docs/v2-decyzje.md).
import type { Model } from "./typy";

type Tlumaczenie = { en: string; de: string };

const FERN_NAH: Tlumaczenie = { en: "for long-haul and regional use", de: "im Fern- und Regionalverkehr" };
const FERN: Tlumaczenie = { en: "for long-haul use", de: "im Fernverkehr" };
const NAH_BAU: Tlumaczenie = { en: "for regional and construction use", de: "im Regionalverkehr und auf Baustellen" };
const FERN_NAH_BAU: Tlumaczenie = {
  en: "for long-haul, regional and construction use",
  de: "im Fern- und Regionalverkehr sowie auf Baustellen",
};

/** Zdanie o przeznaczeniu (pl: `zastosowanie` w modele.ts, np. „do transportu dalekobieżnego i regionalnego”). */
export const ZASTOSOWANIE: Record<string, Tlumaczenie> = {
  mf4250: FERN_NAH,
  mf4550: FERN_NAH,
  mft3030: FERN_NAH,
  mft3050: FERN_NAH,
  mft3520: NAH_BAU,
  mt3130: FERN_NAH,
  mt3420: FERN_NAH,
  md5250: FERN_NAH,
  md5510: FERN_NAH,
  md5550: FERN,
  md5560: FERN_NAH,
  md5570: FERN_NAH,
  md6200: FERN_NAH_BAU,
  md6500: FERN_NAH_BAU,
  mt3020: FERN_NAH_BAU,
  mt3021: FERN_NAH,
  mt3022: FERN_NAH,
  mt3120: FERN_NAH,
  mt3220: FERN_NAH,
  mt3590: FERN_NAH,
};

/** Źródło danych modelu, gdy inne niż prospekt 2025 (pl: `zrodlo` w modele.ts). */
export const ZRODLO: Record<string, Tlumaczenie> = {
  mt3590: {
    en: "MÄXX manufacturer’s brochure 2024 (May 2024 edition); this model is not in the 2025 brochure",
    de: "MÄXX-Herstellerprospekt 2024 (Stand: 05/2024); im Prospekt 2025 nicht enthalten",
  },
};

/** Pole modelu w języku strony. Brak tłumaczenia przy polskim tekście = błąd builda (żeby nic nie zostało po polsku). */
function tlumacz(m: Model, pole: "zastosowanie" | "zrodlo", j: "pl" | "en" | "de"): string | undefined {
  const pl = m[pole];
  if (j === "pl" || pl == null) return pl;
  const t = (pole === "zastosowanie" ? ZASTOSOWANIE : ZRODLO)[m.slug]?.[j];
  if (!t) throw new Error(`Brak tłumaczenia ${j} pola „${pole}” modelu ${m.slug} (src/dane/modele-tlumaczenia.ts)`);
  return t;
}

export const zastosowanie = (m: Model, j: "pl" | "en" | "de") => tlumacz(m, "zastosowanie", j);
export const zrodloModelu = (m: Model, j: "pl" | "en" | "de") => tlumacz(m, "zrodlo", j);
