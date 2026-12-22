# Lighthouse 2026-12-11

| Wersja | Adres | Tryb | Wydajność | Dostępność | Dobre praktyki | SEO | LCP | CLS | Waga |
|---|---|---|---|---|---|---|---|---|---|
| stara (produkcja) | https://maxxopony.pl/ | telefon | 71 | 92 | 73 | 91 | 49.5 s | 0 | Total size was 18,094 KiB |
| stara (produkcja) | https://maxxopony.pl/ | desktop | 73 | 87 | 73 | 91 | 8.4 s | 0.001 | Total size was 18,046 KiB |
| stara (produkcja) | https://maxxopony.pl/MD5250 | telefon | 74 | 92 | 92 | 91 | 7.3 s | 0 | Total size was 1,413 KiB |
| stara (produkcja) | https://maxxopony.pl/MD5250 | desktop | 95 | 92 | 92 | 91 | 1.5 s | 0.026 | Total size was 1,413 KiB |
| nowa (lokalnie) | http://localhost:8092/ | telefon | 100 | 100 | 100 | 100 | 0.8 s | 0 | Total size was 949 KiB |
| nowa (lokalnie) | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 948 KiB |
| nowa (lokalnie) | http://localhost:8092/opony | telefon | 86 | 100 | 100 | 100 | 3.2 s | 0 | Total size was 698 KiB |
| nowa (lokalnie) | http://localhost:8092/opony | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | Total size was 716 KiB |
| nowa (lokalnie) | http://localhost:8092/opony/md5250 | telefon | 100 | 100 | 100 | 100 | 1.5 s | 0 | Total size was 726 KiB |
| nowa (lokalnie) | http://localhost:8092/opony/md5250 | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 707 KiB |

Uwagi:
- `/opony` telefon: pierwszy pomiar 86 (FCP/LCP 3,2 s) przy obciążonym CPU (inne sesje na laptopie); dwa powtórzenia
  samej wydajności: 100, LCP 0,8 s. W tabeli powtórzenie.
- Stara strona: certyfikat wygasły, pomiar z `CHROME_FLAGI=--ignore-certificate-errors`. Strona główna waży 18 MB
  (filmik MAXX.mp4 i obrazy PNG), LCP na telefonie 49,5 s.
- Nowa: lokalnie (Apache w Dockerze, bez sieci); na serwerze dojdzie czas odpowiedzi hostingu.
| nowa (po przebudowie) | http://localhost:8092/ | telefon | 100 | 100 | 100 | 100 | 0.8 s | 0 | Total size was 948 KiB |
| nowa (po przebudowie) | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | Total size was 997 KiB |
| nowa (po przebudowie) | http://localhost:8092/opony?rozmiar=315-80r22-5 | telefon | 100 | 100 | 100 | 100 | 0.8 s | 0.055 | Total size was 706 KiB |
| nowa (po przebudowie) | http://localhost:8092/opony?rozmiar=315-80r22-5 | desktop | 91 | 100 | 100 | 100 | 0.2 s | 0.191 | Total size was 726 KiB |
| nowa (po przebudowie) | http://localhost:8092/opony/md5250 | telefon | 100 | 100 | 100 | 100 | 1.5 s | 0 | Total size was 728 KiB |
| nowa (po przebudowie) | http://localhost:8092/opony/md5250 | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 709 KiB |
- `/opony?rozmiar=…` po przebudowie: pierwszy pomiar desktop 91 (CLS 0,19, tabela zwijała się po hydratacji).
  Poprawka: wstępny filtr w HTML (`FILTR_WSTEPNY` w `src/app/opony/page.tsx`); po niej CLS 0 i 0,002, wynik 100.

## v2 (gałąź v2, 2026-12-12, lokalnie: Apache w Dockerze)

| Wersja | Adres | Tryb | Wydajność | Dostępność | Dobre praktyki | SEO | LCP | CLS | Waga |
|---|---|---|---|---|---|---|---|---|---|
| v2 | http://localhost:8092/ | telefon | 92 | 100 | 100 | 100 | 1.6 s | 0 | Total size was 908 KiB |
| v2 | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 796 KiB |
| v2 | http://localhost:8092/opony/mt3420 | telefon | 92 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 821 KiB |
| v2 | http://localhost:8092/opony/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 733 KiB |
| v2 | http://localhost:8092/opony | telefon | 79 | 100 | 100 | 100 | 1.6 s | 0 | Total size was 607 KiB |
| v2 | http://localhost:8092/opony | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.005 | Total size was 632 KiB |
| v2 (powtórzenie) | http://localhost:8092/opony | telefon | 99 | 100 | 100 | 100 | 1.6 s | 0 | Total size was 607 KiB |
| v2 (powtórzenie) | http://localhost:8092/opony | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.005 | Total size was 632 KiB |

Uwagi v2:
- Pomiar przy obciążonym laptopie (load average 12–15 na 16 rdzeniach, równolegle inne sesje). `/opony` telefon:
  pierwszy pomiar 79 (TBT 890 ms, hydratacja tabeli), powtórzenie 99. Główna i model na telefonie 92 (TBT 310–350 ms,
  LCP 1,6–2,0 s: opona w pierwszym ekranie i bieżnik na płycie modelu).
- Film (14,5 MB) nie wchodzi do wagi strony: `<video>` powstaje dopiero po kliknięciu „Obejrzyj film”.
| v2 po 2. przeglądzie | http://localhost:8092/ | telefon | 99 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 872 KiB |
| v2 po 2. przeglądzie | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 797 KiB |
| v2 po 2. przeglądzie | http://localhost:8092/opony | telefon | 100 | 100 | 100 | 100 | 1.6 s | 0 | Total size was 617 KiB |
| v2 po 2. przeglądzie | http://localhost:8092/opony | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 633 KiB |
| v2 po 2. przeglądzie | http://localhost:8092/opony/mt3420 | telefon | 98 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 823 KiB |
| v2 po 2. przeglądzie | http://localhost:8092/opony/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 734 KiB |
| i18n | http://localhost:8092/en | telefon | 98 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 958 KiB |
| i18n | http://localhost:8092/en | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 836 KiB |
| i18n | http://localhost:8092/de/reifen/mt3420 | telefon | 98 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 850 KiB |
| i18n | http://localhost:8092/de/reifen/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 761 KiB |
| i18n | http://localhost:8092/ | telefon | 96 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 911 KiB |
| i18n | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 836 KiB |

Uwagi i18n (2026-12-12): pomiar przy load average 13–14 na 16 rdzeniach (równolegle inne sesje). Główna pl na telefonie
96 przy LCP 1,3 s jak w poprzednim pomiarze (różnica z TBT przy obciążeniu); SEO 100 na /en, /de/reifen/mt3420 i /.
| po-poprawkach-wygladu | http://localhost:8092/ | telefon | 98 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 942 KiB |
| po-poprawkach-wygladu | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 1,016 KiB |
| po-poprawkach-wygladu | http://localhost:8092/de/reifen/mt3420 | telefon | 97 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 851 KiB |
| po-poprawkach-wygladu | http://localhost:8092/de/reifen/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 753 KiB |
| po-poprawkach-wygladu | http://localhost:8092/en/tyres | telefon | 98 | 100 | 100 | 100 | 1.6 s | 0 | Total size was 646 KiB |
| po-poprawkach-wygladu | http://localhost:8092/en/tyres | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.005 | Total size was 663 KiB |
| pakiet-tlumaczen | http://localhost:8092/ | telefon | 100 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 942 KiB |
| pakiet-tlumaczen | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 1,016 KiB |
| pakiet-tlumaczen | http://localhost:8092/de/reifen/mt3420 | telefon | 99 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 866 KiB |
| pakiet-tlumaczen | http://localhost:8092/de/reifen/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 753 KiB |
| pakiet-tlumaczen | http://localhost:8092/en/tyres | telefon | 100 | 100 | 100 | 100 | 1.6 s | 0 | Total size was 647 KiB |
| pakiet-tlumaczen | http://localhost:8092/en/tyres | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 664 KiB |
| poprawki-13-12 | http://localhost:8092/ | telefon | 98 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 1,160 KiB |
| poprawki-13-12 | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 1,463 KiB |
| poprawki-13-12 | http://localhost:8092/poradnik/jak-czytac-oznaczenia-opon | telefon | 99 | 100 | 100 | 100 | 0.9 s | 0 | Total size was 668 KiB |
| poprawki-13-12 | http://localhost:8092/poradnik/jak-czytac-oznaczenia-opon | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | Total size was 668 KiB |
| poprawki-13-12 | http://localhost:8092/de/reifen/mt3420 | telefon | 99 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 676 KiB |
| poprawki-13-12 | http://localhost:8092/de/reifen/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 759 KiB |
| po-przegladzie-13-12 | http://localhost:8092/ | telefon | 100 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 1,160 KiB |
| po-przegladzie-13-12 | http://localhost:8092/ | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | Total size was 1,463 KiB |
| po-przegladzie-13-12 | http://localhost:8092/poradnik/opona-na-os-prowadzaca-napedowa-naczepe | telefon | 100 | 100 | 100 | 100 | 0.9 s | 0 | Total size was 648 KiB |
| po-przegladzie-13-12 | http://localhost:8092/poradnik/opona-na-os-prowadzaca-napedowa-naczepe | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | Total size was 743 KiB |
| v3 | http://localhost:8114/ | telefon | 90 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 1,174 KiB |
| v3 | http://localhost:8114/ | desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 | Total size was 1,500 KiB |
| v3 | http://localhost:8114/opony/mt3420 | telefon | 72 | 100 | 100 | 92 | 2.1 s | 0 | Total size was 681 KiB |
| v3 | http://localhost:8114/opony/mt3420 | desktop | 99 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 764 KiB |
| v3-koniec | http://localhost:8114/ | telefon | 99 | 100 | 100 | 100 | 1.3 s | 0 | Total size was 1,175 KiB |
| v3-koniec | http://localhost:8114/ | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 1,501 KiB |
| v3-koniec | http://localhost:8114/opony/mt3420 | telefon | 99 | 100 | 100 | 100 | 2.0 s | 0 | Total size was 681 KiB |
| v3-koniec | http://localhost:8114/opony/mt3420 | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | Total size was 764 KiB |
