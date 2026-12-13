// Metadane stron (canonical, hreflang, Open Graph) i dane strukturalne (JSON-LD) we wszystkich językach.
// Zasady: ~/baza-wiedzy/inbox/seo-dobre-praktyki-i-checklista.md (canonical na siebie, hreflang z wersją bieżącą
// i x-default, pełne URL-e; openGraph łączy się płytko, więc każda strona dostaje pełny obiekt przez spread).
import type { Metadata } from "next";
import type { Model, Os } from "@/dane/typy";
import { adres, GLOWNA, JEZYKI, type Jezyk, KOTWICE, modelu, type Strona, wersje } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { IMPORTER, STRONA } from "./strona";

/** Obraz udostępniania 1200×630 (scripts/og.mjs): pl w public/og/, en i de w public/og/en/ i public/og/de/. */
export const obrazOg = (j: Jezyk, plik: string) => `/og/${j === "pl" ? "" : `${j}/`}${plik}.jpg`;

/** Wspólne pola Open Graph dla języka. */
export const ogWspolne = (j: Jezyk) => ({
  type: "website" as const,
  siteName: STRONA.nazwa,
  locale: slownik(j).ogLocale,
  alternateLocale: JEZYKI.filter((k) => k !== j).map((k) => slownik(k).ogLocale),
  images: [{ url: obrazOg(j, "maxx"), width: 1200, height: 630, alt: slownik(j).meta.tytul }],
});

/** Metadane strony: tytuł, opis, canonical na siebie, wersje językowe (+ x-default), pełny Open Graph. */
export function metadane(
  j: Jezyk,
  s: Strona,
  { tytul, opis, ogTytul, obraz = "maxx" }: { tytul: Metadata["title"]; opis: string; ogTytul: string; obraz?: string },
): Metadata {
  return {
    title: tytul,
    description: opis,
    alternates: { canonical: adres(j, s), languages: wersje(s) },
    openGraph: {
      ...ogWspolne(j),
      title: ogTytul,
      description: opis,
      url: adres(j, s),
      images: [{ url: obrazOg(j, obraz), width: 1200, height: 630, alt: ogTytul }],
    },
  };
}

const ID_IMPORTERA = `${STRONA.url}/#importer`;

/**
 * Główna: WebSite (nazwa marki do wyników) + Organization importera z marką w `brand`. Importer nie jest
 * producentem, więc bez `manufacturer`; bez NIP (brak w danych repo) i bez logo importera (nie mamy go).
 */
export function ldGlowna(j: Jezyk) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${adres(j, GLOWNA)}#witryna`,
        name: STRONA.nazwa,
        alternateName: STRONA.nazwyInne,
        url: adres(j, GLOWNA),
        inLanguage: j,
        publisher: { "@id": ID_IMPORTERA },
      },
      {
        "@type": "Organization",
        "@id": ID_IMPORTERA,
        name: IMPORTER.nazwa,
        legalName: IMPORTER.nazwa,
        url: IMPORTER.www,
        email: IMPORTER.email,
        telephone: IMPORTER.telefony[0].href.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          streetAddress: IMPORTER.ulica,
          postalCode: IMPORTER.kod,
          addressLocality: IMPORTER.miasto,
          addressCountry: "PL",
        },
        contactPoint: IMPORTER.telefony.map((t) => ({
          "@type": "ContactPoint",
          telephone: t.href.replace("tel:", ""),
          contactType: "sales",
        })),
        brand: { "@type": "Brand", name: STRONA.nazwa, logo: `${STRONA.url}/logo-2026.svg` },
      },
    ],
  };
}

/**
 * Strona modelu: Product (bez ofert i ocen, bo strona marki nie sprzedaje; Google nie pokaże rich result, ale typ
 * opisuje stronę) + BreadcrumbList jak widoczna ścieżka (MÄXX / oś / model).
 */
export function ldModelu(j: Jezyk, m: Model, os: Os, opis: string) {
  const t = slownik(j);
  const nazwaOsi = t.os.nazwa[os];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: `MÄXX ${m.nazwa}`,
        brand: { "@type": "Brand", name: STRONA.nazwa },
        category: t.meta.kategoria,
        description: opis,
        image: `${STRONA.url}/obrazy/${m.obraz}-640.webp`,
        url: adres(j, modelu(m.slug)),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STRONA.nazwa, item: adres(j, GLOWNA) },
          {
            "@type": "ListItem",
            position: 2,
            name: nazwaOsi.charAt(0).toUpperCase() + nazwaOsi.slice(1),
            item: `${adres(j, GLOWNA)}#${KOTWICE[j].osie[os]}`,
          },
          { "@type": "ListItem", position: 3, name: m.nazwa },
        ],
      },
    ],
  };
}

/** <script type="application/ld+json"> z zabezpieczeniem „</” w tekstach. */
export const jsonLd = (dane: object) => ({ __html: JSON.stringify(dane).replace(/</g, "\\u003c") });
