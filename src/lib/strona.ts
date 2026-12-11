// Stałe strony. Kontakt i adres ze starej strony maxxopony.pl (2023) i chmal.pl.
export const STRONA = {
  url: "https://maxxopony.pl",
  nazwa: "MÄXX",
  opisDomyslny:
    "Opony ciężarowe MÄXX na oś prowadzącą, napędową i naczepę: rozmiary, indeksy nośności, głębokość bieżnika i etykieta UE. Importer w Polsce: Hurtownia Ogumienia i Szyb Chmal w Żarach.",
};

export const IMPORTER = {
  nazwa: "Hurtownia Ogumienia i Szyb Chmal sp.j.",
  ulica: "ul. Gospodarcza 11",
  kodMiasto: "68-200 Żary",
  telefony: [
    { wyswietl: "+48 68 479 22 22", href: "tel:+48684792222", opis: "stacjonarny" },
    { wyswietl: "+48 600 931 000", href: "tel:+48600931000", opis: "komórkowy" },
  ],
  // Adres ze starej strony; skrzynka maxx@chmal.pl nie istnieje na serwerze (może być przekierowaniem) — decyzja Dawida.
  email: "maxx@chmal.pl",
  www: "https://chmal.pl",
  mapa: "https://www.google.com/maps/search/?api=1&query=Gospodarcza%2011%2C%2068-200%20%C5%BBary",
};

/** Skąd są dane techniczne (pokazywane pod tabelami). */
export const ZRODLO_DANYCH = "prospekt producenta MÄXX 2025 (stan 09.2025)";

/** Masa opon: prospekty jej nie podają, wartości są ze starej strony importera (2023). */
export const ZRODLO_MASY = "dane importera z\u00a02023 r. (prospekt jej nie podaje)";
