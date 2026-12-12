import type { Model, Os, Rozmiar } from "./typy";
import { MODELE } from "./modele";
import { OSIE } from "./osie";
import type { Jezyk } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { liczba } from "@/lib/format";

export { OSIE } from "./osie";
export { rozmiarSlug } from "@/i18n/adresy";

/** Osie modelu w stałej kolejności (suma osi jego rozmiarów). */
export const osieModelu = (m: Model): Os[] => OSIE.filter((o) => m.rozmiary.some((r) => r.osie.includes(o)));

export const model = (slug: string) => MODELE.find((m) => m.slug === slug);

export type WierszZModelem = Rozmiar & { model: Model };
export const wszystkieRozmiary = (): WierszZModelem[] =>
  MODELE.flatMap((m) => m.rozmiary.map((r) => ({ ...r, model: m })));

/** „315/80R22.5” → „22.5”. */
export const obrecz = (rozmiar: string) => rozmiar.split("R")[1];

export const czyWszystkie = (pole: "mPlusS" | "pmsf") => MODELE.every((m) => m.rozmiary.every((r) => r[pole]));

/** Krótkie wyróżniki modelu z danych (do kafli): budowa, zimowa, 5 t. Bez przymiotników ocennych. */
export function wyrozniki(m: Model, j: Jezyk = "pl"): string[] {
  const w = slownik(j).karta.wyrozniki;
  return [m.zastosowanie?.includes("budowl") && w.budowa, m.zimowa && w.zimowa, m.nosnosc5t && w.nosnosc5t].filter(
    (x): x is string => Boolean(x),
  );
}

/** Zakres głębokości bieżnika modelu: „15,5 mm”, „13–16 mm” (en „15.5 mm”); undefined, gdy brak danych. */
export function zakresGlebokosci(m: Model, j: Jezyk = "pl"): string | undefined {
  const g = m.rozmiary.map((r) => r.glebokosc).filter((x): x is number => x != null);
  if (!g.length) return undefined;
  const f = (n: number) => liczba(n, j);
  const [min, max] = [Math.min(...g), Math.max(...g)];
  return `${min === max ? f(min) : `${f(min)}–${f(max)}`}\u00a0mm`;
}

/** Unikalne rozmiary posortowane: obręcz, szerokość, profil. */
export const unikalneRozmiary = (wiersze: Rozmiar[]) => [...new Set(wiersze.map((r) => r.rozmiar))];
