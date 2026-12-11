import type { Model, Os, Rozmiar } from "./typy";
import { MODELE } from "./modele";
import { OSIE } from "./osie";

export { OSIE, OS_NA, OS_NAZWA, osieNa } from "./osie";

/** Osie modelu w stałej kolejności (suma osi jego rozmiarów). */
export const osieModelu = (m: Model): Os[] => OSIE.filter((o) => m.rozmiary.some((r) => r.osie.includes(o)));

export const model = (slug: string) => MODELE.find((m) => m.slug === slug);

export type WierszZModelem = Rozmiar & { model: Model };
export const wszystkieRozmiary = (): WierszZModelem[] =>
  MODELE.flatMap((m) => m.rozmiary.map((r) => ({ ...r, model: m })));

/** „315/80R22.5” → „22.5”. */
export const obrecz = (rozmiar: string) => rozmiar.split("R")[1];

export const czyWszystkie = (pole: "mPlusS" | "pmsf") => MODELE.every((m) => m.rozmiary.every((r) => r[pole]));
