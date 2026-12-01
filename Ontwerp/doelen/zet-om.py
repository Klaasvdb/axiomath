"""Zet "Leerplan <pakket>: LPD <nummers>" in de hoofdstukken om naar \\doelen{<nummers>}, en somt op wat met de hand moet.

    python Ontwerp/doelen/zet-om.py            toont wat het zou doen (niets wordt geschreven)
    python Ontwerp/doelen/zet-om.py --schrijf  schrijft de omzetting in de bronnen
    python Ontwerp/doelen/zet-om.py --graad 3  alleen de 3de graad (zo ook 2)

Omgezet wordt alleen "Leerplan X: LPD " gevolgd door nummers: gewone nummers ("31", "19-22", "20 en 21", "B1")
of een reeks \\alleenvoor{p}{nummers}. X is \\pakketnaam of de naam van een KOV-leerplan (B+S'', Complementair,
Complementair (III-WiCo-d), ...). Een gemeenschappelijk leesteken op het einde van elk \\alleenvoor ("31,")
schuift achter \\doelen{...}. Zo wordt

    \\lkr{Leerplan \\pakketnaam: LPD \\alleenvoor{4}{31}\\alleenvoor{3}{23} (dit hoofdstuk: ...)}
    \\lkr{\\doelen{\\alleenvoor{4}{31}\\alleenvoor{3}{23}} (dit hoofdstuk: ...)}

Controle: per bestand en per pakket dat de cursus gebruikt, moet de tekst die de KOV-versie toont dezelfde blijven
(\\doelen{n} is daar "Leerplan <pakket>: LPD n"); anders blijft het bestand ongewijzigd en staat het in de lijst.
De lijst "met de hand" bevat elke noot voor de leerkracht met "Leerplan" en "LPD" of "keuzedoel" die niet omgezet is.
"""
import argparse
import re
import sys
from pathlib import Path

HOOFD = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HOOFD / "Opmaak"))
import doelen  # noqa: E402
import pakketten  # noqa: E402

KOP = re.compile(r"Leerplan (\\pakketnaam|[^:{}\\]{1,40}?): LPD ")
ALLEENVOOR = re.compile(r"\\alleenvoor\{([\d, ]+)\}\{")
NUM = re.compile(r"[BK]?\d+(?:\s*-\s*[BK]?\d+)?")
SEP = re.compile(r",\s*|\s+en\s+")
INHOUD = re.compile(r"(?:[BK]?\d+(?:\s*-\s*[BK]?\d+)?)(?:(?:,\s*|\s+en\s+)[BK]?\d+(?:\s*-\s*[BK]?\d+)?)*([,.]?)")


def sluit(tekst, open_):
    return pakketten._sluit(tekst, open_)


def lees_nummers(tekst, i):
    """De nummers vanaf positie i: (einde, delen), met delen een lijst van ('num', tekst) en ('av', pakketten, inhoud)."""
    delen = []
    while True:
        m = ALLEENVOOR.match(tekst, i)
        if m:
            einde = sluit(tekst, m.end())
            inhoud = tekst[m.end():einde]
            if INHOUD.fullmatch(inhoud):
                delen.append(("av", m.group(1), inhoud))
                i = einde + 1
                continue
            break
        if delen and delen[-1][0] in ("num",):
            s = SEP.match(tekst, i)
            if s and (NUM.match(tekst, s.end()) or ALLEENVOOR.match(tekst, s.end())):
                delen.append(("sep", tekst[i:s.end()]))
                i = s.end()
                continue
            break
        n = NUM.match(tekst, i)
        if n and (not delen or delen[-1][0] == "sep"):
            delen.append(("num", n.group()))
            i = n.end()
            continue
        break
    return i, delen


def bouw(delen):
    """De tekst binnen \\doelen{...} en het leesteken dat erachter komt; None als dat niet eenduidig kan."""
    avs = [d for d in delen if d[0] == "av"]
    leesteken = ""
    if avs:
        tekens = {INHOUD.fullmatch(d[2]).group(1) for d in avs}
        if len(tekens) > 1:
            return None
        leesteken = tekens.pop()
        if leesteken and any(d[0] != "av" for d in delen):
            return None
    uit = ""
    for d in delen:
        if d[0] == "av":
            inhoud = d[2][:len(d[2]) - len(leesteken)] if leesteken else d[2]
            uit += rf"\alleenvoor{{{d[1]}}}{{{inhoud}}}"
        else:
            uit += d[1]
    return uit, leesteken


def labels(graad):
    namen = {lp["naam"] for lp in doelen.kov().values() if lp["graad"] == graad}
    return namen | {f"{lp['naam']} ({code})" for code, lp in doelen.kov().items() if lp["graad"] == graad}


def zet_om(tekst, graad):
    """De omgezette tekst en het aantal omzettingen."""
    uit, pos, aantal = [], 0, 0
    geldig = labels(graad) | {r"\pakketnaam"}
    for m in KOP.finditer(tekst):
        if m.start() < pos or m.group(1) not in geldig:
            continue
        einde, delen = lees_nummers(tekst, m.end())
        if not delen:
            continue
        gebouwd = bouw(delen)
        if gebouwd is None:
            continue
        binnen, leesteken = gebouwd
        label = "" if m.group(1) == r"\pakketnaam" else f"[{m.group(1)}]"
        uit.append(tekst[pos:m.start()] + rf"\doelen{label}{{{binnen}}}{leesteken}")
        pos = einde
        aantal += 1
    uit.append(tekst[pos:])
    return "".join(uit), aantal


def als_kov(tekst, naam):
    """Wat de KOV-versie toont: \\doelen[x]{n} wordt "Leerplan x: LPD n"."""
    return doelen.OPROEP.sub(lambda m: f"Leerplan {m.group(1) or naam}: LPD {m.group(2)}", tekst)


def pakketten_van(graad, cursus, hoofdstuk):
    """{pakketnummer: naam} van de pakketten waarvan handboek.tex dit hoofdstuk van de cursus kiest."""
    uit = {}
    for f in (HOOFD / "Handboeken" / graad).glob(f"[0-9]*/*/{cursus}/handboek.tex"):
        if re.search(r"\\hoofdstuk\{\d+\}\{" + re.escape(hoofdstuk) + r"\}", f.read_text(encoding="utf-8")):
            map_ = f.parents[2].name
            uit[int(map_.split(" ")[0])] = pakketten.naam_van(map_)
    return uit


def noten(tekst):
    """De noten voor de leerkracht (de tekst tussen de accolades van \\lkr{...})."""
    for m in re.finditer(r"\\lkr\{", tekst):
        yield tekst[m.end():sluit(tekst, m.end())]


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--schrijf", action="store_true")
    parser.add_argument("--graad", choices=["2", "3"])
    args = parser.parse_args()
    totaal, bestanden, fouten, hand, leeg = 0, 0, [], [], []
    for graad in (["2de graad", "3de graad"] if not args.graad else [f"{args.graad}de graad"]):
        g = int(graad[0])
        for f in sorted((HOOFD / "Handboeken" / graad / "cursussen").glob("*/hoofdstukken/*.tex")):
            oud = f.read_text(encoding="utf-8")
            nieuw, aantal = zet_om(oud, g)
            rel = f.relative_to(HOOFD / "Handboeken")
            if aantal:
                gebruikers = pakketten_van(graad, f.parents[1].name, f.stem)
                goed = True
                for p, naam in gebruikers.items():
                    voor = pakketten.kies(oud, p, naam)
                    na = pakketten.kies(nieuw, p, naam)
                    if voor != als_kov(na, naam):
                        goed = False
                        fouten.append(f"{rel}: pakket {p} toont iets anders na de omzetting")
                    for label, arg in doelen.OPROEP.findall(na):
                        if doelen.nummers(arg) is None or doelen.leerplan(g, label or naam) is None:
                            goed = False  # bv. een \alleenvoor zonder nummers voor dit pakket: met de hand
                            leeg.append(f"{rel}, pakket {p}: \\doelen[{label or naam}]{{{arg}}}")
                if goed:
                    totaal += aantal
                    bestanden += 1
                    if args.schrijf:
                        f.write_text(nieuw, encoding="utf-8")
                else:
                    nieuw = oud
            for noot in noten(nieuw):
                if "Leerplan" in noot and re.search(r"LPD|keuzedoel", noot) and r"\doelen" not in noot:
                    hand.append(f"{rel}: {noot[:110]}")
    print(f"{'Omgezet' if args.schrijf else 'Om te zetten'}: {totaal} verwijzingen in {bestanden} bestanden.")
    if fouten:
        print(f"\nNiet omgezet, want de KOV-tekst zou veranderen ({len(fouten)}):", *fouten, sep="\n  ")
    if leeg:
        print(f"\nNiet omgezet, want een pakket krijgt geen of onleesbare nummers ({len(leeg)}):", *leeg, sep="\n  ")
    print(f"\nMet de hand ({len(hand)} noten met 'Leerplan' en 'LPD' of 'keuzedoel', zonder \\doelen):", *hand, sep="\n  ")


if __name__ == "__main__":
    main()
