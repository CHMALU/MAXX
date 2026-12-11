# Spec: nowa strona maxxopony.pl (2026-12)

## Cel
Wizytówka marki opon ciężarowych MÄXX prowadzona przez importera (Hurtownia Ogumienia i Szyb Chmal sp.j., Żary).
Zastępuje statyczny HTML z 2023 (gałąź `legacy`, tag `legacy-2023`; ok. 20 podstron modeli kopiowanych ręcznie).
Ma wyglądać świeżo i po ludzku, nie jak wygenerowana przez AI (skill `ui-bez-slopu`, `docs/design/kierunek.md`)
i wyraźnie inaczej niż siostrzana well-plus.pl (inny krój, czerwień z logo, układ według osi).

## Odbiorca i zadania
- Właściciel floty, zaopatrzeniowiec, serwis opon: sprawdza markę i konkretny bieżnik.
- Zadania: znaleźć bieżnik na daną oś; sprawdzić rozmiar, indeks, etykietę UE, głębokość, masę; zadzwonić
  albo napisać do importera. Często na telefonie.

## Zakres
- `/` tytuł, wybór rozmiaru, przegląd bieżników według osi (prowadząca, napędowa, naczepa), kontakt.
  Nawigacja według osi.
- `/opony` wszystkie rozmiary w jednej tabeli (grupy po obręczy; filtry rozmiar, oś, obręcz w adresie).
- `/opony/<model>` 20 stron modeli z jednego szablonu i danych (`src/dane/modele.ts`): karta parametrów,
  zdjęcie bieżnika, tabela rozmiarów.
- Stare adresy: `/MD5250(.html)` → 301 `/opony/md5250`; `/reference(.html)` → 301 `/` (do decyzji);
  `/index.html` → `/`.
- 404, sitemap.xml, robots.txt, OG dla każdej strony, JSON-LD (Brand, Product bez cen).

## Poza zakresem
- Strona referencji (skany listów z danymi osób) — decyzja Dawida.
- Filmik z MAXX.mp4, licznik „recenzji”, ikony społecznościowe Premio — usunięte (decyzje w pliku stanu).
- Ceny, sklep, wersje językowe, nowe modele z prospektu 2025 (MF4300, MD5300, MU7100, MU7200, MFT4500).

## Dane i treść
- Wartości techniczne: prospekt producenta 2025 (stan 09.2025), MT3590 z prospektu 2024. Masy: stara strona.
  Różnice i odrzucone zdania: `docs/dane-roznice.md`. Brak wartości = puste pole.
- Nic nie zmyślamy o firmie ani produktach. Twierdzenia z prospektu o marce (Niemcy, TÜV, „od 2008”) nie są
  używane bez decyzji Dawida.

## Technika
Jak w `~/Websites/wellplus` (Next.js 16.5, `output: 'export'`, Tailwind 4, sharp, `.htaccess`, Docker do testu
Apache). Font: Archivo (zmienny, oś szerokości) przez `next/font`.

## Jakość (warunek „gotowe”)
- `npm run build`, `npm run lint` bez błędów; `npm run podglad` bez błędów (w tym 20 starych adresów).
- Zrzuty desktop 1440 i telefon 390 każdej strony + axe bez naruszeń (`docs/zrzuty/`).
- Lighthouse nowej (lokalnie) i starej (produkcja) w `docs/lighthouse/`.
- Przegląd skillem ui-bez-slopu (skan + ocena zrzutów świeżym okiem).
- Skrypt wdrożenia z `--dry-run` i rollbackiem; na serwerze uruchamia Dawid.
