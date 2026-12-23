// Słownik interfejsu: pl (tekst jak przed wersjami językowymi), en, de. Bez danych opon (tłumaczenia opisów modeli są
// w src/dane/modele-tlumaczenia.ts), więc wolno go importować w komponentach klienta.
// Terminy niemieckie: pozycje osi branżowo Lenkachse (prowadząca) i Antriebsachse (napędowa), choć prospekt producenta
// (MÄXX Prospekt 2024 D, 2025 DE) pisze Vorderachse/Hinterachse; z prospektu: Trailer, alle Positionen, Profiltiefe,
// Nachschneiden, Runderneuerung, Traglast, Winterreifen, Fernverkehr, Baustelle. Regionalverkehr zamiast „Nahverkehr”
// (w prospekcie tylko podpis ikony; w zdaniu „Fern- und Regionalverkehr”). „Betriebskennung” = indeks nośności
// i prędkości. Jedno słowo „Kennzeichnung” (prospekt: „M+S-/3PMSF-Kennung”), łącznik w złożeniach z marką
// („MÄXX-Reifen”, „MÄXX-Herstellerprospekt”; na stronie bez łamania po łączniku: src/lib/marka.tsx).
// Angielskie: terminy branżowe (steer/drive axle, trailer, load index, EU tyre label), prospektu en nie ma; oś
// jako przymiotnik w tytułach i zdaniach („steer and trailer tyre”, EN_PRZYM).
// Teksty en i de do przejrzenia przez native speakera z branży (docs/v2-decyzje.md).
import type { Os } from "@/dane/typy";
import { dwieFormy, odmiana } from "@/lib/format";
import type { Jezyk } from "./adresy";

const N = " ";

/** „a, b i c” / „a, b and c” / „a, b und c”. */
const lista = (x: string[], i: string) => (x.length > 1 ? `${x.slice(0, -1).join(", ")} ${i} ${x.at(-1)}` : x[0]);

/** en: oś jako przymiotnik („steer and trailer tyre”, „Other drive patterns”); rzeczowniki w `os.nazwa`. */
const EN_PRZYM: Record<Os, string> = {
  prowadząca: "steer",
  napędowa: "drive",
  naczepa: "trailer",
  wszystkie: "all-position",
};
const enPrzym = (osie: Os[]) =>
  lista(
    osie.map((o) => EN_PRZYM[o]),
    "and",
  );
/** de: osie z rodzajnikiem w zdaniach („für die Lenkachse und den Trailer”); w nagłówkach i tytułach bez. */
const DE_OSIE_Z_RODZAJNIKIEM: Record<Os, string> = {
  prowadząca: "die Lenkachse",
  napędowa: "die Antriebsachse",
  naczepa: "den Trailer",
  wszystkie: "alle Positionen",
};
const deOsieZRodzajnikiem = (osie: Os[]) =>
  lista(
    osie.map((o) => DE_OSIE_Z_RODZAJNIKIEM[o]),
    "und",
  );
const wielka = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// pl: funkcje poza obiektem, bo obiekt bez adnotacji typu nie może odwoływać się do siebie (typ Slownik bierze się z niego).
const plBiezniki = (n: number) => odmiana(n, ["bieżnik", "bieżniki", "bieżników"]);
const plRozmiarow = (n: number) => odmiana(n, ["rozmiar", "rozmiary", "rozmiarów"]);
const plPozycji = (n: number) => odmiana(n, ["pozycja", "pozycje", "pozycji"]);
const PL_OSIE: Record<Os, string> = {
  prowadząca: "oś prowadząca",
  napędowa: "oś napędowa",
  naczepa: "naczepa",
  wszystkie: "wszystkie osie",
};
const PL_OSIE_NA: Record<Os, string> = {
  prowadząca: "oś prowadzącą",
  napędowa: "oś napędową",
  naczepa: "naczepę",
  wszystkie: "wszystkie osie",
};
const plOsieW = (osie: Os[]) =>
  lista(
    osie.map((o) => PL_OSIE_NA[o]),
    "i",
  );

const pl = {
  locale: "pl-PL",
  ogLocale: "pl_PL",
  biezniki: plBiezniki,
  rozmiarow: plRozmiarow,
  pozycji: plPozycji,
  obrecz: (c: string) => `Obręcz ${c}`,
  kraj: "",

  os: {
    nazwa: PL_OSIE,
    krotko: { prowadząca: "Prowadząca", napędowa: "Napędowa", naczepa: "Naczepa", wszystkie: "Wszystkie osie" },
  } satisfies Record<string, Record<Os, string>>,
  /** Osie w zdaniu po „na”: „oś prowadzącą i naczepę”. */
  osieW: plOsieW,

  meta: {
    tytul: "Opony ciężarowe MÄXX",
    opis: "Opony ciężarowe MÄXX (Maxx) na oś prowadzącą, napędową i naczepę: rozmiary, indeksy nośności i etykieta UE. Importer w Polsce: firma Chmal w Żarach.",
    kategoria: "Opony ciężarowe",
  },
  przejdzDoTresci: "Przejdź do treści",

  naglowek: {
    logo: "MÄXX, strona główna",
    nawigacja: "Główna",
    rozmiary: "Rozmiary",
    importer: "Importer:",
    jezyk: "Język",
  },

  stopka: {
    importer: "Importer w Polsce:",
    daneOpon: "Dane opon: prospekty producenta MÄXX 2024 i 2025.",
    wszystkieRozmiary: "Wszystkie rozmiary",
    mapa: "Mapa dojazdu",
    biezniki: "Bieżniki według osi",
    stronaImportera: "Strona importera: chmal.pl",
  },

  kontakt: {
    tytul: "Kontakt z importerem",
    tekst: (importer: string) =>
      `Opony MÄXX sprowadza do Polski ${importer} z${N}Żar. Zadzwoń albo napisz: pomożemy dobrać bieżnik do osi i${N}trasy.`,
    telefony: ["stacjonarny", "komórkowy"],
    altSiedziby: "Budynek firmy Chmal przy ul. Gospodarczej w Żarach: hala serwisu z sześcioma bramami i biuro obsługi",
    mapa: "Pokaż na mapie Google",
    zapytajO: (model: string) => `Zapytaj o${N}${model}`,
    gdzieKupic: {
      tytul: "Gdzie kupić",
      firmy: ["Firmy:", "oponyipc.pl, hurtowy portal B2B"],
      indywidualni: ["Klienci indywidualni:", `zielonaopona.pl, sklep internetowy z${N}oponami ciężarowymi`],
      jezykStron: "",
    },
  },

  /** `podpowiedz`: pierwsza pozycja pola (krótka: duże pismo, 390 px), `etykieta`: nazwa pola, `pokazIle`: przycisk po wyborze. */
  wyborRozmiaru: {
    etykieta: `Rozmiar z${N}boku opony`,
    podpowiedz: "Wybierz rozmiar",
    pokaz: "Pokaż bieżniki",
    pokazIle: (n: number) => `Pokaż ${plBiezniki(n)}`,
  },

  glowna: {
    /** Wiersze h1 na pierwszym ekranie. */
    h1: ["Opony ciężarowe", "MÄXX"] as string[],
    /** Zdanie pod h1 dzielone zakresem obręczy (ten jest w <span> bez łamania). */
    lead: (modeli: number, rozmiarow: number): [string, string] => [
      `Z${N}nami każdy kilometr to bezpieczna podróż. ${plBiezniki(modeli)} na oś prowadzącą, napędową i${N}naczepę, ${plRozmiarow(rozmiarow)} na obręcze `,
      "",
    ],
    zimowe: ", wszystkie z oznaczeniami M+S i 3PMSF",
    altOpony: "Opona ciężarowa MÄXX z napisem marki na boku",
    film: { zatrzymaj: "Zatrzymaj film w tle", wznow: "Wznów film w tle" },
  },

  przegladOsi: {
    tytul: "Bieżniki według osi",
    tekst: (n: number) =>
      `${plBiezniki(n)}. Wybierz oś, a${N}potem model, żeby zobaczyć rozmiary, indeksy i${N}etykietę UE.`,
    filtr: "Filtr osi",
    wszystkie: "Wszystkie",
    komunikat: (n: number, os?: Os) => `${plBiezniki(n)}${os ? `: ${PL_OSIE[os]}` : ", wszystkie osie"}`,
  },

  plyta: {
    tytul: "Znasz rozmiar?",
    tekst: (rozmiarow: number, zakres: string) =>
      `${plRozmiarow(rozmiarow)} na obręcze ${zakres}. Rozmiar znajdziesz na boku opony, np.${N}315/80${N}R22.5. Kliknij swój rozmiar, żeby zobaczyć modele z${N}indeksami i${N}etykietą UE.`,
    przycisk: `Wszystkie rozmiary w${N}tabeli`,
  },

  fabryka: {
    tytul: `Z${N}fabryki producenta`,
    tekst: `Mieszanka gumowa, konfekcja na bębnie, prasy wulkanizacyjne, magazyn i${N}wysyłka w${N}kontenerach: kadry z${N}filmu producenta opon MÄXX.`,
    /** Jedyne miejsce w widocznym tekście z zapisem bez umlautu (ludzie tak szukają marki). */
    zapisMarki: `Maxx i${N}MÄXX to ta sama marka: bez umlautu piszemy ją na przykład w${N}adresie tej strony.`,
    film: "Film producenta opon MÄXX",
    podpis: "Kadry z filmu producenta",
    obejrzyj: "Obejrzyj film",
    czas: `(7${N}min)`,
    zamknij: "Zamknij",
    zatrzymaj: "Zatrzymaj pas zdjęć",
    wznow: "Wznów pas zdjęć",
    kadry: {
      "fabryka-surowce-swiatlo": "Hala w ciepłym świetle z okien, worki z surowcami",
      "fabryka-hala-opony": "Hala z paletami pasów mieszanki gumowej",
      "fabryka-skladanie-opony": "Pracownik przy maszynie konfekcyjnej układa warstwy gumy na bębnie",
      "fabryka-beben-konfekcyjny": "Bęben konfekcyjny z bliska",
      "fabryka-wulkanizacja-zblizenie": "Prasy wulkanizacyjne i surowe opony z bliska",
      "fabryka-prasy-wulkanizacyjne": "Rząd pras wulkanizacyjnych z oponami",
      "fabryka-hala-prasy-opony": "Długa hala z rzędem pras i oponami przy linii",
      "fabryka-hala-linia": "Linia produkcyjna w dużej hali",
      "fabryka-opony-na-regale": "Gotowe opony na pochyłym przenośniku w hali",
      "fabryka-kontenery-wysylka": "Ciągniki z kontenerami przed magazynem",
    } as Record<string, string>,
  },

  karta: {
    rozmiary: "Rozmiary",
    wyrozniki: { budowa: "budowa", zimowa: "zimowa", nosnosc5t: `nośność 5${N}t` },
  },

  zrodla: {
    danych: "prospekt producenta MÄXX 2025 (stan 09.2025)",
    masy: `dane importera z${N}2023 r. (prospekt jej nie podaje)`,
  },

  rozmiary: {
    tytul: "Rozmiary opon ciężarowych",
    opis: (obrecze: string[]) =>
      `Wszystkie rozmiary opon ciężarowych MÄXX w jednej tabeli: obręcze ${lista(obrecze, "i")}, z osią, indeksami nośności, głębokością bieżnika i etykietą UE.`,
    ogTytul: "Rozmiary opon ciężarowych MÄXX",
    h1: "Rozmiary opon MÄXX",
    lead: `Wszystkie opony MÄXX w${N}jednej tabeli. Rozmiar znajdziesz na boku opony, np. 315/80${N}R22.5.`,
    altHali: "Hala fabryki producenta: rząd pras wulkanizacyjnych i opony przy linii (kadr z filmu producenta)",
    zrodlo: (danych: string, masy: string) => `Źródło danych: ${danych}, MT3590 według prospektu 2024; masa: ${masy}.`,
  },

  katalog: {
    rozmiar: "Rozmiar",
    os: "Oś",
    obrecz: "Obręcz",
    wszystkie: "wszystkie",
    pokazWszystkie: "Pokaż wszystkie",
    jakCzytac: "Jak czytać oznaczenia",
    brak: `Brak opon MÄXX w${N}tym zestawieniu.`,
    podpis: (c: string) => `Opony MÄXX na obręcz ${c}`,
  },

  tabela: {
    rozmiar: "Rozmiar",
    model: "Model",
    os: "Oś",
    indeks: `Indeks nośności i${N}prędkości`,
    opor: "Opór toczenia",
    przyczepnosc: "Przyczepność na mokrym",
    halas: "Hałas (klasa)",
    glebokosc: "Głębokość bieżnika",
    masa: "Masa",
    krotko: { opor: "Opór", przyczepnosc: "Na mokrym", halas: "Hałas", glebokosc: "Głębokość" },
    nowosc: "nowość",
    brakEU: "Prospekt nie podaje etykiety UE.",
    masaTel: "masa ",
    brakDanych: "brak danych",
  },

  model: {
    sciezka: "Ścieżka",
    parametry: "Parametry",
    p: {
      os: "Oś",
      osie: "Osie",
      rozmiar: "Rozmiar",
      rozmiary: "Rozmiary",
      glebokosc: "Głębokość bieżnika",
      oznaczenia: "Oznaczenia",
      zimowa: "Opona zimowa",
      zimowaTak: "tak (ikona w prospekcie)",
      nosnosc: "Nośność",
      nosnoscWartosc: `5000${N}kg na oponę (indeks 164)`,
      poglebianie: "Pogłębianie bieżnika",
      poglebianieWartosc: (g: string, s: string, p: string) =>
        `nacięcie${N}${g}${N}mm, szerokość${N}${s}${N}mm, promień${N}${p}${N}mm`,
      bieznikowanie: "Bieżnikowanie",
      /** Prospekt 2025, s. 5: „Alle MÄXX Reifen sind … runderneuerbar. … Bei ordnungsgemäßem Umgang kann er bis zu
       *  zweimal runderneuert werden.” */
      bieznikowanieWartosc: "do dwóch razy przy właściwej eksploatacji (dotyczy wszystkich opon MÄXX)",
    },
    wyrozniki: "Wyróżniki",
    zapytaj: "Zapytaj:",
    tabelaRozmiarow: "Tabela rozmiarów",
    /** Nagłówek „Rozmiary MT3420”: tekst przed nazwą i po niej. */
    rozmiaryModelu: ["Rozmiary ", ""] as [string, string],
    wersjeIndeksu: (rozmiarow: number, pozycji: number) =>
      `${plRozmiarow(rozmiarow)}, ${plPozycji(pozycji)}: ten sam rozmiar bywa w${N}kilku wersjach indeksu.`,
    podpisTabeli: (model: string) => `Rozmiary opony MÄXX ${model}`,
    zrodlo: "Źródło: ",
    masa: "; masa: ",
    inne: (osie: Os[]) => `Inne bieżniki na ${plOsieW(osie)}`,
    altBieznika: (model: string, osie: Os[]) => `Bieżnik opony ciężarowej MÄXX ${model} na ${plOsieW(osie)}`,
    /** „Opona na oś prowadzącą i naczepę do transportu dalekobieżnego i regionalnego.” */
    zdanie: (osie: Os[], zastosowanie?: string) =>
      `Opona na ${plOsieW(osie)}${zastosowanie ? ` ${zastosowanie}` : ""}.`,
    tytul: (model: string, osie: Os[]) => `${model}, opona na ${plOsieW(osie)}`,
    opis: (model: string, osie: Os[], zastosowanie: string | undefined, rozmiarow: number, zakres: string) =>
      `MÄXX ${model}: opona ciężarowa na ${plOsieW(osie)}${zastosowanie ? ` ${zastosowanie}` : ""}. ${plRozmiarow(rozmiarow)} (${zakres}) z indeksami, głębokością bieżnika i etykietą UE.`,
  },

  legenda: {
    tytul: "Jak czytać oznaczenia",
    wpisy: [
      [
        "315/80 R22.5",
        `Szerokość opony 315${N}mm, wysokość profilu 80${N}% szerokości, budowa radialna (R), obręcz 22,5${N}cala.`,
      ],
      [
        "156/150L (154/150M)",
        `Indeks nośności dla koła pojedynczego i${N}bliźniaczego oraz symbol prędkości: 156${N}=${N}4000${N}kg, 150${N}=${N}3350${N}kg, L${N}=${N}do 120${N}km/h. W${N}nawiasie drugi dopuszczalny zestaw (M${N}=${N}do 130${N}km/h).`,
      ],
      [
        "Opór toczenia, przyczepność na mokrym, hałas",
        `Wartości z${N}etykiety UE: klasy od A (najlepsza) do E, hałas zewnętrzny w${N}decybelach i${N}jego klasa (A–C). Kreska oznacza, że prospekt nie podaje wartości.`,
      ],
      [
        `M+S i${N}3PMSF`,
        `M+S: opona do błota i${N}śniegu. 3PMSF (płatek śniegu na tle góry): opona przeszła test przyczepności na śniegu.`,
      ],
      [
        "Masa",
        `Masa opony w${N}kilogramach według danych importera z${N}2023${N}r. Prospekt producenta jej nie podaje.`,
      ],
    ] as [string, string][],
  },
};

export type Slownik = typeof pl;

const en: Slownik = {
  locale: "en-GB",
  ogLocale: "en_GB",
  biezniki: (n) => dwieFormy(n, ["tread pattern", "tread patterns"]),
  rozmiarow: (n) => dwieFormy(n, ["size", "sizes"]),
  pozycji: (n) => dwieFormy(n, ["entry", "entries"]),
  obrecz: (c) => `Rim ${c}`,
  kraj: ", Poland",

  os: {
    nazwa: { prowadząca: "steer axle", napędowa: "drive axle", naczepa: "trailer", wszystkie: "all positions" },
    krotko: { prowadząca: "Steer axle", napędowa: "Drive axle", naczepa: "Trailer", wszystkie: "All positions" },
  },
  osieW: (osie) =>
    lista(
      osie.map((o) => en.os.nazwa[o]),
      "and",
    ),

  meta: {
    tytul: "MÄXX truck tyres",
    opis: "MÄXX (Maxx) truck tyres for steer axles, drive axles and trailers: sizes, load indices, tread depth and EU tyre label. Importer in Poland: Chmal in Żary.",
    kategoria: "Truck tyres",
  },
  przejdzDoTresci: "Skip to content",

  naglowek: {
    logo: "MÄXX, home",
    nawigacja: "Main",
    rozmiary: "Sizes",
    importer: "Importer:",
    jezyk: "Language",
  },

  stopka: {
    importer: "Importer in Poland:",
    daneOpon: "Tyre data: MÄXX manufacturer’s brochures 2024 and 2025.",
    wszystkieRozmiary: "All sizes",
    mapa: "Directions",
    biezniki: "Tread patterns by axle",
    stronaImportera: "Importer’s website: chmal.pl",
  },

  kontakt: {
    tytul: "Contact the importer",
    tekst: (importer) =>
      `The importer of MÄXX tyres in Poland is ${importer}, based in Żary. Contact by phone or email.`,
    telefony: ["landline", "mobile"],
    altSiedziby:
      "Chmal company building on ul. Gospodarcza in Żary: service hall with six bay doors and the customer office",
    mapa: "Show on Google Maps",
    zapytajO: (model) => `Enquire about ${model}`,
    gdzieKupic: {
      tytul: "Where to buy",
      firmy: ["Businesses:", "oponyipc.pl, B2B wholesale portal"],
      indywidualni: ["Private customers:", "zielonaopona.pl, online shop with truck tyres"],
      jezykStron: "Both websites are in Polish.",
    },
  },

  wyborRozmiaru: {
    etykieta: "Tyre size (see sidewall)",
    podpowiedz: "Choose a size",
    pokaz: "Show patterns",
    pokazIle: (n) => `Show ${en.biezniki(n)}`,
  },

  glowna: {
    h1: ["MÄXX", "truck tyres"],
    lead: (modeli, rozmiarow) => [
      `${en.biezniki(modeli)} for steer axles, drive axles and trailers, ${en.rozmiarow(rozmiarow)} for `,
      " rims",
    ],
    zimowe: ", all marked M+S and 3PMSF",
    altOpony: "MÄXX truck tyre with the brand name on the sidewall",
    film: { zatrzymaj: "Pause the background video", wznow: "Play the background video" },
  },

  przegladOsi: {
    tytul: "Tread patterns by axle",
    tekst: (n) => `${en.biezniki(n)}. Choose an axle, then a model to see its sizes, load indices and EU tyre label.`,
    filtr: "Axle filter",
    wszystkie: "All",
    komunikat: (n, os) => `${en.biezniki(n)}${os ? `: ${en.os.nazwa[os]}` : ", all axles"}`,
  },

  plyta: {
    tytul: "Know your size?",
    tekst: (rozmiarow, zakres) =>
      `${en.rozmiarow(rozmiarow)} for ${zakres} rims. The size is marked on the tyre sidewall, e.g. 315/80${N}R22.5. Click your size to see the models with load indices and EU tyre label.`,
    przycisk: "All sizes in one table",
  },

  fabryka: {
    tytul: "From the manufacturer’s factory",
    tekst:
      "Rubber compound, tyre building on the drum, curing presses, warehouse and shipping in containers: stills from the MÄXX tyre manufacturer’s film.",
    zapisMarki:
      "Maxx and MÄXX are the same brand: the name is written without the umlaut in this website’s address, for example.",
    film: "Film by the MÄXX tyre manufacturer",
    podpis: "Stills from the manufacturer’s film",
    obejrzyj: "Watch the film",
    czas: `(7${N}min)`,
    zamknij: "Close",
    zatrzymaj: "Pause the photo strip",
    wznow: "Resume the photo strip",
    kadry: {
      "fabryka-surowce-swiatlo": "Hall in warm light from the windows, sacks of raw materials",
      "fabryka-hala-opony": "Hall with pallets of rubber compound strips",
      "fabryka-skladanie-opony": "Worker at a tyre building machine laying rubber plies on the drum",
      "fabryka-beben-konfekcyjny": "Close-up of the tyre building drum",
      "fabryka-wulkanizacja-zblizenie": "Close-up of curing presses and green tyres",
      "fabryka-prasy-wulkanizacyjne": "Row of curing presses with tyres",
      "fabryka-hala-prasy-opony": "Long hall with a row of presses and tyres along the line",
      "fabryka-hala-linia": "Production line in a large hall",
      "fabryka-opony-na-regale": "Finished tyres on an inclined conveyor in the hall",
      "fabryka-kontenery-wysylka": "Tractor units with containers in front of the warehouse",
    },
  },

  karta: {
    rozmiary: "Sizes",
    wyrozniki: { budowa: "construction", zimowa: "winter", nosnosc5t: `5${N}t load capacity` },
  },

  zrodla: {
    danych: "MÄXX manufacturer’s brochure 2025 (September 2025 edition)",
    masy: "importer data from 2023 (not given in the brochure)",
  },

  rozmiary: {
    tytul: "Truck tyre sizes",
    opis: (obrecze) =>
      `All MÄXX truck tyre sizes in one table: ${lista(obrecze, "and")} rims, with axle, load indices, tread depth and EU tyre label.`,
    ogTytul: "MÄXX truck tyre sizes",
    h1: "MÄXX tyre sizes",
    lead: `All MÄXX tyres in one table. The size is marked on the tyre sidewall, e.g. 315/80${N}R22.5.`,
    altHali:
      "Manufacturer’s factory hall: a row of curing presses and tyres along the line (still from the manufacturer’s film)",
    zrodlo: (danych, masy) => `Data source: ${danych}; MT3590 according to the 2024 brochure; weight: ${masy}.`,
  },

  katalog: {
    rozmiar: "Size",
    os: "Axle",
    obrecz: "Rim",
    wszystkie: "all",
    pokazWszystkie: "Show all",
    jakCzytac: "How to read the markings",
    brak: "No MÄXX tyres match this selection.",
    podpis: (c) => `MÄXX tyres for ${c} rims`,
  },

  tabela: {
    rozmiar: "Size",
    model: "Model",
    os: "Axle",
    indeks: "Load index and speed symbol",
    opor: "Rolling resistance",
    przyczepnosc: "Wet grip",
    halas: "Noise (class)",
    glebokosc: "Tread depth",
    masa: "Weight",
    krotko: { opor: "Rolling resistance", przyczepnosc: "Wet grip", halas: "Noise", glebokosc: "Tread depth" },
    nowosc: "new",
    brakEU: "The brochure gives no EU tyre label data.",
    masaTel: "weight ",
    brakDanych: "no data",
  },

  model: {
    sciezka: "Breadcrumb",
    parametry: "Specifications",
    p: {
      os: "Axle",
      osie: "Axles",
      rozmiar: "Size",
      rozmiary: "Sizes",
      glebokosc: "Tread depth",
      oznaczenia: "Markings",
      zimowa: "Winter tyre",
      zimowaTak: "yes (icon in the brochure)",
      nosnosc: "Load capacity",
      nosnoscWartosc: `5,000${N}kg per tyre (load index 164)`,
      poglebianie: "Regrooving",
      // Dane w modele.ts mają polski przecinek dziesiętny („2,5”); po angielsku kropka.
      poglebianieWartosc: (g, s, p) => {
        const k = (x: string) => x.replace(",", ".");
        return `depth${N}${k(g)}${N}mm, width${N}${k(s)}${N}mm, radius${N}${k(p)}${N}mm`;
      },
      bieznikowanie: "Retreading",
      bieznikowanieWartosc: "up to twice with proper care (applies to all MÄXX tyres)",
    },
    wyrozniki: "Features",
    zapytaj: "Enquire:",
    tabelaRozmiarow: "Size table",
    rozmiaryModelu: ["", " sizes"],
    wersjeIndeksu: (rozmiarow, pozycji) =>
      `${en.rozmiarow(rozmiarow)}, ${en.pozycji(pozycji)}: the same size can come in different load/speed ratings.`,
    podpisTabeli: (model) => `MÄXX ${model} tyre sizes`,
    zrodlo: "Source: ",
    masa: "; weight: ",
    inne: (osie) => `Other ${enPrzym(osie)} patterns`,
    altBieznika: (model, osie) => `Tread pattern of the MÄXX ${model} truck tyre, ${en.osieW(osie)}`,
    zdanie: (osie, zastosowanie) => `${wielka(enPrzym(osie))} tyre${zastosowanie ? ` ${zastosowanie}` : ""}.`,
    tytul: (model, osie) => `${model} – ${enPrzym(osie)} tyre`,
    opis: (model, osie, zastosowanie, rozmiarow, zakres) =>
      `MÄXX ${model}: ${enPrzym(osie)} tyre${zastosowanie ? ` ${zastosowanie}` : ""}. ${en.rozmiarow(rozmiarow)} (${zakres}) with load index, speed symbol, tread depth and EU tyre label.`,
  },

  legenda: {
    tytul: "How to read the markings",
    wpisy: [
      [
        "315/80 R22.5",
        `Section width 315${N}mm, aspect ratio 80 (sidewall height 80% of the width), radial construction (R), rim diameter 22.5${N}inches.`,
      ],
      [
        "156/150L (154/150M)",
        `Load indices for single and dual fitment, followed by the speed symbol: 156${N}=${N}4,000${N}kg, 150${N}=${N}3,350${N}kg, L${N}=${N}up to 120${N}km/h. In brackets: an alternative load/speed rating (M${N}=${N}up to 130${N}km/h).`,
      ],
      [
        "Rolling resistance, wet grip, noise",
        "Values from the EU tyre label: classes from A (best) to E, external rolling noise in decibels and its class (A–C). A dash means the brochure gives no value.",
      ],
      [
        "M+S and 3PMSF",
        "M+S: mud and snow tyre. 3PMSF (three-peak mountain snowflake): the tyre has passed a snow traction test.",
      ],
      [
        "Weight",
        "Tyre weight in kilograms according to the importer’s data from 2023. The manufacturer’s brochure does not give it.",
      ],
    ],
  },
};

// Miękkie dzielenie (­) w długich słowach w wąskich kolumnach tabeli i siatki, w miejscu złożenia (Roll-/widerstand).
const S = "­";

const de: Slownik = {
  locale: "de-DE",
  ogLocale: "de_DE",
  biezniki: (n) => dwieFormy(n, ["Profil", "Profile"]),
  rozmiarow: (n) => dwieFormy(n, ["Größe", "Größen"]),
  pozycji: (n) => dwieFormy(n, ["Eintrag", "Einträge"]),
  obrecz: (c) => `Felge ${c}`,
  kraj: ", Polen",

  os: {
    nazwa: { prowadząca: "Lenkachse", napędowa: "Antriebsachse", naczepa: "Trailer", wszystkie: "alle Positionen" },
    krotko: {
      prowadząca: "Lenkachse",
      napędowa: `Antriebs${S}achse`,
      naczepa: "Trailer",
      wszystkie: "Alle Positionen",
    },
  },
  osieW: (osie) =>
    lista(
      osie.map((o) => de.os.nazwa[o]),
      "und",
    ),

  meta: {
    tytul: "MÄXX-LKW-Reifen",
    opis: "MÄXX-LKW-Reifen (Maxx) für Lenkachse, Antriebsachse und Trailer: Größen, Lastindex, Profiltiefe und EU-Reifenlabel. Importeur in Polen: Chmal in Żary.",
    kategoria: "LKW-Reifen",
  },
  przejdzDoTresci: "Zum Inhalt springen",

  naglowek: {
    logo: "MÄXX, Startseite",
    nawigacja: "Hauptnavigation",
    rozmiary: "Größen",
    importer: "Importeur:",
    jezyk: "Sprache",
  },

  stopka: {
    importer: "Importeur in Polen:",
    daneOpon: "Reifendaten: MÄXX-Herstellerprospekte 2024 und 2025.",
    wszystkieRozmiary: "Alle Größen",
    mapa: "Anfahrt",
    biezniki: "Profile nach Achse",
    stronaImportera: "Website des Importeurs: chmal.pl",
  },

  kontakt: {
    tytul: "Kontakt zum Importeur",
    tekst: (importer) =>
      `Importeur der MÄXX-Reifen in Polen ist ${importer} mit Sitz in Żary. Sie erreichen den Importeur telefonisch oder per E-Mail.`,
    telefony: ["Festnetz", "Mobil"],
    altSiedziby: "Gebäude der Firma Chmal in der ul. Gospodarcza in Żary: Servicehalle mit sechs Toren und Kundenbüro",
    mapa: "In Google Maps anzeigen",
    zapytajO: (model) => `Anfrage zu ${model}`,
    gdzieKupic: {
      tytul: "Bezugsquellen",
      firmy: ["Gewerbekunden:", "oponyipc.pl, B2B-Großhandelsportal"],
      indywidualni: ["Privatkunden:", "zielonaopona.pl, Onlineshop mit LKW-Reifen"],
      jezykStron: "Beide Websites sind auf Polnisch.",
    },
  },

  wyborRozmiaru: {
    etykieta: "Reifengröße (siehe Reifenflanke)",
    podpowiedz: "Größe wählen",
    pokaz: "Profile anzeigen",
    pokazIle: (n) => `${de.biezniki(n)} anzeigen`,
  },

  glowna: {
    h1: ["MÄXX-LKW-Reifen"],
    lead: (modeli, rozmiarow) => [
      `${de.biezniki(modeli)} für Lenkachse, Antriebsachse und Trailer, ${de.rozmiarow(rozmiarow)} für Felgen `,
      "",
    ],
    zimowe: ", alle mit M+S- und 3PMSF-Kennzeichnung",
    altOpony: "MÄXX-LKW-Reifen mit Markenschriftzug auf der Flanke",
    film: { zatrzymaj: "Hintergrundvideo anhalten", wznow: "Hintergrundvideo fortsetzen" },
  },

  przegladOsi: {
    tytul: "Profile nach Achse",
    tekst: (n) =>
      `${de.biezniki(n)}. Wählen Sie eine Achse und dann ein Profil, um Größen, Indizes und EU-Reifenlabel zu sehen.`,
    filtr: "Achsfilter",
    wszystkie: "Alle",
    komunikat: (n, os) => `${de.biezniki(n)}${os ? `: ${de.os.nazwa[os]}` : ", alle Achsen"}`,
  },

  plyta: {
    tytul: "Reifengröße bekannt?",
    tekst: (rozmiarow, zakres) =>
      `${de.rozmiarow(rozmiarow)} für Felgen ${zakres}. Die Größe steht auf der Reifenflanke, z.${N}B. 315/80${N}R22.5. Klicken Sie auf Ihre Größe, um die Profile mit Indizes und EU-Reifenlabel zu sehen.`,
    przycisk: "Alle Größen in der Tabelle",
  },

  fabryka: {
    tytul: "Aus dem Werk des Herstellers",
    tekst:
      "Gummimischung, Reifenaufbau auf der Trommel, Vulkanisationspressen, Lager und Versand in Containern: Bilder aus dem Film des MÄXX-Reifenherstellers.",
    zapisMarki:
      "Maxx und MÄXX sind dieselbe Marke: Ohne Umlaut steht der Name zum Beispiel in der Adresse dieser Website.",
    film: "Film des MÄXX-Reifenherstellers",
    podpis: "Bilder aus dem Film des Herstellers",
    obejrzyj: "Film ansehen",
    czas: `(7${N}Min.)`,
    zamknij: "Schließen",
    zatrzymaj: "Bildleiste anhalten",
    wznow: "Bildleiste fortsetzen",
    kadry: {
      "fabryka-surowce-swiatlo": "Halle im warmen Licht der Fenster, Säcke mit Rohstoffen",
      "fabryka-hala-opony": "Halle mit Paletten voller Streifen aus Gummimischung",
      "fabryka-skladanie-opony": "Mitarbeiter an der Reifenaufbaumaschine legt Gummilagen auf die Trommel",
      "fabryka-beben-konfekcyjny": "Reifenaufbautrommel aus der Nähe",
      "fabryka-wulkanizacja-zblizenie": "Vulkanisationspressen und Reifenrohlinge aus der Nähe",
      "fabryka-prasy-wulkanizacyjne": "Reihe von Vulkanisationspressen mit Reifen",
      "fabryka-hala-prasy-opony": "Lange Halle mit einer Reihe von Pressen und Reifen an der Linie",
      "fabryka-hala-linia": "Produktionslinie in einer großen Halle",
      "fabryka-opony-na-regale": "Fertige Reifen auf einem schrägen Förderband in der Halle",
      "fabryka-kontenery-wysylka": "Sattelzugmaschinen mit Containern vor dem Lager",
    },
  },

  karta: {
    rozmiary: "Größen",
    wyrozniki: { budowa: "Baustelle", zimowa: "Winterreifen", nosnosc5t: `5${N}t Traglast` },
  },

  zrodla: {
    danych: "MÄXX-Herstellerprospekt 2025 (Stand: 09/2025)",
    masy: "Angaben des Importeurs aus dem Jahr 2023 (nicht im Prospekt)",
  },

  rozmiary: {
    tytul: "LKW-Reifengrößen",
    opis: (obrecze) =>
      `Alle Größen der MÄXX-LKW-Reifen in einer Tabelle: Felgen ${lista(obrecze, "und")}, mit Achse, Lastindex, Profiltiefe und EU-Reifenlabel.`,
    ogTytul: "MÄXX-LKW-Reifengrößen",
    h1: "Größen der MÄXX-Reifen",
    lead: `Alle MÄXX-Reifen in einer Tabelle. Die Größe steht auf der Reifenflanke, z.${N}B. 315/80${N}R22.5.`,
    altHali:
      "Werkshalle des Herstellers: Reihe von Vulkanisationspressen und Reifen an der Linie (Bild aus dem Film des Herstellers)",
    zrodlo: (danych, masy) => `Datenquelle: ${danych}; MT3590 nach dem Prospekt 2024; Gewicht: ${masy}.`,
  },

  katalog: {
    rozmiar: "Größe",
    os: "Achse",
    obrecz: "Felge",
    wszystkie: "alle",
    pokazWszystkie: "Alle anzeigen",
    jakCzytac: "So lesen Sie die Kennzeichnung",
    brak: "Keine MÄXX-Reifen für diese Auswahl.",
    podpis: (c) => `MÄXX-Reifen für ${c}-Felgen`,
  },

  tabela: {
    rozmiar: "Größe",
    model: "Profil",
    os: "Achse",
    indeks: `Betriebs${S}kennung`,
    opor: `Roll${S}widerstand`,
    przyczepnosc: `Nass${S}haftung`,
    halas: `Roll${S}geräusch (Klasse)`,
    glebokosc: `Profil${S}tiefe`,
    masa: "Gewicht",
    krotko: {
      opor: `Roll${S}widerstand`,
      przyczepnosc: `Nass${S}haftung`,
      halas: "Geräusch",
      glebokosc: `Profil${S}tiefe`,
    },
    nowosc: "neu",
    brakEU: "Der Prospekt enthält keine Angaben zum EU-Reifenlabel.",
    masaTel: "Gewicht ",
    brakDanych: "keine Angabe",
  },

  model: {
    sciezka: "Navigationspfad",
    parametry: "Technische Daten",
    p: {
      os: "Achse",
      osie: "Achsen",
      rozmiar: "Größe",
      rozmiary: "Größen",
      glebokosc: "Profiltiefe",
      oznaczenia: "Kennzeichnung",
      zimowa: "Winterreifen",
      zimowaTak: "ja (Symbol im Prospekt)",
      nosnosc: "Traglast",
      nosnoscWartosc: `5.000${N}kg pro Reifen (Lastindex 164)`,
      poglebianie: "Nachschneiden",
      poglebianieWartosc: (g, s, p) => `Tiefe${N}${g}${N}mm, Breite${N}${s}${N}mm, Radius${N}${p}${N}mm`,
      bieznikowanie: "Runderneuerung",
      bieznikowanieWartosc: "bis zu zweimal bei ordnungsgemäßem Umgang (gilt für alle MÄXX-Reifen)",
    },
    wyrozniki: "Merkmale",
    zapytaj: "Anfrage:",
    tabelaRozmiarow: "Größentabelle",
    rozmiaryModelu: ["Größen ", ""],
    wersjeIndeksu: (rozmiarow, pozycji) =>
      `${de.rozmiarow(rozmiarow)}, ${de.pozycji(pozycji)}: Dieselbe Größe gibt es teils mit mehreren Betriebskennungen.`,
    podpisTabeli: (model) => `Größen des MÄXX ${model}`,
    zrodlo: "Quelle: ",
    masa: "; Gewicht: ",
    inne: (osie) => `Weitere Profile für ${de.osieW(osie)}`,
    altBieznika: (model, osie) => `Profil des LKW-Reifens MÄXX ${model} für ${deOsieZRodzajnikiem(osie)}`,
    zdanie: (osie, zastosowanie) => `Reifen für ${deOsieZRodzajnikiem(osie)}${zastosowanie ? ` ${zastosowanie}` : ""}.`,
    tytul: (model, osie) => `${model} – LKW-Reifen für ${de.osieW(osie)}`,
    opis: (model, osie, zastosowanie, rozmiarow, zakres) =>
      `MÄXX ${model}: LKW-Reifen für ${deOsieZRodzajnikiem(osie)}${zastosowanie ? ` ${zastosowanie}` : ""}. ${de.rozmiarow(rozmiarow)} (${zakres}) mit Betriebskennung, Profiltiefe und EU-Reifenlabel.`,
  },

  legenda: {
    tytul: "So lesen Sie die Kennzeichnung",
    wpisy: [
      [
        "315/80 R22.5",
        `Reifenbreite 315${N}mm, Querschnittsverhältnis 80 (Flankenhöhe${N}=${N}80${N}% der Breite), Radialbauweise (R), Felgendurchmesser 22,5${N}Zoll.`,
      ],
      [
        "156/150L (154/150M)",
        `Lastindex für Einzel- und Zwillingsbereifung sowie Geschwindigkeitsindex: 156${N}=${N}4.000${N}kg, 150${N}=${N}3.350${N}kg, L${N}=${N}bis 120${N}km/h. In Klammern eine alternative Betriebskennung (M${N}=${N}bis 130${N}km/h).`,
      ],
      [
        "Rollwiderstand, Nasshaftung, Rollgeräusch",
        "Angaben aus dem EU-Reifenlabel: Klassen von A (beste) bis E, externes Rollgeräusch in Dezibel und seine Klasse (A–C). Ein Strich bedeutet, dass der Prospekt keinen Wert nennt.",
      ],
      [
        "M+S und 3PMSF",
        "M+S: Matsch und Schnee. 3PMSF: Alpine-Symbol (Bergpiktogramm mit Schneeflocke); der Reifen hat einen Traktionstest auf Schnee bestanden.",
      ],
      [
        "Gewicht",
        "Reifengewicht in Kilogramm nach Angaben des Importeurs aus dem Jahr 2023. Der Herstellerprospekt nennt es nicht.",
      ],
    ],
  },
};

export const SLOWNIK: Record<Jezyk, Slownik> = { pl, en, de };
export const slownik = (j: Jezyk) => SLOWNIK[j];

/** Nazwy języków w przełączniku (każda w swoim języku). */
export const NAZWA_JEZYKA: Record<Jezyk, string> = { pl: "polski", en: "English", de: "Deutsch" };
