# Biblioteka zdjęć i materiałów MÄXX

Zebrane 2026-12-12 (sesja wizytowki-v2) ze wszystkich dostępnych źródeł: stara strona (gałąź `legacy`, kopia
serwera `~/Projects/prywatne/sesje-w-tle/wizytowki/serwer/maxxopony.pl/`), historia gita, prospekty producenta
2024 i 2025 (`~/Projects/prywatne/sesje-w-tle/wizytowki/zrodla/maxx-haemmerling/`, obrazy wyjęte `pdfimages`),
film z pierwszej strony starej witryny (`assets/MAXX.mp4`, 7 min, 720×406), partycja Windowsa (nic o MAXX).
Każdy plik w największej dostępnej rozdzielczości (prospekty mają zdjęcia małe, do 830 px; film 720×406).

Prawa: materiały producenta/dystrybutora udostępnione do promocji marki (film był na starej stronie, prospekty
są publiczne u dystrybutora). Użycie zdjęć z prospektów na stronie: do potwierdzenia przez Dawida (lista decyzji).

## Zdjęcia (`zdjecia/`)
| Plik | Rozmiar | Źródło | Co widać | Uwagi |
|---|---|---|---|---|
| `prospekt-2024-opona-we-wnetrzu.jpg` | 820×817 | prospekt 2024, okładka | opona naczepowa stoi w jasnym, nowoczesnym wnętrzu, za oknem zieleń | jedyne zdjęcie „z życia” w dobrej jakości |
| `prospekt-2025-bieznik-zblizenie.jpg` | 489×434 | prospekt 2025, s. 1 | bieżnik z logo MÄXX na czarnym tle, z bliska | małe; do detalu |
| `prospekt-2025-tor-kraweznik.jpg` | 830×836 | prospekt 2025, okładka | tor wyścigowy, biało-czerwony krawężnik, las | zdjęcie ze stocku, bez opony: raczej nie |
| `prospekt-2025-ciezarowka-grafika.jpg` | 732×452 | prospekt 2025, s. 3 | ciężarówka z niebieską świecącą siatką (grafika 3D) | wygląda jak render „tech”: raczej nie |
| `prospekt-2025-opona-w-lesie-NIE-UZYWAC.jpg` | 606×459 | prospekt 2025, s. 5 | opona ze świecącą felgą w lesie | **wygląda na obraz AI**: nie używać |

## Kadry z filmu (`film/`, 720×406)
Film producenta z pierwszego ekranu starej strony (fabryka opon: hala, konfekcja, wulkanizacja, magazyn,
wysyłka). Kadry wybrane filtrem `thumbnail` (najostrzejsza klatka w oknie 8 s) albo co 15 s.
| Plik | Co widać |
|---|---|
| `fabryka-surowce-swiatlo.jpg` | ciepłe światło z okien hali, worki surowców, sylwetka pracownika |
| `fabryka-skladanie-opony.jpg` | pracownik przy maszynie konfekcyjnej, warstwy gumy na bębnie |
| `fabryka-beben-konfekcyjny.jpg` | bęben konfekcyjny z bliska, żółto-niebieska maszyna |
| `fabryka-prasy-wulkanizacyjne.jpg` | rząd pras wulkanizacyjnych z oponami, hala |
| `fabryka-wulkanizacja-zblizenie.jpg` | prasy i surowe opony z bliska |
| `fabryka-opony-w-stosie.jpg` | stos opon w ruchu (rozmyty, raczej nie) |
| `fabryka-hala-opony.jpg` | hala, palety z pasami mieszanki gumowej |
| `fabryka-hala-linia.jpg` | linia produkcyjna, pracownicy, duża hala |
| `fabryka-hala-prasy-opony.jpg` | długa hala, rząd pras, opony przy linii |
| `fabryka-opona-w-formie.jpg` | surowa opona w formie, z bliska (zielonkawa) |
| `fabryka-opony-na-regale.jpg` | opony na pochyłym przenośniku w ciepłym świetle hali (najlepszy kadr) |
| `fabryka-kontenery-wysylka.jpg` | ciągniki z kontenerami przed magazynem |
| `fabryka-opona-na-bialym-tle.jpg` | opona naczepowa na białym tle (packshot z filmu) |

Uwaga: kadry z twarzami pracowników (np. 1:45, 6:45 filmu) pominięte.

## Już w repo (v1)
- `../obrazy/*.png` — 20 renderów bieżników (ok. 920×870, przezroczyste tło) ze starej strony (`assets/Opony/`).
- `../oryginaly/opona-maxx.png` — opona na przezroczystym tle 2039×1343: **pierwszy ekran starej strony**.
- `../marka/` — logo i znak z prospektu 2025 (czerwone; `logo-czerwone-2025.svg`), `znak-niebieski.png` do ikon
  (v2: kolor marki niebieski z logo 2023, `public/logo.svg`).
- Stara strona: ikony osi (`TRAILER_*.png`, `trailer_WHITE.png`), ikony etykiety (`deszcz.png`, `dzwiek.png`,
  `paliwo.png`), `3pmsf.png`, skany referencji (decyzja 12 z listy v1) — na gałęzi `legacy`.
- Sam film (34 MB) jest na gałęzi `legacy` (`assets/MAXX.mp4`); do repo v2 nie kopiuję całego.

## Nie znaleziono
- Zdjęć opon MÄXX na pojazdach klientów ani w magazynie importera.

## Użyte w v2 (gałąź `v2`)
- 11 kadrów z filmu (bez `opony-w-stosie` i `opona-na-bialym-tle`) skopiowane do `../obrazy/fabryka-*.jpg`: pas
  „Z fabryki producenta” na głównej; `fabryka-hala-prasy-opony` w nagłówku `/opony`; `fabryka-opony-na-regale` jako
  plakat filmu.
- `fabryka-hala-prasy-opony` także jako tło pierwszego ekranu: `../obrazy/hero-hala.jpg` (odbarwiony, niebieski
  ton, rozmyty, przyciemniony; `scripts/kadr-hero.mjs`).
- Film: `public/film/maxx-fabryka.mp4` (z `assets/MAXX.mp4`, H.264 crf 31, AAC 64k, `+faststart`, 14,5 MB).
- Zdjęcia z prospektów: nieużyte (decyzja 3 w `docs/v2-decyzje.md`).
