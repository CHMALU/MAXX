// Dane opon ciężarowych MÄXX (20 modeli ze starej strony maxxopony.pl).
//
// Źródła:
// 1. Prospekt 2025 („MÄXX Prospekt 2025 DE”, stopka „Stand: 09-2025”, 8 stron) — główne źródło danych
//    technicznych: tabele „Technische Daten” s. 6 (Vorderachse, Trailer) i s. 7 (Hinterachse, Bus, Baustelle),
//    ikony przeznaczenia s. 8 („Achsübersicht”), parametry pogłębiania s. 4 („Profilübersicht”),
//    bieżnikowanie s. 5. Tabele odczytane wizualnie (render 300 dpi), nie z tekstu PDF.
// 2. Prospekt 2024 („MÄXX Prospekt 2024 D”, „Stand: 05-2024”, 4 strony) — tylko tam, gdzie prospekt 2025
//    nie ma rozmiaru (oznaczone komentarzem „// prospekt 2024”).
// 3. Stara strona maxxopony.pl (2023) — wyłącznie masa (komentarz „// masa: stara strona”) oraz dwa zdania
//    opisów, które mają pokrycie w prospekcie (MT3420, MD5550). Pozostałe zdania odrzucone: docs/dane-roznice.md.
//
// Zasada: puste pole (undefined) = źródło tego nie podaje. Niczego nie uzupełniamy z domysłu.
// - pmsf: false tylko tam, gdzie prospekt ma „–” w kolumnie 3PMSF.
// - poglebianie: true dla modeli z tabeli „Profilübersicht” (s. 4, prospekt 2025); u pozostałych modeli
//   prospekt nie podaje pogłębiania, więc pole puste (nie false).
// - Ikona „5t” (5.000 kg Traglast) nie ma pola w typie: rozmiary z tą ikoną mają komentarz „// 5t”,
//   indeks zapisany jak w kolumnie „Load / Speed” (np. „164J”; LI 164 = 5000 kg).
// - Masy nie ma w żadnym prospekcie.
// Kolejność: oś prowadząca, napędowa, naczepa (model z kilkoma osiami według pierwszej z nich), w grupie wg nazwy.

import type { Cecha, Model } from "./typy";

// Wygoda dla komponentów importujących typy razem z danymi (np. KlasaEU.tsx).
export type { Cecha, Klasa, KlasaHalasu, Model, Os, Rozmiar } from "./typy";

// Prospekt 2025, s. 5: „Alle MÄXX Reifen sind im Sinne der Kreislaufwirtschaft runderneuerbar.”
// i „Bei ordnungsgemäßem Umgang kann er bis zu zweimal runderneuert werden.”
const BIEZNIKOWANIE: Cecha = {
  naglowek: "Bieżnikowanie",
  tekst: "Oponę można bieżnikować, przy prawidłowej eksploatacji do dwóch razy.",
};

// M+S i 3PMSF (ikony s. 8, kolumny w tabelach) są w polach rozmiarów i w „Oznaczeniach” na stronie modelu.

// Ikona „5.000 kg Traglast” (s. 8 i kolumna z ikoną 5t w tabeli Trailer, s. 6) przy indeksie 164.
const NOSNOSC_5T: Cecha = {
  naglowek: "Nośność 5 t",
  tekst: "Nośność 5000 kg na oponę (indeks nośności 164).",
};

// Prospekt 2025, s. 4 „Profilübersicht”: Nachschneidetiefe / -breite / -radius.
const poglebianie = (glebokosc: string, szerokosc: string, promien: string): Cecha => ({
  naglowek: "Pogłębianie bieżnika",
  tekst: `Bieżnik można pogłębić: głębokość nacięcia ${glebokosc} mm, szerokość ${szerokosc} mm, promień ${promien} mm.`,
});

export const MODELE: Model[] = [
  // ───────────────────────────── oś prowadząca ─────────────────────────────
  {
    // Prospekt 2025: s. 6 (Vorderachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr), s. 4 (pogłębianie).
    slug: "mf4250",
    nazwa: "MF4250",
    staryAdres: "MF4250",
    obraz: "mf4250",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "315/70R22.5",
        osie: ["prowadząca"],
        indeks: "156/150L",
        indeksAlt: "154/150M",
        glebokosc: 15.5,
        masa: 62, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
      {
        rozmiar: "315/80R22.5",
        osie: ["prowadząca"],
        indeks: "158/150L",
        indeksAlt: "154/150M",
        glebokosc: 15.5,
        masa: 70, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Vorderachse), s. 8 (ikony: M+S, Fernverkehr, Nahverkehr; bez 3PMSF).
    // Brak w „Profilübersicht” (s. 4), więc pogłębianie nieznane.
    slug: "mf4550",
    nazwa: "MF4550",
    staryAdres: "MF4550",
    obraz: "mf4550",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "295/80R22.5",
        osie: ["prowadząca"],
        indeks: "154/149M",
        glebokosc: 16,
        masa: 56, // masa: stara strona
        opor: "D",
        przyczepnosc: "C",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: false,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Vorderachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, 5t), s. 4 (pogłębianie).
    // Stara strona miała tu dane skopiowane z MF4550 (295/80R22.5) — pominięte.
    slug: "mft3030",
    nazwa: "MFT3030",
    staryAdres: "MFT3030",
    obraz: "mft3030",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [NOSNOSC_5T, poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/65R22.5", // nowy względem starej strony
        osie: ["prowadząca"],
        indeks: "164K",
        indeksAlt: "160L",
        glebokosc: 12.5,
        opor: "C",
        przyczepnosc: "B",
        halas: 70,
        klasaHalasu: "A",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Vorderachse i Trailer — te same rozmiary i wartości), s. 8 (ikony w obu grupach:
    // 3PMSF, M+S, Fernverkehr, Nahverkehr, Winterreifen), s. 4 (pogłębianie, VA i Trailer: 3 / 6–8 / 4 mm).
    // Kolumna „ice grip”: „–”.
    slug: "mft3050",
    nazwa: "MFT3050",
    staryAdres: "MFT3050",
    obraz: "mft3050",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [
      { naglowek: "Opona zimowa", tekst: "Opona zimowa z oznaczeniem M+S i symbolem 3PMSF." },
      { naglowek: "Oś prowadząca i naczepa", tekst: "Oba rozmiary są przeznaczone na oś prowadzącą i na naczepę." },
      poglebianie("3", "6–8", "4"),
      BIEZNIKOWANIE,
    ],
    rozmiary: [
      {
        rozmiar: "385/55R22.5",
        osie: ["prowadząca", "naczepa"],
        indeks: "160K",
        glebokosc: 14.5,
        masa: 68, // masa: stara strona
        opor: "C",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
      {
        rozmiar: "385/65R22.5", // 5t (tylko w wierszu Trailer, s. 6; brak ikony 5t przy MFT3050 na s. 8)
        osie: ["prowadząca", "naczepa"],
        indeks: "164K",
        glebokosc: 15,
        masa: 77, // masa: stara strona
        opor: "C",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (sekcja Baustelle: 385/65 = VA, 445/65 = TR), s. 8 (ikony w grupach Vorderachse
    // i Trailer: 3PMSF, M+S, Nahverkehr, Baustelle). Brak w „Profilübersicht” (s. 4).
    slug: "mft3520",
    nazwa: "MFT3520",
    staryAdres: "MFT3520",
    obraz: "mft3520",
    zastosowanie: "do transportu regionalnego i budowlanego",
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/65R22.5", // prospekt 2024 podawał ten rozmiar także na naczepę (TR); 2025 tylko VA
        osie: ["prowadząca"],
        indeks: "160K",
        indeksAlt: "158L",
        glebokosc: 18,
        masa: 77, // masa: stara strona
        opor: "C",
        przyczepnosc: "C",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
      {
        rozmiar: "445/65R22.5", // prospekt 2024: ikona 5t i przypis „Traglast 5.850 kg”; 2025 bez tych oznaczeń
        osie: ["naczepa"],
        indeks: "169K",
        glebokosc: 18,
        masa: 93, // masa: stara strona
        opor: "D",
        przyczepnosc: "C",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Vorderachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, 5t), s. 4 (pogłębianie).
    slug: "mt3130",
    nazwa: "MT3130",
    staryAdres: "MT3130",
    obraz: "mt3130",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [NOSNOSC_5T, poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/55R22.5",
        osie: ["prowadząca"],
        indeks: "164K",
        indeksAlt: "158L",
        glebokosc: 12.5,
        masa: 68, // masa: stara strona
        opor: "C",
        przyczepnosc: "B",
        halas: 71,
        klasaHalasu: "A",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Vorderachse i Trailer — te same rozmiary i wartości), s. 8 (ikony w obu grupach:
    // 3PMSF, M+S, Fernverkehr, Nahverkehr), s. 4 (pogłębianie, VA i Trailer: 2,5 / 6 / 3 mm).
    // Indeksy (np. 126/124M z drugim zestawem 135/133L, 146/146F) przepisane dokładnie jak w prospekcie
    // 2025 (w prospekcie 2024 tak samo, poza 245/70 TR: tam „143/141L”).
    slug: "mt3420",
    nazwa: "MT3420",
    staryAdres: "MT3420",
    obraz: "mt3420",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [
      // Zdanie ze starej strony, skrócone do treści z pokryciem (osie VA i TR, M+S i 3PMSF).
      {
        naglowek: "Oś prowadząca i naczepa",
        tekst: "Do stosowania na osi prowadzącej i na naczepie, także zimą (oznaczenia M+S i 3PMSF).",
      },
      poglebianie("2,5", "6", "3"),
      BIEZNIKOWANIE,
    ],
    rozmiary: [
      {
        rozmiar: "215/75R17.5",
        osie: ["prowadząca", "naczepa"],
        indeks: "126/124M",
        indeksAlt: "135/133L",
        glebokosc: 13,
        masa: 28, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
      {
        rozmiar: "235/75R17.5",
        osie: ["prowadząca", "naczepa"],
        indeks: "143/141L",
        indeksAlt: "146/146F",
        glebokosc: 13,
        masa: 30, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
      {
        rozmiar: "245/70R17.5",
        osie: ["prowadząca", "naczepa"],
        indeks: "143/141K",
        indeksAlt: "146/146F",
        glebokosc: 13,
        masa: 32, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },

  // ───────────────────────────── oś napędowa ─────────────────────────────
  {
    // Prospekt 2025: s. 7 (Hinterachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr), s. 4 (pogłębianie).
    slug: "md5250",
    nazwa: "MD5250",
    staryAdres: "MD5250",
    obraz: "md5250",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "315/70R22.5",
        osie: ["napędowa"],
        indeks: "154/150M",
        glebokosc: 19.5,
        masa: 66, // masa: stara strona
        opor: "D",
        przyczepnosc: "C",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
      {
        rozmiar: "315/80R22.5",
        osie: ["napędowa"],
        indeks: "156/150L",
        indeksAlt: "154/150M",
        glebokosc: 21.5,
        masa: 76, // masa: stara strona
        opor: "D",
        przyczepnosc: "C",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (Hinterachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr). Brak w s. 4.
    slug: "md5510",
    nazwa: "MD5510",
    staryAdres: "MD5510",
    obraz: "md5510",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "295/80R22.5",
        osie: ["napędowa"],
        indeks: "152/149L",
        glebokosc: 19,
        masa: 57, // masa: stara strona
        opor: "E",
        przyczepnosc: "B",
        halas: 73,
        klasaHalasu: "A",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (Hinterachse), s. 8 (ikony: 3PMSF, M+S, Winterreifen, Fernverkehr; bez Nahverkehr).
    // Brak w s. 4.
    slug: "md5550",
    nazwa: "MD5550",
    staryAdres: "MD5550",
    obraz: "md5550",
    zastosowanie: "do transportu dalekobieżnego",
    cechy: [
      // Zdanie ze starej strony („Najlepsze dopasowanie do zimowych warunków…”) bez superlatywów;
      // pokrycie: ikona „Winterreifen” i oznaczenia M+S, 3PMSF.
      { naglowek: "Opona zimowa", tekst: "Opona zimowa z oznaczeniem M+S i symbolem 3PMSF." },
      BIEZNIKOWANIE,
    ],
    rozmiary: [
      {
        rozmiar: "315/70R22.5",
        osie: ["napędowa"],
        indeks: "154/150K",
        indeksAlt: "152/148L",
        glebokosc: 19,
        masa: 62, // masa: stara strona
        opor: "E",
        przyczepnosc: "C",
        halas: 73,
        klasaHalasu: "A",
        mPlusS: true,
        pmsf: true,
      },
      {
        rozmiar: "315/80R22.5",
        osie: ["napędowa"],
        indeks: "156/153K",
        indeksAlt: "154/151L",
        glebokosc: 21,
        masa: 71, // masa: stara strona
        opor: "E",
        przyczepnosc: "C",
        halas: 73,
        klasaHalasu: "A",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (Hinterachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr). Brak w s. 4.
    slug: "md5560",
    nazwa: "MD5560",
    staryAdres: "MD5560",
    obraz: "md5560",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      {
        // Prospekt 2025, przypis 2 przy „MD5560²”: „Profil in dieser Größe läuft aus.” (rozmiar wycofywany)
        rozmiar: "295/60R22.5",
        osie: ["napędowa"],
        indeks: "150/147K",
        indeksAlt: "149/146L",
        glebokosc: 19,
        masa: 50, // masa: stara strona
        opor: "E",
        przyczepnosc: "B",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
      {
        rozmiar: "315/60R22.5",
        osie: ["napędowa"],
        indeks: "154/150L",
        indeksAlt: "152/148M",
        glebokosc: 18,
        masa: 58, // masa: stara strona
        opor: "E",
        przyczepnosc: "B",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (Hinterachse), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr). Brak w s. 4.
    slug: "md5570",
    nazwa: "MD5570",
    staryAdres: "MD5570",
    obraz: "md5570",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "215/75R17.5",
        osie: ["napędowa"],
        indeks: "128/126M",
        glebokosc: 15,
        masa: 28, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
      {
        rozmiar: "235/75R17.5",
        osie: ["napędowa"],
        indeks: "132/130M",
        glebokosc: 16,
        masa: 32, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
      {
        rozmiar: "245/70R17.5",
        osie: ["napędowa"],
        indeks: "136/134M",
        glebokosc: 15,
        masa: 33, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (sekcja Baustelle, HA), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, Baustelle),
    // s. 4 (pogłębianie: 3 / 10 / 4 mm).
    slug: "md6200",
    nazwa: "MD6200",
    staryAdres: "MD6200",
    obraz: "md6200",
    zastosowanie: "do transportu dalekobieżnego, regionalnego i budowlanego",
    cechy: [poglebianie("3", "10", "4"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "315/80R22.5",
        osie: ["napędowa"],
        indeks: "156/150M",
        glebokosc: 21.5,
        masa: 74, // masa: stara strona
        opor: "D",
        przyczepnosc: "B",
        halas: 75,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 7 (sekcja Baustelle, HA), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, Baustelle).
    // Brak w s. 4.
    slug: "md6500",
    nazwa: "MD6500",
    staryAdres: "MD6500",
    obraz: "md6500",
    zastosowanie: "do transportu dalekobieżnego, regionalnego i budowlanego",
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "13R22.5",
        osie: ["napędowa"],
        indeks: "156/151K",
        glebokosc: 23,
        masa: 74, // masa: stara strona
        opor: "E",
        przyczepnosc: "C",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
      {
        rozmiar: "295/80R22.5",
        osie: ["napędowa"],
        indeks: "152/149K",
        glebokosc: 22,
        masa: 65, // masa: stara strona
        opor: "E",
        przyczepnosc: "C",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },

  // ───────────────────────────── naczepa ─────────────────────────────
  {
    // Prospekt 2025: s. 6 (Trailer), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, Baustelle, 5t). Brak w s. 4.
    // Stara strona miała tu dane skopiowane z MT3021 (w tym 385/55R22.5 i masy) — pominięte.
    slug: "mt3020",
    nazwa: "MT3020",
    staryAdres: "MT3020",
    obraz: "mt3020",
    zastosowanie: "do transportu dalekobieżnego, regionalnego i budowlanego",
    cechy: [NOSNOSC_5T, BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/65R22.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 14.5,
        opor: "D",
        przyczepnosc: "C",
        halas: 74,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Trailer), s. 8 (ikony: M+S, Fernverkehr, Nahverkehr, 5t; bez 3PMSF), s. 4 (pogłębianie).
    slug: "mt3021",
    nazwa: "MT3021",
    staryAdres: "MT3021",
    obraz: "mt3021",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [NOSNOSC_5T, poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/55R22.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 15,
        masa: 69, // masa: stara strona
        opor: "B",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: false,
        poglebianie: true,
      },
      {
        rozmiar: "385/65R22.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 18,
        masa: 81, // masa: stara strona
        opor: "B",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: false,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Trailer), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, 5t), s. 4 (pogłębianie).
    slug: "mt3022",
    nazwa: "MT3022",
    staryAdres: "MT3022",
    obraz: "mt3022",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [NOSNOSC_5T, poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/65R22.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 18,
        masa: 78, // masa: stara strona
        opor: "C",
        przyczepnosc: "B",
        halas: 72,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Trailer), s. 8 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr, 5t), s. 4 (pogłębianie).
    slug: "mt3120",
    nazwa: "MT3120",
    staryAdres: "MT3120",
    obraz: "mt3120",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [NOSNOSC_5T, poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "385/55R22.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 14.5,
        masa: 70, // masa: stara strona
        opor: "C",
        przyczepnosc: "B",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
        poglebianie: true,
      },
    ],
  },
  {
    // Prospekt 2025: s. 6 (Trailer), s. 8 (ikony: M+S, Fernverkehr, Nahverkehr, 5t; bez 3PMSF), s. 4 (pogłębianie).
    slug: "mt3220",
    nazwa: "MT3220",
    staryAdres: "MT3220",
    obraz: "mt3220",
    zastosowanie: "do transportu dalekobieżnego i regionalnego",
    cechy: [NOSNOSC_5T, poglebianie("3", "6–8", "3"), BIEZNIKOWANIE],
    rozmiary: [
      {
        rozmiar: "435/50R19.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 12.5,
        masa: 69, // masa: stara strona
        opor: "B",
        przyczepnosc: "B",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: false,
        poglebianie: true,
      },
      {
        rozmiar: "445/45R19.5", // 5t
        osie: ["naczepa"],
        indeks: "164J",
        glebokosc: 12.5,
        masa: 70, // masa: stara strona
        opor: "B",
        przyczepnosc: "B",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: false,
        poglebianie: true,
      },
    ],
  },
  {
    // Brak w prospekcie 2025 (ani w tabelach, ani w „Achsübersicht”).
    // Prospekt 2024: s. 3 (Trailer), s. 4 (ikony: 3PMSF, M+S, Fernverkehr, Nahverkehr).
    // Bieżnikowanie: prospekt 2025, s. 5 („Alle MÄXX Reifen … runderneuerbar”).
    slug: "mt3590",
    nazwa: "MT3590",
    staryAdres: "MT3590",
    obraz: "mt3590",
    zastosowanie: "do transportu dalekobieżnego i regionalnego", // prospekt 2024
    cechy: [BIEZNIKOWANIE],
    rozmiary: [
      // prospekt 2024
      {
        rozmiar: "385/65R22.5",
        osie: ["naczepa"],
        indeks: "160K",
        glebokosc: 13.5,
        masa: 64, // masa: stara strona
        opor: "C",
        przyczepnosc: "C",
        halas: 73,
        klasaHalasu: "B",
        mPlusS: true,
        pmsf: true,
      },
    ],
  },
];
