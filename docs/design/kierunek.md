# Kierunek wizualny: maxxopony.pl (v2)

Ostatnia zmiana: 2026-12-12. Decyduje: Dawid. **Stan: propozycja tymczasowa** (sesja bez nadzoru; decyzje
w `~/Projects/prywatne/sesje-w-tle/stan/wizytowki-v2.md`). v1 (gałąź `main`) Dawid ocenił jako gorszą od starej
strony: „wszystko kwadratowe, kwadratowe zdjęcia, bez duszy”. v2 **unowocześnia starą stronę (gałąź `legacy`)**
(skill ui-bez-slopu, `odswiezanie.md`) i zachowuje zyski techniczne v1.

## Charakter starej strony (2023, zrzuty `docs/porownanie/zrzuty/stara-*`)
| Element | Jak było | v2: zachowujemy / poprawiamy |
|---|---|---|
| Nastrój i kolory | prawie czarne tło `#0b0b0d`, miękkie niebieskie poświaty (koła światła) za sekcjami, biały tekst, niebieski akcent `#2C6CB8` | **zachowujemy** ciemne tło i poświaty jako światło (jak reflektor nocą); **zachowujemy** też niebieski MÄXX `#2c6cb8` jako kolor marki: logo z 2023, przyciski, aktywne filtry, linki `#7fb0ec` (decyzja Dawida 2026-12-12; producent w prospekcie 2025 ma logo czerwone, plik w `zasoby/marka/logo-czerwone-2025.svg`) |
| Pierwszy ekran | symetryczny: hasło „Z nami każdy kilometr to bezpieczna podróż!”, „MÄXX \| Opony ciężarowe”, duża opona unosząca się na środku w ciemności | **zachowujemy** symetrię i oponę w świetle na środku (`zasoby/oryginaly/opona-maxx.png`); **poprawiamy**: h1 z tym, co to jest, hasło jako lead, wybór rozmiaru pod oponą (zysk v1), za oponą kadr hali z filmu producenta w nocnym tonie (jak film na pierwszym ekranie starej strony) |
| Bieżniki | ciemne karty r12, nazwa + oś u góry, zbliżenie bieżnika wychodzi poza dolną krawędź karty (ucięte przez nią), filtr osi okrągłymi ikonami ciężarówki | **zachowujemy** karty z bieżnikiem ciętym krawędzią i filtr osi z piktogramami; **poprawiamy**: karty pionowe (nie kwadraty), rozmiary na karcie, filtr dostępny z klawiatury |
| Film | film producenta z fabryki (7 min, 35 MB) na pierwszym ekranie | **poprawiamy**: kadry z filmu jako przesuwający się pas zdjęć (jeden zaplanowany ruch) + film na żądanie (`preload="none"`, mniejszy plik) |
| Pismo | Lato: nagłówki 700 białe, tekst szary | **zachowujemy** Lato (Łukasz Dziedzic; cyfry równej szerokości, `skan.py font`); **poprawiamy** kontrast tekstu ≥ 4,5:1 |
| Strona modelu | duża ciemna płyta r30: nazwa i oś po lewej, bieżnik wychodzący z lewego dolnego rogu, cechy w 2 kolumnach, tabela | **zachowujemy** płytę i bieżnik z rogu; **poprawiamy**: pełna tabela z v1, rozszyfrowany indeks, etykieta UE |
| Kontakt | ciemna karta z formularzem | **poprawiamy**: telefony jako pigułki, zdjęcie siedziby, bez formularza (decyzja v1) |
| Szum | licznik „8484 recenzji”, „10000+”, pusta mapa, wjazd treści (ScrollReveal) | **odpada** |

Zyski v1, które zostają: dane z prospektu 2025 (`src/dane/modele.ts`), filtry rozmiar/oś/obręcz w adresie,
tabela responsywna, 20 stron modeli, SEO i 301 ze starych adresów, wydajność, skrypt wdrożenia, polszczyzna.

## Atrybuty v2
| Atrybut | W jaki sposób? | Konsekwencja wizualna |
|---|---|---|
| rozpoznawalna (ta sama marka co w 2023) | ciemność, światło, opona na środku | tło prawie czarne, niebieskie poświaty, Lato, karty z bieżnikiem z krawędzi |
| produkt w świetle | opona i bieżnik są bohaterami, jak w salonie nocą | opona na pierwszym ekranie z poświatą i cieniem, bieżniki duże, cięte krawędzią karty |
| z fabryki, nie z katalogu | prawdziwe kadry z filmu producenta (ciepłe światło hali) | pas zdjęć z fabryki r16 o różnej szerokości, film na żądanie |
| techniczna | dane są treścią (z v1) | tabele, cyfry, rozszyfrowane indeksy, etykieta UE |

## Referencje v2 (skill ui-bez-slopu `wzorce.md`)
| Referencja | Co bierzemy | Czego nie |
|---|---|---|
| Stara maxxopony.pl (gałąź `legacy`) | ciemność + poświaty, opona na środku, karty z bieżnikiem z krawędzi, ikony osi, płyta modelu | liczniki recenzji, wjazd treści, pusta mapa |
| Huly | ciemne pasma z jednym dużym obrazem w świetle, poświata wychodząca poza ramkę | neon, 6 wideo w pętli |
| Thaumatec | produkt wycięty na gradiencie w zaokrąglonej karcie, akcent tylko na faktach | 3D |
| Bezpieczny Senior | jeden ruch z pauzą, zatrzymaniem poza ekranem i reduced-motion | — |
| Sentry | opona stoi na słowie/krawędzi (coś przechodzi przez krawędź) | trzy kroje |

## Tokeny (źródło prawdy: `src/app/globals.css`, `@theme`)
- Kolory: noc `#0b0c10` (tło), płyta `#14161c`, płyta-2 `#1c1f27` (karty), linia `#2a2e38`, tekst `#f3f4f6`,
  cichy `#a8adb8` (≥ 7:1 na nocy), światło `#2c6cb8` (poświaty, tylko jako gradient radialny o niskiej
  nieprzezroczystości), niebieski MÄXX `#2c6cb8` (marka: logo, przyciski i aktywne filtry z białym tekstem 5,3:1;
  najechanie `#3374c4`, 4,7:1), niebieski jasny `#7fb0ec` do tekstu na ciemnym: linki, fokus, „nowość” (≥ 7,3:1 na
  płycie-2), obrys pól i pigułek `#6c7280` (≥ 3:1 na płycie-2), stopka `#07080a`
  (ciemniejsza od nocy). Klasy UE tylko przy wartościach. Linki w tekście: niebieski jasny `#7fb0ec`
  z podkreśleniem; fokus: obrys 3 px niebieski jasny.
- Pismo: Lato 400/700/900 (tekst 400, nagłówki 700, liczby i nazwy modeli 900 jak w logo; h1 stron w 400: główna i lista do 56 px, nazwa modelu na stronie modelu do 64 px). Cyfry równej
  szerokości z kroju.
- Promienie według ról: pigułka (przyciski, filtry, wybór rozmiaru), karta 20 (karty bieżników), płyta 32 (płyta
  modelu, płyty sekcji), zdjęcie 16 (kadry z filmu), stopka 40 (górne rogi), 0 (tabele, linie).
- Element podpisowy: opona w świetle na środku pierwszego ekranu + karty z bieżnikiem ciętym krawędzią karty.

## Wyjątki od anty-listy (świadome)
- Prawie czarne tło i niebieskie poświaty: to charakter starej strony marki (zachowany na prośbę właściciela),
  nie odruch; akcent to niebieski z logo marki 2023, ten sam co światło, nie „kwaśny” kolor.
- Ruch: przesuwający się pas kadrów z fabryki (jeden, z pauzą, zatrzymaniem poza ekranem, reduced-motion).

## Nie tego
- Jasnoszarej strony v1 z kwadratowymi miniaturami bieżników 7 w rzędzie.
- Liczników recenzji, zmyślonych liczb, autoodtwarzanego filmu.
- Neonów i gradientowego tekstu.

## Dziennik decyzji
- 2026-12-11: logo i czerwień z prospektu 2025 (producent zmienił identyfikację; stary niebieski znak ze strony
  z 2023 jest nieaktualny) — tymczasowo, decyzja Dawida.
- 2026-12-11: Archivo zamiast Barlow (WellPlus), żeby marki się nie myliły; szerokość 112 % w nazwach modeli.
- 2026-12-11 (po przeglądzie świeżym okiem): pierwsza wersja była „WellPlus w innym kolorze” (ten sam hero, sekcja
  rozmiarów, strona modelu; różniły się tylko tokeny). Zmiany w strukturze, wzięte z przedmiotu MAXX:
  - nawigacja według osi (Prowadząca / Napędowa / Naczepa / Rozmiary), na telefonie pasek 4 pól;
  - pierwszy ekran = tytuł, jedno zdanie z liczbami, wybór rozmiaru (formularz GET do `/opony?rozmiar=…`), od razu
    przegląd osi; bez hero ze zdjęciem i dwoma przyciskami, bez sekcji chipów rozmiarów;
  - kafle przeglądu z rozmiarami i wyróżnikami z danych (budowa, zimowa, nośność 5 t), 7 w rzędzie;
  - `/opony`: filtry rozmiar, oś, obręcz (stan w adresie), bez przyklejonego paska;
  - strona modelu jako karta danych: parametry nazwa–wartość (jak w prospekcie), zdjęcie z prawej, na telefonie
    tabela rozmiarów przed parametrami, kontakt przed legendą, ścieżka przez oś.
  Wspólne z WellPlus zostały kontakt, stopka i silnik tabeli (ten sam importer).
- 2026-12-11: linie 1 px (także nad pasami osi i pod nagłówkiem tabeli), bez powiększania zdjęć po najechaniu,
  pismo 14 / 16 / 19 / 28 + tytuł i grubości 400 / 600; obrys pól `#8a8a93` (3:1), fokus w stopce biały.
- 2026-12-11: masa opisana jako dane importera z 2023 r. (prospekt jej nie podaje), MT3590 jako prospekt 2024.
- 2026-12-12 (v2): powrót do charakteru starej strony (powyżej). Lato zamiast Archivo (krój starej strony, cyfry
  równe). Ciemne tło i poświaty z 2023, czerwień z logo producenta 2025. Kadry z filmu producenta zamiast „bez wideo”.
- 2026-12-12 (budowa v2, sesja bez nadzoru): filtr osi na głównej jako linki do `/#napedowa` z `:has(:target)` w CSS
  (działa bez JS, z klawiatury i po odświeżeniu; JS dodaje tylko `aria-current` i komunikat). Pigułki osi
  z piktogramami ciągnika i naczepy w stylu ikon `TRAILER_*` (pełne koło = ta oś). Film skompresowany do 14,5 MB
  (`public/film/maxx-fabryka.mp4`), otwierany w `<dialog>`, wideo powstaje dopiero po kliknięciu. Lista `/opony`:
  kadr z hali w ramie r32, płyta z tytułem zachodzi na jego krawędź (bez `backdrop-blur`).
- 2026-12-12 (po drugim niezależnym przeglądzie): jeden akcent: niebieski tylko jako światło, linki jasne
  z podkreśleniem, fokus w kolorze tekstu. Pierwszy ekran bez pigułek osi (filtr osi jest tuż pod nim), mniejsza
  opona na telefonie. Karty bieżników: stała minimalna wysokość tekstu i stały slot bieżnika przy dole karty,
  górna krawędź zdjęcia wygaszona maską. Źródła danych pod tabelami, nie w nagłówkach.
- 2026-12-12 (uwagi Dawida): **niebieski wraca jako kolor marki** (logo 2023, przyciski, aktywne stany, linki):
  Dawid kojarzy MÄXX z niebieskim, czerwono-pomarańczowy mu nie pasuje; czerwień 2025 zostaje tylko w zasobach.
  **Pierwszy ekran jako baner**: za oponą kadr hali z filmu producenta (aleja z rzędem pras biegnie do środka,
  opona stoi na niej), odbarwiony do niebieskiego tonu nocy i rozmyty, bo kadr ma tylko 720 px.
  **h1 w Lato 400, do 56 px zamiast 72 px w 700**: na zdjęciu hali gruby napis był toporny, a cienki, spokojny
  nagłówek nad mocnym obrazem to wzorzec dobrych stron (wniosek 8) i echo cienkiego „MÄXX” ze starej strony;
  grubość niosą nazwy modeli i liczby (900).
- 2026-12-12 (wersje językowe, sesja bez nadzoru): przełącznik PL / EN / DE w nagłówku jako kody tekstem (bez flag),
  aktywny język pogrubiony i podkreślony niebieskim jasnym jak aktywna strona; na telefonie w pierwszym rzędzie obok
  logo i telefonu (poniżej 384 px mniejsze logo i telefon). Długie słowa niemieckie w nagłówkach tabeli z miękkim
  dzieleniem (Roll-widerstand), na telefonie skróty (Rollwid., Nasshaft.); krótsza podpowiedź w polu rozmiaru en/de.
  Obrazy OG w barwach v2: noc, niebieskie światło, logo 2023, Lato.
- 2026-12-12 (po niezależnym przeglądzie wyglądu, sesja bez nadzoru): nazwa modelu w h1 strony modelu jak h1 głównej
  (Lato 400, do 64 px zamiast 104 px w 900), miejsce dostaje bieżnik; bieżnik od sm najwyżej 30rem (źródło ok. 920 px,
  wyższego nie ma), prawy bok wygasa przed linią kolumn. Baner listy rozmiarów jako jedna płyta, kadr z fabryki wygasa
  maską w stronę tytułu (półprzezroczysta płyta nad zdjęciem dawała szew na krawędzi zdjęcia). Karty bieżników:
  zdjęcie 140 % szerokości karty od lewej krawędzi, bieżnik wypełnia dół karty jak w 2023 (wcześniej tylko prawy dolny
  róg, środek pusty). Pierwszy ekran: cień opony z oryginalnego zdjęcia 2023 (`scripts/cien-opony.mjs`); na telefonie
  kadr hali niżej (aleja i światła za oponą) i jaśniejszy, przyciemniony tylko pod tekstem. Tabela rozmiarów od lg
  (1024 px), nagłówki najwyżej w dwóch liniach; etykiety wartości na telefonie pełnymi słowami (de Roll-/widerstand).
  Pasek osi na telefonie: szerokość pól według napisu (de „Antriebsachse”).
- 2026-12-22 (v3, uwagi Dawida: film dobry, ale opona i napis „nie siedzą”, pole rozmiaru „zblokowane”, ikony osi losowe):
  - **Pierwszy ekran**: opona na całą wysokość, wychodzi poza prawą krawędź i zapala się światłem z hali; krąg światła
    idzie za kursorem (`OponaHero`). Film zostaje w tle. Napis dużymi literami w dwóch wierszach po lewej.
  - **Rozmiar**: zamiast pudełka duże pismo na linii w tekście, przycisk mówi, ile bieżników jest w tym rozmiarze.
  - **Osie**: jeden schemat ciągnika z naczepą, zaznaczona oś ma pełne koła w kolorze akcentu (`PiktogramOsi`),
    ten sam w filtrze głównej, kartach, `/opony` i na stronie modelu.
  - Pas z fabryki bez kadru opony w formie (zrzut Dawida; potwierdzone porównaniem obrazów).
  - Odrzucony kierunek B (litery MÄXX jako okna na film): `docs/design/v3/hero-kierunek-b-odrzucony.jpg`, opona zasłaniała
    „Ä”, a film w literach był nieczytelny.
