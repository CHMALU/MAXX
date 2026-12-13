// Poradnik (tylko po polsku; tłumaczenia to opcja na później, docs/v2-decyzje.md). Teksty napisane na podstawie
// prospektów producenta 2025 i 2024 (src/dane/modele.ts) oraz przepisów i norm (rozporządzenie UE 2020/740 o etykietach
// opon i inne); źródła faktów w docs/poradnik-zrodla.md. Bez dat: to nie blog.

/** Teksty interfejsu poradnika (tylko pl, więc poza słownikiem trzech języków). */
export const PORADNIK_TEKSTY = {
  tytul: "Poradnik",
  metaTytul: "Poradnik: oznaczenia opon ciężarowych i dobór do osi",
  lead: "Jak czytać oznaczenia opon ciężarowych i\u00a0jaką oponę wybrać na oś prowadzącą, napędową i\u00a0naczepę. Pokazujemy to na przykładach opon MÄXX, z\u00a0danymi z\u00a0prospektów producenta.",
  metaOpis:
    "Poradnik MÄXX o oponach ciężarowych: rozmiar, indeks nośności i prędkości, M+S, 3PMSF, etykieta UE oraz dobór opony na oś prowadzącą, napędową i naczepę.",
  czytaj: "Czytaj",
  okruszki: "Ścieżka",
  modeleTytul: "Opony z tego poradnika",
  inne: "Inne teksty w poradniku",
  naStronieModelu: "Z poradnika",
};

export type Artykul = {
  slug: string;
  tytul: string;
  metaOpis: string;
  lead: string;
  /** Modele opisane w artykule: z ich stron prowadzi link do artykułu. */
  modele: string[];
  /** Karty pod artykułem („Opony z tego poradnika”): kilka modeli z przykładów, nie cały katalog. */
  polecane: string[];
  /** Markdown (src/lib/markdown.tsx). */
  tresc: string;
};

export const ARTYKULY: Artykul[] = [
  {
    slug: "jak-czytac-oznaczenia-opon",
    polecane: ["mf4250", "md5250", "md5550", "mt3420", "mt3022", "mft3520"],
    tytul: "Jak czytać oznaczenia opon ciężarowych",
    metaOpis:
      "Co znaczą rozmiar, indeks nośności i prędkości, M+S, 3PMSF i etykieta UE na oponie ciężarowej. Objaśnienia na przykładach opon MÄXX.",
    lead: "Na boku opony ciężarowej i na etykiecie UE znajdziesz rozmiar, nośność, prędkość, oznaczenia zimowe i klasy etykiety. Pokazujemy, jak je czytać, na przykładach opon MÄXX.",
    modele: [
      "md5250",
      "mf4250",
      "md5550",
      "md6200",
      "md6500",
      "mt3420",
      "mt3022",
      "md5570",
      "mft3520",
      "mf4550",
      "mt3021",
      "mt3220",
      "mft3050",
      "md5510",
      "mt3130",
      "mft3030",
    ],
    tresc: `## Rozmiar: 315/80 R22.5

Oznaczenie rozmiaru czyta się od lewej:

- **315** – szerokość opony w milimetrach,
- **80** – wysokość profilu jako procent szerokości (tu 80 % z 315 mm),
- **R** – budowa radialna,
- **22.5** – średnica obręczy w calach.

W tym rozmiarze MÄXX ma oponę na oś prowadzącą [MF4250](/opony/mf4250) i trzy opony na oś napędową: [MD5250](/opony/md5250), [MD5550](/opony/md5550) i [MD6200](/opony/md6200). Wszystkie cztery są na [liście opon w rozmiarze 315/80 R22.5](/opony?rozmiar=315-80r22-5).

Starszy zapis nie podaje wysokości profilu. W rozmiarze 13 R22.5 opony [MD6500](/opony/md6500) liczba 13 to szerokość w calach (około 320 mm).

Opony MÄXX są na obręcze 17,5–22,5″. Tabelę rozmiarów można zawęzić do jednej średnicy: [opony na obręcz 17,5″](/opony?obrecz=17.5), [na obręcz 19,5″](/opony?obrecz=19.5) i [na obręcz 22,5″](/opony?obrecz=22.5).

## Indeks nośności i prędkości

Za rozmiarem jest kod, np. 156/150L. Na przykładzie [MD5250](/opony/md5250) w rozmiarze 315/80 R22.5:

- **156** – nośność opony na kole pojedynczym: 4000 kg,
- **150** – nośność jednej opony na kole bliźniaczym: 3350 kg,
- **L** – symbol prędkości: do 120 km/h.

Obok bywa drugi zestaw w nawiasie, tu (154/150M). To inna dopuszczalna kombinacja nośności i prędkości: 3750 kg na kole pojedynczym, 3350 kg na bliźniaczym, do 130 km/h. Nawias nie zawsze oznacza mniejszą nośność. W [MT3420](/opony/mt3420) 235/75 R17.5 zestaw z nawiasu (146/146F) daje więcej, 3000 kg na oponę, ale tylko do 80 km/h.

Gdy indeks ma jedną liczbę, jak 164J, producent podaje nośność tylko dla koła pojedynczego. Tak jest np. w oponie na naczepę [MT3022](/opony/mt3022) 385/65 R22.5: 5000 kg, do 100 km/h.

| Opona MÄXX | Indeks | Koło pojedyncze | Koło bliźniacze | Prędkość |
|---|---|---|---|---|
| MF4250 315/80 R22.5 | 158/150L | 4250 kg | 3350 kg | 120 km/h |
| MD5550 315/80 R22.5 | 156/153K | 4000 kg | 3650 kg | 110 km/h |
| MD5570 215/75 R17.5 | 128/126M | 1800 kg | 1700 kg | 130 km/h |
| MT3022 385/65 R22.5 | 164J | 5000 kg | – | 100 km/h |
| MFT3520 445/65 R22.5 | 169K | 5800 kg | – | 110 km/h |

W tabeli są główne zestawy. Drugie, z nawiasów, podajemy na stronach modeli, np. [MF4250](/opony/mf4250) i [MD5550](/opony/md5550).

Indeks opisuje jedną oponę. Przy wymianie nośność z indeksu ma odpowiadać maksymalnemu naciskowi osi, na której opona będzie pracować.

## M+S i 3PMSF

**M+S** (z angielskiego mud and snow, błoto i śnieg) nie wymaga testu na śniegu: przepisy nie wiążą tego oznaczenia z żadną minimalną przyczepnością. **3PMSF**, czyli symbol góry z trzema szczytami i płatkiem śniegu, wolno umieścić na oponie dopiero wtedy, gdy przejdzie ona test przyczepności na śniegu według regulaminu EKG ONZ nr 117.

Wszystkie rozmiary MÄXX mają M+S. Bez 3PMSF są trzy modele: [MF4550](/opony/mf4550) na oś prowadzącą oraz [MT3021](/opony/mt3021) i [MT3220](/opony/mt3220) na naczepę. Ikonę opony zimowej prospekt producenta daje dwóm: [MFT3050](/opony/mft3050) i [MD5550](/opony/md5550).

Różnica ma znaczenie, gdy jeździsz za granicę. W Niemczech przy gołoledzi, śliskim śniegu czy błocie pośniegowym ciężarówki klas N2 i N3 muszą mieć opony z symbolem alpejskim (3PMSF) co najmniej na osiach stale napędzanych i na przednich osiach skrętnych. Przepisy innych krajów są różne, dlatego sprawdź je przed sezonem.

## Etykieta UE

Od 1 maja 2021 r. etykietę według rozporządzenia (UE) 2020/740 mają także opony ciężarowe, czyli klasa C3. Należą do niej wszystkie opony MÄXX z tej strony. Etykieta podaje trzy parametry:

- **opór toczenia** (na etykiecie: klasa efektywności paliwowej), od A do E; mniejszy opór to mniejsze zużycie paliwa,
- **przyczepność na mokrej nawierzchni**, od A do E,
- **zewnętrzny hałas toczenia** w decybelach i jego klasa, od A do C.

Przykłady z prospektu: [MT3021](/opony/mt3021) 385/65 R22.5 ma opór toczenia w klasie B, przyczepność na mokrym B i hałas 72 dB (klasa B), a [MD5510](/opony/md5510) 295/80 R22.5 opór E, przyczepność B i 73 dB (klasa A). Klasę B oporu toczenia mają wśród opon MÄXX tylko modele na naczepę MT3021 i [MT3220](/opony/mt3220).

Klasa hałasu nie wynika z samych decybeli. Wynik porównuje się z limitem dla danej kategorii opony, a dla opon trakcyjnych, przeznaczonych na oś napędową, limit jest wyższy niż dla zwykłych. Dlatego [MF4250](/opony/mf4250) na oś prowadzącą i MD5510 na napędową mają po 73 dB, ale klasy B i A.

Na etykiecie może być też piktogram przyczepności na śniegu (ten sam symbol co 3PMSF) i kod QR, który prowadzi do europejskiej bazy produktów EPREL. Wartości etykiety dla każdego rozmiaru MÄXX są w [tabeli wszystkich rozmiarów](/opony).

## Głębokość bieżnika, pogłębianie i bieżnikowanie

Prospekt producenta podaje głębokość bieżnika nowej opony. W oponach MÄXX to od 12,5 mm ([MT3220](/opony/mt3220), [MT3130](/opony/mt3130), [MFT3030](/opony/mft3030)) do 23 mm ([MD6500](/opony/md6500) 13 R22.5). Opony napędowe mają głębszy bieżnik niż prowadzące w tym samym rozmiarze: w 315/80 R22.5 MD5250 ma 21,5 mm, a MF4250 15,5 mm. Skąd ta różnica, piszemy w artykule [Opona na oś prowadzącą, napędową czy naczepę](/poradnik/opona-na-os-prowadzaca-napedowa-naczepe).

Pogłębiać (nacinać) bieżnik wolno tylko w oponach z napisem REGROOVABLE na boku. Prospekt podaje parametry nacięcia dla 11 modeli MÄXX, np. dla [MD6200](/opony/md6200): głębokość 3 mm, szerokość 10 mm, promień 4 mm, a dla [MT3420](/opony/mt3420): 2,5 mm, 6 mm i 3 mm. Dane każdego modelu są na jego stronie w parametrze „Pogłębianie bieżnika”.

Według prospektu wszystkie opony MÄXX można bieżnikować, do dwóch razy przy właściwej eksploatacji.`,
  },
  {
    slug: "opona-na-os-prowadzaca-napedowa-naczepe",
    polecane: ["mf4250", "mft3030", "md5250", "md6500", "mt3022", "mt3220"],
    tytul: "Opona na oś prowadzącą, napędową czy naczepę?",
    metaOpis:
      "Czym różnią się opony na oś prowadzącą, napędową i naczepę oraz jak dobrać bieżnik do pozycji i trasy. Przykłady modeli MÄXX z każdej grupy.",
    lead: "Oś prowadząca kieruje, napędowa przenosi moc silnika, a opony naczepy niosą ładunek i znoszą duże siły boczne. Dlatego na każdą z tych pozycji projektuje się osobny bieżnik.",
    modele: [
      "mf4250",
      "mf4550",
      "mt3130",
      "mft3030",
      "mft3520",
      "mt3420",
      "mft3050",
      "md5250",
      "md5510",
      "md5550",
      "md5560",
      "md5570",
      "md6200",
      "md6500",
      "mt3020",
      "mt3021",
      "mt3022",
      "mt3120",
      "mt3220",
    ],
    tresc: `## Oś prowadząca

Opona na osi prowadzącej ma dokładnie reagować na ruchy kierownicą i trzymać kierunek także przy większej prędkości i na mokrej drodze. Jej bieżnik jest zwykle spokojniejszy i bardziej zamknięty niż na osi napędowej, z żebrami biegnącymi wzdłuż obwodu.

Modele MÄXX na oś prowadzącą:

- [MF4250](/opony/mf4250) – 315/70 R22.5 i 315/80 R22.5, bieżnik 15,5 mm, M+S i 3PMSF,
- [MF4550](/opony/mf4550) – 295/80 R22.5, 16 mm, M+S bez 3PMSF,
- [MT3130](/opony/mt3130) – 385/55 R22.5, indeks 164K, czyli 5000 kg na oponę,
- [MFT3030](/opony/mft3030) – 385/65 R22.5, 164K, hałas 70 dB (klasa A),
- [MFT3520](/opony/mft3520) – 385/65 R22.5, 18 mm, do transportu regionalnego i budowlanego.

Dwa modele prospekt podaje i na oś prowadzącą, i na naczepę: [MT3420](/opony/mt3420) w trzech rozmiarach na obręcz 17,5″ oraz [MFT3050](/opony/mft3050) w rozmiarach 385/55 i 385/65 R22.5, z ikoną opony zimowej. Pełne zestawienie: [opony MÄXX na oś prowadzącą](/opony?os=prowadząca).

## Oś napędowa

Opona napędowa przenosi na drogę moc silnika, więc potrzebuje przyczepności przy ruszaniu, pod dużym obciążeniem i w trudnych warunkach. Ma bardziej otwarty, głęboki bieżnik z bloków, które wgryzają się w drogę.

W rozmiarze 315/80 R22.5 prowadząca MF4250 ma 15,5 mm bieżnika, a napędowe [MD5250](/opony/md5250) i [MD6200](/opony/md6200) po 21,5 mm. Klasy oporu toczenia opon napędowych MÄXX to D albo E; wśród opon na naczepę zdarza się B.

Modele MÄXX na oś napędową:

- [MD5250](/opony/md5250) – 315/70 i 315/80 R22.5, 19,5 i 21,5 mm,
- [MD5510](/opony/md5510) – 295/80 R22.5, 19 mm,
- [MD5550](/opony/md5550) – 315/70 i 315/80 R22.5, z ikoną opony zimowej, do transportu dalekobieżnego,
- [MD5560](/opony/md5560) – niski profil: 295/60 i 315/60 R22.5,
- [MD5570](/opony/md5570) – obręcz 17,5″: 215/75, 235/75 i 245/70 R17.5,
- [MD6200](/opony/md6200) i [MD6500](/opony/md6500) – także do transportu budowlanego; MD6500 w rozmiarze 13 R22.5 ma najgłębszy bieżnik wśród opon MÄXX, 23 mm.

Pełne zestawienie: [opony MÄXX na oś napędową](/opony?os=napędowa).

## Naczepa

Opony naczepy nie przenoszą napędu, ale niosą duży ładunek. Na zakrętach działają na nie duże siły boczne: opona szoruje bokiem po nawierzchni, a to przyspiesza zużycie. Dlatego opony na naczepę mają mocną konstrukcję, szczególnie dopracowane barki i stosunkowo zamknięty bieżnik. Projektuje się je pod kątem odporności na zużycie i niskiego oporu toczenia.

Pięć modeli MÄXX na naczepę ma indeks 164J, czyli 5000 kg na oponę do 100 km/h, i ikonę „5 t” w prospekcie: [MT3020](/opony/mt3020), [MT3021](/opony/mt3021), [MT3022](/opony/mt3022), [MT3120](/opony/mt3120) i [MT3220](/opony/mt3220). Najwyższy indeks wśród opon MÄXX, 169K (5800 kg), ma [MFT3520](/opony/mft3520) w rozmiarze 445/65 R22.5.

- MT3021 i MT3220 mają klasę B oporu toczenia, najlepszą wśród opon MÄXX.
- MT3220 jest w niskich rozmiarach na obręcz 19,5″: 435/50 i 445/45 R19.5. Takie rozmiary stosuje się m.in. w naczepach o dużej kubaturze.
- MT3020 i MFT3520 mają w prospekcie także ikonę transportu budowlanego.

Na naczepę prospekt podaje też MT3420 i MFT3050. Pełne zestawienie: [opony MÄXX na naczepę](/opony?os=naczepa).

| | Oś prowadząca | Oś napędowa | Naczepa |
|---|---|---|---|
| Główne zadanie | kierowanie, stabilność | przeniesienie napędu | nośność, siły boczne |
| Bieżnik nowej opony MÄXX | 12,5–18 mm | 15–23 mm | 12,5–18 mm |
| Opór toczenia (etykieta UE) | C–D | D–E | B–D |
| Liczba modeli MÄXX | 7 | 7 | 9 |

MT3420 i MFT3050 liczymy w dwóch kolumnach, bo producent podaje je na oś prowadzącą i na naczepę. MFT3520 też jest w obu: rozmiar 385/65 R22.5 na oś prowadzącą, 445/65 R22.5 na naczepę. Dlatego liczby nie sumują się do 20.

## Jak wybrać oponę do swojej pozycji

1. **Rozmiar i indeks.** Zacznij od oznaczenia z boku obecnych opon (jak je odczytać, piszemy w artykule [Jak czytać oznaczenia opon ciężarowych](/poradnik/jak-czytac-oznaczenia-opon)). Nośność z indeksu ma odpowiadać naciskowi osi.
2. **Bieżnik przeznaczony na tę pozycję.** Opony prowadzącej nie zakłada się na oś napędową: da za małą przyczepność i będzie się szybciej zużywać. Wyjątkiem są modele, które producent podaje na kilka pozycji, jak MT3420 i MFT3050 (oś prowadząca i naczepa).
3. **Trasa.** Prospekt MÄXX oznacza przeznaczenie ikonami: transport dalekobieżny, regionalny i budowlany. Ikonę transportu budowlanego mają np. MFT3520, MD6200, MD6500 i MT3020, a MD5550 ma tylko ikonę transportu dalekobieżnego.
4. **Zima i wyjazdy.** Jeśli jeździsz tam, gdzie wymagany jest symbol 3PMSF (np. w Niemczech na osiach napędowych i przednich skrętnych), sprawdź go przy wybranym rozmiarze. Nie mają go MF4550, MT3021 i MT3220.
5. **Koszty eksploatacji.** Klasa oporu toczenia wpływa na zużycie paliwa. Sprawdź też, czy prospekt podaje dla modelu parametry pogłębiania (ma je 11 modeli MÄXX). Bieżnikować można wszystkie opony MÄXX, do dwóch razy przy właściwej eksploatacji.

Tabelę rozmiarów można zawęzić jednocześnie do osi i obręczy, np. do [opon napędowych na obręcz 22,5″](/opony?os=napędowa&obrecz=22.5). Jeśli nie masz pewności, który bieżnik pasuje do twojej osi i trasy, [zadzwoń albo napisz do importera](#kontakt).`,
  },
];

export const artykul = (slug: string) => ARTYKULY.find((a) => a.slug === slug);
