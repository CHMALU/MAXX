# maxxopony.pl — CLAUDE.md

Strona marki opon ciężarowych MÄXX (importer: Hurtownia Ogumienia i Szyb Chmal, Żary). Next.js 16.5,
statyczny eksport do `out/`, wgrywany na Apache (serwer `chmal`, `~/domains/maxxopony.pl/public_html`).
Spec: `docs/SPEC.md`, plan: `docs/PLAN.md`, mapa plików: `filemap.md`, kierunek wyglądu: `docs/design/kierunek.md`,
różnice w danych: `docs/dane-roznice.md`. Stara strona: gałąź `legacy` (tag `legacy-2023`).
Siostrzana strona z tym samym układem technicznym: `~/Websites/wellplus`.

## Zasady
- Nic nie zmyślamy o produktach ani firmie. Dane opon tylko z `src/dane/modele.ts` (źródła w nagłówku pliku).
- Polszczyzna: „cudzysłowy”, półpauza w zakresach, twarda spacja po jednoliterowych spójnikach i między liczbą
  a jednostką.
- Ciężkie polecenia (build, zrzuty, Lighthouse, `next dev`) przez
  `systemd-run --user --scope --slice=ciezkie.slice <polecenie>`.
- **Nie uruchamiaj `npm run wdrozenie` na serwerze** (bez `--dry-run`) bez zgody Dawida; pilnuje tego hook
  w `.claude/settings.json`.
- Commity bez atrybucji AI.

## Wersje językowe (pl, en, de)
- pl bez prefiksu w `src/app/(pl)` (adresy jak dotąd, 301 ze starej strony w `public/.htaccess` muszą działać), en i de
  w `src/app/[lang]` (`/en/tyres/mt3420`, `/de/reifen/mt3420`); pliki tras są cienkie, strony to widoki w `src/widoki/`.
- Każdy nowy tekst w trzech językach: interfejs w `src/i18n/slownik.ts`, opisy modeli w `src/dane/modele-tlumaczenia.ts`
  (brak tłumaczenia = błąd builda). Terminy niemieckie z prospektu producenta, poza pozycjami osi: strona pisze branżowo
  Lenkachse / Antriebsachse (prospekt: Vorderachse / Hinterachse); łącznik w złożeniach z marką (MÄXX-Reifen), jedno
  słowo „Kennzeichnung”. Teksty en/de czeka przegląd native speakera (`docs/v2-decyzje.md`, decyzja 13).
- Poradnik (`/poradnik`) jest tylko po polsku (`src/dane/poradnik.ts`): bez hreflang, en/de bez odpowiednika.
- SEO: `src/lib/seo.ts` (canonical, hreflang z x-default, pełny Open Graph, JSON-LD); `scripts/po-buildzie.mjs`
  sprawdza to po każdym buildzie. Obrazy OG: `node scripts/og.mjs`.

## Wygląd
Known model defaults (reviewed 2026-12-10) — do not use unless this project's design docs ask for them:
cream/off-white backgrounds near #F4F1EA, serif display with one italic accent word, terracotta near #D97757;
near-black with one acid accent; hairline "broadsheet" layouts with zero radius;
identical rounded cards with one radius and one soft shadow, cards inside cards;
tracked ALL-CAPS eyebrow labels, monospace for labels and ordinary numbers, "A · B · C" meta, "→" on links,
01/02/03 on non-sequences; Inter/Space Grotesk/Geist/Instrument Serif by reflex; purple/indigo gradients,
glows, pulsing dots, emoji icons; invented names, metrics and testimonials.
Swapping one default for another (cream -> sage, cards -> zero-radius hairlines) is not a fix.
Every visual decision must trace to this project's design direction; ask when it does not.
A report that something is fixed is not evidence: verify with a screenshot, a scan or a test.

Wyjątki projektu (v3, `docs/design/kierunek.md`): prawie czarne tło `#0b0c10` i niebieskie poświaty (tylko gradienty
radialne o niskiej nieprzezroczystości) to charakter starej strony marki z 2023, zachowany na prośbę właściciela;
kolor marki i akcji to niebieski MÄXX z logo 2023 (`#2c6cb8`: logo, przyciski, aktywne filtry; `#7fb0ec`: linki
i fokus), ten sam co światło poświat (decyzja Dawida; czerwone logo 2025 tylko w `zasoby/marka`). Pierwszy ekran:
kadr hali z filmu producenta w nocnym tonie (`scripts/kadr-hero.mjs`) za oponą, a na nim po załadowaniu pętla z tego
filmu w tym samym tonie (`FilmHero`, `scripts/film-hero.mjs`; uwaga Dawida 13.12). Promienie według ról:
pigułka (przyciski, filtry), pole rozmiaru na linii bez ramki, karta 20 (bieżniki), płyta 32, zdjęcie 16, stopka 40 (górne rogi);
0 tylko w tabelach i liniach. Element podpisowy: ogromna opona w świetle, wychodząca za prawą krawędź pierwszego ekranu, i karty z bieżnikiem
ciętym krawędzią karty. Ruch: zapalanie i smuga światła na oponie (raz), krąg światła za kursorem, film w tle pierwszego ekranu i pas kadrów z fabryki (oba z pauzą, poza ekranem stoją, przy reduced motion
ich nie ma; film też nie przy Save-Data). Logo: `public/logo-2026.svg` (wersja w nazwie, `/logo.svg` → 301).
Kolory klas etykiety UE (A–E) tylko przy wartościach etykiety.
