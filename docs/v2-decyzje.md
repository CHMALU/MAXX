# v2: decyzje dla Dawida

Stan: 2026-12-12 (sesja bez nadzoru). Jedna linia na decyzję, na końcu rekomendacja. Podgląd: `bash scripts/porownanie.sh`,
potem http://localhost:8113 (v2), :8112 (v1), :8111 (stara); zrzuty obok siebie: `docs/porownanie/index.html`.

1. **Kraj produkcji**: stara strona pisała „fabryki w Azji”, v2 nie podaje kraju (brak w prospektach). Rekomendacja: zostawić bez kraju, dopisać tylko z dokumentu producenta.
2. **Kadry i film producenta na stronie** (prawa): film był na pierwszym ekranie starej strony, v2 używa 11 kadrów i filmu 14,5 MB na żądanie. Rekomendacja: zostawić; w razie wątpliwości potwierdzić u dystrybutora.
3. **Zdjęcia z prospektów** (opona we wnętrzu 2024, bieżnik 2025): v2 ich nie używa (małe, jasne wnętrze nie pasuje do nocy, „opona w lesie” wygląda na AI). Rekomendacja: nie używać, dopóki producent nie da większych.
4. **Hasło starej strony** „Z nami każdy kilometr to bezpieczna podróż.” jako pierwsze zdanie pod h1. Rekomendacja: zostawić (ciągłość z 2023).
5. **Kolor marki: rozstrzygnięte, niebieski** (Dawid 2026-12-12: kojarzy MÄXX z niebieskim, czerwono-pomarańczowy mu nie pasuje; oba niezależne przeglądy też wskazały niebieski jako ciągłość ze starą stroną). Logo z 2023 `#2c6cb8`, przyciski, aktywne filtry i linki niebieskie. Producent w prospekcie 2025 używa czerwonego logo (`#b4100d`); plik zostaje jako opcja w `zasoby/marka/logo-czerwone-2025.svg`. Obrazy udostępniania (`public/og/`) przerobione na niebieski przy etapie SEO (`scripts/og.mjs`, pl/en/de).
6. **Film w repo i na serwerze** (`public/film/maxx-fabryka.mp4`, 14,5 MB, wgrywany razem ze stroną) zamiast YouTube. Rekomendacja: zostawić (bez śledzenia i ciasteczek, ładuje się dopiero po kliknięciu).
7. **Osie w pierwszym ekranie**: rozstrzygnięte przeglądem. Pigułki osi pod oponą usunięte (powtarzały nawigację i filtr nad kartami); pod oponą został tylko wybór rozmiaru. Nic do decyzji.
8. **E-mail maxx@chmal.pl** (skrzynki nie ma na serwerze, otwarte od v1). Rekomendacja: założyć przekierowanie na skrzynkę biura albo podać adres biura.
9. **Wdrożenie v2** zamiast v1 (`npm run wdrozenie`, tylko za Twoją zgodą). Rekomendacja: obejrzeć :8113 na telefonie i komputerze, potem wdrożyć v2, a v1 zostawić na gałęzi `main` jako historię.
10. **Legenda „Jak czytać oznaczenia” na stronie modelu** stoi pod kontaktem (kolejność z v1); przegląd radził przenieść ją pod tabelę. Rekomendacja: zostawić (kontakt ważniejszy), link „Jak czytać oznaczenia” jest przy tabeli na `/opony`.

## Wersje językowe i SEO (2026-12-12, sesja bez nadzoru; wszystko tymczasowe do Twojej decyzji)

11. **Teksty EN i DE do przejrzenia przez native speakera z branży oponiarskiej** (`src/i18n/slownik.ts`, `src/dane/modele-tlumaczenia.ts`). Napisane bez prospektu angielskiego (producent ma tylko niemieckie: 2024 D, 2025 DE), z terminami branżowymi. Rekomendacja: dać do przejrzenia przed wdrożeniem en/de; do tego czasu można wdrożyć, bo nie ma w nich danych spoza repo.
12. **x-default → en** (strona dla przeglądarek w języku, którego nie mamy). Alternatywa: pl (rynek główny). Rekomendacja: en, bo obcokrajowiec częściej zrozumie angielski; jedna stała `X_DEFAULT` w `src/i18n/adresy.ts`.
13. **Terminy niemieckie z prospektu producenta**: Vorderachse, Hinterachse, Trailer, alle Positionen, Fern-/Nahverkehr, Baustelle, Profiltiefe, Nachschneiden, Runderneuerung, Traglast, Kennung (brief proponował Lenkachse, Antriebsachse, Regionalverkehr). Rekomendacja: zostawić (tak pisze marka po niemiecku).
14. **Filtry w adresie przetłumaczone**: en `/en/tyres?size=315-80r22-5&axle=drive&rim=22.5`, de `/de/reifen?groesse=…&achse=hinterachse&felge=22.5`; pl bez zmian (`?rozmiar=…&os=napędowa&obrecz=…`). Rozmiar i obręcz zapisane tak samo we wszystkich językach. Kotwice też przetłumaczone (`/en#drive-axle`, `/de#hinterachse`). Strony z filtrem mają canonical listy (nie są osobnymi stronami w Google).
15. **Hasło „Z nami każdy kilometr to bezpieczna podróż.” tylko po polsku**: w en/de pominięte (dosłowne tłumaczenie brzmi jak kalka). Rekomendacja: zostawić tak albo dać hasło do napisania native speakerowi.
16. **Kontakt w en/de bez obietnic**: tylko fakt (importer w Polsce, Żary, telefon i e-mail). Bez „pomożemy dobrać bieżnik” i bez informacji o obsłudze po angielsku/niemiecku, bo nie wiemy, czy biuro ją zapewnia. Do decyzji: czy dopisać „mówimy po niemiecku/angielsku”.
17. **Dane strukturalne**: na głównej `WebSite` (MÄXX, alternateName MAXX, Maxx) + `Organization` importera z marką w `brand` (bez NIP i logo importera, bo nie ma ich w repo; e-mail maxx@chmal.pl zależy od decyzji 8); na stronie modelu `Product` bez ofert i ocen + `BreadcrumbList`. Product bez `offers` nie da rich result, a Search Console może to zgłaszać jako błąd; świadomie, bo strona marki nie sprzedaje. Do decyzji: dopisać NIP importera do `Organization`.
18. **Obrazy udostępniania osobno dla każdego języka** (`public/og/`, `og/en/`, `og/de/`: 63 pliki, 3,1 MB): tytuł i oś w języku strony.
19. **Telefon 320 px**: PL/EN/DE przechodzi do drugiego rzędu nagłówka (od 360 px jest w jednym rzędzie z logo i telefonem). Rekomendacja: zostawić (ekrany 320 px to rzadkość).
