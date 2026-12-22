# Mapa plików

- `src/dane/modele.ts` — modele, rozmiary, etykieta UE, cechy (jedyne źródło danych opon, źródła w nagłówku);
  `typy.ts` — typy; `osie.ts` — lista osi w stałej kolejności (nazwy w `src/i18n/slownik.ts`);
  `pomocnicze.ts` — wyszukiwanie modelu, osie modelu, wszystkie rozmiary, wyróżniki i głębokość do kafli (w języku);
  `indeksy.ts` — tabela LI/SI i rozszyfrowanie indeksu w języku.
- `src/i18n/` — `adresy.ts` (języki, ścieżki stron w językach, hreflang `wersje()`, x-default, parametry filtrów
  i kotwice po przetłumaczeniu, `rozpoznaj()` dla przełącznika), `slownik.ts` (teksty interfejsu pl/en/de, odmiana,
  zdania o modelu; bez danych, wolno w klientach), `jezyk.ts` (walidacja `[lang]` i segmentu listy).
- `src/dane/modele-tlumaczenia.ts` — opisy modeli en/de (klucz: slug), `zastosowanie()` i `zrodloModelu()`.
- `src/lib/strona.ts` — adres strony, dane importera; `seo.ts` — metadane (canonical, hreflang, Open Graph), JSON-LD
  (WebSite + Organization, Product + BreadcrumbList); `format.ts` — zapis rozmiarów, liczby i cale w języku, odmiana,
  kotwice; `typografia.ts` — twarde spacje (sierotki, liczba–jednostka).
- `src/app/` — `(pl)/layout.tsx` (root pl) z `page.tsx`, `opony/page.tsx`, `opony/[model]/page.tsx`; `[lang]/layout.tsx`
  (root en/de) z `page.tsx`, `[opony]/page.tsx` (/en/tyres, /de/reifen), `[opony]/[model]/page.tsx`;
  `global-not-found.tsx` (jedna 404, pl, z linkami do en i de → `out/404.html`), `sitemap.ts` (każdy adres w każdym
  języku z pełną mapą wersji), `robots.ts`, `globals.css` (tokeny `@theme` v2, poświaty, filtr osi przez `:has(:target)`
  po atrybutach data-*, pas kadrów i reduced motion).
- `src/widoki/` — `Szkielet.tsx` (`<html lang>`, font Lato, metadane wspólne, nagłówek, stopka), `StronaGlowna.tsx`,
  `StronaRozmiarow.tsx` (filtr wstępny z adresu w języku), `StronaModelu.tsx`; każdy z funkcją metadanych.
- Poradnik (tylko pl): `src/dane/poradnik.ts` (artykuły w Markdown + teksty interfejsu), `src/lib/markdown.tsx`
  (renderer, kopia z wellplus), `src/widoki/Poradnik.tsx` (lista i artykuł), trasy `src/app/(pl)/poradnik/`;
  źródła faktów: `docs/poradnik-zrodla.md`. Linki „Gdzie kupić”: `SKLEPY` w `src/lib/strona.ts`.
- `src/components/` — `PrzegladOsi` (bieżniki według osi na głównej, filtr `/#os`, `PigulkaOsi`), `StanFiltraOsi`
  (klient: `aria-current` i komunikat filtra), `KartaBieznika` (karta z bieżnikiem ciętym krawędzią; wariant
  `maly`), `PiktogramOsi` (schemat ciągnika z naczepą, zaznaczona oś), `OponaHero` (klient: opona pierwszego ekranu, światło za kursorem), `WyborRozmiaru` + `PoleRozmiaru` (pole na linii, przycisk z liczbą bieżników, formularz GET do `/opony?rozmiar=…`,
  `/en/tyres?size=…`), `PlytaRozmiarow` (pigułki rozmiarów według obręczy), `FilmHero` (klient: film w tle pierwszego ekranu na posterze, pauza, poza ekranem stoi, bez filmu przy reduced motion i Save-Data), `ZFabryki` + `PasFabryki` (klient: pas
  kadrów z pauzą) + `FilmFabryki` (klient: film w `<dialog>`), `TabelaRozmiarow` (tabela od lg, poniżej wiersze z etykietami),
  `KatalogRozmiarow` (filtry rozmiar, oś, obręcz w adresie; klient), `Kontakt` (płyta), `Legenda`, `KlasaEU`,
  `Obraz` (`<picture>` AVIF/WebP), `Naglowek` (nawigacja według osi), `PrzelacznikJezyka` (klient: PL/EN/DE do
  odpowiednika strony), `LinkStrony` (klient: `aria-current` bieżącej strony), `Stopka`. Komponenty dostają język `j`.
- `scripts/` — `obrazy.mjs` (sharp), `po-buildzie.mjs` (linki, title, description, canonical, h1, `<html lang>`,
  hreflang zwrotnie, og:*, JSON-LD), `apache-test.sh` (Docker httpd + test `.htaccess`, w tym 20 starych adresów modeli
  i adresy en/de), `zrzuty.mjs` (Playwright + axe), `zachowanie.mjs` (filtr osi, pas, film, reduced motion, wybór
  rozmiaru, filtry i przełącznik języka w en/de; 45 testów), `lighthouse.mjs`, `og.mjs` (obrazy OG pl/en/de),
  `og.py` (ikony), `kadr-hero.mjs` (tło pierwszego ekranu z kadru filmu), `film-hero.mjs` (pętla filmu w tle pierwszego ekranu w tonie postera, `public/film/hero-hala-{720,360}.{mp4,webm}`), `kontrast-filmu.mjs` (kontrast h1 i leadu na filmie w całej pętli), `kontur-opony.mjs` (wygładzenie krawędzi wycięcia opony, raz), `cien-opony.mjs` (cień opony na podłodze
  pierwszego ekranu z oryginału 2023), `wdrozenie.sh` (wydania, kopia, powrót, `--dry-run`), `porownanie.sh` + `porownanie.mjs` (stara, v1, v2, v3
  obok siebie). Przeglądarki (zrzuty, Lighthouse, zachowanie) uruchamiaj po jednej naraz.
- `public/.htaccess` — adresy bez `.html` (także `/en`, `/en/tyres/…`), 301 ze starych adresów (`/MD5250` →
  `/opony/md5250`), cache, 404.
- `public/og/` — obrazy udostępniania 1200×630 (pl), `og/en/`, `og/de/` (z `scripts/og.mjs`).
- `zasoby/` — `obrazy/` (bieżniki ze starej strony, opona bez cienia, siedziba, 11 kadrów z filmu `fabryka-*`,
  `hero-hala` z `kadr-hero.mjs`, `opona-cien` z `cien-opony.mjs`), `oryginaly/` (opona z cieniem), `marka/` (logo, M, czerwone logo 2025, niebieski znak do ikon), `biblioteka/` (wszystkie materiały marki z opisem, README).
- `public/film/maxx-fabryka.mp4` — film producenta (7 min) skompresowany ffmpeg: H.264 crf 31, AAC 64k, faststart.
- `docs/` — `SPEC.md`, `PLAN.md`, `PLAN-v2.md`, `v2-decyzje.md`, `dane-roznice.md`, `design/kierunek.md`, `zrzuty/`,
  `porownanie/` (zrzuty trzech wersji i strona `index.html`), `lighthouse/`.
