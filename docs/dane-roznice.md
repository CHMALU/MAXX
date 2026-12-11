# Dane opon MÄXX: źródła, różnice, decyzje

Dane: `src/dane/modele.ts` (20 modeli, 33 rozmiary). Opracowanie: 2026-12-11.

Źródła:
- **P25**: prospekt 2025, `MAeXX_Prospekt_2025_DE.pdf`, stopka „Stand: 09-2025”, 8 stron, adres www.tol-energy.de/.com.
- **P24**: prospekt 2024, `MAEXX_Prospekt_2024_D.pdf`, „Stand: 05-2024”, 4 strony.
- **Stara strona**: maxxopony.pl z 2023 r. (`maxx-ze-starej-strony.json` i pliki `serwer/maxxopony.pl/<MODEL>.html`).

Tabele P25 odczytane wizualnie (render 300 dpi), a potem skryptem porównane z warstwą tekstową PDF:
wszystkie 32 wiersze z P25 się zgadzają (głębokość, opór, przyczepność, dB, klasa hałasu, indeksy, osie).

## 1. Legenda prospektu (jak odczytana)

**Tabele „Technische Daten”** (P25 s. 6: Vorderachse, Trailer; s. 7: Hinterachse, Bus, Baustelle; P24 s. 2–3):

| Kolumna | Znaczenie | Pole w `Rozmiar` |
|---|---|---|
| Produktrange | rozmiar | `rozmiar` |
| Profil | model; indeks górny = przypis | — |
| (bez nagłówka, czerwony odważnik „5t”) | 5.000 kg Traglast; tylko w tabeli Trailer (P25 s. 6, P24 s. 3) | brak pola, komentarz `// 5t` |
| Achsposition | VA = Vorderachse, HA = Hinterachse, TR = Trailer, AP = alle Positionen (P25 s. 7, dół) | `osie` |
| Load / Speed | indeks; drugi zestaw w nawiasie | `indeks`, `indeksAlt` |
| Profiltiefe mm | głębokość bieżnika | `glebokosc` |
| ikona: opona + dystrybutor paliwa | klasa oporu toczenia z etykiety UE | `opor` |
| ikona: opona + chmura z deszczem | klasa przyczepności na mokrym | `przyczepnosc` |
| ikona: opona + głośnik | hałas: dB i klasa | `halas`, `klasaHalasu` |
| M+S | ✓ / – | `mPlusS` |
| 3PMSF | ikona góry ze śnieżynką / – | `pmsf` (false tylko przy „–”) |
| ice grip | „–” we wszystkich wierszach | nieprzeniesione |
| verfügbar | ✓ we wszystkich wierszach P25 (w P24 też „tbd”, „Q4 2024”) | nieprzeniesione |
| czerwony znaczek „NEU” przy wierszu (pogrubiony) | nowość | `nowosc`: nie dotyczy żadnego z 20 modeli |

Przypisy P25 s. 7: 1) „Mit Seitenwandschutz für Busse” (z ochroną boku dla autobusów), 2) „Profil in dieser Größe läuft
aus” (bieżnik w tym rozmiarze jest wycofywany), 3) „Für Elektrobusse geeignet” (nadaje się do autobusów elektrycznych).
Przypisy P24 s. 3: 1) z ochroną boku i 5-mm wskaźnikiem głębokości, do wszystkich osi; 2) „Traglast 5.850 kg”;
3) „Profil in dieser Größe läuft aus”.

**Ikony „Achsübersicht”** (P25 s. 8, P24 s. 4): 3PMSF-Kennung, M+S-Kennung, Winterreifen (śnieżynka), Fernverkehr
(autostrada) → „transport dalekobieżny”, Nahverkehr (kręta droga) → „transport regionalny”, Baustelle (robotnik
z łopatą) → „transport budowlany”, 5.000 kg Traglast (odważnik „5t”). Z nich pochodzi pole `zastosowanie`.

**„Profilübersicht”** (P25 s. 4): Tiefe / Breite / Radius = głębokość / szerokość / promień nacięcia przy pogłębianiu
(Nachschneiden). Modele z tej tabeli dostały `poglebianie: true` i cechę „Pogłębianie bieżnika”. Pozostałe mają
pole puste: prospekt nic o nich nie mówi, a na s. 4 pisze, że pogłębiać można tylko opony z napisem REGROOVABLE.

## 2. Różnice: stara strona → P25

Zmiany merytoryczne w 8 modelach (15 pozycji). Do tego 6 zmian zapisu: „164J/5t” → indeks „164J” (P25 podaje
„164J”, a „5t” to osobna ikona). 12 modeli bez zmian wartości: MD5510, MD5550, MD5560, MD5570, MD6200, MD6500, MF4250,
MT3130, MFT3520, MT3022, MT3120, MT3590 (ten według P24).

| Model | Stara strona | P25 (teraz w danych) |
|---|---|---|
| MD5250 | na podstronie „OŚ PRZEDNIA”, w tytule i na stronie głównej „OŚ NAPĘDOWA” | tylko HA (napędowa) |
| MF4550 | 3PMSF ✓ | 3PMSF „–” (`pmsf: false`) |
| MFT3030 | 295/80R22.5 154/149M, 16 mm, 56 kg, D/C/73 B (kopia MF4550) | usunięty; **dodany 385/65R22.5** 164K (160L), 12,5 mm, C/B/70 A, M+S, 3PMSF; masa nieznana |
| MFT3050 | oś prowadząca | oś prowadząca **i naczepa** (oba rozmiary w VA i TR, te same wartości) |
| MT3020 | 385/55R22.5 i 385/65R22.5, oba 164J/5t, 15/18 mm, B/B/72 B (kopia MT3021) | 385/55 **usunięty** (brak w P25 i P24); 385/65: głębokość 18 → **14,5 mm**, opór B → **D**, przyczepność B → **C**, hałas 72 → **74 dB** (klasa B bez zmian); masa 81 kg nieprzeniesiona |
| MT3021 | 3PMSF ✓ (oba rozmiary) | 3PMSF „–” (oba) |
| MT3220 | 3PMSF ✓ (oba rozmiary) | 3PMSF „–” (oba) |
| MT3420 | naczepa („OŚ TOCZNA”) | oś prowadząca **i naczepa** (VA i TR, te same wartości) |
| MFT3520 | na podstronie „OŚ PROWADZĄCA”, na stronie głównej „PROWADZĄCA, WLECZNA” | 385/65 = VA, 445/65 = TR (P24: 385/65 także TR) |
| MT3590 | 385/65R22.5 160K 13,5 mm C/C/73 B | brak w P25; dane z P24 identyczne ze starą stroną (`// prospekt 2024`) |

Inne:
- Śmieci w indeksach starej strony („MT3420 126/124M”, „MFT3050 160K” itd.): usunięte, wartości bez zmian.
- Kolumna 3PMSF na starej stronie miała ikonę w każdym wierszu, czyli 3PMSF dla wszystkich. Według P25 nie mają
  go MF4550, MT3021 i MT3220.
- Masa: żaden prospekt jej nie podaje. Przeniesiono 31 mas ze starej strony (`// masa: stara strona`), bez MFT3030
  (inny rozmiar) i MT3020 (dane skopiowane z MT3021).
- P24 i P25 mają te same wartości dla 19 modeli z P25 (sprawdzone skryptem i wizualnie) z jednym wyjątkiem:
  MT3420 245/70R17.5 w tabeli Trailer P24 ma „143/141L”, a w tabeli VA P24 i w obu tabelach P25 „143/141K”.
  W danych jest „143/141K” (P25, zgodnie ze starą stroną).

## 3. Odrzucone zdania opisów ze starej strony

Przejęte (po skrótach) tylko 2 zdania:
- MT3420: „Elastyczne możliwości zastosowania, także w warunkach zimowych, dzięki dostosowanemu profilowi.” →
  „Do stosowania na osi prowadzącej i na naczepie, także zimą (oznaczenia M+S i 3PMSF).” Pokrycie: VA i TR,
  3PMSF (P25 s. 6, 8). Usunięte „dzięki dostosowanemu profilowi”, bo tego prospekt nie mówi.
- MD5550: „Najlepsze dopasowanie do zimowych warunków pogodowych / …doskonale sprawdzają się na zimowych drogach.” →
  „Opona zimowa z oznaczeniem M+S i symbolem 3PMSF.” Pokrycie: ikona Winterreifen (s. 8). Usunięte superlatywy.

Pozostałe cechy w `modele.ts` to tłumaczenia z prospektu: pogłębianie (s. 4), bieżnikowanie (s. 5), M+S i 3PMSF,
nośność 5 t, opona zimowa, osie (s. 6–8).

**Zdania wspólne (powtarzane w wielu modelach):**

| Zdanie (różne warianty) | Modele | Powód |
|---|---|---|
| „Niezależna kontrola jakości procesu produkcji przez TÜV Nord / proces monitorowany przez TÜV Nord…”, „Certyfikat jakości TÜV Nord” | wszystkie 20 | W prospektach jest tylko plakietka na okładce: „TÜV NORD Mobilität GmbH & Co. KG, tested in accordance to ES-3.11” (P25 s. 1, P24 s. 1). Nic o nadzorze produkcji ani o certyfikacie. Do decyzji w pkt 4. |
| „Zrównoważona produkcja dzięki wyselekcjonowanym surowcom…” | wszystkie 20 | Prospekt nic nie mówi o surowcach; o ekologii pisze tylko przy bieżnikowaniu (s. 5). |
| „Możliwość nacięcia/przycinania oraz regeneracji na zimno i na gorąco” | wszystkie poza MT3130 | Pokrycie częściowe: bieżnikowanie wszystkich opon (s. 5), pogłębianie tylko u 11 z 20 modeli (s. 4). O technologii na zimno i na gorąco nic. Zastąpione cechami „Bieżnikowanie” i „Pogłębianie bieżnika”. |
| „Bezpieczne wrażenia podczas jazdy dzięki doskonałemu zachowaniu podczas hamowania, nawet na mokrej nawierzchni” | MFT3030, MT3130, MT3022, MT3220, MT3420; z dopiskiem „przy obciążeniu do 5 ton”: MT3020, MT3021 | Prospekt podaje tylko klasę przyczepności na mokrym: B, a w MT3020 C. „Doskonałe” nie ma pokrycia. |
| „Nowa generacja opon przyczepnych / osi kierowanej: bardziej dynamiczna konstrukcja bieżnika, dłuższa żywotność przy niższym zużyciu paliwa” | MF4550, MT3020, MT3021 | Brak w prospekcie. Opór toczenia: MF4550 D, MT3020 D. |

**Zdania modeli:**

| Model | Zdanie | Powód |
|---|---|---|
| MD5250 | „Szeroka powierzchnia kontaktu… w porównaniu z poprzednimi modelami… oszczędność i ekonomiczność” | brak w prospekcie |
| MD5250 | „Zwiększona gęstość lameli gwarantuje doskonałą przyczepność… przez cały rok” | brak (o lamelach nic) |
| MD5250 | „Rozszerzona głębokość bieżnika… zużycie jest równomierne…” | Prospekt podaje głębokość (19,5/21,5 mm), ale nie porównanie ani skutek. |
| MD5510 | „Wyrafinowany wzór bieżnika zapewnia doskonałą przyczepność… przez cały rok” | brak |
| MD5510 | „Oszczędność paliwa: lekka konstrukcja opony…” | Brak, a opór toczenia klasy E przeczy temu zdaniu. |
| MD5550 | „Niezwykła struktura bieżnika i wkomponowane lamelle… doskonałą przyczepność” | brak |
| MD5560 | „Wyższa gęstość bieżnika… przez cały rok” | brak |
| MD5560 | „Więcej bieżnika dla większej trwałości i równomiernego zużycia” | brak (głębokość jest w tabeli, porównania nie ma) |
| MD5570 | „Wyższa gęstość lamel…”, „Więcej bieżnika dla dłuższej żywotności…”, „Nowoczesny wzór bieżnika gwarantuje lepszą przyczepność…” | brak |
| MD6200 | „Profil blokowy z otwartymi barkami… na nieutwardzonym podłożu”, „Samoczyszczenie bieżnika…”, „Odporność na uszkodzenia dzięki wzmocnieniom…” | Brak. Prospekt ma tylko ikonę Baustelle, przeniesioną do pola `zastosowanie`. |
| MD6500 | „Grubszy profil blokowy z otwartymi barkami…”, „Samoczyszczenie bieżnika…”, „Odporność na uszkodzenia…” | jw. |
| MF4250 | „Szersza powierzchnia styku bieżnika…”, „Lamelizacja profilu z 4 rowkami… precyzja kierowania…” | brak |
| MF4550 | „Lamelizacja profilu z 4 rowkami… precyzja kierowania” | brak |
| MFT3030 | „Udoskonalone zachowanie podczas toczenia… z falistymi lamelami… niższe zużycie paliwa” | Brak; opór toczenia C. |
| MFT3030 | „Poszerzona powierzchnia kontaktu… specjalna konstrukcja korpusu, przy dużych obciążeniach do 5 ton” | Pokrycie ma tylko „5 t” (ikona s. 8), przeniesione jako cecha „Nośność 5 t”. |
| MFT3050 | „Nowo opracowany design bieżnika… doskonała zwrotność… w trudnych warunkach zimowych z oblodzeniem” | Pokrycie ma tylko „zimowa” (Winterreifen). Przy „oblodzeniu” prospekt ma „ice grip: –”, czyli przeczy temu. |
| MFT3050 | „Stabilna konstrukcja korpusu zapewnia szczególnie wysoką stabilność.” | Prospekt pisze o stabilnej karkasie wszystkich opon, ale dla pogłębiania i bieżnikowania, nie dla stabilności (s. 2). |
| MT3130 | „Poprawione właściwości toczenia bieżnika o 4 rowkach… zmniejszając zużycie paliwa” | Brak; opór toczenia C. |
| MT3130 | „Zwiększona szerokość bieżnika… żywotność przy wysokich obciążeniach do 5 ton” | Pokrycie ma tylko „5 t”, przeniesione jako cecha. |
| MFT3520 | „Dzięki nowoczesnemu designowi bieżnika… wszechstronne możliwości zastosowania” | Ogólnik. Przeznaczenie z ikon jest w polu `zastosowanie`. |
| MFT3520 | „Samoczyszczenie bieżnika…”, „Profil blokowy z otwartymi barkami…” | brak |
| MT3022 | „Wysokowydajna konstrukcja korpusu z nośnością do 5 ton i doskonałą żywotnością” | Pokrycie ma tylko „5 t”. |
| MT3022 | „Precyzyjne cięcia bieżnika zapewniają wysoką przyczepność, nawet w zimowych warunkach” | Pokrycie ma tylko 3PMSF, przeniesione jako cecha „M+S i 3PMSF”. |
| MT3120 | „Wysokowydajna konstrukcja korpusu z nośnością do 5 ton…” | Pokrycie ma tylko „5 t”. |
| MT3120 | „Wytrzymały bieżnik o 5 rowkach z redukowanym oporem toczenia i znacznie niższym zużyciem paliwa” | Brak; opór toczenia C. |
| MT3120 | „Drobniejsze lamelki poprzeczne… hamowanie na mokrej” | brak |
| MT3220 | „Poprawione wzornictwo bieżnika i szersza powierzchnia styku… wzmocniona konstrukcja… do 5 ton… niższe zużycie paliwa” | Pokrycie ma tylko „5 t” (opór toczenia B, ale bez porównania). |
| MT3220 | „Odporna na ścieranie mieszanka gumowa… wysoka ekonomiczność” | brak |
| MT3420 | „Bieżnik o 4 rowkach… równomierne zużycie… mniejszy hałas toczenia” | Brak; hałas 72 dB B bez porównania. |
| MT3590 | „Specjalnie opracowana opona przyczepna z 4 rowkami… redukcja wagi… niskie zużycie paliwa” | Brak; opór toczenia C (P24). |

## 4. Twierdzenia o marce w prospektach (do decyzji)

| Str. | Oryginał | Po polsku | Uwagi |
|---|---|---|---|
| P25 s. 1 | „Premium LKW-Reifen \| Powered by Germany \| nachschneidbar & runderneuerungsfähig” | Opony ciężarowe premium, „Powered by Germany”, z możliwością pogłębiania i bieżnikowania | „nachschneidbar” w P25 s. 4 dotyczy tylko opon z napisem REGROOVABLE |
| P25 s. 1, P24 s. 1 | plakietka „TÜV NORD Mobilität GmbH & Co. KG – Tested in accordance to ES-3.11” | Badane przez TÜV NORD Mobilität według ES-3.11 | Nie wiadomo, co badano i czym jest ES-3.11. Nie pisać „certyfikat” ani „nadzór produkcji”. |
| P25 s. 2 | „Seit über 17 Jahren steht MÄXX für leistungsstarke LKW-Reifen…” | Od ponad 17 lat MÄXX to wydajne opony ciężarowe… | Zgodne z 2008 r. |
| P25 s. 2 | „Seit der Markteinführung im Jahr 2008…” | Na rynku od 2008 roku | |
| P25 s. 2 | „Entwickelt in Deutschland nach den neuesten europäischen Anforderungen und basierend auf jahrzehntelanger Erfahrung in der Runderneuerung” | Opracowywane w Niemczech według najnowszych wymagań europejskich, na bazie wieloletniego doświadczenia w bieżnikowaniu | |
| P25 s. 2 | „…alle Reifen zusammen mit dem deutschen Markeninhaber entwickelt und unter strengen Qualitätsanforderungen produziert” | Wszystkie opony są opracowywane razem z niemieckim właścicielem marki i produkowane według ostrych wymagań jakościowych | Właściciel marki nie jest nazwany |
| P25 s. 2 | „Gefertigt in vier spezialisierten Produktionswerken in Asien” | Produkowane w czterech wyspecjalizowanych fabrykach w Azji | |
| P25 s. 2 | „MÄXX ist eine Marke, die zu 100 % im Besitz und unter der Steuerung eines deutschen Unternehmens steht” | MÄXX w 100% należy do niemieckiej firmy i jest przez nią zarządzana | firma nienazwana |
| P25 s. 2 | „…Kunden aus der Erstausrüstung, dem Reifenhandel und internationalen Speditionen” | Dla klientów z pierwszego montażu, handlu oponami i międzynarodowych firm spedycyjnych | |
| P25 s. 2 | „Jeder MÄXX Reifen bietet: Stabile Karkassenstruktur für hohe Nachschneid- und Runderneuerungsfähigkeit; Gleichmäßiges Abriebbild für planbare Laufleistung; Optimierten Rollwiderstand für reduzierten Kraftstoffverbrauch; Präzises Profildesign für Traktion, Fahrstabilität und Sicherheit” | Każda opona MÄXX: stabilna karkasa, która dobrze znosi pogłębianie i bieżnikowanie; równomierne zużycie i przewidywalny przebieg; zoptymalizowany opór toczenia dla niższego zużycia paliwa; precyzyjny bieżnik dla trakcji, stabilności i bezpieczeństwa | ogólne, bez liczb |
| P25 s. 2 | „…weltweit im Einsatz… unterstützt durch deutschen Service und geschultes Fachpersonal vor Ort” | Opona używana na całym świecie, z niemieckim serwisem i przeszkolonym personelem na miejscu | Dotyczy dystrybutora w Niemczech, nie pasuje do strony w Polsce |
| P25 s. 4 | „MÄXX Reifen, bei denen ein Nachschneiden zulässig ist, tragen in Übereinstimmung mit der ECE-Regelung 54 an beiden Seitenwänden das Wort REGROOVABLE” | Opony MÄXX, które wolno pogłębiać, mają na obu bokach napis REGROOVABLE (zgodnie z regulaminem EKG ONZ nr 54) | |
| P25 s. 4 | „…zusätzlich gewonnene Profiltiefe von bis zu 3 mm erhöht die Lebenslaufleistung des Reifens erheblich” | Pogłębienie daje do 3 mm bieżnika więcej i wyraźnie zwiększa całkowity przebieg | |
| P25 s. 4 | Restgrundstärke min. 2 mm (§ 36 StVZO); przed bieżnikowaniem zalecane min. 3 mm; pogłębianie tylko przez wykwalifikowanych fachowców; opona musi być zużyta równomiernie | | przepis niemiecki (StVZO) |
| P25 s. 4 (zdjęcie boku opony) | „HIGH MILEAGE · ENERGY EFFICIENT · CLEAN AIR · LOW NOISE · ALL STEEL RADIAL TIRE · REGROOVABLE · POWERED BY GERMANY” | | tylko napisy na zdjęciu |
| P25 s. 5 | „Alle MÄXX Reifen sind im Sinne der Kreislaufwirtschaft runderneuerbar.” | Wszystkie opony MÄXX można bieżnikować | Podstawa cechy „Bieżnikowanie” |
| P25 s. 5 | „Eine einzige Runderneuerung kann die Laufleistung verdoppeln. Bei ordnungsgemäßem Umgang kann er bis zu zweimal runderneuert werden.” | Jedno bieżnikowanie może podwoić przebieg; przy prawidłowej eksploatacji oponę można bieżnikować do dwóch razy | |
| P25 s. 5 | „Ein runderneuerter MÄXX Reifen erfüllt die gleichen strengen Qualitätskontrollen wie ein Neureifen” + porównanie z oponami lotniczymi | Bieżnikowana opona MÄXX przechodzi te same kontrole jakości co nowa | |
| P25 s. 5 | „…neuer LKW-Reifen etwa 80 l Rohöl, Runderneuerung… nur 30 l… etwa 70 % Energie und 30 % CO2… 100 Reifen sechs Tonnen weniger CO2” | Nowa opona: ok. 80 l ropy, bieżnikowanie: 30 l; ok. 70% mniej energii i 30% mniej CO2; 100 opon to 6 t CO2 mniej | Dane ogólne o bieżnikowaniu, bez źródła |
| P25 s. 3 | Zarządzanie flotą: „bis zu 10 % Kraftstoffkosten”, „etwa 50 % der Betriebskosten… durch Reifen” | | Usługa dystrybutora, nie cecha opon MÄXX |
| P24 s. 1 | „MÄXX LKW-Reifen überzeugen durch Laufleistung, Nachhaltigkeit und ein hervorragendes Preis/Leistungs-Verhältnis.” | Opony MÄXX przekonują przebiegiem, ekologią i bardzo dobrą relacją ceny do jakości | slogan |

**Brak w prospektach:** gwarancja, certyfikaty ISO, nazwa producenta i właściciela marki (jest tylko adres
www.tol-energy.de/.com), nazwy i kraje fabryk (poza „4 fabryki w Azji”).

## 5. Nowe modele z P25, których nie dodano

| Model | Oś | Rozmiary (indeks, głębokość, opór/przyczepność/hałas, zima) | Pogłębianie (s. 4) |
|---|---|---|---|
| MF4300 (NEU) | VA | 315/60R22.5 154/150L 15 mm C/B/73 C; 315/70R22.5 158/150L (154/150M) 15 mm C/B/73 C; 315/80R22.5 158/150L (154/150M) 16 mm C/B/73 C; M+S, 3PMSF | 2,5 / 5–8 / 3–4 mm |
| MD5300 (NEU) | HA | 295/60R22.5 150/147K (149/146L) 18 mm; 315/70R22.5 156/150L (154/150M) 19,5 mm; 315/80R22.5 158/150L (154/150M) 20,5 mm; wszystkie C/B/76 C, M+S, 3PMSF | 2,5 / 5–8 / 3 mm |
| MU7100 (autobus) | AP | 275/70R22.5 150/145J (152/148F) 20,5 mm E/C/72 B, M+S, 3PMSF; przypisy: ochrona boku, do autobusów elektrycznych | 2,5 / 6–8 / 3 mm |
| MU7200 (NEU, autobus) | AP | 295/80R22.5 154/150M (152/148M) 20,5 mm C/B/71 A, M+S, 3PMSF; ochrona boku | 2,5 / 5–8 / 3 mm |
| MFT4500 (budowy) | AP | 13R22.5 156/151K 16 mm D/B/73 B; 315/80R22.5 154/151M (156/150L) 16 mm D/C/73 B; bez M+S i 3PMSF | — |

Tylko w P24, bez P25: MF4200 (VA; 295/60R22.5 150/147M, 315/60R22.5 152/148M; przypis „läuft aus”).

## 6. Wątpliwości i miejsca nieczytelne

1. **MT3590 nie ma w P25** (ani w tabelach, ani w przeglądzie osi). Może być wycofany. Dane z P24 (05-2024).
   Decyzja: zostawić na stronie, oznaczyć czy usunąć (wtedy zostaje przekierowanie 301 ze starego adresu).
2. **Ikona 5t** nie ma pola w typie. Stara strona pisała „164J/5t”, P25 ma w kolumnie „164J” i osobną ikonę.
   Zapisano `indeks: "164J"` i komentarz `// 5t`; `rozszyfruj("164J")` i tak daje 5000 kg. Niespójności
   w prospekcie: MFT3050 385/65 ma ikonę 5t tylko w wierszu Trailer, a na s. 8 nie ma jej przy MFT3050.
   MFT3030 i MT3130 mają 5t na s. 8, ale tabela VA nie ma tej kolumny. MFT3520 445/65 w P24 miał 5t i przypis
   „Traglast 5.850 kg” (według tabeli ISO LI 169 = 5800 kg), a w P25 (sekcja Baustelle) nie ma żadnego z tych
   oznaczeń. Jeśli ikona ma być na stronie, trzeba dodać pole, np. `piecTon?: boolean`.
3. **Masy tylko ze starej strony**, nie do sprawdzenia w prospektach. Podejrzane zbieżności: MFT3050 385/65
   i MFT3520 385/65 mają po 77 kg, mimo że głębokość różni się o 3 mm. Masy MT3020 pominięte (kopia z MT3021).
4. **Pogłębianie nieznane** u 9 modeli (MF4550, MFT3520, MD5510, MD5550, MD5560, MD5570, MD6500, MT3020, MT3590),
   bo nie ma ich w „Profilübersicht”. Stara strona obiecywała je wszystkim. Pole puste, nie `false`.
5. **MD5560 295/60R22.5**: przypis P25 „Profil in dieser Größe läuft aus” (rozmiar wycofywany). Zostawiony
   z komentarzem; pokazać informację na stronie czy pominąć rozmiar?
6. **MT3420: nietypowe indeksy**: 126/124M z drugim zestawem 135/133L (wyższa nośność przy L) oraz 146/146F.
   Identyczne w P24 i P25 (poza 245/70 TR w P24, patrz pkt 2), przepisane bez zmian.
7. **Grupowanie modeli z kilkoma osiami**: MT3420, MFT3050 i MFT3520 są w kolejności przy osi prowadzącej
   (pierwsza oś), choć stara strona miała MT3420 przy naczepie. Komponenty i tak liczą osie z rozmiarów
   (`osieModelu`).
8. **MFT3520 385/65**: P25 podaje tylko VA (sekcja Baustelle), P24 podawał VA i TR, a na s. 8 P25 MFT3520 jest
   w grupach Vorderachse i Trailer. W danych zgodnie z tabelą P25: 385/65 = prowadząca, 445/65 = naczepa.
9. **MT3020**: w P25 doszła ikona Baustelle (w P24 jej nie było). `zastosowanie` według P25.
10. **„Nahverkehr”** przetłumaczone jako „transport regionalny” (dosłownie: ruch lokalny, krótkie trasy).
11. **Kolumny „ice grip” i „verfügbar”** nie przeniesione: we wszystkich wierszach 20 modeli są stałe („–” i ✓).
12. Cechy są krótkie i podobne między modelami, bo prospekt nie opisuje modeli tekstem, tylko tabelami
    i ikonami. Opisy typu „wzór bieżnika, lamele, karkasa” trzeba by wziąć z kart produktów producenta,
    jeśli istnieją.
13. W `modele.ts` jest też re-eksport typów (`Klasa` itd.), bo `src/components/KlasaEU.tsx` importuje `Klasa`
    z `@/dane/modele`. Bez tego `tsc` zgłaszał błąd. Pozostały błąd `tsc` dotyczy `Obraz.tsx`
    (brak wygenerowanego `@/generated/obrazy.json`) i nie wynika z danych.
