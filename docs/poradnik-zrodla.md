# Poradnik: źródła faktów i rzeczy niepewne

Nie do publikacji. Teksty artykułów: `src/dane/poradnik.ts` (tylko pl).

## Źródła faktów

Dane opon: `/home/dawid/Websites/maxx/src/dane/modele.ts` (prospekt producenta 2025, MT3590 z prospektu 2024), teksty strony: `src/i18n/slownik.ts` (legenda „Jak czytać oznaczenia”, bieżnikowanie „do dwóch razy przy właściwej eksploatacji”, pogłębianie), `src/dane/modele-tlumaczenia.ts`. Adresy linków sprawdzone w `out/` (20 stron `out/opony/<slug>.html`, `out/opony.html` z grupami obręczy 17.5/19.5/22.5, `out/index.html` z kotwicą `#kontakt`) i w `src/i18n/adresy.ts` + `src/components/KatalogRozmiarow.tsx` (parametry `os`, `obrecz`, `rozmiar`; wartości osi `prowadząca`, `napędowa`, `naczepa`; rozmiar w formacie `315-80r22-5`).

Wiedza ogólna:
- Rozporządzenie (UE) 2020/740 (etykiety opon): art. 1 i 4 (etykieta dla C1, C2 i C3), stosowanie od 1 maja 2021 r., motyw 59 (wcześniej brak etykiety dla C3), zał. I cz. A (opór toczenia = klasa efektywności paliwowej, A–E), cz. B (przyczepność na mokrym A–E), cz. C (hałas w dB, klasa A/B/C względem wartości granicznej z zał. II cz. C rozp. 661/2009), cz. D (piktogram śniegu, test wg zał. 7 regulaminu EKG ONZ nr 117), motywy 67 i 93 (kod QR, baza EPREL). https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32020R0740 (tekst pobrany przez https://publications.europa.eu/resource/celex/32020R0740, bo EUR-Lex blokuje pobieranie automatyczne)
- Rozporządzenie (WE) nr 661/2009: art. 8 (klasa C3: indeks nośności w układzie pojedynczym ≥ 122 albo ≤ 121 z symbolem prędkości ≤ M; wszystkie opony MÄXX mają indeks ≥ 126), definicja „opony trakcyjnej” (C2/C3 z M+S, na oś napędową), zał. II cz. C (limity hałasu C3: zwykłe 73 dB, trakcyjne 75 dB). https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32009R0661 (pobrane przez https://publications.europa.eu/resource/celex/32009R0661)
- Dyrektywa 92/23/EWG, zał. II: tabela indeksów nośności (126 = 1700 kg, 128 = 1800, 141 = 2575, 143 = 2725, 146 = 3000, 150 = 3350, 153 = 3650, 154 = 3750, 156 = 4000, 158 = 4250, 164 = 5000, 169 = 5800), symbole prędkości (F 80, J 100, K 110, L 120, M 130 km/h), pkt 2.28 (jeden albo dwa indeksy: pierwszy dla układu pojedynczego, drugi dla bliźniaczego), pkt 2.28.3 i 6.2.5 (drugi zestaw nośności i prędkości), wskaźnik profilu, litera R = budowa radialna. https://www.legislation.gov.uk/eudr/1992/23/annex/II/2006-01-01
- Ta sama dyrektywa, zał. II dodatek 5: 13 R 22.5, szerokość przekroju 320 mm. https://www.legislation.gov.uk/eudr/1992/23/annex/II/appendix/5/2006-01-01
- Goodyear, „Understanding your tyre” (szerokość, profil, R, obręcz w calach; indeks dla koła pojedynczego i bliźniaczego; „alternative load indices when used with alternative speed”). https://www.goodyear.eu/ie_en/truck/goodyear-quality/understanding-your-tyre/
- Michelin, rozmiar opony ciężarowej (indeks nośności ma odpowiadać maksymalnemu naciskowi osi). https://business.michelin.co.uk/help-advice/truck/tyre-basics-what-tyre-size-for-truck
- Goodyear, poradnik zimowy dla ciężarówek (M+S nie jest prawnie powiązane z minimalną przyczepnością zimą; 3PMSF po teście). https://goodyear.eu/en_gb/truck/knowledge-centre/winter-guide.html
- StVO § 2 ust. 3a (N2, N3, M2, M3: co najmniej osie stale napędzane i przednie osie skrętne przy gołoledzi, śliskim śniegu, błocie pośniegowym, oblodzeniu, szronie). https://www.gesetze-im-internet.de/stvo_2013/__2.html
- StVZO § 36 ust. 4 (opona zimowa = z symbolem alpejskim według regulaminu EKG ONZ nr 117). https://www.gesetze-im-internet.de/stvzo_2012/__36.html
- Goodyear, rodzaje opon ciężarowych (prowadząca: precyzja kierowania, odporność na aquaplaning; napędowa: trakcja; naczepa: szorowanie, przebieg i paliwo; nie mieszać typów opon między osiami). https://www.goodyear.eu/en_gb/truck/knowledge-centre/truck-tyre-types-steer-drive-trailer.html
- Heuver, bieżniki na oś prowadzącą, napędową i naczepę (prowadząca: spokojny, zamknięty bieżnik, stabilność przy prędkości i na mokrym; napędowa: otwarty bieżnik z bloków; naczepa: siły boczne, barki, odporność na zużycie i niski opór toczenia; opona prowadząca na napędowej: za mała trakcja i szybsze zużycie). https://www.heuver.com/knowledge/truck/truck-tyre-profiles-steer-drive-axle-and-trailer-tyres-explained
- Performance Plus Tire (prowadząca: proste żebra wzdłuż obwodu; napędowa: głęboki bieżnik z bloków). https://www.performanceplustire.com/Blog/steer-drive-trailer-tires
- Uniroyal (Continental), wytyczne pogłębiania (napis REGROOVABLE na boku według regulaminu EKG ONZ nr 54; pogłębiać tylko takie opony). https://uniroyal-tyres.com/truck/business-know-how/regrooving-guidelines
- Tyrepress, rozmiary 445/45R19.5 i 435/50R19.5 dla przewoźników z naczepami o dużej kubaturze. https://www.tyrepress.com/2026/08/giti-tire-targets-high-volume-trailer-operators-with-new-19-5-sizes/

## Niepewne albo pominięte

- Adres artykułów `/poradnik/<slug>` przyjęty przeze mnie: w repo nie ma jeszcze trasy dla artykułów. Linki między artykułami trzeba dopasować do trasy, którą zrobicie.
- Linki z filtrem osi mają polskie znaki w zapytaniu (`/opony?os=napędowa`), tak jak zapisuje je `KatalogRozmiarow.tsx`; przeglądarka koduje je sama. Filtr działa po stronie klienta (wstępny filtr w HTML też go czyta).
- Klasa hałasu: to, że MD5510 ma klasę A przy 73 dB, a MF4250 klasę B, jest zgodne z wyższym limitem dla opon trakcyjnych, ale prospekt nie mówi wprost, do której kategorii producent zaliczył każdy model. Tekst pisze to ostrożnie, bez liczb limitów (dodatkowy 1 dB dla części opon utrudniłby czytelnikowi przeliczenie).
- Opisy bieżników (żebra, bloki, barki) to wiedza ogólna z poradników producentów i sklepów, nie opis bieżników MÄXX. Prospekt nic o wyglądzie bieżników nie mówi, więc artykuł do modeli MÄXX odnosi tylko dane z prospektu.
- Przepis niemiecki stan na dziś (StVO, StVZO). Przed publikacją warto rzucić okiem, czy się nie zmienił.
- 13 R22.5 „około 320 mm”: to szerokość przekroju z tabeli dyrektywy 92/23/EWG. Rzeczywista szerokość zależy od producenta.
- W tabeli w artykule 2 liczba modeli na naczepę (9) obejmuje MT3590, który jest tylko w prospekcie 2024.
- Pominięte: minimalna głębokość bieżnika według polskich przepisów, kod daty produkcji (DOT), piktogram przyczepności na lodzie (norma ISO 19447 dotyczy opon osobowych), zasada jednakowych opon na jednej osi według polskiego rozporządzenia (nie sprawdziłem tekstu przepisu), to, czy opony MÄXX są w bazie EPREL, oraz przypis prospektu 2025, że MD5560 295/60R22.5 jest wycofywany (nie ma go na stronie).
