// Stałe strony. Kontakt i adres ze starej strony maxxopony.pl (2023) i chmal.pl. Teksty w językach: src/i18n/slownik.ts.
export const STRONA = {
  url: "https://maxxopony.pl",
  nazwa: "MÄXX",
  /** Inne zapisy nazwy marki (WebSite.alternateName). */
  nazwyInne: ["MAXX", "Maxx"],
};

/** „Gdzie kupić” (decyzja Dawida 13.12): portal B2B grupy dla firm, sklep internetowy dla klientów indywidualnych
 * (kategoria opon ciężarowych; marki MÄXX i WellPlus są w jej filtrach, sprawdzone 2026-12-13). */
export const SKLEPY = {
  firmy: "https://oponyipc.pl/",
  indywidualni: "https://zielonaopona.pl/opony?typ=15",
};

export const IMPORTER = {
  nazwa: "Hurtownia Ogumienia i Szyb Chmal sp.j.",
  /** Do tekstu na stronie: bez łamania po „i” i przed „sp.j.” (we wszystkich językach); `nazwa` do danych strukturalnych. */
  nazwaWTekscie: "Hurtownia Ogumienia i\u00a0Szyb Chmal\u00a0sp.j.",
  ulica: "ul. Gospodarcza 11",
  kod: "68-200",
  miasto: "Żary",
  kodMiasto: "68-200 Żary",
  /** Opisy numerów (stacjonarny, komórkowy) w słowniku: `kontakt.telefony`. */
  telefony: [
    { wyswietl: "+48 68 479 22 22", href: "tel:+48684792222" },
    { wyswietl: "+48 600 931 000", href: "tel:+48600931000" },
  ],
  // Adres ze starej strony; skrzynka maxx@chmal.pl nie istnieje na serwerze (może być przekierowaniem) — decyzja Dawida.
  email: "maxx@chmal.pl",
  www: "https://chmal.pl",
  mapa: "https://www.google.com/maps/search/?api=1&query=Gospodarcza%2011%2C%2068-200%20%C5%BBary",
};
