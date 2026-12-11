# Plan (2026-12-11)

1. [x] Stan produkcji na `legacy` + tag `legacy-2023` (serwer był dużo nowszy od GitHuba).
2. [x] Dane: prospekt 2025 odczytany z renderów tabel i porównany z tekstem PDF → `src/dane/modele.ts`;
   różnice ze starą stroną → `docs/dane-roznice.md`.
3. [x] Obrazy: bieżniki ze starej strony, opona bez cienia, zdjęcie siedziby; logo i M z prospektu 2025 (SVG).
4. [x] Kierunek wizualny (`docs/design/kierunek.md`): Archivo, czerwień z logo, przegląd osi jako element podpisowy.
5. [x] Strony: `/`, `/opony`, `/opony/[model]` (20), 404; SEO (metadata, OG, sitemap, robots, JSON-LD).
6. [x] `.htaccess` (adresy bez `.html`, 301 z 20 starych adresów i `reference`, cache) + test w Dockerze.
7. [x] Weryfikacja: build, lint, axe, zrzuty, Lighthouse (stara i nowa), przegląd świeżym okiem (15 uwag;
   przebudowa struktury, żeby MAXX nie był kopią WellPlus).
8. [x] `scripts/wdrozenie.sh` (domena, health check `/opony/md5250` z `-k`) + README. Dry-run na serwerze (odczyt).
