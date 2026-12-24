"""Zet het voorbeeldmateriaal uit Studiemateriaal/ klaar voor Beheer → Nieuw studiemateriaal (alleen beheerders).

    py -3.13 -P studiemateriaal.py     (maak.py doet dit ook)

Schrijft server/app/studiemateriaal/ (buiten public_html, niet in git): de PDF's, oefenen.html (de oefenpagina als één
bestand, want de server geeft ze alleen aan een beheerder; net zo voor fysica en chemie) en lijst.json. Bouw de PDF's
eerst met Studiemateriaal/voorbeelden/maak-voorbeelden.py en Studiemateriaal/proeven/maak-proeven.py. Ontbreekt er een, dan verandert er niets: de toets staat maar op enkele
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
WISKUNDE = "Wiskunde: Eerstegraadsfuncties (Functies, hoofdstuk 2), Natuurwetenschappen, 2de graad"
NIEUW = "Fysica en chemie: een eerste proef, 2de graad"
BOEKEN = "Handboeken fysica en chemie, Natuurwetenschappen, 2de graad"
KRACHTEN = BRON.parent / "Fysica" / "2de graad" / "Krachten"  # gebouwd met Opmaak/maak-pdf.py
ONLINE = {"oefenen": "online-oefenen/index.html", "fysica": "proeven/fysica.html", "chemie": "proeven/chemie.html",
          "krachten": "../Fysica/2de graad/Krachten/online/hoofdstuk-1.html"}  # stuk: de pagina
STUKKEN = [  # id, titel, wat het is, delen: (id, label, pdf in voorbeelden/pdf/ of proeven/pdf/, of het hele pad)
    ("krachten", "Fysica: Krachten, hoofdstuk 1", "Het eerste echte hoofdstuk: krachten tekenen en optellen. Online zijn er twee proeven bij. De voorkant is voorlopig.",
     [("krachten-handboek", "Handboek", KRACHTEN / "handboek.pdf"), ("krachten-leerkracht", "Voor de leerkracht", KRACHTEN / "leerkracht.pdf"),
      ("krachten-zelfstudie", "Zelfstudie", KRACHTEN / "zelfstudie.pdf"), ("krachten-oplossingen", "Uitgewerkte oplossingen", KRACHTEN / "handboek - uitgewerkte oplossingen.pdf")]),
    ("fysica", "Fysica: krachten meten", "Een veer, een katrol en een helling. Online voorspel je eerst, dan doe je de proef.", [("fysica", "Les en opdrachten", "fysica")]),
    ("chemie", "Chemie: zuur of basisch?", "Rodekoolsap, de pH-schaal en een dossier over de zuurdere zee, op papier en met proeven online.", [("chemie", "Les, opdrachten en dossier", "chemie")]),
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


def pagina(pad):
    """Een pagina uit Studiemateriaal/ met alle stijlen en scripts erin."""
    map_ = (BRON / pad).parent
    html = (BRON / pad).read_text(encoding="utf-8")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f"<style>{stijl((map_ / m.group(1)).resolve())}</style>", html)
    return re.sub(r'<script src="([^"]+)"></script>',
                  lambda m: "<script>" + (map_ / m.group(1)).read_text(encoding="utf-8").replace("</script", "<\\/script") + "</script>", html)


def schrijf():
    pdfs = {i: naam if isinstance(naam, Path) else BRON / ("proeven" if i in ONLINE else "voorbeelden") / "pdf" / f"{naam}.pdf" for *_, delen in STUKKEN for i, _, naam in delen}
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
    for i, pad in ONLINE.items():
        (DOEL / f"{i}.html").write_text(pagina(pad), encoding="utf-8")
    lijst = {"stukken": [
        {"id": i, "titel": titel, "wat": wat, "online": i in ONLINE, "groep": BOEKEN if i == "krachten" else NIEUW if i in ("fysica", "chemie") else WISKUNDE,
         "delen": [{"id": d, "label": label, "paginas": paginas[d]} for d, label, _ in delen]} for i, titel, wat, delen in STUKKEN]}
    (DOEL / "lijst.json").write_text(json.dumps(lijst, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"  studiemateriaal: {len(STUKKEN)} stukken, {sum(paginas.values())} pagina's")
    return True


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(0 if schrijf() else 1)
