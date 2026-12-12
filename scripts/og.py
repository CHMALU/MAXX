#!/usr/bin/env python3
"""Obrazy udostępniania (Open Graph 1200×630) i ikony strony. Uruchamiane ręcznie, wynik jest w repo.

    python3 -I scripts/og.py KATALOG_Z_FONTAMI    # Archivo.ttf (zmienny: wght, wdth; Google Fonts, OFL)

Źródła: zasoby/marka (logo i litera M z prospektu 2025), zasoby/obrazy (bieżniki ze starej strony, opona-maxx),
dane z src/dane/modele.ts.
"""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

KORZEN = Path(__file__).resolve().parent.parent
FONTY = Path(sys.argv[1])
PAPIER, TEKST, CICHY, MARKA = (245, 245, 244), (24, 24, 27), (82, 82, 91), (180, 16, 13)

modele = json.loads(subprocess.check_output(
    ["node", "--experimental-strip-types", "--no-warnings", "-e",
     "import('./src/dane/modele.ts').then(m=>console.log(JSON.stringify(m.MODELE)))"], cwd=KORZEN))
OS = {"prowadząca": "oś prowadząca", "napędowa": "oś napędowa", "naczepa": "naczepa", "wszystkie": "wszystkie osie"}

def font(waga, rozmiar, szerokosc=100):
    f = ImageFont.truetype(str(FONTY / "Archivo.ttf"), rozmiar)
    f.set_variation_by_axes([waga, szerokosc])
    return f

def plansza(tytul, podtytul, obraz, kwadrat=True, stopien=84):
    c = Image.new("RGBA", (1200, 630), PAPIER + (255,))
    logo = Image.open(KORZEN / "zasoby/marka/logo-1600.png").convert("RGBA")
    logo = logo.resize((260, round(logo.height * 260 / logo.width)), Image.LANCZOS)
    c.alpha_composite(logo, (72, 72))
    o = Image.open(KORZEN / "zasoby/obrazy" / f"{obraz}.png").convert("RGBA")
    if kwadrat:  # zbliżenie bieżnika: kwadrat przy prawej krawędzi, od góry do dołu
        bok = 630
        o = o.resize((bok, round(o.height * bok / o.width)), Image.LANCZOS).crop((0, 0, bok, 630))
        c.alpha_composite(o, (1200 - bok, 0))
    else:  # cała opona (zasoby/obrazy/opona-maxx.png jest już bez cienia, oryginał w zasoby/oryginaly)
        o.thumbnail((640, 470), Image.LANCZOS)
        c.alpha_composite(o, (1200 - o.width - 72, (630 - o.height) // 2))
    d = ImageDraw.Draw(c)
    y = 250
    for linia in tytul.split("\n"):
        d.text((72, y), linia, font=font(600, stopien, 112), fill=TEKST)
        y += round(stopien * 1.08)
    d.text((72, y + 16), podtytul, font=font(500, 32), fill=CICHY)
    d.rectangle((72, 556, 450, 559), fill=MARKA)
    return c.convert("RGB")

wyj = KORZEN / "public/og"
wyj.mkdir(exist_ok=True)
plansza("Opony\nciężarowe", f"{len(modele)} bieżników, importer w Żarach", "opona-maxx", kwadrat=False,
        stopien=76).save(wyj / "maxx.jpg", quality=86, optimize=True, progressive=True)
for m in modele:
    osie = []
    for r in m["rozmiary"]:
        for o in r["osie"]:
            if OS[o] not in osie: osie.append(OS[o])
    plansza(m["nazwa"], ", ".join(osie), m["obraz"]).save(wyj / f"{m['slug']}.jpg", quality=86, optimize=True, progressive=True)

# Ikony: litera M z logo na białym kwadracie (czytelna także na ciemnym pasku kart). Obrazy OG wyżej są jeszcze
# czerwone (v1); niebieskie przyjdą z etapem SEO.
znak = Image.open(KORZEN / "zasoby/marka/znak-niebieski.png").convert("RGBA")  # niebieski MÄXX (decyzja 5)
def ikona(bok, margines):
    c = Image.new("RGBA", (bok, bok), (255, 255, 255, 255))
    z = znak.copy(); z.thumbnail((bok - 2 * margines, bok - 2 * margines), Image.LANCZOS)
    c.alpha_composite(z, ((bok - z.width) // 2, (bok - z.height) // 2))
    return c
ikona(180, 26).convert("RGB").save(KORZEN / "public/apple-touch-icon.png", optimize=True)
ikona(512, 64).save(KORZEN / "public/icon-512.png", optimize=True)
ikona(64, 4).save(KORZEN / "public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("og:", len(list(wyj.iterdir())))
