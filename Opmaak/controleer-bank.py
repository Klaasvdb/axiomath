"""Kijkt de velden voor online na in de oefeningenbank (zie "Oefeningenbank voor online" in de ontwerpregels).

    py -3.13 -P Opmaak/controleer-bank.py                     alle cursussen
    py -3.13 -P Opmaak/controleer-bank.py Ruimtemeetkunde     alleen cursussen waarvan de naam dit bevat

Per oefening en per deelvraag, in oefeningen/*.yaml en oefenbundel/*.yaml:
  - de velden sectie, tags, nakijken en fouten hebben de juiste vorm;
  - sectie bestaat in het hoofdstuk met dezelfde bestandsnaam (\\section, zonder \\section*);
  - een uitdr laat zich uitrekenen (zoals een rekenmachine: 2*x*exp(x^2)), en een fout antwoord
    in fouten is echt anders dan het juiste;
  - is het antwoord van het boek zelf één getal, dan moet getal daarmee overeenkomen;
  - keuze: juist is een geldig nummer, en de opties verschillen; waar is true of false.
Geeft een lijst met fouten en stopt met code 1 als er een is. Alleen de standaardbibliotheek en PyYAML.
"""
import math
import random
import re
import sys
from pathlib import Path

import yaml

LADER = getattr(yaml, "CSafeLoader", yaml.SafeLoader)

HIER = Path(__file__).resolve().parent.parent
SOORTEN = {"getal", "getallen", "uitdr", "keuze", "waar"}
EXTRA = {"getal": {"tol", "eenheid"}, "getallen": {"volgorde", "tol"}, "uitdr": {"vorm", "letter"},
         "keuze": set(), "waar": set()}
VORMEN = {"ontbonden", "uitgewerkt", "product", "topvorm"}
FUNCTIES = {n: getattr(math, n) for n in ("sin", "cos", "tan", "asin", "acos", "atan", "exp", "log", "sqrt",
                                           "sinh", "cosh", "tanh")}
FUNCTIES.update(ln=math.log, abs=abs, pi=math.pi, e=math.e)


def waarde(uitdr, punt):
    """Rekent een uitdrukking uit (^ is een macht), met de letters uit punt."""
    code = uitdr.replace("^", "**")
    if re.search(r"[^\w\s+\-*/().,]", code) or "__" in code:
        raise ValueError(f"vreemd teken in {uitdr!r}")
    return eval(code, {"__builtins__": {}}, dict(FUNCTIES, **punt))


def letters(uitdr):
    return sorted({w for w in re.findall(r"[A-Za-z_]\w*", uitdr) if w not in FUNCTIES})


def gelijk(a, b, letter_set):
    """Vergelijkt twee uitdrukkingen op willekeurige punten: True, False of None (niet te bepalen)."""
    rng, getest = random.Random(7), 0
    for _ in range(40):
        punt = {l: rng.uniform(0.3, 2.7) for l in letter_set}
        try:
            x, y = waarde(a, punt), waarde(b, punt)
        except (ValueError, ZeroDivisionError, OverflowError, TypeError):
            continue
        if isinstance(x, complex) or isinstance(y, complex):
            continue
        getest += 1
        if abs(x - y) > 1e-7 * max(1, abs(x), abs(y)):
            return False
        if getest >= 12:
            break
    return True if getest else None


def getal_uit_latex(tekst):
    """Het getal als het antwoord van het boek niets anders is dan één getal, anders None."""
    t = str(tekst).strip().strip("$").strip()
    t = t.replace("{,}", ".").replace(r"\,", "").replace(" ", "")
    m = re.fullmatch(r"(-?)\\[dt]?frac\{?(\d+)\}?\{?(\d+)\}?", t)
    if m:
        return (-1 if m.group(1) else 1) * int(m.group(2)) / int(m.group(3))
    return float(t) if re.fullmatch(r"-?\d+(\.\d+)?", t) else None


def secties(hoofdstuk):
    if not hoofdstuk.exists():
        return None
    tekst = re.sub(r"(?<!\\)%.*", "", hoofdstuk.read_text(encoding="utf-8"))
    return len(re.findall(r"\\section\{", tekst))


def kijk_nakijken(nk, antwoord, waar):
    fout = []
    if not isinstance(nk, dict) or len(SOORTEN & nk.keys()) != 1:
        return [f"{waar}: nakijken heeft precies één van {sorted(SOORTEN)} nodig"]
    soort = (SOORTEN & nk.keys()).pop()
    rest = set(nk) - {soort} - EXTRA[soort]
    if rest:
        fout.append(f"{waar}: onbekend veld in nakijken: {sorted(rest)}")
    v = nk[soort]
    if "tol" in nk and (not isinstance(nk["tol"], (int, float)) or isinstance(nk["tol"], bool) or nk["tol"] < 0):
        fout.append(f"{waar}: tol is geen getal ({nk['tol']!r}; schrijf 1e-6 als 0.000001)")
    if soort == "getal":
        if not isinstance(v, (int, float)) or isinstance(v, bool):
            return fout + [f"{waar}: getal is geen getal ({v!r})"]
        boek = getal_uit_latex(antwoord) if antwoord is not None else None
        tol = nk.get("tol", 1e-9)
        if boek is not None and abs(boek - v) > max(tol, 1e-9 * abs(v)):
            fout.append(f"{waar}: getal {v} past niet bij het antwoord {antwoord!r}")
    elif soort == "getallen":
        if not isinstance(v, list) or not v or not all(isinstance(g, (int, float)) for g in v):
            fout.append(f"{waar}: getallen moet een lijst met getallen zijn")
    elif soort == "uitdr":
        if not isinstance(v, str):
            return fout + [f"{waar}: uitdr moet tekst zijn"]
        if nk.get("vorm") is not None and nk["vorm"] not in VORMEN:
            fout.append(f"{waar}: onbekende vorm {nk['vorm']!r}")
        if gelijk(v, v, letters(v)) is None:
            fout.append(f"{waar}: uitdr {v!r} laat zich niet uitrekenen")
    elif soort == "keuze":
        if not isinstance(v, dict) or not isinstance(v.get("opties"), list) or len(v["opties"]) < 2:
            return fout + [f"{waar}: keuze heeft opties (minstens 2) en juist nodig"]
        if not isinstance(v.get("juist"), int) or not 0 <= v["juist"] < len(v["opties"]):
            fout.append(f"{waar}: juist moet een nummer van een optie zijn (vanaf 0)")
        if len(set(map(str, v["opties"]))) != len(v["opties"]):
            fout.append(f"{waar}: twee opties zijn gelijk")
    elif soort == "waar" and not isinstance(v, bool):
        fout.append(f"{waar}: waar moet true of false zijn")
    return fout


def kijk_stuk(stuk, waar, n_secties, nk_ouder=None):
    fout = []
    if "sectie" in stuk:
        s = stuk["sectie"]
        if not isinstance(s, int) or s < 1 or (n_secties is not None and s > n_secties):
            fout.append(f"{waar}: sectie {s!r} bestaat niet (het hoofdstuk heeft er {n_secties})")
    if "tags" in stuk and not (isinstance(stuk["tags"], list) and all(isinstance(t, str) and t == t.lower() for t in stuk["tags"])):
        fout.append(f"{waar}: tags moet een lijst met labels in kleine letters zijn")
    if "kolommen" in stuk and stuk.get("lijst") != "reeks":
        fout.append(f"{waar}: kolommen hoort bij lijst: reeks (enumerate met kolommen breekt LaTeX)")
    nk = stuk.get("nakijken")
    if nk is not None:
        fout += kijk_nakijken(nk, stuk.get("antwoord"), waar)
    if "fouten" in stuk:
        if nk is None:
            fout.append(f"{waar}: fouten zonder nakijken")
        elif not isinstance(stuk["fouten"], list) or not all(isinstance(f, dict) and {"antwoord", "uitleg"} <= f.keys() for f in stuk["fouten"]):
            fout.append(f"{waar}: fouten is een lijst met antwoord en uitleg")
        elif isinstance(nk, dict) and "uitdr" in nk:
            for f in stuk["fouten"]:
                if gelijk(str(f["antwoord"]), nk["uitdr"], letters(nk["uitdr"] + " " + str(f["antwoord"]))):
                    fout.append(f"{waar}: het foute antwoord {f['antwoord']!r} is gelijk aan het juiste")
    return fout


def kijk_cursus(bron):
    fout, telling = [], {"oefeningen": 0, "nakijken": 0}
    for map_ in ("oefeningen", "oefenbundel"):
        for bestand in sorted((bron / map_).glob("*.yaml")):
            n_secties = secties(bron / "hoofdstukken" / (bestand.stem + ".tex"))
            for oef in yaml.load(bestand.read_text(encoding="utf-8"), Loader=LADER) or []:
                waar = f"{bron.name}/{map_}/{bestand.name} {oef.get('id')}"
                telling["oefeningen"] += 1
                fout += kijk_stuk(oef, waar, n_secties)
                telling["nakijken"] += "nakijken" in oef
                for i, deel in enumerate(oef.get("delen") or []):
                    fout += kijk_stuk(deel, f"{waar} deel {chr(97 + i)}", n_secties)
                    telling["nakijken"] += "nakijken" in deel
    return fout, telling


def main(argv):
    filter_ = argv[0] if argv else ""
    alle, met = [], 0
    for bron in sorted(HIER.glob("Handboeken/*/cursussen/*")):
        if filter_.lower() not in bron.name.lower():
            continue
        fout, telling = kijk_cursus(bron)
        alle += fout
        if telling["nakijken"]:
            met += 1
            print(f"{bron.name}: {telling['nakijken']} keer nakijken, {len(fout)} fouten")
    for f in alle:
        print("  FOUT", f)
    print(f"{met} cursussen met nakijken; {len(alle)} fouten")
    return 1 if alle else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
