import type { Model, Os, Rozmiar } from "./typy";
import { MODELE } from "./modele";
import { OSIE } from "./osie";

export { OSIE, OS_ID, OS_KROTKO, OS_NA, OS_NAZWA, osieNa } from "./osie";

/** Osie modelu w stałej kolejności (suma osi jego rozmiarów). */
export const osieModelu = (m: Model): Os[] => OSIE.filter((o) => m.rozmiary.some((r) => r.osie.includes(o)));

export const model = (slug: string) => MODELE.find((m) => m.slug === slug);

export type WierszZModelem = Rozmiar & { model: Model };
export const wszystkieRozmiary = (): WierszZModelem[] =>
  MODELE.flatMap((m) => m.rozmiary.map((r) => ({ ...r, model: m })));

/** „315/80R22.5” → „22.5”. */
export const obrecz = (rozmiar: string) => rozmiar.split("R")[1];

export const czyWszystkie = (pole: "mPlusS" | "pmsf") => MODELE.every((m) => m.rozmiary.every((r) => r[pole]));

/** Prospekt 2025, s. 5: wszystkie opony MÄXX można bieżnikować, przy prawidłowej eksploatacji do dwóch razy. */
export const BIEZNIKOWANIE = "do dwóch razy (dotyczy wszystkich opon MÄXX)";

/** Krótkie wyróżniki modelu z danych (do kafli): budowa, zimowa, 5 t. Bez przymiotników ocennych. */
export function wyrozniki(m: Model): string[] {
  return [
    m.zastosowanie?.includes("budowl") && "budowa",
    m.zimowa && "zimowa",
    m.nosnosc5t && "nośność 5\u00a0t",
  ].filter((x): x is string => Boolean(x));
}

/** Zakres głębokości bieżnika modelu: „15,5 mm”, „13–16 mm”; undefined, gdy brak danych. */
export function zakresGlebokosci(m: Model): string | undefined {
  const g = m.rozmiary.map((r) => r.glebokosc).filter((x): x is number => x != null);
  if (!g.length) return undefined;
  const f = (n: number) => n.toLocaleString("pl-PL");
  const [min, max] = [Math.min(...g), Math.max(...g)];
  return `${min === max ? f(min) : `${f(min)}–${f(max)}`}\u00a0mm`;
}

/** Rozmiar w adresie filtra: „315/80R22.5” ↔ „315-80r22-5” (/opony?rozmiar=315-80r22-5). */
export const rozmiarSlug = (r: string) => r.toLowerCase().replace(/[/.]/g, "-");

/** Unikalne rozmiary posortowane: obręcz, szerokość, profil. */
export const unikalneRozmiary = (wiersze: Rozmiar[]) => [...new Set(wiersze.map((r) => r.rozmiar))];
