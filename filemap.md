# Mapa plików

- `src/dane/modele.ts` — modele, rozmiary, etykieta UE, cechy (jedyne źródło danych opon, źródła w nagłówku);
  `typy.ts` — typy; `osie.ts` — nazwy osi i odmiana (bez danych, wolno w komponentach klienta);
  `pomocnicze.ts` — wyszukiwanie modelu, osie modelu, wszystkie rozmiary; `indeksy.ts` — tabela LI/SI.
- `src/lib/strona.ts` — adres strony, dane importera, źródło danych; `format.ts` — zapis rozmiarów, odmiana, kotwice;
  `typografia.ts` — twarde spacje (sierotki, liczba–jednostka).
- `src/app/` — `page.tsx` (główna), `opony/page.tsx` (wszystkie rozmiary), `opony/[model]/page.tsx` (szablon
  modelu), `not-found.tsx`, `sitemap.ts`, `robots.ts`, `layout.tsx` (font Archivo, meta, nagłówek, stopka),
  `globals.css` (tokeny `@theme`, `szeroki` = font-stretch 112 %).
- `src/components/` — `PrzegladOsi` (bieżniki według osi na głównej), `TabelaRozmiarow` (tabela, na telefonie
  wiersze), `KatalogRozmiarow` (filtr osi, klient), `Kontakt`, `Legenda`, `KlasaEU`, `Obraz` (`<picture>`
  AVIF/WebP), `Naglowek`, `Stopka`.
- `scripts/` — `obrazy.mjs` (sharp), `po-buildzie.mjs` (linki, title, description, canonical, h1),
  `apache-test.sh` (Docker httpd + test `.htaccess`, w tym 20 starych adresów modeli), `zrzuty.mjs`
  (Playwright + axe), `lighthouse.mjs`, `og.py` (OG i ikony), `wdrozenie.sh` (wydania, kopia, powrót, `--dry-run`).
- `public/.htaccess` — adresy bez `.html`, 301 ze starych adresów (`/MD5250` → `/opony/md5250`), cache, 404.
- `zasoby/` — bieżniki ze starej strony, opona (bez cienia; oryginał w `oryginaly/`), zdjęcie siedziby, logo i M.
- `docs/` — `SPEC.md`, `PLAN.md`, `dane-roznice.md`, `design/kierunek.md`, `zrzuty/`, `lighthouse/`.
