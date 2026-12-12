# v2: decyzje dla Dawida

Stan: 2026-12-12 (sesja bez nadzoru). Jedna linia na decyzję, na końcu rekomendacja. Podgląd: `bash scripts/porownanie.sh`,
potem http://localhost:8113 (v2), :8112 (v1), :8111 (stara); zrzuty obok siebie: `docs/porownanie/index.html`.

1. **Kraj produkcji**: stara strona pisała „fabryki w Azji”, v2 nie podaje kraju (brak w prospektach). Rekomendacja: zostawić bez kraju, dopisać tylko z dokumentu producenta.
2. **Kadry i film producenta na stronie** (prawa): film był na pierwszym ekranie starej strony, v2 używa 11 kadrów i filmu 14,5 MB na żądanie. Rekomendacja: zostawić; w razie wątpliwości potwierdzić u dystrybutora.
3. **Zdjęcia z prospektów** (opona we wnętrzu 2024, bieżnik 2025): v2 ich nie używa (małe, jasne wnętrze nie pasuje do nocy, „opona w lesie” wygląda na AI). Rekomendacja: nie używać, dopóki producent nie da większych.
4. **Hasło starej strony** „Z nami każdy kilometr to bezpieczna podróż.” jako pierwsze zdanie pod h1. Rekomendacja: zostawić (ciągłość z 2023).
5. **Kolor marki: rozstrzygnięte, niebieski** (Dawid 2026-12-12: kojarzy MÄXX z niebieskim, czerwono-pomarańczowy mu nie pasuje; oba niezależne przeglądy też wskazały niebieski jako ciągłość ze starą stroną). Logo z 2023 `#2c6cb8`, przyciski, aktywne filtry i linki niebieskie. Producent w prospekcie 2025 używa czerwonego logo (`#b4100d`); plik zostaje jako opcja w `zasoby/marka/logo-czerwone-2025.svg`. Obrazy udostępniania (`public/og/`) są jeszcze czerwone z v1: do wymiany przy etapie SEO.
6. **Film w repo i na serwerze** (`public/film/maxx-fabryka.mp4`, 14,5 MB, wgrywany razem ze stroną) zamiast YouTube. Rekomendacja: zostawić (bez śledzenia i ciasteczek, ładuje się dopiero po kliknięciu).
7. **Osie w pierwszym ekranie**: rozstrzygnięte przeglądem. Pigułki osi pod oponą usunięte (powtarzały nawigację i filtr nad kartami); pod oponą został tylko wybór rozmiaru. Nic do decyzji.
8. **E-mail maxx@chmal.pl** (skrzynki nie ma na serwerze, otwarte od v1). Rekomendacja: założyć przekierowanie na skrzynkę biura albo podać adres biura.
9. **Wdrożenie v2** zamiast v1 (`npm run wdrozenie`, tylko za Twoją zgodą). Rekomendacja: obejrzeć :8113 na telefonie i komputerze, potem wdrożyć v2, a v1 zostawić na gałęzi `main` jako historię.
10. **Legenda „Jak czytać oznaczenia” na stronie modelu** stoi pod kontaktem (kolejność z v1); przegląd radził przenieść ją pod tabelę. Rekomendacja: zostawić (kontakt ważniejszy), link „Jak czytać oznaczenia” jest przy tabeli na `/opony`.
