"""De oefenbundel: veel extra oefeningen per hoofdstuk, door elkaar of gesorteerd (maak-pdf.py --versie oefenbundel).

De oefeningen staan in de bron van de cursus, naast de oefeningenbank van het handboek:

    oefenbundel/<hoofdstuk>.yaml   per hoofdstuk, met dezelfde naam als het hoofdstuk (01-bepaalde-integraal.yaml)
    oefenbundel/gemengd.yaml       het deel Gemengd achteraan: opgaven over meerdere hoofdstukken

Het formaat is dat van oefeningen/*.yaml (zie oefeningenbank.py), met pakketten: waar nodig. De ids mogen niet
botsen met die van het handboek: begin ze met b1-, b2-, ... en bg- (gemengd). Daarbij:

    niveau      1, 2 of 3, verplicht
    thema       verplicht: het label in de gesorteerde versie; oefeningen met hetzelfde thema staan daar samen
    meng        (optioneel) een sleutel, bv. bereken. In de versie door elkaar gaan de deelvragen van alle oefeningen
                van een hoofdstuk met dezelfde sleutel en hetzelfde niveau samen op één hoop, door elkaar, en worden
                ze opnieuw verdeeld over oefeningen van hoogstens MAX_DELEN deelvragen. Zo staan substitutie en
                partiële integratie echt door elkaar. Die oefeningen moeten dezelfde opgave, lijst en
                antwoord_voor hebben.
    hoofdstukken   (alleen in gemengd.yaml) de hoofdstukken die de oefening nodig heeft, met hun bestandsnaam,
                bv. [02-hoofdstelling, 03-integratiemethoden]. Een pakket zonder een van die hoofdstukken krijgt
                de oefening niet.
    alleen_online  (optioneel) true: de oefening staat in de bank voor de website, Puntmuts en de toetsen, maar niet in
                de gedrukte bundel. Zo blijft een hoofdstuk bij 60 tot 100 deelvragen (beslist op 30 dec 2026).

Twee versies uit dezelfde oefeningen:

    door        (standaard) per hoofdstuk door elkaar, zonder label en zonder balkjes: de leerling moet zelf de
                methode herkennen. De moeilijkheid stijgt wel: eerst alle oefeningen van niveau 1, dan 2, dan 3,
                binnen een niveau door elkaar, en twee oefeningen met hetzelfde thema staan niet naast elkaar
                (als het kan). De volgorde ligt vast: de toeval hangt alleen af van de naam van het hoofdstuk.
    gesorteerd  per hoofdstuk per thema, met het thema als strook en de balkjes van het niveau, binnen een thema
                van niveau 1 naar 3.
"""
import math
import random
from pathlib import Path

import yaml

import oefeningenbank

MAP = "oefenbundel"
GEMENGD = "gemengd"
MAX_DELEN = 12  # hoogstens zoveel deelvragen in een oefening die door het mengen ontstaat
VELDEN_MENG = ("opgave", "lijst", "antwoord_voor")


def heeft_bundel(bron):
    return (Path(bron) / MAP).is_dir()


def laad(bron, pakket, hoofdstukken, handboekbank):
    """Geeft {bestandsnaam zonder .yaml: [oefeningen]} voor dit pakket, alleen voor de hoofdstukken van het pakket.

    hoofdstukken: de namen van de hoofdstukken die het pakket kiest (handboek.tex), ook voor het veld
    hoofdstukken in gemengd.yaml. handboekbank: de bank van het handboek (oefeningenbank.laad), om botsende
    ids te vinden.
    """
    bron = Path(bron)
    alle = {f.stem for f in (bron / "hoofdstukken").glob("*.tex")}
    delen, gezien = {}, {}
    for bestand in sorted((bron / MAP).glob("*.yaml")):
        if bestand.stem != GEMENGD and bestand.stem not in alle:
            raise ValueError(f"{MAP}/{bestand.name}: er is geen hoofdstuk hoofdstukken/{bestand.stem}.tex")
        lijst = []
        for oef in yaml.safe_load(bestand.read_text(encoding="utf-8")) or []:
            code = oef["id"]
            if code in handboekbank:
                raise ValueError(f"{MAP}/{bestand.name}: id {code} staat ook in de oefeningenbank van het handboek")
            for veld in ("niveau", "thema"):
                if veld not in oef:
                    raise ValueError(f"{MAP}/{bestand.name}: oefening {code} heeft geen {veld}")
            for h in oef.get("hoofdstukken", []):
                if h not in alle:
                    raise ValueError(f"{MAP}/{bestand.name}: oefening {code} vraagt een onbekend hoofdstuk {h}")
            if pakket is not None and "pakketten" in oef and pakket not in oef["pakketten"]:
                continue
            if code in gezien:
                raise ValueError(f"{MAP}/{bestand.name}: oefening {code} staat twee keer in de bundel ({gezien[code]})")
            gezien[code] = bestand.name
            if oef.get("alleen_online"):
                continue
            if all(h in hoofdstukken for h in oef.get("hoofdstukken", [])):
                lijst.append(oef)
        if bestand.stem == GEMENGD or bestand.stem in hoofdstukken:
            delen[bestand.stem] = lijst
    return delen


def aantal_deelvragen(oefeningen):
    return sum(max(1, len(o.get("delen", []))) for o in oefeningen)


def _meng(oefeningen, rng, naam):
    """Voegt de deelvragen van oefeningen met dezelfde meng-sleutel en hetzelfde niveau samen, door elkaar."""
    uit, hopen = [], {}
    for oef in oefeningen:
        if "meng" in oef:
            hopen.setdefault((oef["meng"], oef["niveau"]), []).append(oef)
        else:
            uit.append(oef)
    for (sleutel, niveau), groep in sorted(hopen.items(), key=lambda x: (str(x[0][0]), x[0][1])):
        eerste = groep[0]
        for oef in groep[1:]:
            for veld in VELDEN_MENG:
                if oef.get(veld) != eerste.get(veld):
                    raise ValueError(f"{MAP}/{naam}: meng {sleutel}: {oef['id']} heeft een ander veld {veld} dan {eerste['id']}")
        delen = [d for oef in groep for d in oef["delen"]]
        rng.shuffle(delen)
        stukken = math.ceil(len(delen) / MAX_DELEN)
        grootte = math.ceil(len(delen) / stukken)
        for i in range(stukken):
            nieuw = {k: v for k, v in eerste.items() if k in VELDEN_MENG and v is not None}
            nieuw.update(id=f"{eerste['id']}-meng-{niveau}-{i + 1}", niveau=niveau, thema=str(sleutel),
                         delen=delen[i * grootte:(i + 1) * grootte])
            kolommen = [o["kolommen"] for o in groep if "kolommen" in o]
            if kolommen:
                nieuw["kolommen"] = min(kolommen)
            uit.append(nieuw)
    return uit


def _niet_naast_elkaar(lijst):
    """Schuift een oefening op als ze hetzelfde thema heeft als de vorige, zolang dat kan."""
    for i in range(1, len(lijst)):
        vorige = lijst[i - 1]["thema"]
        if lijst[i]["thema"] == vorige:
            j = next((j for j in range(i + 1, len(lijst)) if lijst[j]["thema"] != vorige), None)
            if j is not None:
                lijst[i], lijst[j] = lijst[j], lijst[i]
    return lijst


def door_elkaar(oefeningen, zaad, naam=""):
    """De volgorde van de versie door elkaar: niveau 1, 2, 3, binnen een niveau door elkaar. Vast voor hetzelfde zaad."""
    rng = random.Random(zaad)
    gemengd = _meng(oefeningen, rng, naam)
    uit = []
    for niveau in sorted({o["niveau"] for o in gemengd}):
        laag = [o for o in gemengd if o["niveau"] == niveau]
        rng.shuffle(laag)
        uit += _niet_naast_elkaar(laag)
    return uit


def gesorteerd(oefeningen):
    """[(thema, [oefeningen])]: de thema's in de volgorde van het bestand, binnen een thema van niveau 1 naar 3."""
    groepen = {}
    for oef in oefeningen:
        groepen.setdefault(str(oef["thema"]).strip(), []).append(oef)
    return [(thema, sorted(lijst, key=lambda o: o["niveau"])) for thema, lijst in groepen.items()]


def _voor_bundel(oef):
    r"""Zoals de oefening in de bundel komt: zonder thema (dat is het label van de strook, niet de grijze tekst van
    de leerkrachtenversie), en in een reeks breekt een formule nooit over twee regels (\mbox)."""
    oef = {k: v for k, v in oef.items() if k != "thema"}
    if oef.get("lijst") == "reeks":
        oef["delen"] = [dict(d, opgave=rf"\mbox{{{d['opgave']}}}") if _een_formule(d["opgave"]) else d for d in oef["delen"]]
    return oef


def _een_formule(tekst):
    tekst = tekst.strip()
    return tekst.startswith("$") and tekst.endswith("$") and tekst.count("$") == 2


def _ruimte(oef):
    r"""Een schatting van de hoogte van een oefening, in regels, voor \needspace: zo breekt een grote reeks niet
    over twee pagina's (in een reeks mogen de kolommen breken)."""
    delen = oef.get("delen", [])
    if not delen:
        return 5
    hoog = any(s in d["opgave"] for d in delen for s in (r"\ig", r"\dfrac", r"\frac", r"\sum", r"\lim", "tikzpicture"))
    keuzes = oefeningenbank.regels_gedeelde_keuzes(oef)
    if oef.get("lijst") == "reeks":
        rijen = math.ceil(len(delen) / oef.get("kolommen", 3))
        return min(40, 3 + keuzes + round(rijen * (2.7 if hoog else 1.3)))
    return min(40, 3 + keuzes + round(len(delen) * (2.4 if hoog else 1.6)))


def _latex(oef, ruimte=True):
    voor = rf"\needspace{{{_ruimte(oef)}\baselineskip}}" + "\n" if ruimte else ""
    return voor + oefeningenbank.latex(_voor_bundel(oef))


def hoofdstuk(nummer, titel, oefeningen, versie, zaad):
    """De LaTeX van één hoofdstuk van de bundel."""
    regels = [rf"\mychapter{{{nummer}}}{{{titel}}}", r"\bundelhoofdstuk"]
    if versie == "door":
        regels.append(r"\begin{oefeningen}")
        regels += [_latex(o) for o in door_elkaar(oefeningen, zaad, titel)]
        regels.append(r"\end{oefeningen}")
    else:
        for thema, lijst in gesorteerd(oefeningen):
            # de ruimte voor de eerste oefening vóór de strook: anders kan de strook alleen onderaan blijven staan
            regels.append(rf"\needspace{{{_ruimte(lijst[0]) + 3}\baselineskip}}")
            regels.append(rf"\begin{{oefeningen}}[{thema}]")
            regels += [_latex(o, i > 0) for i, o in enumerate(lijst)]
            regels.append(r"\end{oefeningen}")
    return "\n".join(regels) + "\n"
