"""Zet het voorbeeldmateriaal uit Studiemateriaal/ klaar voor Beheer → Nieuw studiemateriaal (alleen beheerders).

    py -3.13 -P studiemateriaal.py     (maak.py doet dit ook)

Schrijft server/app/studiemateriaal/ (buiten public_html, niet in git): de PDF's, oefenen.html (de oefenpagina als één
bestand, want de server geeft ze alleen aan een beheerder) en lijst.json. Bouw de PDF's eerst met
Studiemateriaal/voorbeelden/maak-voorbeelden.py. Ontbreekt er een, dan verandert er niets: de toets staat maar op enkele
computers, en een uitrol van een andere computer mag ze niet van de site halen.
"""
import base64
import json
import re
import shutil
import sys
from pathlib import Path

import pymupdf

HIER = Path(__file__).resolve().parent
BRON = HIER.parent.parent / "Studiemateriaal"
DOEL = HIER / "server" / "app" / "studiemateriaal"
WAARVOOR = "Bij Eerstegraadsfuncties (Functies, hoofdstuk 2), voor Natuurwetenschappen, 2de graad"
STUKKEN = [  # id, titel, wat het is, delen: (id, label, pdf in voorbeelden/pdf/)
    ("lesstarters", "Lesstarters", "Vier korte vragen om elke les mee te beginnen, over de vorige les, vorige week en vorige maand.",
     [("lesstarters", "Projectie", "1 lesstarters")]),
    ("instaptest", "Instaptest met herhaalbladen", "Toont vóór het hoofdstuk welke voorkennis ontbreekt, met een herhaalblad per zwak punt.",
     [("instaptest", "Test en bladen", "2 instaptest en herhaalbladen")]),
    ("oefenen", "Online oefenen", "Uitleg bij de fout en een nieuwe poging. Wat fout ging, komt terug. Vijf cursussen, als test.", []),
    ("denkvragen", "Denkvragen", "Eén vraag voor de hele klas, waarbij elk fout antwoord een denkfout verraadt.",
     [("denkvragen-projectie", "Projectie", "4a denkvragen, projectie"), ("denkvragen-kaartjes", "Kaartjes", "4b denkvragen, kaartjes"),
      ("denkvragen-leerkracht", "Voor de leerkracht", "4c denkvragen, leerkracht")]),
    ("afbouwblad", "Afbouwblad", "Van een volledig voorbeeld naar zelf doen, in kleine stappen. Voor wie vastloopt.",
     [("afbouwblad", "Blad", "6 afbouwblad")]),
    ("toets", "Toets in twee reeksen", "Toets A en B, met verbetersleutel en een foutenanalyse voor de leerling. Staat niet op GitHub.",
     [("toets", "Toets, sleutel en analyse", "8 toets A en B, sleutel en foutenanalyse")]),
]
MIME = {".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp"}


def stijl(pad):
    """Een stylesheet met zijn lettertypes en beelden erin. Van KaTeX alleen woff2: elke browser van nu kent dat."""
    css = pad.read_text(encoding="utf-8")
    css = re.sub(r",url\([^)]*\.(?:woff|ttf)\) format\(\"(?:woff|truetype)\"\)", "", css)

    def erin(m):
        naam = m.group(1).strip("'\"")
        if naam.startswith(("data:", "#")):
            return m.group(0)
        f = pad.parent / naam
        return f"url(data:{MIME[f.suffix]};base64,{base64.b64encode(f.read_bytes()).decode()})"
    return re.sub(r"url\(([^)]+)\)", erin, css)


def oefenpagina():
    """Studiemateriaal/online-oefenen/index.html met alle stijlen en scripts erin."""
    map_ = BRON / "online-oefenen"
    html = (map_ / "index.html").read_text(encoding="utf-8")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f"<style>{stijl((map_ / m.group(1)).resolve())}</style>", html)
    return re.sub(r'<script src="([^"]+)"></script>',
                  lambda m: "<script>" + (map_ / m.group(1)).read_text(encoding="utf-8").replace("</script", "<\\/script") + "</script>", html)


def schrijf():
    pdfs = {i: BRON / "voorbeelden" / "pdf" / f"{naam}.pdf" for *_, delen in STUKKEN for i, _, naam in delen}
    weg = [p.name for p in pdfs.values() if not p.is_file()]
    if weg:
        print(f"  studiemateriaal: overgeslagen, op deze computer ontbreekt {', '.join(weg)}")
        return False
    DOEL.mkdir(parents=True, exist_ok=True)
    paginas = {}
    for i, p in pdfs.items():
        shutil.copyfile(p, DOEL / f"{i}.pdf")
        with pymupdf.open(p) as d:
            paginas[i] = len(d)
    (DOEL / "oefenen.html").write_text(oefenpagina(), encoding="utf-8")
    lijst = {"waarvoor": WAARVOOR, "stukken": [
        {"id": i, "titel": titel, "wat": wat, "online": i == "oefenen",
         "delen": [{"id": d, "label": label, "paginas": paginas[d]} for d, label, _ in delen]} for i, titel, wat, delen in STUKKEN]}
    (DOEL / "lijst.json").write_text(json.dumps(lijst, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"  studiemateriaal: {len(STUKKEN)} stukken, {sum(paginas.values())} pagina's")
    return True


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(0 if schrijf() else 1)
