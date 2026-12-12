# Mapa plików

- `src/dane/modele.ts` — modele, rozmiary, etykieta UE, cechy (jedyne źródło danych opon, źródła w nagłówku);
  `typy.ts` — typy; `osie.ts` — nazwy osi i odmiana (bez danych, wolno w komponentach klienta);
  `pomocnicze.ts` — wyszukiwanie modelu, osie modelu, wszystkie rozmiary, wyróżniki i głębokość do kafli,
  slug rozmiaru do filtra; `indeksy.ts` — tabela LI/SI.
- `src/lib/strona.ts` — adres strony, dane importera, źródło danych; `format.ts` — zapis rozmiarów, odmiana, kotwice;
  `typografia.ts` — twarde spacje (sierotki, liczba–jednostka).
- `src/app/` — `page.tsx` (główna: opona w świetle, wybór rozmiaru, osie), `opony/page.tsx` (wszystkie rozmiary,
  kadr z hali w nagłówku), `opony/[model]/page.tsx` (szablon modelu: płyta z bieżnikiem z rogu), `not-found.tsx`,
  `sitemap.ts`, `robots.ts`, `layout.tsx` (font Lato, meta, nagłówek, stopka), `globals.css` (tokeny `@theme` v2,
  poświaty, filtr osi przez `:has(:target)`, pas kadrów i reduced motion).
- `src/components/` — `PrzegladOsi` (bieżniki według osi na głównej, filtr `/#os`, `PigulkaOsi`), `StanFiltraOsi`
  (klient: `aria-current` i komunikat filtra), `KartaBieznika` (karta z bieżnikiem ciętym krawędzią; wariant
  `maly`), `PiktogramOsi` (SVG ciągnika i naczepy), `WyborRozmiaru` (pigułka, formularz GET do `/opony?rozmiar=…`),
  `PlytaRozmiarow` (pigułki rozmiarów według obręczy), `ZFabryki` + `PasFabryki` (klient: pas kadrów z pauzą)
  + `FilmFabryki` (klient: film w `<dialog>`), `TabelaRozmiarow` (tabela, na telefonie wiersze),
  `KatalogRozmiarow` (filtry rozmiar, oś, obręcz w adresie; klient), `Kontakt` (płyta), `Legenda`, `KlasaEU`,
  `Obraz` (`<picture>` AVIF/WebP), `Naglowek` (nawigacja według osi), `LinkStrony` (klient: `aria-current` bieżącej strony), `Stopka`.
- `scripts/` — `obrazy.mjs` (sharp), `po-buildzie.mjs` (linki, title, description, canonical, h1),
  `apache-test.sh` (Docker httpd + test `.htaccess`, w tym 20 starych adresów modeli), `zrzuty.mjs`
  (Playwright + axe), `zachowanie.mjs` (filtr osi, pas, film, reduced motion), `lighthouse.mjs`, `og.py` (OG
  i ikony), `kadr-hero.mjs` (tło pierwszego ekranu z kadru filmu), `wdrozenie.sh` (wydania, kopia, powrót, `--dry-run`), `porownanie.sh` + `porownanie.mjs` (stara, v1, v2
  obok siebie). Przeglądarki (zrzuty, Lighthouse, zachowanie) uruchamiaj po jednej naraz.
- `public/.htaccess` — adresy bez `.html`, 301 ze starych adresów (`/MD5250` → `/opony/md5250`), cache, 404.
- `zasoby/` — `obrazy/` (bieżniki ze starej strony, opona bez cienia, siedziba, 11 kadrów z filmu `fabryka-*`,
  `hero-hala` z `kadr-hero.mjs`), `oryginaly/` (opona z cieniem), `marka/` (logo, M, czerwone logo 2025, niebieski znak do ikon), `biblioteka/` (wszystkie materiały marki z opisem, README).
- `public/film/maxx-fabryka.mp4` — film producenta (7 min) skompresowany ffmpeg: H.264 crf 31, AAC 64k, faststart.
- `docs/` — `SPEC.md`, `PLAN.md`, `PLAN-v2.md`, `v2-decyzje.md`, `dane-roznice.md`, `design/kierunek.md`, `zrzuty/`,
  `porownanie/` (zrzuty trzech wersji i strona `index.html`), `lighthouse/`.
