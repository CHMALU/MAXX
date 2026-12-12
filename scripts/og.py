#!/usr/bin/env python3
"""Ikony strony (favicon, apple-touch-icon, icon-512). Uruchamiane ręcznie, wynik jest w repo.

    python3 -I scripts/og.py

Obrazy udostępniania (Open Graph) robi scripts/og.mjs (v2, niebieskie, w trzech językach).
"""
from pathlib import Path
from PIL import Image

KORZEN = Path(__file__).resolve().parent.parent

# Ikony: litera M z logo na białym kwadracie (czytelna także na ciemnym pasku kart).
znak = Image.open(KORZEN / "zasoby/marka/znak-niebieski.png").convert("RGBA")  # niebieski MÄXX (decyzja 5)
def ikona(bok, margines):
    c = Image.new("RGBA", (bok, bok), (255, 255, 255, 255))
    z = znak.copy(); z.thumbnail((bok - 2 * margines, bok - 2 * margines), Image.LANCZOS)
    c.alpha_composite(z, ((bok - z.width) // 2, (bok - z.height) // 2))
    return c
ikona(180, 26).convert("RGB").save(KORZEN / "public/apple-touch-icon.png", optimize=True)
ikona(512, 64).save(KORZEN / "public/icon-512.png", optimize=True)
ikona(64, 4).save(KORZEN / "public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("ikony: favicon.ico, apple-touch-icon.png, icon-512.png")
