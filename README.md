# maxxopony.pl

Strona marki opon ciężarowych MÄXX (importer: Hurtownia Ogumienia i Szyb Chmal sp.j., Żary).
Next.js 16 ze statycznym eksportem (`out/`), serwowana przez Apache na hostingu DirectAdmin (serwer `chmal`).
Stara strona z 2023: gałąź `legacy`, tag `legacy-2023`. Siostrzana strona: `~/Websites/wellplus`.

## Praca lokalna

```bash
npm install
npm run dev          # http://localhost:3000 (najpierw generuje obrazy)
npm run build        # obrazy + next build + kontrola linków i meta (scripts/po-buildzie.mjs)
npm run lint         # ESLint + TypeScript
npm run podglad      # out/ na Apache 2.4 w Dockerze (http://localhost:8092) + test przekierowań z .htaccess
npm run zrzuty       # zrzuty desktop i telefon każdej strony + axe → docs/zrzuty/ (po npm run podglad)
npm run lighthouse -- nowa http://localhost:8092/ http://localhost:8092/opony   # → docs/lighthouse/wyniki.md
```

Na laptopie z Ubuntu ciężkie polecenia (build, zrzuty, Lighthouse) uruchamiaj przez
`systemd-run --user --scope --slice=ciezkie.slice <polecenie>`. Po każdym `npm run build` uruchom ponownie
`npm run podglad` (kontener trzyma stary katalog `out/`).

## Treść

- Dane opon: `src/dane/modele.ts` (źródło: prospekt producenta 2025, stan 09.2025; masy ze starej strony).
  Różnice względem starej strony i odrzucone zdania: `docs/dane-roznice.md`. Nowy model albo rozmiar dopisujesz
  tylko tam; strony, tabele, sitemap i obrazy OG biorą dane z tego pliku. Przekierowanie starego adresu
  (`/MD5250.html`) dopisz w `public/.htaccess` (test w `scripts/apache-test.sh` sprawdza wszystkie).
- Obrazy źródłowe: `zasoby/obrazy/` (nazwa pliku = nazwa w kodzie). `npm run obrazy` robi AVIF i WebP w kilku
  szerokościach do `public/obrazy/` (poza repo). Oryginały przed obróbką: `zasoby/oryginaly/`.
- Obrazy udostępniania i ikony: `python3 -I scripts/og.py <katalog z Archivo.ttf>` (font zmienny z Google Fonts),
  wynik w `public/og/` i `public/` (w repo).
- Logo: `public/logo.svg` (z prospektu 2025, czerwone). Kontakt i adres importera: `src/lib/strona.ts`.

## Wdrożenie

Skrypt `scripts/wdrozenie.sh` (wzór: `~/Websites/oponyipc-next/docs/wdrozenie.md`) wgrywa `out/` jako nowe wydanie
w `~/wdrozenia/maxxopony.pl/wydania/<ID>/` i przełącza `~/domains/maxxopony.pl/public_html` (rsync `--delete`).
Przy pierwszym wdrożeniu zapisuje kopię starej strony w `~/wdrozenia/maxxopony.pl/kopie/stara/`. Nie rusza
`.well-known/` (certyfikat), `cgi-bin/` i `.user.ini`. Po przełączeniu sprawdza `/` i `/opony/md5250`
(kod 200, bez weryfikacji certyfikatu, bo ten wygasł); gdy coś nie działa, sam wraca na poprzednią wersję.

```bash
bash scripts/wdrozenie.sh --dry-run wdroz      # tylko podgląd: co by się zmieniło (serwer tylko do odczytu)
bash scripts/wdrozenie.sh wdroz                # build + wgranie + przełączenie (wymaga czystego commita)
bash scripts/wdrozenie.sh status               # aktywne wydanie, lista wydań i kopii
bash scripts/wdrozenie.sh wycofaj              # powrót na poprzednie wydanie
bash scripts/wdrozenie.sh wycofaj stara        # powrót na stronę z 2023
bash scripts/wdrozenie.sh --cel /tmp/serwer wdroz   # test na katalogu lokalnym udającym serwer
```

Hook `.claude/hooks/straznik-wdrozenia.mjs` pyta o zgodę, zanim Claude uruchomi wdrożenie bez `--dry-run`.

Przed wdrożeniem: odnowić certyfikat maxxopony.pl (wygasł; przeglądarki pokazują ostrzeżenie).
Po wdrożeniu: sprawdź stare adresy (`/MD5250.html`, `/reference.html`, `/index.html` dają 301) i zgłoś
`https://maxxopony.pl/sitemap.xml` w Google Search Console.
