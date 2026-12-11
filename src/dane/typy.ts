// Typy danych opon MÄXX. Dane: src/dane/modele.ts (źródła opisane w nagłówku tamtego pliku).

export type Klasa = "A" | "B" | "C" | "D" | "E";
export type KlasaHalasu = "A" | "B" | "C";
/** Oś według prospektu producenta: VA = prowadząca, HA = napędowa, TR = naczepa, AP = wszystkie osie. */
export type Os = "prowadząca" | "napędowa" | "naczepa" | "wszystkie";

export interface Rozmiar {
  /** Zapis bez spacji, z kropką: „315/80R22.5”, „13R22.5”. */
  rozmiar: string;
  /** Osie, na które prospekt podaje ten rozmiar (np. MT3420 na prowadzącą i naczepę). */
  osie: Os[];
  /** Indeks nośności i prędkości, np. „156/150L”. */
  indeks: string;
  /** Drugi zestaw z nawiasu w prospekcie, np. „154/150M” (bez nawiasów). */
  indeksAlt?: string;
  /** Głębokość bieżnika w mm. */
  glebokosc?: number;
  /** Masa w kg (tylko jeśli podaje ją źródło). */
  masa?: number;
  /** Etykieta UE: opór toczenia, przyczepność na mokrym, hałas w dB i klasa hałasu. */
  opor?: Klasa;
  przyczepnosc?: Klasa;
  halas?: number;
  klasaHalasu?: KlasaHalasu;
  mPlusS?: boolean;
  pmsf?: boolean;
  /** Pogłębianie bieżnika (nachschneidbar), jeśli prospekt podaje dla rozmiaru. */
  poglebianie?: boolean;
  /** Oznaczony w prospekcie jako nowość („NEU”). */
  nowosc?: boolean;
}

/** Parametry pogłębiania bieżnika z prospektu (s. 4 „Profilübersicht”), w mm. */
export interface Poglebianie {
  glebokosc: string;
  szerokosc: string;
  promien: string;
}

export interface Model {
  /** Adres strony: małe litery, np. „mt3420” → /opony/mt3420. */
  slug: string;
  /** Nazwa jak u producenta, np. „MT3420”. */
  nazwa: string;
  /** Adres na starej stronie bez rozszerzenia (do przekierowania 301), np. „MT3420”. */
  staryAdres?: string;
  /** Nazwa obrazu w zasoby/obrazy (bez rozszerzenia). */
  obraz: string;
  /** Z ikon przeznaczenia w prospekcie, gotowe do zdania „Opona na oś … <zastosowanie>.” */
  zastosowanie?: string;
  /** Ikona „Winterreifen” w prospekcie. */
  zimowa?: boolean;
  /** Ikona „5.000 kg Traglast” (indeks nośności 164). */
  nosnosc5t?: boolean;
  /** Parametry pogłębiania; brak = prospekt nie podaje (nie znaczy „nie wolno”). */
  poglebianie?: Poglebianie;
  /** Źródło danych, gdy inne niż prospekt 2025 (np. „prospekt producenta MÄXX 2024”). */
  zrodlo?: string;
  rozmiary: Rozmiar[];
}
