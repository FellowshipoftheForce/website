#!/usr/bin/env python3
"""Holt fehlende Kartenbilder zu kartenpreise.json nach assets/karten/<produkt_id>.jpg.
Quelle: offene Schnittstelle von swu-db.com. Bei Fehlern fehlt nur das Bild, die Preise laufen weiter."""
import io, json, os, re, sys, unicodedata, urllib.request
from PIL import Image
API = os.environ.get("KARTEN_API", "https://api.swu-db.com/cards/")
BILDER = os.environ.get("KARTEN_BILDER", "https://cdn.swu-db.com/images/cards/")
# Setname in kartenpreise.json -> Kuerzel bei swu-db.com. Neue Sets hier und in kartenpreise.py ergaenzen.
KUERZEL = {"Spark of Rebellion": "SOR", "Shadows of the Galaxy": "SHD", "Twilight of the Republic": "TWI", "Jump to Lightspeed": "JTL",
           "Legends of the Force": "LOF", "Secrets of Power": "SEC", "A Lawless Time": "LAW", "Ashes of the Empire": "ASH",
           "Homeworlds": "HMW", "Icons 2027": "IC27"}

def hol(url):
    anfrage = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; kartenbilder/1.0)"})
    with urllib.request.urlopen(anfrage, timeout=30) as r:
        return r.read(15_000_000)

def form(name):
    name = unicodedata.normalize("NFKD", name.replace("\u2019", "'")).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", name).strip()

def main(daten, ordner):
    with open(daten, encoding="utf-8") as f:
        d = json.load(f)
    os.makedirs(ordner, exist_ok=True)
    listen = {}
    for karte in d["gestiegen"] + d["gefallen"]:
        ziel = os.path.join(ordner, f"{int(karte['produkt_id'])}.jpg")
        if os.path.exists(ziel):
            continue
        try:
            k = KUERZEL[karte["set"]]
            if k not in listen:
                listen[k] = {}
                for c in json.loads(hol(API + k.lower()))["data"]:
                    if c.get("VariantType", "Normal") == "Normal":
                        voll = c["Name"] + (" " + c["Subtitle"] if c.get("Subtitle") else "")
                        listen[k].setdefault(form(voll), c["FrontArt"])
            url = listen[k][form(karte["karte"])]
            if not url.startswith(BILDER):
                raise ValueError("unerwartete Bildadresse")
            bild = Image.open(io.BytesIO(hol(url))).convert("RGBA")
            grund = Image.new("RGBA", bild.size, "#0e1016")
            grund.alpha_composite(bild)
            bild = grund.convert("RGB").resize((420, round(bild.height * 420 / bild.width)), Image.LANCZOS)
            bild.save(ziel + ".neu", "JPEG", quality=85, optimize=True)
            os.replace(ziel + ".neu", ziel)
            print("neu:", karte["karte"])
        except Exception as fehler:
            print("ohne Bild:", karte["karte"], "|", type(fehler).__name__, fehler)

main(sys.argv[1], sys.argv[2])
