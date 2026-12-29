"""De apps van fysica en chemie: axiomath.be/fysica en axiomath.be/chemie.

    py -3.13 -P vakken.py     (maak.py doet dit ook)

Elk vak is een eigen webapp op dezelfde server, met dezelfde accounts, lezer en feedback als de site van wiskunde
(server/public_html/app.js), en een eigen menu (vak.js). Leest:
  - <Vak>/indeling.yaml: de handboeken, de hoofdstukken en welke richting ze volgt;
  - Handboeken/koepels.yaml (via maak-voorkanten.py): alle richtingen per graad, koepel en finaliteit;
  - de PDF's die Opmaak/maak-pdf.py in <Vak>/<graad>de graad/<boek>/ zet, en de proeven in online/.
Schrijft:
  - server/app/vakken.json, en in server/app/laatste.json de versies van deze handboeken (de rest blijft staan);
  - server/public_html/<vak>/: index.html, manifest.webmanifest, sw.js, de iconen, proeven/ en dossiers/.
Een sleutel ziet eruit als "fysica/2/Krachten".
"""
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

import yaml
from PIL import Image

HIER = Path(__file__).resolve().parent
REPO = HIER.parent.parent
APP = HIER / "server" / "app"
PUBLIEK = HIER / "server" / "public_html"
VAKKEN = {"fysica": REPO / "Fysica", "chemie": REPO / "Chemie"}
INKT = (0x12, 0x20, 0x2B)  # de achtergrond van het icoon van Axiomath


def hoofdstukken_klaar(map_):
    """De nummers van de hoofdstukken die in handboek.tex staan."""
    tex = map_ / "handboek.tex"
    if not tex.is_file():
        return []
    return [int(n) for n, naam in re.findall(r"^[^%\n]*\\hoofdstuk\{(\d+)\}\{([^}]+)\}", tex.read_text(encoding="utf-8"), re.M)
            if (map_ / "hoofdstukken" / f"{naam}.tex").is_file()]


def slug(titel):
    return re.sub(r"[^a-z0-9]+", "-", titel.lower()).strip("-")


def proeven(map_, titel, doel):
    """De online proeven van een boek naar <vak>/proeven/. De pagina's houden losse scripts en stijlen, zodat de strenge
    Content-Security-Policy van de site blijft gelden. Wat de proeven delen, staat er één keer."""
    uit = []
    for bron in sorted((map_ / "online").glob("hoofdstuk-*.html")):
        nr = int(re.search(r"\d+", bron.stem).group())
        html = bron.read_text(encoding="utf-8")

        def plaats(m):
            f = (bron.parent / m.group(2)).resolve()
            gedeeld = f.is_relative_to(REPO / "Studiemateriaal" / "proeven")
            naam = f.name if gedeeld else f"{slug(titel)}-{f.name}"
            tekst = f.read_text(encoding="utf-8")
            if f.suffix == ".css":
                tekst = re.sub(r'url\("[^"]*/fonts/([^"/]+)"\)', r'url("/fonts/\1")', tekst)
            (doel / naam).write_text(tekst, encoding="utf-8")
            return f'{m.group(1)}"{naam}"'
        html = re.sub(r'(<(?:script src|link rel="stylesheet" href)=)"([^"]+)"', plaats, html)
        pagina = f"{slug(titel)}-{nr}.html"
        (doel / pagina).write_text(html, encoding="utf-8")
        naam = re.search(r"<title>(.*?)(?: · Axiomath)?</title>", html).group(1)
        uit.append({"id": pagina[:-5], "hoofdstuk": nr, "titel": naam})
    return uit


def iconen(doel, donker):
    """De iconen van Axiomath met de kleur van het vak als achtergrond."""
    kleur = tuple(int(donker[i:i + 2], 16) for i in (0, 2, 4))
    svg = (REPO / "Ontwerp" / "logo" / "axiomath-icoon.svg").read_text(encoding="utf-8")
    (doel / "icoon.svg").write_text(svg.replace("#12202B", f"#{donker}"), encoding="utf-8")
    for naam in ("icoon-180.png", "icoon-192.png", "icoon-512.png", "icoon-maskeerbaar-512.png"):
        with Image.open(PUBLIEK / naam) as im:
            im = im.convert("RGBA")
            kanalen = im.split()
            # per kanaal van inkt naar wit wordt van vakkleur naar wit
            nieuw = [k.point([max(0, min(255, round(c + (w - i) * (255 - c) / (255 - i)))) for w in range(256)])
                     for k, i, c in zip(kanalen, INKT, kleur)]
            Image.merge("RGBA", (*nieuw, kanalen[3])).save(doel / naam, optimize=True)


def app_bestanden(vak, naam, kleuren):
    """De webapp van een vak: een eigen index.html, manifest en service worker, zodat ze apart op het beginscherm kan."""
    doel, laag = PUBLIEK / vak, naam.lower()
    doel.mkdir(exist_ok=True)
    (doel / "index.html").write_text(f"""<!doctype html>
<html lang="nl-BE" data-vak="{vak}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Axiomath {naam}</title>
<meta name="description" content="Vrije handboeken {laag} voor het secundair onderwijs, met proeven online.">
<link rel="canonical" href="https://axiomath.be/{vak}/">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_BE">
<meta property="og:site_name" content="Axiomath">
<meta property="og:url" content="https://axiomath.be/{vak}/">
<meta property="og:title" content="Axiomath {naam}: vrije handboeken {laag}">
<meta property="og:description" content="Gratis, niet-commerciële handboeken {laag}, met proeven online.">
<meta property="og:image" content="https://axiomath.be/{vak}/icoon-512.png">
<link rel="icon" href="/{vak}/icoon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/{vak}/icoon-180.png">
<link rel="manifest" href="/{vak}/manifest.webmanifest">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15202A" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{naam}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="/app.css">
<link rel="stylesheet" href="/vak.css">
</head>
<body>
<div id="app" aria-live="polite"></div>
<div id="melding" role="status" hidden></div>
<script src="/vak.js"></script>
<script src="/app.js"></script>
</body>
</html>
""", encoding="utf-8")
    icoon = lambda n, m="", doel_="any": {"src": f"/{vak}/icoon-{m}{n}.png", "sizes": f"{n}x{n}", "type": "image/png", "purpose": doel_}
    (doel / "manifest.webmanifest").write_text(json.dumps({
        "id": f"/{vak}/", "name": f"Axiomath {naam}", "short_name": naam,
        "description": f"De vrije handboeken {laag} van Axiomath, met proeven online.", "lang": "nl-BE", "dir": "ltr",
        "start_url": f"/{vak}/", "scope": f"/{vak}/", "display": "standalone", "orientation": "any",
        "background_color": "#F4F7FA", "theme_color": f"#{kleuren['donker']}", "categories": ["education", "books"],
        "icons": [icoon(192), icoon(512), icoon(512, "maskeerbaar-", "maskable")],
        "shortcuts": [{"name": "Handboeken", "url": f"/{vak}/#/"}, {"name": "Proeven", "url": f"/{vak}/#/proeven"}],
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    (doel / "sw.js").write_text(f'/* Gemaakt door vakken.py: de service worker van /{vak}/, met de code van /sw.js. */\n'
                                f'self.AXIOMATH_VAK = "{vak}";\nimportScripts("/sw.js");\n', encoding="utf-8")
    iconen(doel, kleuren["donker"])


def koepelgegevens(maak, cfg, boeken):
    """{graad: {koepel: {richting: {finaliteit, leerplan, boeken}}}}: elke richting van de site. Zonder `boeken` is de
    indeling van dit vak voor die richting nog niet uitgezocht."""
    tabel = maak.voorkanten_module().koepeltabel()
    eigen = cfg["richtingen"]
    uit = {}
    for g in sorted(maak.GRADEN_OP_SITE):
        van_graad = {b["titel"]: b["sleutel"] for b in boeken if b["graad"] == g}
        for naam, per_koepel in eigen.get(g, {}).items():
            for k in per_koepel:
                if naam not in tabel[g].get(k, {}):
                    raise SystemExit(f"{cfg['naam']}/indeling.yaml: onbekende richting of koepel: {g}de graad, {naam}, {k}")
        for k, _ in maak.KOEPELS_OP_SITE:
            for naam, x in tabel[g][k].items():
                r = {"finaliteit": x["finaliteit"]}
                e = eigen.get(g, {}).get(naam, {}).get(k)
                if e:
                    r["leerplan"] = e["leerplan"]
                    r["boeken"] = list(van_graad.values()) if e["boeken"] == "alle" else [van_graad[t] for t in e["boeken"]]
                uit.setdefault(str(g), {}).setdefault(k, {})[naam] = r
    return uit


def schrijf(maak, laatste):
    """maak: de module maak.py. laatste: de inhoud van laatste.json, hier aangevuld met de handboeken van de vakken."""
    voortgang = yaml.safe_load((REPO / "voortgang.yaml").read_text(encoding="utf-8"))["statussen"]
    for s in [s for s in laatste if s.split("/")[0] in VAKKEN]:
        del laatste[s]
    uit = {}
    for vak, bron in VAKKEN.items():
        cfg = yaml.safe_load((bron / "indeling.yaml").read_text(encoding="utf-8"))
        app_bestanden(vak, cfg["naam"], cfg["kleuren"])
        for m in ("proeven", "dossiers"):  # helemaal opnieuw: een proef die weg is, verdwijnt
            shutil.rmtree(PUBLIEK / vak / m, ignore_errors=True)
            (PUBLIEK / vak / m).mkdir(exist_ok=True)
        boeken = []
        for b in cfg["boeken"]:
            map_ = bron / f"{b['graad']}de graad" / b["titel"]
            sleutel = f"{vak}/{b['graad']}/{b['titel']}"
            klaar = [n for n in hoofdstukken_klaar(map_) if n <= len(b["hoofdstukken"])]
            alles = len(klaar) == len(b["hoofdstukken"])
            status = b.get("status", "eerste-versie") if alles else "bezig" if klaar else "gepland"
            if status != "bezig" and status not in voortgang:
                raise SystemExit(f"{cfg['naam']}/indeling.yaml: onbekende status {status!r} bij {b['titel']}")
            for editie, bestand in maak.EDITIES:
                if klaar and (map_ / bestand).is_file():
                    h, meta = maak.bewaar_versie(map_ / bestand, sleutel, editie)
                    laatste.setdefault(sleutel, {})[editie] = {"hash": h, "paginas": meta["paginas"], "gebouwd": meta["gebouwd"]}
            if "handboek" in laatste.get(sleutel, {}):
                maak.omslag(laatste[sleutel]["handboek"]["hash"])
            elif klaar:
                print(f"  {vak}: {b['titel']} heeft hoofdstukken, maar nog geen PDF (Opmaak/maak-pdf.py)")
            dossiers = []
            for d in b.get("dossiers", []):
                if (map_ / d["pad"]).is_file():
                    inhoud = (map_ / d["pad"]).read_bytes()  # de hash in de naam: de browser houdt geen oude versie bij
                    naam = f"{Path(d['pad']).stem}-{hashlib.sha256(inhoud).hexdigest()[:8]}.pdf"
                    (PUBLIEK / vak / "dossiers" / naam).write_bytes(inhoud)
                    dossiers.append({"titel": d["titel"], "url": f"/{vak}/dossiers/{naam}"})
                else:
                    print(f"  {vak}: dossier {d['pad']} van {b['titel']} is niet gebouwd")
            boeken.append({"sleutel": sleutel, "vak": vak, "graad": b["graad"], "finaliteit": "D", "titel": b["titel"],
                           "rubriek": "", "jaar": b["jaar"], "lestijden": b["lestijden"], "doelen": b["doelen"],
                           "pad": map_.relative_to(REPO).as_posix(), "status": status,
                           "hoofdstukken": [{"nr": i, "titel": t, "klaar": i in klaar} for i, t in enumerate(b["hoofdstukken"], 1)],
                           "proeven": proeven(map_, b["titel"], PUBLIEK / vak / "proeven"), "dossiers": dossiers})
        stadia = {k: {"percentage": v["percentage"], "uitleg": v["uitleg"]} for k, v in voortgang.items()}
        stadia["bezig"] = {"percentage": 0, "uitleg": "een deel van de hoofdstukken is geschreven"}
        uit[vak] = {"naam": cfg["naam"], "boeken": boeken, "voortgang": stadia, "pakketten": [],
                    "koepels": {"lijst": [{"id": k, "naam": n} for k, n in maak.KOEPELS_OP_SITE],
                                "graden": koepelgegevens(maak, cfg, boeken)}}
        n = sum(1 for b in boeken if b["sleutel"] in laatste)
        print(f"  {vak}: {n} van de {len(boeken)} handboeken met een PDF, {sum(len(b['proeven']) for b in boeken)} pagina's met proeven")
    maak.schrijf_json(APP / "vakken.json", uit)


def main():
    import maak
    laatste = json.loads((APP / "laatste.json").read_text(encoding="utf-8"))
    for m in (APP / "versies", PUBLIEK / "omslagen"):
        m.mkdir(parents=True, exist_ok=True)
    schrijf(maak, laatste)
    maak.schrijf_json(APP / "laatste.json", laatste)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.path.insert(0, str(HIER))
    main()
