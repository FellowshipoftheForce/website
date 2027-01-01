#!/usr/bin/env python3
"""Erneuert kartenpreise.json aus den oeffentlichen Preisdateien von Cardmarket.
Stimmt etwas nicht, bricht das Skript ab und die alte Datei bleibt stehen."""
import json, sys, urllib.request
BASIS = "https://downloads.s3.cardmarket.com/productCatalog/"
# Hauptsets mit ihrer Nummer bei Cardmarket. Neue Sets hier ergaenzen.
SETS = {5618: "Spark of Rebellion", 5769: "Shadows of the Galaxy", 5888: "Twilight of the Republic", 5995: "Jump to Lightspeed",
        6105: "Legends of the Force", 6333: "Secrets of Power", 6451: "A Lawless Time", 6591: "Ashes of the Empire",
        6759: "Homeworlds", 6923: "Icons 2027"}

def hol(pfad):
    with urllib.request.urlopen(BASIS + pfad, timeout=60) as r:
        return json.load(r)

def main(ziel):
    guide = hol("priceGuide/price_guide_21.json")
    karten = hol("productList/products_singles_21.json")["products"]
    preise = {x["idProduct"]: x for x in guide["priceGuides"]}
    normal = {}
    for x in sorted(karten, key=lambda x: x["idProduct"]):  # die erste Nummer je Set ist die normale Karte
        if x["idExpansion"] in SETS and "Token" not in x["name"]:
            normal.setdefault((x["idExpansion"], x["name"]), x["idProduct"])
    liste = []
    for (set_nr, name), nr in normal.items():
        x = preise.get(nr, {})
        woche, monat, trend = x.get("avg7"), x.get("avg30"), x.get("trend") or 0
        if woche and monat and trend > 0.1 and (trend > monat) == (woche > monat) and max(woche, monat) >= 3 and abs(woche - monat) >= 0.5:
            liste.append({"karte": name, "set": SETS[set_nr], "produkt_id": nr, "schnitt_7_tage": woche, "schnitt_30_tage": monat,
                          "trend": trend, "prozent": round((woche / monat - 1) * 100)})
    liste.sort(key=lambda r: r["prozent"])
    neu = {"stand": guide["createdAt"][:10], "gestiegen": [r for r in liste[::-1] if r["prozent"] > 0][:5],
           "gefallen": [r for r in liste if r["prozent"] < 0][:5]}
    if not neu["gestiegen"] and not neu["gefallen"]:
        sys.exit("Keine Preisbewegungen gefunden, Datei bleibt unveraendert.")
    with open(ziel, "w", encoding="utf-8") as f:
        json.dump(neu, f, ensure_ascii=False, indent=1)
        f.write("\n")

main(sys.argv[1] if len(sys.argv) > 1 else "kartenpreise.json")
