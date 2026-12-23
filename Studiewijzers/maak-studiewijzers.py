"""Maakt de studiewijzers: per richting en per koepel een graadoverzicht (een kalender met vier semesters) en per
hoofdstuk een studiewijzer, les per les. Uitvoeren vanuit de hoofdmap van de repo:

    python Studiewijzers/maak-studiewijzers.py              alles: bouwt wat ontbreekt, maakt de PDF's en controleert
    python Studiewijzers/maak-studiewijzers.py --schat      schat de lestijden opnieuw en schrijft ze in lestijden.yaml
    python Studiewijzers/maak-studiewijzers.py --schat-nieuw   schat alleen pakketten zonder lestijden (de rest blijft)
    python Studiewijzers/maak-studiewijzers.py --alleen 3/KOV/Latijn-Wetenschappen    één richting (graad/koepel/richting)
    python Studiewijzers/maak-studiewijzers.py --controleer alleen de controles, zonder PDF's
    python Studiewijzers/maak-studiewijzers.py --per-boek   per handboek studiewijzer.pdf naast handboek.pdf (de lessen
                                                            per hoofdstuk, zonder weken); op axiomath.be voor leerkrachten

Gegevens:
- Handboeken/koepels.yaml en Ontwerp/voorkanten/maak-voorkanten.py: welke richting welke handboeken volgt en
  het voorgestelde leerjaar (koepeltabel, jaar_voorstel, is_extra).
- Studiewijzers/lestijden.yaml: de lestijden per hoofdstuk, de uren per week, de kalender, de marge en de volgorde.
- De handboeken zelf: de hoofdstukken (handboek.tex van het pakket), de bron (cursussen/<cursus>/) en de nummers van
  voorbeelden, oefeningen en secties uit handboek.aux. Ontbreekt dat bestand of is het ouder dan de bron, dan bouwt
  dit script de handboekversie met Opmaak/maak-pdf.py (alleen handboek.pdf, niet de andere versies).

De PDF's komen in Studiewijzers/<graad>/<koepel>/<richting>.pdf en horen niet in git.
"""
import argparse
import concurrent.futures
import importlib.util
import math
import os
import re
import shutil
import subprocess
import sys
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from pathlib import Path

import yaml

MAP = Path(__file__).resolve().parent
HOOFD = MAP.parent
HANDBOEKEN = HOOFD / "Handboeken"
OPMAAK = HOOFD / "Opmaak"
LESTIJDEN = MAP / "lestijden.yaml"
BOUWMAP = MAP / "bouw"  # tijdelijke LaTeX-bestanden (niet in git)
sys.path.insert(0, str(OPMAAK))
import kleuren as KL  # noqa: E402
import oefeningenbank  # noqa: E402
import pakketten  # noqa: E402


def _laad(naam, pad):
    spec = importlib.util.spec_from_file_location(naam, pad)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


MV = _laad("maak_voorkanten", HOOFD / "Ontwerp" / "voorkanten" / "maak-voorkanten.py")
GRAADMAP = {2: "2de graad", 3: "3de graad"}
KOEPELS = ("KOV", "GO")
# Doorstroom, dubbele finaliteit en arbeidsmarktfinaliteit (de finaliteit van een profiel staat in koepels.yaml).
FINALITEITEN = ("D", "DA", "A")
FINALITEITNAAM = {"D": "DOORSTROOM", "DA": "DUBBELE FINALITEIT", "A": "ARBEIDSMARKTFINALITEIT"}
KOEPELNAAM = {"KOV": "Katholiek Onderwijs Vlaanderen", "GO": "GO!"}


def pdflatex_in_pad():
    """Zet pdflatex in het PATH als het er nog niet in staat (TeX Live op de gebruikelijke plaatsen)."""
    if shutil.which("pdflatex"):
        return True
    kandidaten = sorted(Path.home().glob("texlive/*/bin/*")) + sorted(Path("/usr/local/texlive").glob("*/bin/*"))
    kandidaten += [Path(r"C:\texlive\2024\bin\windows"), Path("/Library/TeX/texbin")]
    for k in reversed(kandidaten):
        if (k / "pdflatex").exists() or (k / "pdflatex.exe").exists():
            os.environ["PATH"] = str(k) + os.pathsep + os.environ["PATH"]
            return True
    return False


# --------------------------------------------------------------------------------------------------------------
# Handboeken: sleutel, map, bron en pakket
# --------------------------------------------------------------------------------------------------------------
PAKKET_VAN_ID = {MV.pakket_id(p): p for p in MV.ALLE_PAKKETTEN}


def pakket_van(sleutel):
    return PAKKET_VAN_ID[sleutel.split("/", 1)[0]]


def map_van(sleutel):
    """'4/Analyse/Integralen' -> 'Analyse/Integralen'."""
    return sleutel.split("/", 1)[1]


def graad_van(sleutel):
    return MV.graad(pakket_van(sleutel))


def nummer_van(sleutel):
    """Het pakketnummer zoals \\alleenvoor het kent: 4 voor '4/...', 5 voor '2g5/...'."""
    eerste = sleutel.split("/", 1)[0]
    return int(eerste[2:] if eerste.startswith("2g") else eerste)


def cursusmap(sleutel):
    return MV.cursusmap(pakket_van(sleutel), map_van(sleutel))


def bronmap(sleutel):
    """De bron in cursussen/ (zoals Opmaak/maak-pdf.py), of de map zelf."""
    m = cursusmap(sleutel)
    gedeeld = HANDBOEKEN / GRAADMAP[graad_van(sleutel)] / "cursussen" / m.name
    return gedeeld if (gedeeld / "hoofdstukken").exists() else m


def cursusnaam(sleutel):
    return map_van(sleutel).rsplit("/", 1)[-1]


HOOFDSTUK_RE = re.compile(r"\\hoofdstuk\{(\d+)\}\{([^}]+)\}")


def hoofdstukbestanden(sleutel):
    """[(nummer, bestand)] uit handboek.tex van het pakket."""
    tekst = (cursusmap(sleutel) / "handboek.tex").read_text(encoding="utf-8")
    return [(int(n), b) for n, b in HOOFDSTUK_RE.findall(tekst)]


# --------------------------------------------------------------------------------------------------------------
# Bouwen: handboek.aux moet bestaan en jonger zijn dan de bron
# --------------------------------------------------------------------------------------------------------------
def bronbestanden(sleutel):
    m, b = cursusmap(sleutel), bronmap(sleutel)
    bestanden = [m / "handboek.tex", b / "notatie.tex", OPMAAK / "opmaak.tex", OPMAAK / "boek.tex",
                 OPMAAK / "oefeningenbank.py", OPMAAK / "pakketten.py"]
    bestanden += list((b / "hoofdstukken").glob("*.tex")) + list((b / "oefeningen").glob("*.yaml"))
    return [f for f in bestanden if f.exists()]


def moet_bouwen(sleutel):
    aux = cursusmap(sleutel) / "handboek.aux"
    if not aux.exists():
        return True
    return aux.stat().st_mtime < max(f.stat().st_mtime for f in bronbestanden(sleutel))


def bouw_een(sleutel):
    """Bouwt alleen de handboekversie, met de functies van Opmaak/maak-pdf.py (in een eigen proces)."""
    mp = _laad("maak_pdf", OPMAAK / "maak-pdf.py")
    mp.zet_cursus(str(cursusmap(sleutel)))
    mp.maak_figuren()
    mp.bouw("handboek", "handboek")


def bouw_wat_ontbreekt(sleutels, parallel=6):
    nodig = [s for s in sleutels if moet_bouwen(s)]
    if not nodig:
        return
    if not pdflatex_in_pad():
        sys.exit("pdflatex niet gevonden: zet TeX Live in het PATH")
    print(f"handboek.aux ontbreekt of is verouderd voor {len(nodig)} handboeken: bouwen ({parallel} tegelijk)")

    def een(s):
        r = subprocess.run([sys.executable, __file__, "--bouw-een", s], cwd=HOOFD, capture_output=True, text=True)
        return s, r.returncode, (r.stdout + r.stderr)[-1500:]

    fouten = []
    with concurrent.futures.ThreadPoolExecutor(parallel) as pool:
        for s, code, uit in pool.map(een, nodig):
            print(f"  {'ok  ' if code == 0 else 'FOUT'} {s}")
            if code:
                fouten.append((s, uit))
    fouten += [(s, "geen handboek.aux na het bouwen") for s in nodig if moet_bouwen(s) and (s, None) not in fouten]
    for s, uit in fouten:
        print(f"--- {s}\n{uit}")
    if fouten:
        sys.exit(f"{len(fouten)} handboeken konden niet gebouwd worden")


# --------------------------------------------------------------------------------------------------------------
# Het .aux-bestand: nummers en pagina's
# --------------------------------------------------------------------------------------------------------------
def groep(tekst, begin):
    """(inhoud, einde) van de groep {...} die op positie begin start (tekst[begin] == '{')."""
    assert tekst[begin] == "{", tekst[begin:begin + 30]
    diepte, i = 0, begin
    while i < len(tekst):
        c = tekst[i]
        if c == "\\":
            i += 2
            continue
        if c == "{":
            diepte += 1
        elif c == "}":
            diepte -= 1
            if diepte == 0:
                return tekst[begin + 1:i], i + 1
        i += 1
    raise ValueError("geen sluitende accolade: " + tekst[begin:begin + 60])


def groepen(tekst, begin, aantal):
    uit, pos = [], begin
    for _ in range(aantal):
        while tekst[pos] in " \n\t":
            pos += 1
        inhoud, pos = groep(tekst, pos)
        uit.append(inhoud)
    return uit, pos


@dataclass
class Aux:
    labels: dict  # label -> (nummer, pagina, hoofdstuk)
    toc: list  # (soort, nummer, titel, pagina)


def lees_aux(sleutel):
    tekst = (cursusmap(sleutel) / "handboek.aux").read_text(encoding="utf-8", errors="replace")
    labels, toc = {}, []
    for m in re.finditer(r"\\newlabel\{((?:oef|vb):[^}]+)\}", tekst):
        (inhoud,), _ = groepen(tekst, m.end(), 1)
        delen, _ = groepen("{" + inhoud + "}", 1, 4)
        anker = re.match(r"\w+\.(\d+)\.", delen[3])
        labels[m.group(1)] = (delen[0], int(delen[1]), int(anker.group(1)) if anker else None)
    for m in re.finditer(r"\\contentsline \{(chapter|section|subsection|opdracht)\}", tekst):
        (titel, pagina), _ = groepen(tekst, m.end(), 2)
        nr = re.match(r"\\numberline \{([^}]*)\}", titel)
        toc.append((m.group(1), nr.group(1) if nr else None, titel[nr.end():] if nr else titel, int(pagina)))
    return Aux(labels, toc)


# --------------------------------------------------------------------------------------------------------------
# De bron ontleden: secties, kaders, voorbeelden en oefeningen in de volgorde van het boek
# --------------------------------------------------------------------------------------------------------------
@dataclass
class Oef:
    id: str
    nummer: int
    pagina: int
    soort: str  # start, kort, opdracht, koppel, test
    niveau: int | None
    tekst: str  # thema en opgave, om opdrachten aan een deel te koppelen
    thema: str = ""


@dataclass
class Vb:
    label: str
    nummer: int
    pagina: int
    tekst: str
    terug: bool = False  # "Terug naar het probleem"


@dataclass
class Deel:
    """Het kleinste stuk theorie: een subsectie, of een sectie zonder subsecties (of het begin van een sectie)."""
    sectie: str  # nummer, bv. "2.1"
    sectietitel: str
    titel: str  # titel van de subsectie ("" als het deel de sectie zelf is)
    nummer: str  # "2.1.3" of "2.1"
    pagina: int
    kaders: list = field(default_factory=list)  # namen van stellingen en definities
    werkwijzen: int = 0
    voorbeelden: list = field(default_factory=list)
    kort: list = field(default_factory=list)
    tekst: str = ""
    lengte: int = 0  # aantal tekens bron (zonder oefeningen)


@dataclass
class Hoofdstuk:
    sleutel: str
    nummer: int
    bestand: str
    titel: str
    pagina: int
    pagina_opdrachten: int | None
    pagina_einde: int
    probleem: bool
    start: list
    delen: list
    opdrachten: list
    koppel: list
    test: list
    herhaal: list  # [(test, voorbeeld of None, oefening)] als nummers
    praktijk: list = field(default_factory=list)  # de Praktijkopdracht (D/A en A): een eigen les
    praktijk_na_test: bool = False  # in het boek na Test jezelf (dan ook in de studiewijzer)

    @property
    def theoriepagina(self):
        return (self.pagina_opdrachten or self.pagina_einde) - self.pagina

    @property
    def vast(self):
        """Lessen naast de theorie: Test jezelf, en de Praktijkopdracht als die er is."""
        return 1 + (1 if self.praktijk else 0)


PATRONEN = [
    ("mychapter", r"\\mychapter\{"),
    ("section", r"\\section\{"),
    ("subsection", r"\\subsection\{"),
    ("stelling", r"\\begin\{stelling\}\{"),
    ("theorie", r"\\begin\{theorie\}"),
    ("werkwijze", r"\\begin\{werkwijze\}"),
    ("voorbeeld", r"\\voorbeeld\{"),
    ("oef", r"^\\oef\{[^}]+\}"),
    ("opdrachtenkop", r"\\opdrachtenkop"),
    ("opdrachtsectie", r"\\opdrachtsectie\{"),
    ("probleem", r"\\begin\{probleem\}"),
    ("herhaalschema", r"\\herhaalschema\{"),
]
PATROON = re.compile("|".join(f"(?P<{n}>{p})" for n, p in PATRONEN), re.M)


def zonder_commentaar(tekst):
    tekst = re.sub(r"(?<!\\)%.*", "", tekst)
    return re.sub(r"\\ifzelfstudie.*?\\fi", "", tekst, flags=re.S)


def oeftekst(oef):
    delen = [oef.get("thema") or "", oef.get("opgave") or "", oef.get("slot") or "", oef.get("latex") or ""]
    delen += [d.get("opgave", "") for d in oef.get("delen", []) or []]
    return " ".join(str(d) for d in delen)


def ontleed_hoofdstuk(sleutel, nummer, bestand, bank, aux):
    pakket = nummer_van(sleutel)
    bron = (bronmap(sleutel) / "hoofdstukken" / f"{bestand}.tex").read_text(encoding="utf-8")
    tekst = zonder_commentaar(pakketten.kies(bron, pakket, MV.pakket_naam(pakket_van(sleutel))))
    secties = iter([t for t in aux.toc if t[1] and t[1].split(".")[0] == str(nummer) and t[0] == "section"])
    subsecties = iter([t for t in aux.toc if t[1] and t[1].split(".")[0] == str(nummer) and t[0] == "subsection"])
    hfst_toc = [t for t in aux.toc if t[0] == "chapter" and t[1] == str(nummer)]
    titel, pagina = (hfst_toc[0][2], hfst_toc[0][3]) if hfst_toc else (bestand, 0)
    # de pagina van de Opdrachten en het einde: de volgende regel in de inhoud na dit hoofdstuk
    na = aux.toc[aux.toc.index(hfst_toc[0]) + 1:] if hfst_toc else []
    p_opdr = next((t[3] for t in na if t[0] == "opdracht" and t[2] == "Opdrachten"), None)
    volgende = next((t for t in na if t[0] == "chapter"), None)
    p_einde = volgende[3] if volgende else (max(v[1] for v in aux.labels.values()) + 1)
    if p_opdr and volgende and p_opdr > volgende[3]:
        p_opdr = None

    delen, start, opdr, koppel, test, herhaal, praktijk = [], [], [], [], [], [], []
    teller = {"vb": 0, "oef": 0}
    probleem = False
    deel = None
    sectie = ("", "")
    vorige = 0
    modus = "theorie"

    def nieuw_deel(nr, titel_, pag, stitel=""):
        nonlocal deel
        deel = Deel(sectie[0], sectie[1], stitel, nr, pag)
        delen.append(deel)

    def sluit_tekst(tot):
        nonlocal vorige
        if deel is not None and modus == "theorie":
            stuk = tekst[vorige:tot]
            deel.tekst += " " + stuk
            deel.lengte += len(stuk)
        vorige = tot

    for m in PATROON.finditer(tekst):
        soort = m.lastgroup
        if soort in ("section", "subsection", "opdrachtenkop", "opdrachtsectie"):
            sluit_tekst(m.start())
        if soort == "section":
            t, _ = groep(tekst, m.end() - 1)
            s = next(secties)
            sectie = (s[1], s[2])
            nieuw_deel(s[1], t, s[3])
            deel.sectietitel = s[2]
        elif soort == "subsection":
            t, _ = groep(tekst, m.end() - 1)
            s = next(subsecties)
            # een sectie met alleen een inleiding voor de eerste subsectie: die inleiding hoort bij de subsectie
            if deel is not None and deel.nummer == sectie[0] and not deel.voorbeelden and not deel.kort and not deel.kaders:
                deel.titel, deel.nummer = s[2], s[1]
                deel.pagina = deel.pagina or s[3]
            else:
                nieuw_deel(s[1], t, s[3], s[2])
            deel.titel = s[2]
        elif soort == "stelling":
            t, _ = groep(tekst, m.end() - 1)
            if deel is not None:
                deel.kaders.append(t.strip())
        elif soort == "theorie":
            if deel is not None and not re.match(r"\s*\\begin\{stelling\}", tekst[m.end():m.end() + 200]):
                deel.kaders.append("")  # een kader zonder naam (definitie)
        elif soort == "werkwijze":
            if deel is not None:
                deel.werkwijzen += 1
        elif soort == "probleem":
            probleem = True
        elif soort == "voorbeeld":
            (vtitel, vtekst), _ = groepen(tekst, m.end() - 1, 2)
            lab = re.search(r"\\label\{(vb:[^}]+)\}", vtekst)
            if not lab:
                continue
            teller["vb"] += 1
            nr, pag, _ = aux.labels[lab.group(1)]
            if int(nr) != teller["vb"]:  # een label dat twee keer voorkomt: tel zelf
                AFWIJKINGEN.append(f"{sleutel} H{nummer}: label {lab.group(1)} heeft nummer {nr}, voorbeeld {teller['vb']}")
            vb = Vb(lab.group(1), teller["vb"], pag, vtitel + " " + vtekst, "Terug naar het probleem" in vtekst)
            if deel is None:  # een voorbeeld voor de eerste sectie: een eigen deel
                nieuw_deel("", "", pag)
            deel.voorbeelden.append(vb)
        elif soort == "oef":
            code = re.match(r"\\oef\{([^}]+)\}", m.group(0)).group(1)
            o = bank.get(code)
            if o is None:
                continue
            teller["oef"] += 1
            nr, pag, _ = aux.labels[f"oef:{code}"]
            if int(nr) != teller["oef"]:
                AFWIJKINGEN.append(f"{sleutel} H{nummer}: oef:{code} heeft nummer {nr}, geteld {teller['oef']}")
            oef = Oef(code, teller["oef"], pag, o.get("soort", ""), o.get("niveau"), oeftekst(o), o.get("thema") or "")
            if modus == "theorie" and oef.soort == "start":
                start.append(oef)
            elif modus == "theorie":
                if deel is None:
                    nieuw_deel("", "", pag)
                deel.kort.append(oef)
            elif modus == "opdrachten":
                opdr.append(oef)
            elif modus == "koppel":
                koppel.append(oef)
            elif modus == "test":
                test.append(oef)
            elif modus == "praktijk":
                praktijk.append(oef)
        elif soort == "opdrachtenkop":
            modus = "opdrachten"
        elif soort == "opdrachtsectie":
            t, _ = groep(tekst, m.end() - 1)
            modus = "koppel" if "Koppel" in t else "test" if "Test" in t else "praktijk" if "Praktijk" in t \
                else "opdrachten"
        elif soort == "herhaalschema":
            inhoud, _ = groep(tekst, m.end() - 1)
            regels = [(a, b, c) for a, b, c in re.findall(r"\\fv\{([^}]+)\}\{([^}]+)\}\{([^}]+)\}", inhoud)]
            regels += [(a, None, c) for a, c in re.findall(r"\\fzv\{([^}]+)\}\{([^}]+)\}", inhoud)]
            for t_, v_, o_ in regels:
                if t_ in aux.labels and o_ in aux.labels and (v_ is None or v_ in aux.labels):
                    herhaal.append((aux.labels[t_][0], aux.labels[v_][0] if v_ else None, aux.labels[o_][0]))
    sluit_tekst(len(tekst))
    delen = [d for d in delen if d.voorbeelden or d.kort or d.kaders or d.lengte > 400]
    return Hoofdstuk(sleutel, nummer, bestand, titel, pagina, p_opdr, p_einde, probleem, start, delen, opdr,
                     koppel, test, herhaal, praktijk, bool(praktijk) and bool(test) and test[0].nummer < praktijk[0].nummer)


_CACHE = {}
AFWIJKINGEN = []  # nummers in het boek die niet kloppen met de telling (bv. een dubbel label): voor de controle


def handboek(sleutel):
    """De hoofdstukken van een handboek, ontleed en genummerd zoals in de PDF van dat pakket."""
    if sleutel not in _CACHE:
        aux = lees_aux(sleutel)
        bank = oefeningenbank.laad(bronmap(sleutel), nummer_van(sleutel))
        _CACHE[sleutel] = [ontleed_hoofdstuk(sleutel, n, b, bank, aux) for n, b in hoofdstukbestanden(sleutel)]
    return _CACHE[sleutel]




# --------------------------------------------------------------------------------------------------------------
# Gegevens: lestijden.yaml
# --------------------------------------------------------------------------------------------------------------
LESTIJDEN_MARKER = "# --- lestijden (geschat"


def laad_cfg():
    cfg = yaml.safe_load(LESTIJDEN.read_text(encoding="utf-8"))
    cfg.setdefault("lestijden", {})
    return cfg


def jaarnaam(graad, jaar):
    return f"{(3 if graad == 2 else 5) + jaar - 1}de jaar"


# --------------------------------------------------------------------------------------------------------------
# Kalender en beschikbare lestijden
# --------------------------------------------------------------------------------------------------------------
@dataclass
class Week:
    semester: int
    soort: str  # les, vakantie, examens
    maand: str = ""
    naam: str = ""


def kalender(cfg):
    weken = []
    for sem in cfg["kalender"]:
        for blok in sem["weken"]:
            if "les" in blok:
                weken += [Week(sem["semester"], "les", blok["maand"]) for _ in range(blok["les"])]
            else:
                soort = "vakantie" if "vakantie" in blok else "examens"
                weken += [Week(sem["semester"], soort, naam=blok[soort]) for _ in range(blok["weken"])]
    return weken


def uren_per_week(u, n):
    """n lesweken met gemiddeld u uur: 6,5 wordt 6, 7, 6, 7, ..."""
    return [math.floor((i + 1) * u + .5) - math.floor(i * u + .5) for i in range(n)]


def beschikbaar(cfg, u):
    """(lestijden in de lesweken, ingepland na de marge)."""
    n = sum(1 for w in kalender(cfg) if w.soort == "les")
    a = sum(uren_per_week(u, n))
    return a, int(a * (1 - cfg["marge"]) // cfg["afronden"] * cfg["afronden"])


def uren_van(cfg, graad, koepel, profiel, rec):
    eigen = (cfg.get("uren", {}).get(graad, {}).get(koepel) or {}).get(profiel)
    if eigen:
        return [float(x) for x in eigen]
    yml = yaml.safe_load((HANDBOEKEN / "koepels.yaml").read_text(encoding="utf-8"))
    g = (yml["graden"][graad]["profielen"][profiel].get(koepel) or {}).get("graaduren")
    if not g:
        raise SystemExit(f"geen uren voor {graad}/{koepel}/{profiel}: zet ze in lestijden.yaml onder uren")
    return [g / 2, g / 2]


def uren_tekst(u):
    return f"{u:g}".replace(".", ",")


# --------------------------------------------------------------------------------------------------------------
# Een richting: welke hoofdstukken in welk jaar
# --------------------------------------------------------------------------------------------------------------
def noot_hoofdstukken(noot):
    """'hoofdstuk 3 en 4' -> {3, 4}; 'hoofdstuk 1-3' -> {1, 2, 3}; ook 'homothetie in hoofdstuk 1, ...'."""
    uit = set()
    for m in re.finditer(r"hoofdstuk(?:ken)?\s+(\d+(?:\s*(?:-|–|,|en)\s*\d+)*)", noot or ""):
        for stuk in re.split(r"\s*(?:,|en)\s*", m.group(1)):
            if re.match(r"\d+\s*[-–]\s*\d+", stuk):
                a, b = map(int, re.split(r"\s*[-–]\s*", stuk))
                uit |= set(range(a, b + 1))
            elif stuk.strip().isdigit():
                uit.add(int(stuk))
    return uit


@dataclass
class Item:
    sleutel: str
    jaar: int
    hoofdstukken: list
    niet: list  # [(nummer, reden, soort)]
    noot: str = ""

    @property
    def cursus(self):
        return cursusnaam(self.sleutel)


@dataclass
class Vermelding:
    soort: str  # keuze, uitbreiding, kernvaardigheden, nieuw, hoofdstuk
    tekst: str
    sleutel: str | None = None
    jaar: int | None = None
    lestijden: int | None = None
    past_na: str | None = None


def jaar_van(sleutel, graad, eigen, cfg, koepel=None, profiel=None, per_hoofdstuk=False):
    """1 of 2. Een handboek voor de hele graad (bv. Wiskunde in de praktijk, A) heeft in `jaar` een jaar per
    hoofdstuk: met per_hoofdstuk dan {hoofdstuk: jaar}, anders het eerste jaar."""
    over = cfg.get("jaar", {}).get(graad, {})
    for k in (f"{koepel}:{eigen}:{profiel}", f"{koepel}:{eigen}", eigen, "*"):
        if cursusnaam(sleutel) in (over.get(k) or {}):
            j = over[k][cursusnaam(sleutel)]
            if isinstance(j, dict):
                per = {int(n): int(x) for n, x in j.items()}
                return per if per_hoofdstuk else min(per.values())
            return int(j)
    j = MV.jaar_voorstel(pakket_van(sleutel), map_van(sleutel))
    if j is None:
        return 2
    return 1 if j in ("3de jaar", "5de jaar") else 2


def volgorde_sleutel(item, graad, eigen, cfg):
    lijst = cfg["volgorde"][graad]
    pos = lijst.index(item.cursus) if item.cursus in lijst else len(lijst)
    return (item.jaar, pos, item.sleutel.split("/")[0] != eigen)


def lestijden_van(cfg, sleutel, nummer):
    t = cfg["lestijden"].get(GRAADMAP[graad_van(sleutel)], {}).get(cursusnaam(sleutel), {})
    t = t.get(sleutel.split("/")[0], {})
    return t.get(nummer)


def plan_items(graad, koepel, rec, cfg):
    """De ingeplande handboeken (Item) en wat er niet in staat (Vermelding), in volgorde."""
    eigen = str(rec["pakket"])
    uitbreiding = {i.get("sleutel") for i in rec["uitbreiding"] if i.get("sleutel")}
    verplicht = [i for i in rec["verplicht"] if i.get("sleutel") and i["sleutel"] not in uitbreiding]
    gezien = {i["sleutel"] for i in verplicht}
    # een keuze die maar een hoofdstuk is (bv. "hoofdstuk 4 (ongelijkheden, K2)"): de rest van het handboek is leerstof
    for i in rec["keuze"]:
        s = i.get("sleutel")
        if s and s.split("/")[0] == eigen and noot_hoofdstukken(i.get("noot")) and s not in gezien:
            verplicht.append({"sleutel": s})
            gezien.add(s)
    items, vermeld = [], []
    for i in verplicht:
        s, noot = i["sleutel"], i.get("noot", "")
        genoemd = noot_hoofdstukken(noot)
        alle = [n for n, _ in hoofdstukbestanden(s)]
        ja, nee = [], []
        if s.split("/")[0] != eigen or MV.is_extra(s):
            # een handboek van een ander pakket, of een uitbreidend handboek dat de koepel vraagt (bv. Getaltheorie,
            # hoofdstuk 1-3, bij GO!): alleen de genoemde hoofdstukken
            ja = sorted(genoemd) if genoemd else alle
            nee = [(n, "gaat verder dan wat de koepel vraagt", "uitbreiding") for n in alle if n not in ja]
        else:
            ns = (cfg.get("niet_standaard") or {}).get(s, {})
            for n in alle:
                e = ns.get(n)
                modus = "noot" if e is None else e.get(koepel, "noot")
                if e is None or modus is True or (modus == "noot" and n in genoemd):
                    ja.append(n)
                else:
                    nee.append((n, e["reden"], e.get("soort", "keuze")))
        j = jaar_van(s, graad, eigen, cfg, koepel, rec["profiel"], per_hoofdstuk=True)
        if isinstance(j, dict):  # een handboek over twee jaren: een item per jaar
            for k, jaar in enumerate(sorted(set(j.values()))):
                items.append(Item(s, jaar, [n for n in ja if j.get(n, 2) == jaar], nee if k == 0 else [], noot))
        else:
            items.append(Item(s, j, ja, nee, noot))
    items.sort(key=lambda it: volgorde_sleutel(it, graad, eigen, cfg))
    for it in items:
        for n, reden, soort in it.niet:
            lt = lestijden_van(cfg, it.sleutel, n)
            voor = max([x for x in it.hoofdstukken if x < n] or [0])
            vermeld.append(Vermelding(soort, f"{it.cursus}, hoofdstuk {n}: {reden}", it.sleutel, it.jaar, lt,
                                      f"hoofdstuk {voor}" if voor else None))
    for soort in ("keuze", "uitbreiding"):
        for i in rec[soort]:
            s = i.get("sleutel")
            if s and noot_hoofdstukken(i.get("noot")) and any(it.sleutel == s for it in items):
                continue  # al vermeld als hoofdstuk
            if not s:
                vermeld.append(Vermelding(soort, i.get("tekst", "")))
                continue
            noot = f" ({i['noot']})" if i.get("noot") else ""
            lt = sum(lestijden_van(cfg, s, n) or 0 for n, _ in hoofdstukbestanden(s)) if cursusmap(s).exists() and \
                (cursusmap(s) / "handboek.tex").exists() and lestijden_van(cfg, s, 1) else None
            vermeld.append(Vermelding(soort, f"{cursusnaam(s)}{noot}", s, jaar_van(s, graad, eigen, cfg, koepel, rec["profiel"]), lt,
                                      past_na(s, graad, items, cfg)))
    for i in rec["extra"]:
        s = i["sleutel"]
        kern = "Kernvaardigheden" in s
        vermeld.append(Vermelding("kernvaardigheden" if kern else "uitbreiding", cursusnaam(s), s,
                                  jaar_van(s, graad, eigen, cfg, koepel, rec["profiel"]), None,
                                  None if kern else past_na(s, graad, items, cfg)))
    for n in rec["nieuw"]:
        vermeld.append(Vermelding("nieuw", n))
    return items, vermeld


def past_na(sleutel, graad, items, cfg):
    """Het laatste ingeplande handboek waarop dit handboek steunt, of het laatste van zijn jaar."""
    eisen = set(cfg.get("steunt_op", {}).get(graad, {}).get(cursusnaam(sleutel), []))
    kandidaten = [it for it in items if it.cursus in eisen]
    if kandidaten:
        return kandidaten[-1].cursus
    return None


# --------------------------------------------------------------------------------------------------------------
# Lestijden schatten (--schat)
# --------------------------------------------------------------------------------------------------------------
def deelgewicht(d):
    """Gewicht van een deel binnen een hoofdstuk, om de delen over de lessen te verdelen: de lengte van de tekst
    (2500 tekens bron is ongeveer een bladzijde) en de voorbeelden en korte oefeningen."""
    return .2 + d.lengte / 2500 + .4 * len(d.voorbeelden) + .2 * len(d.kort)


def gewicht(h):
    """Ruw gewicht van een hoofdstuk (zie de uitleg bovenaan lestijden.yaml)."""
    voorbeelden = sum(len(d.voorbeelden) for d in h.delen)
    return h.theoriepagina / 2 + voorbeelden / 3 + len(h.opdrachten) / 15


def lessen_uit_gewicht(w, f, vast=1):
    """Theorielessen uit het gewicht, plus de vaste lessen (Test jezelf, en de Praktijkopdracht als die er is)."""
    return max(1, round(f * w)) + vast


def toetsen(blokken, cfg):
    """Zet toets_na op de blokken (hoofdstukken in volgorde, per jaar): een toets na een handboek, of na een hoofdstuk
    als er sinds de vorige toets minstens toets_na lestijden waren. Geeft het aantal toetsen."""
    aantal, sinds, gedekt = 0, 0, []
    for i, b in enumerate(blokken):
        sinds += b.lestijden
        gedekt.append(b)
        volgende = blokken[i + 1] if i + 1 < len(blokken) else None
        einde_boek = volgende is None or volgende.cursus != b.cursus or volgende.jaar != b.jaar
        if (einde_boek and sinds >= cfg["toets_minstens"]) or sinds >= cfg["toets_na"] or (volgende is None) or \
                (volgende is not None and volgende.jaar != b.jaar):
            b.toets = gedekt
            aantal += 1
            sinds, gedekt = 0, []
        else:
            b.toets = None
    return aantal


@dataclass
class Blok:
    """Een ingepland hoofdstuk."""
    sleutel: str
    nummer: int
    jaar: int
    lestijden: int
    hoofdstuk: Hoofdstuk = None
    toets: list | None = None  # de blokken waarover de toets na dit hoofdstuk gaat
    eerste_les: int = 0  # index in het jaar
    lessen: list = field(default_factory=list)

    @property
    def cursus(self):
        return cursusnaam(self.sleutel)

    @property
    def vast(self):
        return self.hoofdstuk.vast if self.hoofdstuk else 1


def blokken_van(items, cfg, lestijden=None):
    uit = []
    for it in items:
        hs = {h.nummer: h for h in handboek(it.sleutel)}
        for n in it.hoofdstukken:
            lt = lestijden(it.sleutel, n) if lestijden else lestijden_van(cfg, it.sleutel, n)
            if lt is None:
                raise SystemExit(f"geen lestijden voor {it.sleutel} hoofdstuk {n} in lestijden.yaml: draai --schat")
            uit.append(Blok(it.sleutel, n, it.jaar, int(lt), hs[n]))
    return uit


def referentieprofielen(tabel, cfg):
    """Per pakket de KOV-richting waarop de lestijden geijkt worden: die met de uren van het pakket op de voorkant."""
    uit = {}
    for g in (2, 3):
        for profiel, uren in cfg["uren"][g]["KOV"].items():
            rec = next(r for r in tabel[g]["KOV"].values() if r["profiel"] == profiel)
            p = str(rec["pakket"])
            # het eerste profiel met de kleinste uren en zonder extra handboeken van een ander pakket
            vreemd = any(i.get("sleutel", "").split("/")[0] != p for i in rec["verplicht"] if i.get("sleutel"))
            kandidaat = (vreemd, sum(uren), g, profiel, rec)
            if p not in uit or kandidaat[:2] < uit[p][:2]:
                uit[p] = kandidaat
    return {p: (g, prof, rec) for p, (_, _, g, prof, rec) in uit.items()}


def bestaande_factoren():
    """De factoren van een vorige schatting, uit de commentaarregel in lestijden.yaml."""
    m = re.search(r"^# Factor f per pakket bij de schatting: (.*)$", LESTIJDEN.read_text(encoding="utf-8"), re.M)
    return {p: float(f) for p, f in (x.split() for x in m.group(1).split(", "))} if m else {}


def schat(cfg, alleen_nieuw=False):
    """Schat de lestijden per hoofdstuk voor alle handboeken van alle pakketten, en schrijft ze in lestijden.yaml.
    alleen_nieuw: alleen de pakketten die nog geen lestijden hebben; de rest (ook wat je aanpaste) blijft staan."""
    tabel = koepeltabel()
    ref = referentieprofielen(tabel, cfg)
    bestaand = {(g, c, p) for g, cs in cfg["lestijden"].items() for c, ps in cs.items() for p in ps}
    factor = bestaande_factoren() if alleen_nieuw else {}
    for p, (g, profiel, rec) in sorted(ref.items()):
        if alleen_nieuw and any(x[2] == p for x in bestaand):
            continue
        uren = cfg["uren"][g]["KOV"][profiel]
        totaal = sum(beschikbaar(cfg, u)[1] for u in uren)
        items, _ = plan_items(g, "KOV", rec, cfg)

        def som(f):
            blokken = blokken_van(items, cfg, lambda s, n: (lambda h: lessen_uit_gewicht(gewicht(h), f, h.vast))(
                next(h for h in handboek(s) if h.nummer == n)))
            return sum(b.lestijden for b in blokken) + toetsen(blokken, cfg)
        lo, hi = .05, 10.0
        for _ in range(60):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if som(mid) <= totaal else (lo, mid)
        factor[p] = lo
        print(f"pakket {p}: ijking op KOV {profiel} ({'+'.join(uren_tekst(u) for u in uren)} uur), "
              f"{totaal} lestijden, factor {lo:.3f}, gebruikt {som(lo)}")
    # alle hoofdstukken van alle nodige handboeken, met de factor van hun pakket
    uit = {g: {c: dict(ps) for c, ps in cs.items()} for g, cs in cfg["lestijden"].items()} if alleen_nieuw else {}
    for s in nodige_sleutels(tabel):
        if alleen_nieuw and (GRAADMAP[graad_van(s)], cursusnaam(s), s.split("/")[0]) in bestaand:
            continue
        f = factor[s.split("/")[0]]
        per = {h.nummer: lessen_uit_gewicht(gewicht(h), f, h.vast) for h in handboek(s)}
        uit.setdefault(GRAADMAP[graad_van(s)], {}).setdefault(cursusnaam(s), {})[s.split("/")[0]] = per
    schrijf_lestijden(uit, factor)
    return uit


def schrijf_lestijden(lestijden, factor):
    tekst = LESTIJDEN.read_text(encoding="utf-8")
    kop = tekst[:tekst.index(LESTIJDEN_MARKER)]
    regels = [LESTIJDEN_MARKER + " met --schat; daarna mag je ze aanpassen) " + "-" * 49,
              "# Per graad, cursus (de bron in cursussen/) en pakket: {hoofdstuk: lestijden}, inclusief de les voor Test jezelf.",
              "# Factor f per pakket bij de schatting: " + ", ".join(f"{p} {f:.2f}" for p, f in sorted(factor.items())),
              "lestijden:"]
    for g in sorted(lestijden):
        regels.append(f"  {g}:")
        for c in sorted(lestijden[g]):
            regels.append(f"    {c}:")
            for p in sorted(lestijden[g][c], key=lambda x: (len(x), x)):
                per = lestijden[g][c][p]
                regels.append(f"      \"{p}\": {{{', '.join(f'{n}: {v}' for n, v in sorted(per.items()))}}}"
                              f"   # samen {sum(per.values())}")
    LESTIJDEN.write_text(kop + "\n".join(regels) + "\n", encoding="utf-8")


def nodige_sleutels(tabel=None):
    """Alle handboeken die een studiewijzer gebruikt of vermeldt met lestijden: verplicht en keuze van de doorstroom,
    zonder de bundels kernvaardigheden."""
    tabel = tabel or koepeltabel()
    uit = set()
    for g in (2, 3):
        for k in KOEPELS:
            for rec in tabel[g][k].values():
                if rec["finaliteit"] not in FINALITEITEN:
                    continue
                for i in rec["verplicht"] + rec["keuze"]:
                    s = i.get("sleutel")
                    if s and not s.split("/", 1)[1].startswith("Kernvaardigheden"):
                        uit.add(s)
    return sorted(uit)


def koepeltabel():
    return MV.koepeltabel()


# --------------------------------------------------------------------------------------------------------------
# Opdrachten bij de leerstof: de Opdrachten staan bewust door elkaar, dus koppelt het script elke opdracht aan het
# deel waar ze het best bij past (woorden en wiskundige commando's van het thema en de opgave tegenover die van de
# tekst, de kaders, de voorbeelden en de korte oefeningen van het deel: tf-idf en cosinus).
# --------------------------------------------------------------------------------------------------------------
STOPWOORDEN = set("""de het een van en in op met voor dat die is zijn je jij als niet aan bij door of om te uit naar ook dan
wat hoe welke maar nog er zo wordt worden kan kun moet hebben heeft deze dit geef bereken toon leg waarom wanneer telkens
elk elke twee drie waar we wij ze zij hij zijn haar hun over tot na onder tussen meer minder dus nu al alle wel
zoals uw uitleg stappen figuren label ref text textit textbf mathrm dfrac frac tfrac left right quad qquad
begin end item reeks enumerate tabular hline cdot displaystyle mbox hspace vspace newline par noindent small footnotesize
bigl bigr big bigg biggl biggr tikz draw node fill thick color domain samples plot coordinate scale grafiek metgrafiek
antwoord opgave uitwerking oefening voorbeeld""".split())


def woorden(tekst):
    tekst = tekst.lower()
    uit = re.findall(r"\\([a-z]{2,})", tekst)  # commando's: \sin, \lim, \binom, \vec ...
    tekst = re.sub(r"\\[a-z]+", " ", tekst)
    uit += re.findall(r"[a-zà-ÿ]{3,}", tekst)
    return [w for w in uit if w not in STOPWOORDEN]


def koppel_opdrachten(h):
    """{oefeningnummer: index van het deel} voor de Opdrachten van een hoofdstuk."""
    if not h.delen:
        return {}
    docs = []
    for d in h.delen:
        w = woorden(d.tekst) + woorden(" ".join([d.titel, d.sectietitel] * 3 + d.kaders * 3))
        w += [x for o in d.kort for x in woorden(o.tekst)] * 2
        docs.append(Counter(w))
    vragen = [Counter(woorden(o.tekst) + woorden(o.thema) * 3) for o in h.opdrachten]
    n = len(docs) + len(vragen)
    df = Counter(w for doc in docs + vragen for w in doc)
    idf = {w: math.log((1 + n) / (1 + c)) + 1 for w, c in df.items()}

    def vec(c):
        v = {w: (1 + math.log(f)) * idf[w] for w, f in c.items()}
        norm = math.sqrt(sum(x * x for x in v.values())) or 1
        return {w: x / norm for w, x in v.items()}
    dv = [vec(d) for d in docs]
    uit = {}
    for o, q in zip(h.opdrachten, vragen):
        qv = vec(q)
        # een lichte voorkeur voor latere delen: een opdracht die twee delen nodig heeft, komt na het tweede
        scores = [sum(x * d.get(w, 0) for w, x in qv.items()) * (1 + .15 * i / max(1, len(dv) - 1))
                  for i, d in enumerate(dv)]
        uit[o.nummer] = max(range(len(scores)), key=lambda i: (scores[i], i)) if max(scores) > 0 else len(docs) - 1
    return uit


# --------------------------------------------------------------------------------------------------------------
# Lessen van een hoofdstuk
# --------------------------------------------------------------------------------------------------------------
@dataclass
class Les:
    soort: str  # theorie, oefen, test, toets
    delen: list = field(default_factory=list)
    start: list = field(default_factory=list)
    probleem: bool = False
    kern: list = field(default_factory=list)  # opdrachten voor iedereen
    extra: list = field(default_factory=list)  # opdrachten om verder te oefenen
    toets: list | None = None
    week: str = ""


def verdeel(gewichten, k):
    """Verdeelt de gewichten in k aaneensluitende groepen met een zo klein mogelijk maximum (lineaire partitie)."""
    n = len(gewichten)
    pre = [0]
    for w in gewichten:
        pre.append(pre[-1] + w)
    INF = float("inf")
    best = [[INF] * (k + 1) for _ in range(n + 1)]
    keuze = [[0] * (k + 1) for _ in range(n + 1)]
    best[0][0] = 0
    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            for m in range(j - 1, i):
                kost = max(best[m][j - 1], pre[i] - pre[m])
                if kost < best[i][j] - 1e-9:
                    best[i][j], keuze[i][j] = kost, m
    grenzen, i = [], n
    for j in range(k, 0, -1):
        m = keuze[i][j]
        grenzen.append((m, i))
        i = m
    return [list(range(a, b)) for a, b in reversed(grenzen)]


def maak_lessen(h, lestijden):
    """De lessen van een hoofdstuk: theorielessen (eventueel oefenlessen), de Praktijkopdracht als die er is, dan
    Test jezelf."""
    theorie = max(1, lestijden - h.vast)
    delen = h.delen or []
    k = min(theorie, max(1, len(delen)))
    groepen_ = verdeel([deelgewicht(d) for d in delen], k) if delen else [[]]
    extra = theorie - len(groepen_)
    # oefenlessen na de zwaarste groepen
    zwaar = sorted(range(len(groepen_)), key=lambda i: -sum(deelgewicht(delen[j]) for j in groepen_[i]))
    na = Counter(zwaar[i % len(zwaar)] for i in range(extra))
    koppeling = koppel_opdrachten(h)
    per_deel = defaultdict(list)
    for o in h.opdrachten:
        per_deel[koppeling.get(o.nummer, len(delen) - 1)].append(o)
    lessen = []
    for gi, g in enumerate(groepen_):
        les = Les("theorie", [delen[j] for j in g])
        if gi == 0:
            les.start, les.probleem = h.start, h.probleem
        opdr = sorted((o for j in g for o in per_deel[j]), key=lambda o: o.nummer)
        n1 = [o for o in opdr if (o.niveau or 1) == 1]
        n2 = [o for o in opdr if o.niveau == 2]
        n3 = [o for o in opdr if (o.niveau or 0) >= 3]
        les.kern = n1[:3] + n2[:1]
        les.extra = n1[3:] + n2[1:] + n3
        lessen.append(les)
        # een oefenles neemt de extra opdrachten over: die worden de kern, de uitdagende blijven extra
        stukken = [les.extra[i::na[gi]] for i in range(na[gi])] if na[gi] else []
        if stukken:
            les.extra = []
        for stuk in stukken:
            oef = Les("oefen", [delen[j] for j in g])
            oef.kern = [o for o in stuk if (o.niveau or 1) < 3]
            oef.extra = [o for o in stuk if (o.niveau or 1) >= 3]
            lessen.append(oef)
    slot = [Les("praktijk"), Les("test")] if h.praktijk else [Les("test")]
    lessen += slot[::-1] if h.praktijk_na_test else slot
    return lessen


# --------------------------------------------------------------------------------------------------------------
# De planning van een richting: per jaar de hoofdstukken, de toetsen en de weken
# --------------------------------------------------------------------------------------------------------------
@dataclass
class Jaarplan:
    jaar: int
    uren: float
    lesweken: int
    beschikbaar: int  # lestijden in de lesweken
    ingepland: int  # na de marge
    blokken: list
    verkort: float | None = None  # factor als de hoofdstukken korter moesten
    slots: list = field(default_factory=list)  # per semester: [(lesweek, blok of "toets" of None)]

    @property
    def gebruikt(self):
        return sum(len(b.lessen) for b in self.blokken)


@dataclass
class Plan:
    graad: int
    koepel: str
    profielen: list
    richtingen: list
    rec: dict
    uren: list
    items: list
    vermeld: list
    jaren: list

    @property
    def pakket(self):
        return str(self.rec["pakket"])


def zet_lessen(blokken, cfg):
    for b in blokken:
        b.lessen = maak_lessen(b.hoofdstuk, b.lestijden)
        if b.toets:
            b.lessen.append(Les("toets", toets=b.toets))


def maak_jaarplan(j, u, blokken, cfg):
    weken = kalender(cfg)
    n = sum(1 for w in weken if w.soort == "les")
    a, p = beschikbaar(cfg, u)
    jp = Jaarplan(j, u, n, a, p, blokken)
    oorspronkelijk = [b.lestijden for b in blokken]
    som = lambda: sum(b.lestijden for b in blokken) + toetsen(blokken, cfg)
    if som() > p:  # te weinig uren voor deze richting: minder theorielessen per hoofdstuk, naar verhouding
        lo, hi = 0.0, 1.0
        for _ in range(40):
            mid = (lo + hi) / 2
            for b, o in zip(blokken, oorspronkelijk):
                b.lestijden = b.vast + max(1, round((o - b.vast) * mid))
            lo, hi = (mid, hi) if som() <= p else (lo, mid)
        for b, o in zip(blokken, oorspronkelijk):
            b.lestijden = b.vast + max(1, round((o - b.vast) * lo))
        # wat de afronding liet liggen, gaat terug naar de hoofdstukken die het meest verloren
        while True:
            verlies = sorted(((o - b.vast) * lo - (b.lestijden - b.vast), i)
                             for i, (b, o) in enumerate(zip(blokken, oorspronkelijk)) if b.lestijden < o)
            if not verlies:
                break
            b = blokken[verlies[-1][1]]
            b.lestijden += 1
            if som() > p:
                b.lestijden -= 1
                break
        # de factor zoals hij uitvalt: theorielessen na en voor het inkorten
        jp.verkort = sum(b.lestijden - b.vast for b in blokken) / sum(o - b.vast for b, o in zip(blokken, oorspronkelijk))
    toetsen(blokken, cfg)
    zet_lessen(blokken, cfg)
    plan_weken(jp, u, cfg)
    return jp


def plan_weken(jp, u, cfg):
    """Zet de lessen in de lesweken: per semester vooraan, de rest van het semester is marge (voor de examens)."""
    weken = kalender(cfg)
    lesweken = [w for w in weken if w.soort == "les"]
    per_week = uren_per_week(u, len(lesweken))
    sem_slots = {1: [], 2: []}
    for i, (w, n) in enumerate(zip(lesweken, per_week)):
        sem_slots[w.semester] += [i] * n
    lessen = [(b, les) for b in jp.blokken for les in b.lessen]
    c1, c = len(sem_slots[1]), len(sem_slots[1]) + len(sem_slots[2])
    # het eerste semester stopt liefst na een toets (dan valt er geen hoofdstuk in twee door de examens), en anders
    # na een hoofdstuk, zo dicht mogelijk bij het evenredige deel
    doel = len(lessen) * c1 / c
    grenzen = [(abs(k - doel) + (0 if lessen[k - 1][1].soort == "toets" else 2), k) for k in range(1, len(lessen) + 1)
               if k <= c1 and len(lessen) - k <= c - c1 and (k == len(lessen) or lessen[k][0] is not lessen[k - 1][0])]
    t1 = min(grenzen)[1] if grenzen else min(c1, round(doel))
    jp.slots = []
    for sem, deel in ((1, lessen[:t1]), (2, lessen[t1:])):
        slots = sem_slots[sem]
        for k, week in enumerate(slots):
            if k < len(deel):
                b, les = deel[k]
                les.week = week + 1
                jp.slots.append((sem, week, b, les))
            else:
                jp.slots.append((sem, week, None, None))
        if len(deel) > len(slots):
            raise SystemExit(f"jaar {jp.jaar}: meer lessen dan lesuren in semester {sem}")


def maak_plan(graad, koepel, profiel, rec, richtingen, cfg):
    uren = uren_van(cfg, graad, koepel, profiel, rec)
    items, vermeld = plan_items(graad, koepel, rec, cfg)
    blokken = blokken_van(items, cfg)
    jaren = [maak_jaarplan(j, uren[j - 1], [b for b in blokken if b.jaar == j], cfg) for j in (1, 2)]
    return Plan(graad, koepel, [profiel], richtingen, rec, uren, items, vermeld, jaren)


def alle_plannen(cfg, tabel=None, alleen=None):
    """Een plan per profiel (alle richtingen van het profiel delen het). Profielen met dezelfde inhoud worden
    samengevoegd: dezelfde PDF voor al hun richtingen."""
    tabel = tabel or koepeltabel()
    plannen = []
    for g in (2, 3):
        for k in KOEPELS:
            profielen = {}
            for richting, rec in tabel[g][k].items():
                if rec["finaliteit"] not in FINALITEITEN:
                    continue
                profielen.setdefault(rec["profiel"], (rec, []))[1].append(richting)
            for profiel, (rec, richtingen) in profielen.items():
                if alleen and not any(alleen == f"{g}/{k}/{r}" for r in richtingen) and alleen != f"{g}/{k}/{profiel}":
                    continue
                plannen.append(maak_plan(g, k, profiel, rec, richtingen, cfg))
    # samenvoegen wat dezelfde inhoud heeft
    uit = {}
    for p in plannen:
        sleutel = (p.graad, p.koepel, inhoudscode(p))
        if sleutel in uit:
            uit[sleutel].profielen += p.profielen
            uit[sleutel].richtingen += p.richtingen
        else:
            uit[sleutel] = p
    return list(uit.values())


def inhoudscode(p):
    regels = [repr(p.uren)]
    for jp in p.jaren:
        regels += [f"{b.sleutel}#{b.nummer}#{b.lestijden}#{bool(b.toets)}" for b in jp.blokken]
    regels += [f"{v.soort}#{v.tekst}#{v.lestijden}" for v in p.vermeld]
    return "\n".join(regels)


# --------------------------------------------------------------------------------------------------------------
# LaTeX
# --------------------------------------------------------------------------------------------------------------
def tex(s):
    """Gewone tekst veilig voor LaTeX (titels uit het boek zijn al LaTeX en gaan er rechtstreeks in)."""
    s = str(s)
    for a, b in (("\\", r"\textbackslash{}"), ("&", r"\&"), ("%", r"\%"), ("_", r"\_"), ("#", r"\#"), ("$", r"\$")):
        s = s.replace(a, b)
    if s.count("(") > s.count(")"):
        s += ")"
    return s


def reeks(nummers):
    """[3, 4, 5, 8] -> '3-5, 8'."""
    nummers = sorted(set(nummers))
    stukken, i = [], 0
    while i < len(nummers):
        j = i
        while j + 1 < len(nummers) and nummers[j + 1] == nummers[j] + 1:
            j += 1
        stukken.append(str(nummers[i]) if j == i else f"{nummers[i]}--{nummers[j]}" if j > i + 1
                       else f"{nummers[i]}, {nummers[j]}")
        i = j + 1
    return ", ".join(stukken)


def kleuren():
    opmaak = (OPMAAK / "opmaak.tex").read_text(encoding="utf-8")
    regels = re.findall(r"\\definecolor\{(?:\w+-donker|\w+-fel|inkt|grijs|lijngrijs)\}\{HTML\}\{[0-9A-F]{6}\}", opmaak)
    return "\n".join(regels)


def hkleur(b):
    """De kleur van het hoofdstuk van blok b, zoals in zijn handboek (willekeurig per handboek, Opmaak/kleuren.py)."""
    return KL.volgorde(cursusmap(b.sleutel))[b.nummer - 1]


def accentkleuren(graad):
    if graad == 2:
        return MV.KLEUR_2
    opmaak = (OPMAAK / "opmaak.tex").read_text(encoding="utf-8")
    m = re.search(r"\\providecommand\{\\omslagaccent\}\{(\w+)\}\\providecommand\{\\omslagfel\}\{(\w+)\}", opmaak)
    return m.group(1), m.group(2)


VOORAF = r"""\documentclass[10pt,a4paper]{article}
\usepackage[a4paper,left=1.5cm,right=1.5cm,top=1.5cm,bottom=1.6cm,footskip=7mm]{geometry}
\usepackage[dutch]{babel}
\usepackage{amsmath}
\usepackage[T1]{fontenc}
\usepackage[default]{sourcesanspro}
\usepackage{newtxsf}
\renewcommand{\familydefault}{\sfdefault}
\usepackage{icomma}
\usepackage{ragged2e}
\usepackage{xcolor}
\usepackage{tikz}
\usepackage{array,longtable,booktabs}
\usepackage{pdflscape}
\usepackage{fancyhdr}
\usepackage{needspace}
\usepackage{graphicx}
\usepackage[hidelinks]{hyperref}
@@KLEUREN@@
\definecolor{accent}{HTML}{@@ACCENT@@}\definecolor{fel}{HTML}{@@FEL@@}
\providecommand{\e}{\mathrm{e}}
\setlength{\parindent}{0pt}\setlength{\parskip}{4pt}
\linespread{1.08}
\pagestyle{fancy}\fancyhf{}\renewcommand{\headrulewidth}{0pt}
\fancyfoot[L]{\sffamily\footnotesize\color{grijs}Axiomath \textperiodcentered\ Studiewijzer wiskunde \textperiodcentered\ @@VOET@@}
\fancyfoot[R]{\sffamily\footnotesize\color{grijs}\thepage}
\newcommand{\niv}[1]{\tikz[baseline=0pt,x=1mm,y=1mm]{\foreach \b/\h in {1/1.3,2/2.1,3/2.9}{%
  \ifnum\b>#1\relax\def\balk{black!20}\else\def\balk{inkt}\fi\fill[\balk] ({(\b-1)*1.05},0) rectangle ++(.75,\h);}}}
\newcommand{\pil}[2]{\tikz[baseline=(c.base)]\node[fill=#1,rounded corners=1.5pt,text=white,inner xsep=1.2mm,inner ysep=.5mm,font=\sffamily\bfseries\footnotesize](c){#2};}
\newcommand{\grijs}[1]{{\color{grijs}#1}}
\newcommand{\kop}[1]{{\bfseries\color{accent}#1}}
\renewcommand{\arraystretch}{1.25}
\begin{document}
\RaggedRight
"""


def hoofdstukkop(b, plan, jp):
    h = b.hoofdstuk
    weken = [les.week for les in b.lessen if les.week]
    pag = f"boek p.~{h.pagina}--{h.pagina_einde - 1}"
    if h.pagina_opdrachten:
        pag += f", Opdrachten vanaf p.~{h.pagina_opdrachten}"
    boek = cursusnaam(b.sleutel)
    if b.sleutel.split("/")[0] != plan.pakket:
        boek += f" (handboek {MV.pakket_naam(pakket_van(b.sleutel))})"
    n, k = b.nummer, hkleur(b)
    return rf"""\clearpage
\phantomsection\addcontentsline{{toc}}{{subsection}}{{{tex(boek)} {n}: {h.titel}}}
\noindent\begin{{tikzpicture}}
\fill[{k}-donker] (0,0) rectangle (\linewidth,1.45);
\node[anchor=west,text={k}-fel,font=\bfseries\fontsize{{30}}{{30}}\selectfont] at (.35,.72) {{{n}}};
\node[anchor=south west,text=white,font=\small] at (1.5,.78) {{{tex(boek)} \textperiodcentered\ {jaarnaam(plan.graad, jp.jaar)}}};
\node[anchor=north west,text=white,font=\bfseries\Large,text width=15cm,align=left] at (1.5,.74) {{{h.titel}}};
\end{{tikzpicture}}\par
\vspace{{1mm}}{{\small\kop{{{len(b.lessen)} lestijden}}\quad week {weektekst(weken)}\quad \grijs{{{pag}}}}}\par
"""


def deeltekst(d):
    nr = d.nummer or ""
    titel = d.titel or d.sectietitel
    regel = rf"\textbf{{{nr}}} {titel} \grijs{{p.~{d.pagina}}}" if nr else rf"{titel} \grijs{{p.~{d.pagina}}}"
    sub = []
    namen = [k for k in d.kaders if k]
    if namen:
        sub.append("kader: " + "; ".join(r"\emph{" + k + "}" for k in namen))
    elif d.kaders:
        sub.append("theoriekader")
    if d.werkwijzen:
        sub.append("werkwijze")
    gewone = [v.nummer for v in d.voorbeelden if not v.terug]
    if gewone:
        sub.append(("voorbeeld " if len(gewone) == 1 else "voorbeelden ") + reeks(gewone))
    terug = [v.nummer for v in d.voorbeelden if v.terug]
    if terug:
        sub.append(f"voorbeeld {reeks(terug)}: terug naar het probleem")
    return regel + (r"\newline{\footnotesize " + ", ".join(sub) + "}" if sub else "")


def opdrachtentekst(kern, extra):
    if not kern and not extra:
        return ""
    per = defaultdict(list)
    for o in kern:
        per[o.niveau or 1].append((o.nummer, True))
    for o in extra:
        per[o.niveau or 1].append((o.nummer, False))
    stukken = []
    for niv in sorted(per):
        nrs = sorted(per[niv])
        tekst = ", ".join(rf"\textbf{{{n}}}" if k else str(n) for n, k in nrs)
        stukken.append(rf"\niv{{{niv}}}\,{tekst}")
    return r"Opdrachten: " + r" \enspace ".join(stukken)


def lesrij(i, les, b, plan):
    h = b.hoofdstuk
    links = rf"\textbf{{Les {i}}}" + (rf"\newline{{\footnotesize\grijs{{week {les.week}}}}}" if les.week else "")  # per boek: geen weken
    leerstof, oefenen = [], []
    if les.soort == "theorie":
        if les.probleem:
            leerstof.append(r"\emph{Probleem} \grijs{p.~" + str(h.pagina) + "}")
        if les.start:
            oefenen.append("Start: " + reeks([o.nummer for o in les.start]))
        leerstof += [deeltekst(d) for d in les.delen]
        kort = [o.nummer for d in les.delen for o in d.kort]
        if kort:
            oefenen.append(("Korte oefening " if len(kort) == 1 else "Korte oefeningen ") + reeks(kort))
    elif les.soort == "oefen":
        nrs = [d.nummer for d in les.delen if d.nummer]
        leerstof.append(r"\emph{Oefenles} bij " + (reeks_tekst(nrs) if nrs else "de vorige les")
                        + r": geen nieuwe leerstof, vragen en verbeteren")
    elif les.soort == "test":
        if h.test:
            pag = h.test[0].pagina
            leerstof.append(rf"\emph{{Test jezelf}} \grijs{{p.~{pag}}}: oefening {reeks([o.nummer for o in h.test])}, "
                            r"zonder boek of notities")
        if h.herhaal:
            schema = "; ".join(rf"{t}\,$\to$\," + (f"vb~{v} + " if v else "") + f"oef.~{o}" for t, v, o in h.herhaal)
            leerstof.append(r"{\footnotesize Fout? Herhaal: " + schema + "}")
        if h.koppel:
            oefenen.append("Koppel (wie klaar is): " + reeks([o.nummer for o in h.koppel]))
    elif les.soort == "praktijk":
        pag = h.praktijk[0].pagina
        leerstof.append(rf"\emph{{Praktijkopdracht}} \grijs{{p.~{pag}}}: oefening {reeks([o.nummer for o in h.praktijk])}, "
                        r"in groepjes")
    elif les.soort == "toets":
        over = defaultdict(list)
        for x in les.toets:
            over[x.cursus].append(x.nummer)
        leerstof.append(r"\emph{Toets} over " + "; ".join(
            f"{tex(c)}, hoofdstuk {reeks(n)}" if len(n) > 1 else f"{tex(c)}, hoofdstuk {n[0]}" for c, n in over.items()))
    o = opdrachtentekst(les.kern, les.extra)
    if o:
        oefenen.append(o)
    return f"{links} & {r'\par '.join(leerstof)} & {r'\par '.join(oefenen)}" + r" \\ \midrule" + "\n"


def weektekst(weken):
    return str(min(weken)) if min(weken) == max(weken) else f"{min(weken)}--{max(weken)}"


def reeks_tekst(nrs):
    return ", ".join(dict.fromkeys(nrs))


def studiewijzer(b, plan, jp):
    regels = [hoofdstukkop(b, plan, jp)]
    regels.append(r"""{\small
\begin{longtable}{@{}>{\RaggedRight}p{1.5cm}>{\RaggedRight}p{9.1cm}>{\RaggedRight\arraybackslash}p{6.5cm}@{}}
\toprule \kop{Les} & \kop{Leerstof in het boek} & \kop{Oefenen} \\ \midrule \endhead
""")
    for i, les in enumerate(b.lessen, 1):
        regels.append(lesrij(i, les, b, plan))
    regels.append(r"\end{longtable}}" + "\n")
    return "".join(regels)


def koepel_uren_tekst(plan):
    u = plan.uren
    tekst = f"{uren_tekst(u[0])} uur per week" if u[0] == u[1] else \
        f"{uren_tekst(u[0])} uur per week in het {jaarnaam(plan.graad, 1)}, {uren_tekst(u[1])} in het {jaarnaam(plan.graad, 2)}"
    return tekst


def kalender_tikz(plan, cfg):
    """De vier semesters als vier rijen weken; elk hoofdstuk een blok in zijn kleur."""
    weken = kalender(cfg)
    lesnr = {}
    teller = 0
    for i, w in enumerate(weken):
        if w.soort == "les":
            lesnr[i] = teller
            teller += 1
    per_sem = {s: [i for i, w in enumerate(weken) if w.semester == s] for s in (1, 2)}
    kolommen = max(len(v) for v in per_sem.values())
    links, breedte = 2.3, 24.4
    kb = breedte / kolommen
    uit = [r"\begin{tikzpicture}[x=1cm,y=1cm,font=\sffamily]"]
    y = 0
    for jp in plan.jaren:
        u = jp.uren
        per_week = uren_per_week(u, len(lesnr))
        for sem in (1, 2):
            y0 = y
            uit.append(rf"\node[anchor=north west,font=\bfseries\small,text=accent] at (0,{y0 - .35:.2f}) "
                       rf"{{{jaarnaam(plan.graad, jp.jaar)}}};")
            uit.append(rf"\node[anchor=north west,font=\footnotesize,text=grijs] at (0,{y0 - .8:.2f}) {{semester {sem}}};")
            kol = {wi: links + k * kb for k, wi in enumerate(per_sem[sem])}
            # vakanties en examens
            k = 0
            idx = per_sem[sem]
            while k < len(idx):
                w = weken[idx[k]]
                if w.soort == "les":
                    k += 1
                    continue
                e = k
                while e + 1 < len(idx) and weken[idx[e + 1]].soort == w.soort and weken[idx[e + 1]].naam == w.naam:
                    e += 1
                x0, x1 = kol[idx[k]], kol[idx[e]] + kb
                kleur = "black!12" if w.soort == "vakantie" else "accent!14"
                uit.append(rf"\fill[{kleur}] ({x0 + .02:.3f},{y0 - .4:.2f}) rectangle ({x1 - .02:.3f},{y0 - 1.75:.2f});")
                uit.append(rf"\node[font=\scriptsize,text=grijs,align=center] at ({(x0 + x1) / 2:.3f},{y0 - 1.07:.2f}) "
                           rf"{{{w.naam}}};")
                k = e + 1
            # maanden en lesweken
            vorige = None
            for wi in idx:
                w = weken[wi]
                if w.soort == "les":
                    if w.maand != vorige:
                        uit.append(rf"\node[anchor=south west,font=\scriptsize,text=grijs,inner sep=0] at "
                                   rf"({kol[wi]:.3f},{y0 - .3:.2f}) {{{w.maand}}};")
                        vorige = w.maand
                    uit.append(rf"\node[font=\tiny,text=lijngrijs] at ({kol[wi] + kb / 2:.3f},{y0 - 1.92:.2f}) "
                               rf"{{{lesnr[wi] + 1}}};")
            # de lessen: per slot een strookje
            slots = [s for s in jp.slots if s[0] == sem]
            pos = []  # (x0, x1, blok, les)
            plaats = defaultdict(int)
            for _, week, b, les in slots:
                wi = next(i for i, n in lesnr.items() if n == week)
                n = per_week[week]
                x0 = kol[wi] + plaats[week] * kb / n
                plaats[week] += 1
                pos.append((x0, x0 + kb / n, b, les, wi))
            # aaneengesloten stukken: per hoofdstuk (nummer) en per handboek (naam)
            def stukken(sleutelf):
                runs = []
                for x0, x1, b, les, wi in pos:
                    s = sleutelf(b, les)
                    if runs and runs[-1][2] == s and abs(runs[-1][1] - x0) < 1e-6:
                        runs[-1][1] = x1
                    else:
                        runs.append([x0, x1, s, b, les])
                return runs
            for x0, x1, s, b, les in stukken(lambda b, les: (id(b), les.soort == "toets") if b else None):
                kleur = "black!6" if b is None else "inkt" if les.soort == "toets" else f"{hkleur(b)}-donker"
                uit.append(rf"\fill[{kleur}] ({x0:.3f},{y0 - .95:.2f}) rectangle ({x1:.3f},{y0 - 1.75:.2f});")
                if b is None:
                    if x1 - x0 > .9:
                        uit.append(rf"\node[font=\scriptsize,text=grijs] at ({(x0 + x1) / 2:.3f},{y0 - 1.35:.2f}) "
                                   r"{marge};")
                    continue
                uit.append(rf"\draw[white,line width=.6pt] ({x0:.3f},{y0 - .95:.2f}) -- ({x0:.3f},{y0 - 1.75:.2f});")
                label = "T" if les.soort == "toets" else str(b.nummer)
                if x1 - x0 > .2:
                    kleur = "white" if les.soort == "toets" else f"{hkleur(b)}-fel"
                    uit.append(rf"\node[font=\bfseries\footnotesize,text={kleur}] at ({(x0 + x1) / 2:.3f},"
                               rf"{y0 - 1.35:.2f}) {{{label}}};")
            boeken = stukken(lambda b, les: b.sleutel if b else None)
            for k, (x0, x1, s, b, les) in enumerate(boeken):
                if b is None:
                    continue
                tint = "accent!16" if k % 2 == 0 else "accent!30"
                uit.append(rf"\fill[{tint}] ({x0 + .01:.3f},{y0 - .42:.2f}) rectangle ({x1 - .01:.3f},{y0 - .9:.2f});")
                naam = cursusnaam(b.sleutel)
                breedte_ = x1 - x0
                tekst = naam if len(naam) * .125 < breedte_ else afkorting(naam) if len(afkorting(naam)) * .14 < breedte_ else ""
                if tekst:
                    uit.append(rf"\node[font=\bfseries\scriptsize,text=inkt,inner sep=0] at ({(x0 + x1) / 2:.3f},"
                               rf"{y0 - .66:.2f}) {{{tex(tekst)}}};")
            y -= 2.45
    uit.append(r"\end{tikzpicture}")
    return "\n".join(uit)


def afkorting(naam):
    woorden_ = [w for w in naam.split() if w not in ("en", "de", "van")]
    if len(woorden_) == 1:
        return naam[:4] + "."
    return "".join(w[0].upper() for w in woorden_)


def titel_van(plan):
    """(titel, lijst met richtingen of ""): de korte naam van het profiel als er veel richtingen zijn."""
    namen = sorted(plan.richtingen)
    if len(namen) <= 3:
        return ", ".join(namen), ""
    if len(plan.profielen) == 1 and plan.rec.get("label"):
        label = plan.rec["label"]
        return label[:1].upper() + label[1:], ", ".join(namen)
    # samengevoegde profielen: geen label dat voor allemaal klopt
    return f"{', '.join(namen[:2])} en {len(namen) - 2} andere richtingen", ", ".join(namen)


def titelband(plan, breedte=26.7):
    """De band bovenaan het graadoverzicht: koepel, graad, uren en de richtingen."""
    titel, onder = titel_van(plan)
    logo = HOOFD / "Ontwerp" / "logo" / "axiomath-logo-wit.pdf"
    logo = os.path.relpath(logo, BOUWMAP).replace(os.sep, "/")
    return rf"""\noindent\begin{{tikzpicture}}
\node[fill=accent,anchor=north west,inner xsep=4mm,inner ysep=3mm,text width={breedte - .9:.1f}cm,align=left,text=white]
  at (0,0) {{{{\color{{fel}}\bfseries\small STUDIEWIJZER WISKUNDE \textperiodcentered\ {plan.graad}DE GRAAD {FINALITEITNAAM[plan.rec["finaliteit"]]}
  \textperiodcentered\ {KOEPELNAAM[plan.koepel].upper()}}}\hfill{{\small {tex(koepel_uren_tekst(plan))}}}\par\vspace{{1mm}}
  {{\bfseries\Large {tex(titel)}}}\par{"" if not onder else rf"\vspace{{1mm}}{{\small {tex(onder)}}}\par"}}};
\node[anchor=south east,inner sep=0] at ({breedte - .35:.2f},-.75) {{}};
\end{{tikzpicture}}\par"""


def overzicht(plan, cfg):
    graad = plan.graad
    richtingen = ", ".join(sorted(plan.richtingen))
    jaren = []
    for jp in plan.jaren:
        u = jp.uren
        jaren.append(rf"{jaarnaam(graad, jp.jaar)}: {uren_tekst(u)} uur $\times$ {jp.lesweken} lesweken = "
                     rf"{jp.beschikbaar} lestijden, min {round(cfg['marge'] * 100)}\,\% marge: \textbf{{{jp.ingepland}}} "
                     rf"ingepland, {jp.gebruikt} gebruikt")
    kop = rf"""\begin{{landscape}}
\thispagestyle{{empty}}
{titelband(plan)}
\vspace{{3mm}}
{{\small Graadoverzicht: de hoofdstukken van de twee jaren in een gewoon schooljaar (week = lesweek 1-30). Kleur en
cijfer: het hoofdstuk zoals in het handboek; \textbf{{T}}: toets; \grijs{{marge}}: tijd voor herhaling,
herhalingstoetsen en lessen die wegvallen.}}\par\vspace{{2mm}}
{kalender_tikz(plan, cfg)}\par
\vspace{{2mm}}{{\footnotesize {r' \enspace\textperiodcentered\enspace '.join(jaren)}.}}
\end{{landscape}}
"""
    return kop + volgorde_pagina(plan, cfg)


def volgorde_pagina(plan, cfg):
    graad = plan.graad
    regels = [r"\clearpage\section*{\color{accent}Volgorde en lestijden}" + "\n",
              r"{\small De volgorde is een voorstel: eerst wat andere leerstof nodig heeft. Per hoofdstuk de lestijden "
              r"met de les voor \emph{Test jezelf}; een toets volgt na elk handboek, of na een hoofdstuk als er sinds de "
              r"vorige toets " + str(cfg["toets_na"]) + r" lestijden waren. Na dit overzicht volgt per hoofdstuk de "
              r"studiewijzer, les per les.}\par" + "\n"]
    for jp in plan.jaren:
        regels.append(rf"\subsection*{{\color{{accent}}{jaarnaam(graad, jp.jaar)}}}" + "\n")
        if jp.verkort is not None:
            regels.append(rf"{{\small\grijs{{Met {uren_tekst(jp.uren)} uur per week zijn de hoofdstukken korter "
                          rf"dan in lestijden.yaml (theorielessen $\times$ {jp.verkort:.2f}).}}}}\par" + "\n")
        regels.append(r"""{\small\begin{longtable}{@{}p{5.4cm}p{7.7cm}>{\raggedleft}p{1.9cm}>{\raggedleft\arraybackslash}p{1.5cm}@{}}
\toprule \kop{Handboek} & \kop{Hoofdstuk} & \kop{Lestijden} & \kop{Weken} \\ \midrule
""")
        vorige = None
        for b in jp.blokken:
            weken = [les.week for les in b.lessen]
            boek = cursusnaam(b.sleutel) if b.sleutel != vorige else ""
            if boek and b.sleutel.split("/")[0] != plan.pakket:
                boek += f" ({MV.pakket_naam(pakket_van(b.sleutel))})"
            vorige = b.sleutel
            toets = r" + toets" if b.toets else ""
            regels.append(rf"{tex(boek)} & \pil{{{hkleur(b)}-donker}}{{{b.nummer}}}\ {b.hoofdstuk.titel} & "
                          rf"{b.lestijden}{toets} & {weektekst(weken)} \\" + "\n")
        regels.append(rf"\midrule & \textbf{{Samen}} & \textbf{{{jp.gebruikt}}} & van {jp.ingepland} \\ \bottomrule"
                      + "\n" + r"\end{longtable}}" + "\n")
    # wat niet ingepland is
    if plan.vermeld:
        regels.append(r"\subsection*{\color{accent}Niet ingepland}" + "\n" + r"{\small\begin{itemize}\setlength{\itemsep}{1pt}" + "\n")
        soortnaam = {"keuze": "Keuze", "uitbreiding": "Uitbreiding", "hoofdstuk": "Niet voor deze richting",
                     "kernvaardigheden": "Kernvaardigheden", "nieuw": "Nog te maken"}
        for v in sorted(plan.vermeld, key=lambda v: ["keuze", "uitbreiding", "kernvaardigheden", "nieuw"].index(v.soort)):
            extra = []
            if v.lestijden:
                extra.append(f"ongeveer {v.lestijden} lestijden")
            if v.soort == "kernvaardigheden":
                extra.append(f"drill en herhaling doorheen het {jaarnaam(graad, v.jaar or 1)}, als huiswerk of "
                             "in de marge; geen eigen lessen")
            elif v.past_na:
                extra.append(f"past na {v.past_na}")
            elif v.jaar and v.soort != "nieuw":
                extra.append(f"in het {jaarnaam(graad, v.jaar)}")
            regels.append(rf"\item \textbf{{{soortnaam[v.soort]}:}} {tex(v.tekst)}"
                          + (f" ({tex(', '.join(extra))})" if extra else "") + "\n")
        regels.append(r"\end{itemize}}" + "\n")
    regels.append(r"""\subsection*{\color{accent}Zo lees je een studiewijzer}
{\small Elke les noemt de leerstof met de nummers uit het handboek (secties, kaders, voorbeelden) en de oefeningen.
\emph{Korte oefeningen} staan tussen de leerstof en maak je in de les. Bij de \emph{Opdrachten} staat de moeilijkheid
(\niv{1} basis, \niv{2} gevorderd, \niv{3} uitdagend); de \textbf{vette} nummers zijn de keuze voor iedereen, als klas-
of huiswerk, de andere zijn om verder te oefenen. De Opdrachten staan in het boek bewust door elkaar: de studiewijzer
zet elke opdracht bij de les waar ze het best bij past. Een oefenles geeft tijd voor de opdrachten van de lessen ervoor.
De laatste les van een hoofdstuk is \emph{Test jezelf}, zonder boek, met het schema \emph{Fout? Herhaal}.}\par
""")
    if any(b.hoofdstuk.praktijk for jp in plan.jaren for b in jp.blokken):
        regels[-1] = regels[-1].replace(r"\emph{Fout? Herhaal}.}\par", r"\emph{Fout? Herhaal}. Heeft een hoofdstuk "
                                        r"een \emph{Praktijkopdracht}, dan krijgt die een eigen les, voor of na "
                                        r"\emph{Test jezelf}, zoals in het boek.}\par")
    return "".join(regels)


def document(plan, cfg):
    accent, fel = accentkleuren(plan.graad)
    voet = tex(f"{plan.graad}de graad · {KOEPELNAAM[plan.koepel]} · {', '.join(sorted(plan.richtingen))}")
    if len(voet) > 110:
        voet = tex(f"{plan.graad}de graad · {KOEPELNAAM[plan.koepel]} · {titel_van(plan)[0]}")
    delen = [VOORAF.replace("@@KLEUREN@@", kleuren()).replace("@@ACCENT@@", accent).replace("@@FEL@@", fel)
             .replace("@@VOET@@", voet.replace("·", r"\textperiodcentered\ ")), overzicht(plan, cfg)]
    for jp in plan.jaren:
        for b in jp.blokken:
            delen.append(studiewijzer(b, plan, jp))
    delen.append(r"\end{document}" + "\n")
    return "".join(delen)


def bestandsnaam(naam):
    return re.sub(r'[<>:"/\\|?*]', "-", naam)


def maak_pdf(plan, cfg):
    """Schrijft de LaTeX, bouwt de PDF en kopieert hem naar elke richting. Geeft de paden."""
    BOUWMAP.mkdir(exist_ok=True)
    naam = f"g{plan.graad}-{plan.koepel}-{'-'.join(plan.profielen)}"
    (BOUWMAP / f"{naam}.tex").write_text(document(plan, cfg), encoding="utf-8")
    for _ in range(2):  # tweede ronde: longtable-breedtes
        r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"{naam}.tex"], cwd=BOUWMAP,
                           capture_output=True, text=True, encoding="latin-1", errors="replace")
        if r.returncode:
            print(r.stdout[-3000:])
            raise SystemExit(f"LaTeX-fout in {naam}.tex")
    doelmap = MAP / GRAADMAP[plan.graad] / plan.koepel
    doelmap.mkdir(parents=True, exist_ok=True)
    paden = []
    for r in sorted(plan.richtingen):
        doel = doelmap / f"{bestandsnaam(r)}.pdf"
        shutil.copyfile(BOUWMAP / f"{naam}.pdf", doel)
        paden.append(doel)
    return paden


# --------------------------------------------------------------------------------------------------------------
# Controle
# --------------------------------------------------------------------------------------------------------------
def controleer(plannen, cfg, tabel):
    """Geeft een lijst met fouten (leeg = alles in orde) en drukt een overzicht af."""
    fouten = []
    labels = {}

    def bestaat(sleutel, hoofdstuk, soort, nummer):
        """Staat dit nummer in het boek? Eerst de labels in handboek.aux; een voorbeeld zonder eigen label (een label
        dat twee keer voorkomt) zoeken we op de pagina's van het hoofdstuk in handboek.pdf."""
        if sleutel not in labels:
            aux = lees_aux(sleutel)
            labels[sleutel] = {(soort_, hfst, int(nr)) for lab, (nr, _, hfst) in aux.labels.items()
                               for soort_ in [lab.split(":")[0]]}
        if (soort, hoofdstuk, int(nummer)) in labels[sleutel]:
            return True
        if soort != "vb":
            return False
        import pymupdf
        h = next(x for x in handboek(sleutel) if x.nummer == hoofdstuk)
        with pymupdf.open(cursusmap(sleutel) / "handboek.pdf") as pdf:
            tekst = " ".join(pdf[i].get_text() for i in range(h.pagina - 1, min(h.pagina_einde, len(pdf))))
        return re.search(rf"Voorbeeld {nummer}\b", tekst) is not None

    for p in plannen:
        naam = f"{p.graad}/{p.koepel}/{'+'.join(p.profielen)}"
        # 1. elk verplicht hoofdstuk staat erin, één keer
        for profiel in p.profielen:
            rec = next(r for r in tabel[p.graad][p.koepel].values() if r["profiel"] == profiel)
            items, _ = plan_items(p.graad, p.koepel, rec, cfg)
            verwacht = {(it.sleutel, n) for it in items for n in it.hoofdstukken}
            uitbr = {i.get("sleutel") for i in rec["uitbreiding"]}
            for i in rec["verplicht"]:
                s = i.get("sleutel")
                if s and s not in uitbr and not any(it.sleutel == s for it in items):
                    fouten.append(f"{naam}: verplicht handboek {s} ontbreekt")
            gepland = Counter((b.sleutel, b.nummer) for jp in p.jaren for b in jp.blokken)
            for x in verwacht - set(gepland):
                fouten.append(f"{naam}: hoofdstuk {x} ontbreekt in de planning")
            for x, c in gepland.items():
                if c > 1:
                    fouten.append(f"{naam}: hoofdstuk {x} staat {c} keer in de planning")
        # 2. elke verwijzing bestaat in dat pakket
        for jp in p.jaren:
            for b in jp.blokken:
                h = b.hoofdstuk
                gezien_opdr = []
                for les in b.lessen:
                    oefs = list(les.start) + [o for d in les.delen for o in d.kort] if les.soort == "theorie" else []
                    oefs += les.kern + les.extra
                    if les.soort == "test":
                        oefs += h.test + h.koppel
                    if les.soort == "praktijk":
                        oefs += h.praktijk
                    gezien_opdr += [o.nummer for o in les.kern + les.extra]
                    for o in oefs:
                        if not bestaat(b.sleutel, b.nummer, "oef", o.nummer):
                            fouten.append(f"{naam}: {b.sleutel} H{b.nummer} oefening {o.nummer} bestaat niet")
                    if les.soort == "theorie":
                        for d in les.delen:
                            for v in d.voorbeelden:
                                if not bestaat(b.sleutel, b.nummer, "vb", v.nummer):
                                    fouten.append(f"{naam}: {b.sleutel} H{b.nummer} voorbeeld {v.nummer} bestaat niet")
                    if les.soort == "test":
                        for t, v, o in h.herhaal:
                            for soort, nr in (("oef", t), ("vb", v), ("oef", o)):
                                if nr and not bestaat(b.sleutel, b.nummer, soort, nr):
                                    fouten.append(f"{naam}: {b.sleutel} H{b.nummer} Fout? Herhaal {soort} {nr} bestaat niet")
                # elke opdracht komt precies één keer aan bod
                if sorted(gezien_opdr) != sorted(o.nummer for o in h.opdrachten):
                    fouten.append(f"{naam}: {b.sleutel} H{b.nummer}: niet elke opdracht staat precies één keer in een les")
                # alle delen komen aan bod
                gedeeld = [d.nummer for les in b.lessen if les.soort == "theorie" for d in les.delen]
                if gedeeld != [d.nummer for d in h.delen]:
                    fouten.append(f"{naam}: {b.sleutel} H{b.nummer}: niet elk deel staat in een les")
        # 3. de lestijden passen
        for jp in p.jaren:
            if jp.gebruikt > jp.ingepland:
                fouten.append(f"{naam} {jaarnaam(p.graad, jp.jaar)}: {jp.gebruikt} lestijden, maar {jp.ingepland} beschikbaar")
            if any(les.week == "" for b in jp.blokken for les in b.lessen):
                fouten.append(f"{naam} {jaarnaam(p.graad, jp.jaar)}: een les zonder week")
        # 4. de volgorde volgt steunt_op
        volgorde = [(jp.jaar, b.cursus) for jp in p.jaren for b in jp.blokken]
        eerste = {}
        for i, (j, c) in enumerate(volgorde):
            eerste.setdefault(c, i)
        laatste = {c: i for i, (j, c) in enumerate(volgorde)}
        for c, eisen in cfg.get("steunt_op", {}).get(p.graad, {}).items():
            for e in eisen:
                if c in eerste and e in laatste and laatste[e] > eerste[c]:
                    fouten.append(f"{naam}: {c} komt voor {e}, maar steunt erop")
    for a in dict.fromkeys(AFWIJKINGEN):
        print(f"  let op: {a}")
    return fouten


def samenvatting(plannen):
    print(f"{'graad/koepel/profiel':42} {'pakket':6} {'uren':9} {'jaar 1':>14} {'jaar 2':>14}  richtingen")
    for p in sorted(plannen, key=lambda p: (p.graad, p.koepel, p.pakket)):
        jaren = [f"{jp.gebruikt}/{jp.ingepland}{'*' if jp.verkort is not None else ''}" for jp in p.jaren]
        print(f"{p.graad}/{p.koepel}/{'+'.join(p.profielen):36} {p.pakket:6} {'+'.join(uren_tekst(u) for u in p.uren):9} "
              f"{jaren[0]:>14} {jaren[1]:>14}  {len(p.richtingen)}")


# --------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------
# Per handboek: studiewijzer.pdf naast handboek.pdf, met per hoofdstuk de lessen (zonder weken: die hangen van de
# richting af). Op axiomath.be een editie van het handboek, alleen voor leerkrachten (maak.py, lib.php).
# --------------------------------------------------------------------------------------------------------------
BOEK_PDF = "studiewijzer.pdf"


def boek_sleutels(tabel=None):
    """Alle handboeken die een richting volgt (verplicht, keuze, uitbreiding, extra), zonder de bundels
    kernvaardigheden: die hebben geen hoofdstukken met lessen."""
    tabel = tabel or koepeltabel()
    uit = set()
    for g in (2, 3):
        for k in KOEPELS:
            for rec in tabel[g][k].values():
                for soort in ("verplicht", "keuze", "uitbreiding", "extra"):
                    for i in rec.get(soort) or []:
                        s = i.get("sleutel")
                        if s and not s.split("/", 1)[1].startswith("Kernvaardigheden"):
                            uit.add(s)
    return sorted(uit)


def boek_blokken(sleutel, cfg):
    """De hoofdstukken van één handboek als blokken met lessen en toetsen (dezelfde regels als bij een richting).
    None als een hoofdstuk geen lestijden heeft in lestijden.yaml."""
    blokken = []
    for h in handboek(sleutel):
        lt = lestijden_van(cfg, sleutel, h.nummer)
        if lt is None:
            return None
        blokken.append(Blok(sleutel, h.nummer, 1, int(lt), h))
    toetsen(blokken, cfg)
    zet_lessen(blokken, cfg)
    return blokken


def boek_titel(sleutel):
    """De titel van het handboek zoals in handboek.tex (\\cursustitel), anders de naam van de map."""
    m = re.search(r"\\def\\cursustitel\{([^}]*)\}", (cursusmap(sleutel) / "handboek.tex").read_text(encoding="utf-8"))
    return m.group(1) if m else cursusnaam(sleutel)


def boek_hoofdstukkop(b):
    h = b.hoofdstuk
    pag = f"boek p.~{h.pagina}--{h.pagina_einde - 1}"
    if h.pagina_opdrachten:
        pag += f", Opdrachten vanaf p.~{h.pagina_opdrachten}"
    n, k = b.nummer, hkleur(b)
    return rf"""\clearpage
\phantomsection\addcontentsline{{toc}}{{subsection}}{{Hoofdstuk {n}: {h.titel}}}
\noindent\begin{{tikzpicture}}
\fill[{k}-donker] (0,0) rectangle (\linewidth,1.45);
\node[anchor=west,text={k}-fel,font=\bfseries\fontsize{{30}}{{30}}\selectfont] at (.35,.72) {{{n}}};
\node[anchor=south west,text=white,font=\small] at (1.5,.78) {{Hoofdstuk {n}}};
\node[anchor=north west,text=white,font=\bfseries\Large,text width=15cm,align=left] at (1.5,.74) {{{h.titel}}};
\end{{tikzpicture}}\par
\vspace{{1mm}}{{\small\kop{{{len(b.lessen)} lestijden}}\quad \grijs{{{pag}}}}}\par
"""


def boek_studiewijzer(b):
    regels = [boek_hoofdstukkop(b), r"""{\small
\begin{longtable}{@{}>{\RaggedRight}p{1.5cm}>{\RaggedRight}p{9.1cm}>{\RaggedRight\arraybackslash}p{6.5cm}@{}}
\toprule \kop{Les} & \kop{Leerstof in het boek} & \kop{Oefenen} \\ \midrule \endhead
"""]
    for i, les in enumerate(b.lessen, 1):
        regels.append(lesrij(i, les, b, None))
    regels.append(r"\end{longtable}}" + "\n")
    return "".join(regels)


def boek_document(sleutel, blokken):
    graad = graad_van(sleutel)
    accent, fel = accentkleuren(graad)
    titel, pakket = boek_titel(sleutel), MV.pakket_naam(pakket_van(sleutel))
    voet = tex(f"{titel} · {graad}de graad · {pakket}")
    totaal = sum(len(b.lessen) for b in blokken)
    rijen = "".join(
        rf"\pil{{{hkleur(b)}-donker}}{{{b.nummer}}} & {b.hoofdstuk.titel} & {len(b.lessen)}"
        rf"{' (met toets)' if b.toets else ''} & p.~{b.hoofdstuk.pagina} \\" + "\n" for b in blokken)
    kop = rf"""\noindent\begin{{tikzpicture}}
\node[fill=accent,anchor=north west,inner xsep=4mm,inner ysep=3mm,text width=17.1cm,align=left,text=white]
  at (0,0) {{{{\color{{fel}}\bfseries\small STUDIEWIJZER WISKUNDE \textperiodcentered\ {graad}DE GRAAD
  \textperiodcentered\ {tex(pakket.upper())}}}\par\vspace{{1mm}}{{\bfseries\Large {tex(titel)}}}\par}};
\end{{tikzpicture}}\par
\vspace{{3mm}}
Per hoofdstuk de lessen, les per les: welke secties, kaders en voorbeelden (met de bladzijden uit het handboek van
dit pakket), welke korte oefeningen in de les, welke Opdrachten als klas- of huiswerk en op het eind \emph{{Test
jezelf}} met het schema \emph{{Fout? Herhaal}}. Bij de Opdrachten staat het niveau
(\niv{{1}}\,basis, \niv{{2}}\,gevorderd, \niv{{3}}\,uitdagend); \textbf{{vet}} is voor iedereen, de rest om verder te
oefenen.

Samen \textbf{{{totaal} lestijden}}, toetsen inbegrepen: een voorstel. Hoeveel lestijden er echt zijn, hangt af van
de richting en de school. Reken op wat marge voor herhaling en lessen die wegvallen.
\vspace{{2mm}}

{{\small\begin{{tabular}}{{@{{}}llll@{{}}}}
\toprule \kop{{Hfst.}} & \kop{{Titel}} & \kop{{Lestijden}} & \kop{{Boek}} \\ \midrule
{rijen}\bottomrule
\end{{tabular}}}}
"""
    delen = [VOORAF.replace("@@KLEUREN@@", kleuren()).replace("@@ACCENT@@", accent).replace("@@FEL@@", fel)
             .replace("@@VOET@@", voet.replace("·", r"\textperiodcentered\ ")), kop]
    delen += [boek_studiewijzer(b) for b in blokken]
    delen.append(r"\end{document}" + "\n")
    return "".join(delen)


def maak_boek_pdf(sleutel, cfg):
    """Bouwt studiewijzer.pdf in de map van het handboek. Geeft het pad, of None zonder lestijden."""
    blokken = boek_blokken(sleutel, cfg)
    if not blokken:
        return None
    BOUWMAP.mkdir(exist_ok=True)
    naam = "boek-" + re.sub(r"[^A-Za-z0-9]+", "-", sleutel).strip("-")
    (BOUWMAP / f"{naam}.tex").write_text(boek_document(sleutel, blokken), encoding="utf-8")
    for _ in range(2):  # tweede ronde: longtable-breedtes
        r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"{naam}.tex"], cwd=BOUWMAP,
                           capture_output=True, text=True, encoding="latin-1", errors="replace")
        if r.returncode:
            print(r.stdout[-3000:])
            raise SystemExit(f"LaTeX-fout in {naam}.tex")
    doel = cursusmap(sleutel) / BOEK_PDF
    shutil.copyfile(BOUWMAP / f"{naam}.pdf", doel)
    return doel


def main_per_boek(args, tabel):
    sleutels = boek_sleutels(tabel)
    if args.alleen:
        sleutels = [s for s in sleutels if s == args.alleen]
        if not sleutels:
            sys.exit(f"geen handboek {args.alleen} (sleutel zoals 4/Analyse/Integralen of 2g5/Meetkunde/Vectoren)")
    bouw_wat_ontbreekt(sleutels, args.parallel)
    cfg = laad_cfg()
    if not pdflatex_in_pad():
        sys.exit("pdflatex niet gevonden: zet TeX Live in het PATH")
    with concurrent.futures.ThreadPoolExecutor(args.parallel) as pool:
        paden = list(pool.map(lambda s: (s, maak_boek_pdf(s, cfg)), sleutels))
    zonder = [s for s, p in paden if p is None]
    print(f"{len(paden) - len(zonder)} studiewijzers per handboek ({BOEK_PDF} naast handboek.pdf)")
    if zonder:
        print(f"  zonder lestijden in lestijden.yaml (geen studiewijzer): {', '.join(zonder)}")


def main():
    parser = argparse.ArgumentParser(description="Maakt de studiewijzers (zie de uitleg bovenaan dit script).")
    parser.add_argument("--schat", action="store_true", help="schat de lestijden opnieuw (overschrijft lestijden.yaml)")
    parser.add_argument("--schat-nieuw", action="store_true",
                        help="schat alleen de lestijden van pakketten die er nog geen hebben (de rest blijft staan)")
    parser.add_argument("--alleen", help="alleen deze richting: graad/koepel/richting, bv. 3/KOV/Latijn-Wetenschappen")
    parser.add_argument("--controleer", action="store_true", help="alleen controleren, geen PDF's")
    parser.add_argument("--parallel", type=int, default=6, help="zoveel handboeken of PDF's tegelijk bouwen")
    parser.add_argument("--per-boek", action="store_true",
                        help="per handboek studiewijzer.pdf naast handboek.pdf (met --alleen: één handboek, bv. 4/Analyse/Integralen)")
    parser.add_argument("--bouw-een", help=argparse.SUPPRESS)
    args = parser.parse_args()
    if args.bouw_een:
        pdflatex_in_pad()
        bouw_een(args.bouw_een)
        return
    tabel = koepeltabel()
    if args.per_boek:
        main_per_boek(args, tabel)
        return
    bouw_wat_ontbreekt(nodige_sleutels(tabel), args.parallel)
    cfg = laad_cfg()
    if args.schat or args.schat_nieuw or not cfg["lestijden"]:
        schat(cfg, alleen_nieuw=args.schat_nieuw and not args.schat)
        cfg = laad_cfg()
    plannen = alle_plannen(cfg, tabel, args.alleen)
    if not plannen:
        sys.exit(f"geen richting gevonden voor {args.alleen}")
    samenvatting(plannen)
    fouten = controleer(plannen, cfg, tabel)
    richtingen = sum(len(p.richtingen) for p in plannen)
    print(f"{len(plannen)} verschillende studiewijzers voor {richtingen} richtingen (per koepel)")
    if fouten:
        print("\n".join(f"  FOUT {f}" for f in fouten))
    else:
        print("controle: elk verplicht hoofdstuk staat erin, elke verwijzing bestaat, elk jaar past")
    if args.controleer:
        sys.exit(1 if fouten else 0)
    if not pdflatex_in_pad():
        sys.exit("pdflatex niet gevonden: zet TeX Live in het PATH")
    with concurrent.futures.ThreadPoolExecutor(args.parallel) as pool:
        paden = [x for lijst in pool.map(lambda p: maak_pdf(p, cfg), plannen) for x in lijst]
    print(f"{len(paden)} PDF's in {MAP.relative_to(HOOFD)}/")
    sys.exit(1 if fouten else 0)


if __name__ == "__main__":
    main()
