# Kierunek wizualny: maxxopony.pl

Ostatnia zmiana: 2026-12-11. Decyduje: Dawid. **Stan: propozycja tymczasowa** (sesja bez nadzoru; lista decyzji
w `~/Projects/prywatne/sesje-w-tle/stan/wizytowki.md`).

## Przedmiot
- Co to jest i dla kogo: strona marki opon ciężarowych MÄXX (marka niemiecka, produkcja w Azji) prowadzona przez
  importera z Żar. Czyta ją zaopatrzeniowiec floty, właściciel serwisu, kierowca: porównuje koszt i parametry,
  szuka rozmiaru na konkretną oś.
- Główne zadania: **znaleźć** model na oś; **sprawdzić** rozmiar, indeks, głębokość bieżnika, etykietę UE;
  **zadzwonić** do importera.
- Najważniejsza informacja: oś → bieżnik → tabela rozmiarów; numer telefonu.
- Słownictwo i materiały dziedziny: prospekt producenta 2025 („Der Reifen für Profis, die rechnen”, przegląd osi
  „Achsübersicht” z kafelkami bieżników, pogłębianie i bieżnikowanie), zbliżenia bieżników ze starej strony,
  logo MÄXX (szerokie litery, czerwień `#b4100d`).

## Atrybuty
| Atrybut | W jaki sposób? | Konsekwencja wizualna |
|---|---|---|
| techniczny jak karta danych | wszystko da się porównać liczbą | tabele i wiersze danych, cyfry tabelaryczne, promień 0 jak w karcie technicznej |
| dla tych, którzy liczą | producent mówi o koszcie na kilometr i drugim życiu opony | parametry pierwszoplanowe (głębokość bieżnika, indeks), nic dekoracyjnego |
| uporządkowany według osi | tak myśli kierowca i serwis | strona główna = przegląd osi z kafelkami bieżników, filtr osi w tabeli |
| szybki na telefonie | czytany w terenie | bez wideo (stary film 35 MB wypada), AVIF/WebP, wiersze zamiast szerokich tabel |

## Referencje
| Referencja | Co bierzemy | Czego nie bierzemy |
|---|---|---|
| Prospekt MÄXX 2025 („Achsübersicht”) | przegląd osi jako siatka jednakowo kadrowanych bieżników | czerwone paski pod nagłówkami, zdjęcia z torem wyścigowym |
| Vredestein PL, katalog (`wzorce.md` skilla) | jednakowy kadr opony, liczba rozmiarów i klasy UE przy modelu | tekst w grafice, angielskie podtytuły |
| Nokian Tyres PL, rozmiary | wiersz rozmiaru z rozszyfrowanym indeksem | wersaliki z rozstrzałem |
| Polestar UK | siatka modeli rozdzielona liniami 1 px, promień 0 | gigantyczne linki |

## Tokeny (źródło prawdy: `src/app/globals.css`, `@theme`)
- Kolory: tło `#f5f5f4`, białe pola `#ffffff`, tekst `#18181b`, cichy `#52525b`, linie `#e4e4e7`,
  czerwień MÄXX `#b4100d` (z logo w prospekcie 2025; 6,9:1 na białym), stopka grafit `#1f2328`.
  Klasy etykiety UE tylko przy wartościach A–E.
- Pismo: Archivo (grotesk z osią szerokości; tekst 400, nagłówki 600). Nazwy modeli i duże liczby w szerokości
  112 % (echo szerokich liter logo MÄXX). Cyfry `tabular-nums`.
- Promień 0 wszędzie (karta techniczna); jedyny wyjątek: znacznik klasy UE (2 px).
- Element podpisowy: **przegląd osi** — trzy pasy (prowadząca, napędowa, naczepa), w każdym kafelki bieżników
  w identycznym kadrze, z nazwą modelu i zakresem rozmiarów.

## Wyjątki od anty-listy (świadome)
- Promień 0 i linie 1 px: wynika z „karty technicznej” i z prospektu; nie łączymy z innymi kliszami „broadsheet”
  (bez szeryfów, bez wersalików z rozstrzałem, bez kremowego tła).
- Czerwień marki dla akcji i nazw modeli.

## Nie tego
- Ciemnej strony z niebieską poświatą i licznikiem „8484 pozytywnych recenzji” jak stara strona.
- Wideo na pierwszym ekranie, karuzel, animacji przy przewijaniu.
- Wyglądu bliźniaczego z well-plus.pl (inny krój, inny element podpisowy, promień 0).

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
