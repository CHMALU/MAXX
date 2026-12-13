// Języki i adresy stron (bez danych opon, więc wolno importować w komponentach klienta).
// pl bez prefiksu (adresy jak przed wersjami językowymi, 301 ze starej strony w .htaccess), en pod /en, de pod /de.
import type { Os } from "@/dane/typy";
import { STRONA } from "@/lib/strona";

export const JEZYKI = ["pl", "en", "de"] as const;
export type Jezyk = (typeof JEZYKI)[number];
/** Języki z prefiksem w adresie (segment [lang]). */
export const OBCE = ["en", "de"] as const;

/** x-default: wersja dla przeglądarek w języku, którego nie ma. Tymczasowo en (decyzja Dawida, docs/v2-decyzje.md). */
export const X_DEFAULT: Jezyk = "en";

/** Segment listy rozmiarów i stron modeli: /opony/mt3420, /en/tyres/mt3420, /de/reifen/mt3420. */
export const SEGMENT_OPON: Record<Jezyk, string> = { pl: "opony", en: "tyres", de: "reifen" };

export type Strona =
  | { typ: "glowna" }
  | { typ: "rozmiary" }
  | { typ: "model"; slug: string }
  /** Poradnik jest tylko po polsku: w innym języku adres prowadzi na stronę główną tego języka (przełącznik). */
  | { typ: "poradnik" }
  | { typ: "artykul"; slug: string };
export const PORADNIK: Strona = { typ: "poradnik" };
export const artykulu = (slug: string): Strona => ({ typ: "artykul", slug });
export const GLOWNA: Strona = { typ: "glowna" };
export const ROZMIARY: Strona = { typ: "rozmiary" };
export const modelu = (slug: string): Strona => ({ typ: "model", slug });

/** Ścieżka strony w języku: „/”, „/en”, „/opony”, „/en/tyres/mt3420”. */
export function sciezka(j: Jezyk, s: Strona): string {
  const prefiks = j === "pl" ? "" : `/${j}`;
  if (s.typ === "glowna") return prefiks || "/";
  if (s.typ === "poradnik" || s.typ === "artykul")
    return j !== "pl" ? prefiks : `/poradnik${s.typ === "artykul" ? `/${s.slug}` : ""}`;
  const lista = `${prefiks}/${SEGMENT_OPON[j]}`;
  return s.typ === "rozmiary" ? lista : `${lista}/${s.slug}`;
}

/** Pełny adres (canonical, hreflang, sitemap): główna pl bez ukośnika, jak dotąd. */
export const adres = (j: Jezyk, s: Strona) => {
  const p = sciezka(j, s);
  return STRONA.url + (p === "/" ? "" : p);
};

/** Mapa hreflang: wszystkie wersje łącznie z bieżącą + x-default. */
export const wersje = (s: Strona) => ({
  pl: adres("pl", s),
  en: adres("en", s),
  de: adres("de", s),
  "x-default": adres(X_DEFAULT, s),
});

/** Strona z adresu (przełącznik języka): „/en/tyres/mt3420” → en, model mt3420. Nieznany adres → główna. */
export function rozpoznaj(p: string): { j: Jezyk; s: Strona } {
  const cz = p.split(/[?#]/)[0].split("/").filter(Boolean);
  const j: Jezyk = cz[0] === "en" || cz[0] === "de" ? cz[0] : "pl";
  if (j !== "pl") cz.shift();
  if (j === "pl" && cz[0] === "poradnik" && cz.length <= 2) return { j, s: cz[1] ? artykulu(cz[1]) : PORADNIK };
  if (cz[0] !== SEGMENT_OPON[j] || cz.length > 2) return { j, s: GLOWNA };
  return { j, s: cz[1] ? modelu(cz[1]) : ROZMIARY };
}

/** Filtry listy rozmiarów w adresie: nazwy parametrów i wartości osi tłumaczone, rozmiar i obręcz jak w pl. */
export const PARAMETRY: Record<Jezyk, { rozmiar: string; os: string; obrecz: string }> = {
  pl: { rozmiar: "rozmiar", os: "os", obrecz: "obrecz" },
  en: { rozmiar: "size", os: "axle", obrecz: "rim" },
  de: { rozmiar: "groesse", os: "achse", obrecz: "felge" },
};
export const OS_W_ADRESIE: Record<Jezyk, Record<Os, string>> = {
  pl: { prowadząca: "prowadząca", napędowa: "napędowa", naczepa: "naczepa", wszystkie: "wszystkie" },
  en: { prowadząca: "steer", napędowa: "drive", naczepa: "trailer", wszystkie: "all-positions" },
  de: { prowadząca: "lenkachse", napędowa: "antriebsachse", naczepa: "trailer", wszystkie: "alle-positionen" },
};

/** Rozmiar w adresie filtra: „315/80R22.5” ↔ „315-80r22-5” (/opony?rozmiar=315-80r22-5). */
export const rozmiarSlug = (r: string) => r.toLowerCase().replace(/[/.]/g, "-");

/** Kotwice widoczne w adresie (filtr osi na głównej /#napedowa, sekcje). Atrybuty data-* zostają po polsku. */
export const KOTWICE: Record<
  Jezyk,
  { tresc: string; biezniki: string; osie: Record<Os, string>; rozmiary: string; legenda: string; kontakt: string }
> = {
  pl: {
    tresc: "tresc",
    biezniki: "biezniki",
    osie: { prowadząca: "prowadzaca", napędowa: "napedowa", naczepa: "naczepa", wszystkie: "wszystkie-osie" },
    rozmiary: "rozmiary",
    legenda: "legenda",
    kontakt: "kontakt",
  },
  en: {
    tresc: "content",
    biezniki: "tread-patterns",
    osie: { prowadząca: "steer-axle", napędowa: "drive-axle", naczepa: "trailer", wszystkie: "all-positions" },
    rozmiary: "sizes",
    legenda: "markings",
    kontakt: "contact",
  },
  de: {
    tresc: "inhalt",
    biezniki: "profile",
    osie: { prowadząca: "lenkachse", napędowa: "antriebsachse", naczepa: "trailer", wszystkie: "alle-positionen" },
    rozmiary: "groessen",
    legenda: "kennzeichnung",
    kontakt: "kontakt",
  },
};

/** Klucz osi w atrybutach data-* (filtr CSS w globals.css): ten sam we wszystkich językach. */
export const OS_DATA: Record<Os, string> = KOTWICE.pl.osie;
