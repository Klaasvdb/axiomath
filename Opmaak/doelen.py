"""De leerplandoelen per koepel: zet \\doelen{...} in de leerkrachtenversie om naar het leerplan van de koepel.

In een hoofdstuk staat de verwijzing naar het leerplan in een noot voor de leerkracht, met de nummers van KOV:

    \\lkr{\\doelen{31} (dit hoofdstuk: ...)}                        het KOV-leerplan van het pakket (\\pakketnaam)
    \\lkr{\\doelen{\\alleenvoor{4}{31}\\alleenvoor{3}{23}} (...)}     per pakket een ander nummer
    \\lkr{\\doelen[Complementair (III-WiCo-d)]{24} (...)}           een ander leerplan: de naam of de code

De nummers mogen een lijst zijn: "26-30", "20 en 21", "24, 25, 26", "B1", "K2-K3".

KOV (standaard): "Leerplan B+S'': LPD 31", zoals vroeger met de hand.
GO! (maak-pdf.py --koepel GO): "Leerplan GO!: WD3_06.08.30; KOV B+S'': LPD 31". Wat in de noot volgt
(meestal een omschrijving van het KOV-doel) hoort zo nog bij het KOV-nummer. De weg ernaartoe:
KOV-leerplandoel -> doelen van de overheid (Ontwerp/doelen/kov.yaml, de concordantietabellen van KOV)
-> GO!-nummers (Ontwerp/doelen/go.yaml, uit de leerplannen van GO!). Wat niet gekoppeld kan worden,
staat er met de vermelding "geen GO!-doel gevonden" en de KOV-nummers.

maak-pdf.py schrijft gen/doelen.tex: de naam van het pakket en per \\doelen{...} uit de hoofdstukken de
tekst voor GO!. De macro \\doelen in opmaak.tex kiest met \\doelenkoepel.
"""
import re
from functools import cache
from pathlib import Path

import yaml

DOELEN = Path(__file__).resolve().parent.parent / "Ontwerp" / "doelen"
KOEPELS = {"KOV": "Katholiek Onderwijs Vlaanderen", "GO": "GO!"}
OPROEP = re.compile(r"\\doelen(?:\[([^\]]*)\])?\{([^{}]*)\}")
NUMMER = re.compile(r"([BK]?)(\d+)(?:\s*-\s*[BK]?(\d+))?")
SCHEIDING = re.compile(r"^(?:\s*(?:,|en|-|–)\s*|\s+)$")


@cache
def kov():
    return yaml.safe_load((DOELEN / "kov.yaml").read_text(encoding="utf-8"))["leerplannen"]


@cache
def go():
    return yaml.safe_load((DOELEN / "go.yaml").read_text(encoding="utf-8"))


def leerplan(graad, label):
    """De code van het KOV-leerplan bij een naam zoals in \\pakketnaam ("B+S''") of met de code tussen haakjes."""
    m = re.search(r"\(([^()]*-[a-z]+)\)\s*$", label)
    if m and m.group(1) in kov():
        return m.group(1)
    naam = re.sub(r"\s*\([^()]*\)\s*$", "", label).strip()
    for code, lp in kov().items():
        if lp["graad"] == graad and lp["naam"] == naam:
            return code
    return None


def nummers(tekst):
    """'26-30, B1 en K2' wordt ['26', ..., '30', 'B1', 'K2']; None als er iets anders dan nummers staat."""
    uit, pos = [], 0
    for m in NUMMER.finditer(tekst):
        if not SCHEIDING.match(tekst[pos:m.start()] or " "):
            return None
        letter, van, tot = m.group(1), int(m.group(2)), int(m.group(3) or m.group(2))
        uit += [f"{letter}{n}" for n in range(van, tot + 1)]
        pos = m.end()
    if not uit or tekst[pos:].strip(" ,."):
        return None
    return uit


def go_codes(graad, code, lpd):
    """De GO!-nummers bij één KOV-leerplandoel ([] als er geen zijn)."""
    rechtstreeks = (go().get("rechtstreeks") or {}).get(code, {})
    if lpd in rechtstreeks:
        return list(rechtstreeks[lpd])
    tabel = go().get(f"graad{graad}", {})
    uit = []
    for overheid in kov()[code]["lpd"].get(lpd, []):
        uit += [c for c in tabel.get(overheid, []) if c not in uit]
    return uit


def volgorde(code):
    """BV voor WD voor OP, en dan op de nummers: WD3_06.08.9 voor WD3_06.08.10."""
    soort, _, nummer = code.partition("_")
    return (["BV", "WD", "OP"].index(soort[:2]), soort, [int(x) for x in re.findall(r"\d+", nummer)])


def tex(tekst):
    # '' zou in TeX een aanhalingsteken worden: B+S'' moet twee apostrofs blijven
    return tekst.replace("_", r"\_").replace("''", "'{}'")


def tekst_go(graad, label, arg):
    """De tekst van \\doelen[label]{arg} in de GO!-versie, en de nummers zonder koppeling (voor een melding)."""
    kov_ = f"KOV {label}: LPD {arg}"
    code, lijst = leerplan(graad, label), nummers(arg)
    if code is None or lijst is None:
        return f"Leerplan GO!: geen koppeling bekend; {kov_}", lijst or [arg]
    gevonden, zonder = [], []
    for lpd in lijst:
        codes = go_codes(graad, code, lpd)
        gevonden += [c for c in codes if c not in gevonden]
        if not codes:
            zonder.append(lpd)
    if not gevonden:
        return f"Leerplan GO!: geen GO!-doel gevonden; {kov_}", zonder
    noot = ""
    if zonder:
        noot = f" (geen GO!-doel bij LPD {', '.join(zonder)})"
    return f"Leerplan GO!: {', '.join(sorted(gevonden, key=volgorde))}{noot}; {kov_}", zonder


def schrijf(gen, teksten, graad, naam):
    """Schrijft gen/doelen.tex voor de hoofdstukken in teksten (zoals het pakket ze ziet). Geeft de meldingen terug."""
    regels = ["% Gemaakt door Opmaak/maak-pdf.py uit Ontwerp/doelen/: pas het daar aan, niet hier.",
              rf"\def\doelenpakket{{{naam or ''}}}"]
    gezien, meldingen = set(), []
    for tekst in teksten:
        for label, arg in OPROEP.findall(tekst):
            label = label or naam or ""
            if label not in gezien:  # de weergave van de naam (\doelennaam in opmaak.tex)
                gezien.add(label)
                regels.append(rf"\doelenlabel{{{label}}}{{{tex(label)}}}")
            if (label, arg) in gezien:
                continue
            gezien.add((label, arg))
            uit, zonder = tekst_go(graad, label, arg)
            regels.append(rf"\doelengo{{{label}}}{{{arg}}}{{{tex(uit)}}}")
            if zonder:
                meldingen.append(f"{label}: LPD {arg} (zonder GO!-doel: {', '.join(zonder)})")
    inhoud = "\n".join(regels) + "\n"
    pad = Path(gen) / "doelen.tex"
    if not pad.exists() or pad.read_text(encoding="utf-8") != inhoud:
        pad.write_text(inhoud, encoding="utf-8")
    return meldingen
