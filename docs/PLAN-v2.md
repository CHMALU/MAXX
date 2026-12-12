# Plan v2 maxxopony.pl (gałąź `v2`)

Stan: 2026-12-12. Kierunek: `docs/design/kierunek.md` (v2, przeczytaj cały, zwłaszcza „Charakter starej strony”).
Skill: `~/.claude/skills/ui-bez-slopu/` (`SKILL.md`, `odswiezanie.md`, `anty-lista.md`, `zasady.md`, wzorce
od Dawida: `/home/dawid/Projects/prywatne/sesje-w-tle/wizytowki-v2/wzorce/dawid.md`).
Zasady repo: `CLAUDE.md` (ciężkie polecenia przez `systemd-run --user --scope --slice=ciezkie.slice`, bez
wdrażania, commity bez atrybucji AI, nic nie zmyślamy o produktach i firmie).

## Cel
Dawid ocenił v1 (gałąź `main`) jako gorszą od starej strony (gałąź `legacy`, zrzuty
`docs/porownanie/zrzuty/stara-*.jpg`, na żywo http://localhost:8111): „wszystko kwadratowe, kwadratowe zdjęcia,
bez duszy”. v2 ma być **ładniejsza od starej i mieć jej charakter** (ciemność z niebieskimi poświatami, opona
w świetle na środku pierwszego ekranu, karty z bieżnikiem ciętym krawędzią karty, filtr osi z piktogramami,
Lato), a przy tym zachować wszystkie zyski techniczne v1 (dane, filtry w adresie, tabele, strony modeli, SEO,
301, wydajność ≥ 90 w Lighthouse na telefonie, axe 0, polszczyzna).

## Materiały (użyj ich, v1 prawie ich nie używała)
`zasoby/biblioteka/README.md`: kadry z filmu producenta (`film/*.jpg`, 720×406), zdjęcia z prospektów
(`zdjecia/`, uwagi przy każdym), opona ze starego pierwszego ekranu `zasoby/oryginaly/opona-maxx.png` (2039×1343,
przezroczysta), 20 renderów bieżników `zasoby/obrazy/*.png`, siedziba `zasoby/obrazy/siedziba-zary.jpg`.
Film: `~/Projects/prywatne/sesje-w-tle/wizytowki/serwer/maxxopony.pl/assets/MAXX.mp4` (35 MB, 7 min).
Obrazy na stronę idą przez `zasoby/obrazy/` → `npm run obrazy` (AVIF/WebP) → komponent `Obraz`.

## Zakres
1. Tokeny w `globals.css` według kierunku v2 (kolory nocy, światło, czerwień, promienie według ról), font Lato
   (`next/font/google`, `latin` + `latin-ext`, 400/700/900) zamiast Archivo. Poświaty: gradienty radialne
   w tle sekcji (CSS, bez obrazów), nieprzezroczystość niska, tekst ma zostać ≥ 4,5:1.
2. **Pierwszy ekran** (symetryczny jak stary): h1 „Opony ciężarowe MÄXX”, lead z liczbami z danych (jak v1)
   i hasłem starej strony („Z nami każdy kilometr to bezpieczna podróż” — jako zdanie, nie h1), duża opona
   `opona-maxx` na środku w świetle (poświata + miękki cień na „podłodze”), pod nią wybór rozmiaru (pigułka)
   i trzy pigułki osi z piktogramami ciężarówki (SVG inline narysowane prosto, w stylu starych ikon
   `TRAILER_*.png` z gałęzi `legacy`, `git show legacy:assets/TRAILER_FRONT_WHITE_BLIND.png`). Opona to LCP:
   priorytet, rozmiary `sizes` poprawne.
3. **Bieżniki według osi**: filtr osi (pigułki z piktogramami, klawiatura, stan w adresie jak v1 albo `#os`),
   karty pionowe ciemne r20: nazwa (Lato 900) i oś u góry, rozmiary, bieżnik wychodzący z dolnej części karty
   i cięty jej krawędzią (jak stara strona), hover delikatny. Desktop 4 kolumny, telefon 2. Żadnych kwadratowych
   miniatur.
4. **Z fabryki**: sekcja z kadrami z filmu jako przesuwający się w poziomie pas zdjęć r16 o różnej szerokości
   (marquee CSS), pauza pod kursorem/fokusem, zatrzymanie poza ekranem (IntersectionObserver), przycisk
   „Zatrzymaj”, przy `prefers-reduced-motion` pas stoi i da się go przewinąć. Podpis uczciwy: „Kadry z filmu
   producenta”. Bez twierdzeń o pochodzeniu, których nie ma w danych (kraj produkcji to decyzja Dawida).
   Przycisk „Obejrzyj film (7 min)” otwiera `<dialog>` z `<video controls preload="none" poster=…>`; film
   skompresuj ffmpeg do `public/film/maxx-fabryka.mp4` (H.264, 720p, crf ok. 30, AAC 64k, `+faststart`, cel
   ≤ 15 MB) — przez `ciezkie.slice`.
5. **Wybór rozmiaru** (z v1) jako wsunięta płyta r32 z poświatą, z chipami obręczy/rozmiarów jako pigułki.
6. **Kontakt**: ciemna płyta r32, zdjęcie siedziby r16, telefony jako pigułki (główny czerwony), e-mail, adres.
7. **Stopka**: ciemniejsza, górne rogi zaokrąglone (np. 40 px), logo, linki.
8. **Strona modelu** `/opony/[model]`: duża ciemna płyta r32 jak stara: nazwa, oś, wyróżniki, bieżnik wychodzący
   z lewego dolnego rogu płyty (cięty krawędzią), cechy w dwóch kolumnach; pod spodem tabela z v1 (na ciemnym,
   kontrast!), legenda, inne modele tej osi jako mniejsze karty jak na głównej.
9. **Lista** `/opony`: nagłówek z kadrem z filmu w zaokrąglonej ramie r32 i matową płytą z tytułem (jak
   Thaumatec), filtry z v1 jako pigułki, tabela z v1 na ciemnym.
10. 404 w tym samym stylu. Nagłówek: ciemny, logo czerwone (plik z v1), nawigacja jak v1 (według osi), telefon.
    `themeColor` ciemny.
11. OG obrazy: zostają z v1 (jeśli coś trzeba, `scripts/og.py`).
12. `CLAUDE.md` repo: sekcja „Wyjątki projektu” według kierunku v2 (zamiast „promień 0 i linie 1 px”).

## Weryfikacja (zrób i wypisz w raporcie)
- `npm run lint` (eslint + tsc) bez błędów; `npm run build` przez `ciezkie.slice` (po-buildzie sprawdza linki, h1).
- Podgląd: `bash scripts/porownanie.sh` (restartuje kontenery: po buildzie bind mount na `out/` trzeba odświeżyć),
  potem `systemd-run --user --scope --slice=ciezkie.slice node scripts/porownanie.mjs v2` → zrzuty
  `docs/porownanie/zrzuty/v2-*.jpg` i strona `docs/porownanie/index.html`. Obejrzyj swoje zrzuty (pasy po
  ~1100 px w 720 px szerokości) i popraw, co odstaje, zanim oddasz.
- `bash scripts/apache-test.sh` (własny kontener na 8092, sprawdza 77 adresów i 301; potem `--stop`).
- `systemd-run … node scripts/zrzuty.mjs http://localhost:8092 docs/zrzuty` (axe 0 naruszeń, bez poziomego
  przewijania, bez błędów konsoli) — zrzuty w `docs/zrzuty/` nadpisz wersją v2.
- Skan klisz: `python3 -I ~/.claude/skills/ui-bez-slopu/scripts/skan.py src` (przejrzyj wynik).
- Lighthouse telefon na stronie głównej i modelu: `systemd-run … node scripts/lighthouse.mjs …` (sprawdź, jak
  skrypt przyjmuje adres) — cel ≥ 90 wydajność, 100 dostępność; wynik dopisz do `docs/lighthouse/wyniki.md`
  w sekcji v2.
- Małe commity na gałęzi `v2` (nie pushuj, nie dotykaj `main` ani `legacy`). Zaktualizuj `filemap.md`.
- Decyzje, które należą do Dawida, wypisz w `docs/v2-decyzje.md` (jedna linia, rekomendacja).
