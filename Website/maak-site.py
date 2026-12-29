"""Zet de oefeningenbank van een hoofdstuk om voor de website. Uitvoeren vanuit deze map:

    py -3.13 -P maak-site.py

Leest uit de cursus Integralen (de bron in Handboeken/3de graad/cursussen/, zoals pakket 4 ze ziet):
  - oefeningen/01-*.yaml: opgaven, antwoorden en uitwerkingen;
  - hoofdstukken/01-*.tex: de volgorde (dus de nummers uit het boek), de voorbeelden en het schema Fout? Herhaal;
  - figuren-cache/h1-*.pdf (in de map van pakket 4): de grafieken van de opgaven, gemaakt door maak-pdf.py.

Schrijft assets/h1/oefeningen.js en assets/fig/h1-*.svg. Pas de oefeningen dus aan in de YAML, nooit hier.
Het automatisch nakijken komt uit de velden nakijken en fouten van de bank (sectie en tags gaan mee); een antwoord
zonder nakijken kijkt de leerling zelf na. Het script meldt welke dat zijn.
"""
import importlib.util
import json
import re
import shutil
import sys
from pathlib import Path

import pymupdf
import yaml

HIER = Path(__file__).resolve().parent
PAKKETMAP = next((HIER.parent / "Handboeken" / "3de graad").glob("4 *"))
CURSUS = PAKKETMAP / "Analyse" / "Integralen"  # figuren-cache/
BRON = HIER.parent / "Handboeken" / "3de graad" / "cursussen" / "Integralen"  # hoofdstukken, oefeningen, afbeeldingen
sys.path.insert(0, str(HIER.parent / "Opmaak"))
import oefeningenbank  # noqa: E402
import pakketten  # noqa: E402

_spec = importlib.util.spec_from_file_location("controleer_bank", HIER.parent / "Opmaak" / "controleer-bank.py")
bank_check = importlib.util.module_from_spec(_spec)  # letters(): dezelfde namen als de rekenaar van controleer-bank
_spec.loader.exec_module(bank_check)

PAKKET, PAKKETNAAM = 4, pakketten.naam_van(PAKKETMAP.name)

NUMMER = 1
UIT = HIER / "assets" / "h1"
FIG = HIER / "assets" / "fig"
FIGUUR = re.compile(r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}", re.S)


def binnen_haakjes(tekst, begin):
    """Geeft de index van het haakje dat sluit bij het haakje op plaats begin."""
    diepte = 0
    for i in range(begin, len(tekst)):
        if tekst[i] == "{" and tekst[i - 1] != "\\":
            diepte += 1
        elif tekst[i] == "}" and tekst[i - 1] != "\\":
            diepte -= 1
            if diepte == 0:
                return i
    raise ValueError(f"haakje sluit niet: {tekst[begin:begin + 60]}")


class Omzetter:
    def __init__(self, figuren):
        self.figuren = figuren  # alle TikZ-code van het hoofdstuk, in de volgorde van de cache-PDF
        self.gebruikt = set()

    def figuur(self, code):
        nummer = self.figuren.index(code) + 1
        self.gebruikt.add(nummer)
        return f'<img class="fig" src="assets/fig/h{NUMMER}-{nummer}.svg" alt="Grafiek bij de opgave, zoals in het boek" loading="lazy">'

    def html(self, tekst):
        """LaTeX-tekst naar HTML. Formules blijven tussen dollars: de browser zet ze om met KaTeX."""
        if tekst is None:
            return None
        tekst = self._figuren_weg(tekst.strip())
        stukken = re.split(r"(\$[^$]*\$)", tekst)
        for i in range(0, len(stukken), 2):
            stukken[i] = self._gewone_tekst(stukken[i])
        return "".join(stukken).strip()

    def _figuren_weg(self, tekst):
        while (plaats := tekst.find(r"\figuren{")) >= 0:
            haakje = plaats + len(r"\figuren")
            einde = binnen_haakjes(tekst, haakje)
            binnen = tekst[haakje + 1:einde]
            beelden = "".join(self.figuur(f) for f in FIGUUR.findall(binnen))
            tekst = tekst[:plaats] + f'\u0001<div class="figrij">{beelden}</div>\u0002' + tekst[einde + 1:]
        return FIGUUR.sub(lambda t: "\u0001" + self.figuur(t.group(0)) + "\u0002", tekst)

    @staticmethod
    def _gewone_tekst(t):
        # Stukken tussen \u0001 en \u0002 zijn al HTML.
        delen = re.split("(\u0001.*?\u0002)", t, flags=re.S)
        for i, deel in enumerate(delen):
            if deel.startswith("\u0001"):
                delen[i] = deel[1:-1]
                continue
            deel = deel.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            deel = re.sub(r"\\textbf\{([^}]*)\}", r"<b>\1</b>", deel)
            deel = re.sub(r"\\\\(\[[^\]]*\])?", "<br>", deel)
            deel = deel.replace("``", "“").replace("''", "”").replace(r"\%", "%")
            deel = deel.replace(r"\quad", " ").replace(r"\ ", " ").replace("~", " ")
            delen[i] = re.sub(r"\n\s*\n", "<br>", deel)
        return "".join(delen)


# --- automatisch nakijken -----------------------------------------------------------------------
# Alleen uit nakijken in de bank (zie "Oefeningenbank voor online" in de ontwerpregels), nooit geraden uit het
# antwoord. Zonder nakijken kijkt de leerling zelf na. oefen.js rekent met dezelfde namen als controleer-bank.

# Een exact antwoord (de uitkomst heeft pi, een breuk, een wortel, ln of e): een decimaal getal binnen tol is goed,
# maar krijgt een opmerking. Alleen een hint: wat goed is, beslissen nakijken en tol.
EXACT = re.compile(r"\\(?:pi|[dt]?frac|sqrt|ln|e)(?![A-Za-z])")
BENADERD = re.compile(r"\\approx|ongeveer|afgerond", re.I)


def exact(antwoord):
    formules = re.findall(r"\$([^$]*)\$", antwoord or "")
    if not formules or BENADERD.search(antwoord):
        return False
    return bool(EXACT.search(formules[-1].split("=")[-1]))  # de uitkomst: na het laatste =


def fout_waarde(soort, antwoord):
    """Het foute antwoord in de vorm van nakijken: een getal, een lijst getallen of een uitdrukking (of None)."""
    try:
        if soort == "getal":
            return float(antwoord)
        if soort == "getallen":
            lijst = yaml.safe_load(antwoord) if isinstance(antwoord, str) else antwoord  # ook "[-3, 8, 1]"
            return [float(g) for g in lijst]
        if soort == "uitdr":
            return str(antwoord)
        if soort == "keuze" and isinstance(antwoord, int):
            return antwoord
    except (TypeError, ValueError, yaml.YAMLError):
        pass
    return None


def controle(stuk, om, plaats, waarschuwingen):
    """De controle voor de website uit nakijken en fouten van een oefening of deelvraag, of None."""
    nk = stuk.get("nakijken")
    if not nk:
        return None
    soort = next(s for s in ("getal", "getallen", "uitdr", "keuze", "waar") if s in nk)
    tol = nk.get("tol", 0)
    if soort == "getal":
        c = {"velden": [{"waarde": nk["getal"], "tol": tol, "eenheid": nk.get("eenheid", ""),
                         "exact": exact(stuk.get("antwoord"))}]}
    elif soort == "getallen":
        c = {"velden": [{"waarde": g, "tol": tol} for g in nk["getallen"]]}
        if nk.get("volgorde") == "vrij":
            c["vrij"] = True
    elif soort == "uitdr":
        namen = {nk["uitdr"]} | {str(f["antwoord"]) for f in stuk.get("fouten", [])}
        letters = sorted(set().union(*(bank_check.letters(n) for n in namen)) | ({nk["letter"]} if nk.get("letter") else set()))
        c = {"uitdr": nk["uitdr"], "letters": letters}
        if nk.get("vorm"):
            c["vorm"] = nk["vorm"]  # niet na te kijken op waarde: de leerling krijgt een opmerking
    elif soort == "keuze":
        c = {"keuze": [om.html(str(o)) for o in nk["keuze"]["opties"]], "juist": nk["keuze"]["juist"]}
    else:
        c = {"keuze": ["waar", "niet waar"], "juist": 0 if nk["waar"] else 1}
    fouten = []
    for f in stuk.get("fouten", []):
        w = fout_waarde(soort, f["antwoord"])
        if w is None:
            waarschuwingen.append(f"{plaats}: fout antwoord {f['antwoord']!r} past niet bij {soort}")
        else:
            fouten.append({"antwoord": w, "uitleg": om.html(f["uitleg"])})
    if fouten:
        c["fouten"] = fouten
    return {"soort": soort, **c}


def online(stuk):
    """sectie en tags gaan mee naar de website (nog zonder gebruik op de pagina)."""
    return {k: stuk[k] for k in ("sectie", "tags") if k in stuk}


# --- de bank omzetten ---------------------------------------------------------------------------

def zet_om(oef, nr, om, verslag, waarschuwingen):
    uit = {"id": oef["id"], "nr": nr, "soort": oef.get("soort"), "niveau": oef.get("niveau"), **online(oef)}
    opgave = oef.get("opgave", "")
    titel = re.match(r"\\blokkop\{([^}]*)\}(?:\\quad)?\s*", opgave)
    if titel:
        uit["titel"] = titel.group(1)
        opgave = opgave[titel.end():]
    uit["opgave"] = om.html(opgave)
    if "koppel" in oef:
        uit["koppel"] = {"rubriek": oef["koppel"]["rubriek"], "onderwerp": oef["koppel"]["onderwerp"]}
    if "figuur" in oef:
        uit["figuur"] = om.figuur(oef["figuur"]["code"].strip())
    if "prent" in oef:
        uit["prent"] = oef["prent"]["naam"]
    if "lijst" in oef:
        uit["lijst"] = oef["lijst"]
        uit["kolommen"] = oef.get("kolommen", 1)
        uit["delen"] = []
        for letter, deel in zip(oefeningenbank.LETTERS, oef.get("delen", [])):
            d = {"opgave": om.html(deel["opgave"]), "antwoord": om.html(deel.get("antwoord")),
                 "uitwerking": om.html(deel.get("uitwerking")),
                 "controle": controle(deel, om, f"{nr}{letter}", waarschuwingen), **online(deel)}
            uit["delen"].append(d)
            if d["antwoord"] or d["controle"]:
                verslag.append((d["controle"], f"{nr}{letter}", d["antwoord"] or ""))
    if "slot" in oef:
        uit["slot"] = om.html(oef["slot"])
    uit["antwoord"] = om.html(oef.get("antwoord"))
    uit["uitwerking"] = om.html(oef.get("uitwerking"))
    uit["controle"] = controle(oef, om, str(nr), waarschuwingen)
    if uit["antwoord"] or uit["controle"]:
        verslag.append((uit["controle"], str(nr), uit["antwoord"] or ""))
    return uit


def main():
    tex = next((BRON / "hoofdstukken").glob(f"{NUMMER:02d}-*.tex")).read_text(encoding="utf-8")
    tex = pakketten.kies(tex, PAKKET, PAKKETNAAM)
    bank = oefeningenbank.laad(BRON, PAKKET)
    gevuld = oefeningenbank.vul_in(tex, bank)
    figuren = [f.strip() for f in FIGUUR.findall(gevuld)]

    pdfs = list((CURSUS / "figuren-cache").glob(f"h{NUMMER}-*.pdf"))
    if len(pdfs) != 1:
        sys.exit("Geen of meerdere figuren-PDF's: draai eerst maak-pdf.py in de cursusmap.")
    pdf = pymupdf.open(pdfs[0])
    if pdf.page_count != len(figuren):
        sys.exit(f"De figuren-PDF heeft {pdf.page_count} pagina's en het hoofdstuk {len(figuren)} figuren: draai eerst maak-pdf.py.")

    om = Omzetter(figuren)
    volgorde = [c for c in re.findall(r"^\\oef\{([^}]+)\}", tex, re.M) if bank[c] is not None]
    verslag, waarschuwingen = [], []
    oefeningen = [zet_om(bank[code], nr, om, verslag, waarschuwingen) for nr, code in enumerate(volgorde, 1)]
    voorbeelden = {code: nr for nr, code in enumerate(re.findall(r"\\label\{vb:([^}]+)\}", tex), 1)}
    herhaal = [{"test": t, "voorbeeld": v, "oefening": o}
               for t, v, o in re.findall(r"\\fv\{oef:([^}]+)\}\{vb:([^}]+)\}\{oef:([^}]+)\}", tex)]

    FIG.mkdir(parents=True, exist_ok=True)
    UIT.mkdir(parents=True, exist_ok=True)
    for oud in FIG.glob(f"h{NUMMER}-*.svg"):
        oud.unlink()
    for nummer in sorted(om.gebruikt):
        svg = pdf[nummer - 1].get_svg_image(matrix=pymupdf.Matrix(1.5, 1.5), text_as_path=True)
        (FIG / f"h{NUMMER}-{nummer}.svg").write_text(svg, encoding="utf-8")
    if any(o.get("prent") for o in oefeningen):
        for naam in {o["prent"] for o in oefeningen if o.get("prent")}:
            shutil.copyfile(BRON / "afbeeldingen" / "prenten" / f"{naam}.png", FIG / f"prent-{naam}.png")

    data = {"oefeningen": oefeningen, "voorbeelden": voorbeelden, "herhaal": herhaal}
    (UIT / "oefeningen.js").write_text(
        "// Gemaakt door maak-site.py uit de oefeningenbank. Niet met de hand aanpassen.\n"
        f"window.AXIOMATH_H{NUMMER} = {json.dumps(data, ensure_ascii=False, indent=0)};\n", encoding="utf-8")

    auto = [c for c, _, _ in verslag if c]
    soorten = {}
    for c in auto:
        soorten[c["soort"]] = soorten.get(c["soort"], 0) + 1
    print(f"{len(oefeningen)} oefeningen, {len(voorbeelden)} voorbeelden, {len(om.gebruikt)} figuren")
    print(f"automatisch nakijken (uit nakijken in de bank): {len(auto)} van {len(verslag)} antwoorden "
          f"({', '.join(f'{s} {n}' for s, n in sorted(soorten.items()))}). Zelf nakijken:")
    for c, plaats, tekst in verslag:
        if not c:
            print(f"  {plaats}: {tekst[:90]}")
    for w in waarschuwingen:
        print("  LET OP", w)


if __name__ == "__main__":
    main()
