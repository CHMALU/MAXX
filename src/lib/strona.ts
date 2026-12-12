// Stałe strony. Kontakt i adres ze starej strony maxxopony.pl (2023) i chmal.pl. Teksty w językach: src/i18n/slownik.ts.
export const STRONA = {
  url: "https://maxxopony.pl",
  nazwa: "MÄXX",
  /** Inne zapisy nazwy marki (WebSite.alternateName). */
  nazwyInne: ["MAXX", "Maxx"],
};

export const IMPORTER = {
  nazwa: "Hurtownia Ogumienia i Szyb Chmal sp.j.",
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
