#!/usr/bin/env bash
# Lokalny test out/ + .htaccess na Apache 2.4 (Docker), żeby przekierowania sprawdzić przed wdrożeniem.
#   bash scripts/apache-test.sh          # uruchamia kontener na http://localhost:8092 i sprawdza adresy
#   bash scripts/apache-test.sh --stop   # usuwa kontener
set -euo pipefail
cd "$(dirname "$0")/.."
NAZWA=maxx-apache-test
PORT=${PORT:-8092}
KONF=$(mktemp -d)

if [[ ${1:-} == --stop ]]; then docker rm -f "$NAZWA" >/dev/null 2>&1 || true; echo "usunięty $NAZWA"; exit 0; fi
[[ -f out/index.html && -f out/.htaccess ]] || { echo "brak out/ albo out/.htaccess: najpierw npm run build" >&2; exit 1; }

# Konfiguracja jak na hostingu: mod_rewrite, mod_headers, mod_deflate, AllowOverride All.
docker run --rm httpd:2.4 cat /usr/local/apache2/conf/httpd.conf > "$KONF/httpd.conf"
sed -i -e 's/^#\(LoadModule rewrite_module\)/\1/' -e 's/^#\(LoadModule headers_module\)/\1/' \
  -e 's/^#\(LoadModule deflate_module\)/\1/' -e 's/AllowOverride None/AllowOverride All/g' "$KONF/httpd.conf"
docker rm -f "$NAZWA" >/dev/null 2>&1 || true
docker run -d --name "$NAZWA" -p "127.0.0.1:$PORT:80" \
  -v "$PWD/out:/usr/local/apache2/htdocs:ro" -v "$KONF/httpd.conf:/usr/local/apache2/conf/httpd.conf:ro" httpd:2.4 >/dev/null
for _ in $(seq 30); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.2; done

BLEDY=0
sprawdz() { # adres, oczekiwany kod, [oczekiwany Location]
  local wynik kod lok
  wynik=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "http://localhost:$PORT$1")
  kod=${wynik%% *}; lok=${wynik#* }; lok=${lok#http://localhost:$PORT}
  if [[ $kod == "$2" && ( -z ${3:-} || $lok == "$3" ) ]]; then echo "ok   $1 -> $kod $lok"
  else echo "BŁĄD $1 -> $kod $lok (oczekiwano $2 ${3:-})"; BLEDY=$((BLEDY + 1)); fi
}
sprawdz / 200
sprawdz /index.html 301 /
sprawdz /opony 200
sprawdz /opony.html 301 /opony
sprawdz /opony/ 301 /opony
# Poradnik (tylko pl)
sprawdz /poradnik 200
sprawdz /poradnik/ 301 /poradnik
sprawdz /poradnik/jak-czytac-oznaczenia-opon 200
sprawdz /poradnik/opona-na-os-prowadzaca-napedowa-naczepe 200
sprawdz /poradnik/jak-czytac-oznaczenia-opon.html 301 /poradnik/jak-czytac-oznaczenia-opon
sprawdz /en/poradnik 404
sprawdz /opony/md5250 200
sprawdz /opony/md5250.html 301 /opony/md5250
sprawdz /reference.html 301 /
sprawdz /reference 301 /
# Wszystkie stare podstrony modeli z .htaccess: /MD5250 i /MD5250.html -> /opony/md5250 (która musi istnieć)
for STARY in $(grep -o '^RewriteRule \^M[A-Z0-9]*' out/.htaccess | cut -c14-); do
  sprawdz "/$STARY.html" 301 "/opony/${STARY,,}"
  sprawdz "/$STARY" 301 "/opony/${STARY,,}"
  sprawdz "/opony/${STARY,,}" 200
done
# Wersje językowe: /en i /de (out/en.html + katalog out/en/), segment listy przetłumaczony, slug modelu jak w pl.
for J in en:tyres de:reifen; do
  L=${J%%:*}; SEG=${J#*:}
  sprawdz "/$L" 200
  sprawdz "/$L/" 301 "/$L"
  sprawdz "/$L.html" 301 "/$L"
  sprawdz "/$L/$SEG" 200
  sprawdz "/$L/$SEG/" 301 "/$L/$SEG"
  sprawdz "/$L/$SEG.html" 301 "/$L/$SEG"
  sprawdz "/$L/$SEG/mt3420" 200
  sprawdz "/$L/$SEG/mt3420.html" 301 "/$L/$SEG/mt3420"
  sprawdz "/$L/$SEG/mt3420/" 301 "/$L/$SEG/mt3420"
  sprawdz "/$L/$SEG?$([[ $L == en ]] && echo size || echo groesse)=315-80r22-5" 200
  sprawdz "/$L/opony" 404
  sprawdz "/$L/$SEG/mx0000" 404
done
sprawdz /en/reifen 404
sprawdz /fr 404
sprawdz /sitemap.xml 200
sprawdz /robots.txt 200
sprawdz /nie-ma-takiej 404
sprawdz /opony/mx0000 404
sprawdz /.htaccess 403
sprawdz /logo.svg 301 /logo-2026.svg
sprawdz /logo-2026.svg 200
# Adresy z logów (ruch-poprawki, 2026-12-23)
sprawdz /assets/favicon.png 301 /icon-512.png
sprawdz /icon-512.png 200
sprawdz /assets/logo.svg 301 /logo-2026.svg
sprawdz /kontakt 301 "/#kontakt"
sprawdz /contact 301 "/en#contact"
sprawdz /contact-us 301 "/en#contact"
# Film w tle pierwszego ekranu: typ i zapytania o zakres (Safari bez 206 nie odtworzy filmu)
for F in hero-hala-720.webm hero-hala-720.mp4 hero-hala-360.webm hero-hala-360.mp4; do
  NAGL=$(curl -s -o /dev/null -D - -r 0-1023 "http://localhost:$PORT/film/$F")
  TYP=$([[ $F == *.webm ]] && echo video/webm || echo video/mp4)
  if grep -q '^HTTP/1.1 206' <<<"$NAGL" && grep -qi "^content-type: $TYP" <<<"$NAGL"; then echo "ok   /film/$F: 206, $TYP"
  else echo "BŁĄD /film/$F: brak 206 albo zły typ"; BLEDY=$((BLEDY + 1)); fi
done
curl -s "http://localhost:$PORT/en/nie-ma" | grep -q 'Nie ma takiej strony' && echo "ok   404: strona out/404.html" || { echo "BŁĄD 404 bez treści"; BLEDY=$((BLEDY + 1)); }
# Nagłówki: cache dla zasobów _next i brak cache dla HTML
curl -sI "http://localhost:$PORT/opony" | grep -i '^cache-control: no-cache' >/dev/null && echo "ok   HTML: Cache-Control no-cache" || { echo "BŁĄD HTML bez no-cache"; BLEDY=$((BLEDY + 1)); }
CSS=$(grep -o '/_next/static/[^"]*\.css' out/index.html | head -1)
curl -sI "http://localhost:$PORT$CSS" | grep -i 'immutable' >/dev/null && echo "ok   $CSS: immutable" || { echo "BŁĄD CSS bez immutable"; BLEDY=$((BLEDY + 1)); }
curl -s -H 'Accept-Encoding: gzip' -I "http://localhost:$PORT/" | grep -i '^content-encoding: gzip' >/dev/null && echo "ok   gzip" || { echo "BŁĄD brak gzip"; BLEDY=$((BLEDY + 1)); }
echo "Podgląd: http://localhost:$PORT  (zatrzymanie: bash scripts/apache-test.sh --stop)"
exit $BLEDY
