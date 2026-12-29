"""Kijkt de velden voor online na in de oefeningenbank (zie "Oefeningenbank voor online" in de ontwerpregels).
maak-pdf.py doet dat bij elke build voor de cursus die het bouwt, en stopt bij een fout.

    py -3.13 -P Opmaak/controleer-bank.py                     alle cursussen
    py -3.13 -P Opmaak/controleer-bank.py Ruimtemeetkunde     alleen cursussen waarvan de naam dit bevat
    py -3.13 -P Opmaak/controleer-bank.py --overgeslagen      toont ook wat niet vergeleken kon worden, en waarom

Per oefening en per deelvraag, in oefeningen/*.yaml en oefenbundel/*.yaml:
  - de velden sectie, tags, nakijken en fouten hebben de juiste vorm;
  - sectie bestaat in het hoofdstuk met dezelfde bestandsnaam (\\section, zonder \\section*);
  - een uitdr laat zich uitrekenen (zoals een rekenmachine: 2*x*exp(x^2)), en een fout antwoord
    in fouten is echt anders dan het juiste;
  - keuze: juist is een geldig nummer, en de opties verschillen; waar is true of false;
  - nakijken past bij het antwoord van het boek. Een kleine omzetter leest de LaTeX van het antwoord
    (\\frac, \\sqrt[n]{}, machten, \\cdot, \\sin 2x, \\ln, \\log_b, \\log = log10, \\e^x, \\pi, |x|, 2{,}5,
    12\\,000, \\%, eenheden) en neemt van een formule het deel na het laatste = of \\approx:
      uitdr     gelijk op willekeurige punten (vorm telt niet), met de formule van het antwoord, ook als
                die na uitleg staat; de + C van een primitieve mag ontbreken;
      getal     het enige getal in het antwoord ($x = 3$, ongeveer 4,75 m, 30 %), met tol, en met de
                afronding van het boek als er \\approx of ongeveer staat;
      getallen  de getallen van het antwoord, als hun aantal gelijk is: in volgorde, of in eender welke
                volgorde bij volgorde: vrij, a \\pm b of als het boek elke waarde een naam geeft (v = 4, u_1 = 1);
                punten, verzamelingen en vectoren (\\hc, \\km, pmatrix) tellen per coördinaat;
      waar      waar/juist/geldig/ja of niet waar/fout/vals/nee vooraan in het antwoord.
    Twijfelt de omzetter, dan telt het als "niet vergeleken", nooit als fout. "Gevonden" betekent dat
    nakijken in het antwoord staat zonder dat een afwijking zeker een fout was (het laatste getal na een
    berekening, de getallen van een rechte y = ax + b, een van meerdere formules).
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


# --- Het antwoord van het boek naast nakijken leggen -------------------------------------------------------
# Een kleine, voorzichtige omzetter van de LaTeX van het boek naar de schrijfwijze van een rekenmachine.
# Twijfelt hij, dan geeft hij Onzeker en wordt het antwoord niet vergeleken: nooit een valse fout.

class Onzeker(Exception):
    """De LaTeX laat zich niet zeker lezen."""


GEVONDEN = "gevonden"  # vergelijk(): nakijken staat in het antwoord, maar een afwijking was niet zeker een fout
NIET_TE_LEZEN = (Onzeker, ValueError, ZeroDivisionError, OverflowError, TypeError, SyntaxError, NameError,
                 RecursionError)


FUNCTIES_TEX = {"sin": "sin", "cos": "cos", "tan": "tan", "arcsin": "asin", "arccos": "acos", "arctan": "atan",
                "bgsin": "asin", "bgcos": "acos", "bgtan": "atan", "sinh": "sinh", "cosh": "cosh", "tanh": "tanh",
                "ln": "log", "exp": "exp", "log": None}
ATOMEN_TEX = {"frac", "sqrt", "pi", "e", "abs", "inv", "lvert", "binom", "tbinom"}
GRIEKS = {"alpha": "alpha", "beta": "beta", "theta": "theta", "varphi": "phi", "phi": "phi", "omega": "omega",
          "mu": "mu", "sigma": "sigma", "tau": "tau", "rho": "rho", "lambda": "lam"}  # letters, zoals x
SPATIES = {"\\,", "\\;", "\\:", "\\ ", "~", "\\quad", "\\qquad"}  # bewuste spaties: \sin x\,\e^x
RELATIES = re.compile(r"\\(?:approx|leqslant|geqslant|leq|geq|le|ge|neq|ne|to|in|notin|equiv|sim|mapsto|Rightarrow"
                      r"|iff|implies|subset|subseteq|cup|cap|mid|perp|parallel)(?![A-Za-z])|[<>]")
ZINLOOS = re.compile(r"\\(?:displaystyle|textstyle|left\.|right\.|left|right|[bB]ig{1,2}[lr]?)(?![A-Za-z])")


def _verzorg(m):
    """Maakt de LaTeX van een formule eenvoudiger: decimale komma's, dunne spaties, \\cdot, \\left en \\right."""
    m = re.sub(r"\\(?:left|[bB]ig{1,2}l?)\s*\|", r"\\lvert ", m)
    m = re.sub(r"\\(?:right|[bB]ig{1,2}r?)\s*\|", r"\\rvert ", m)
    m = ZINLOOS.sub(" ", m)
    m = re.sub(r"\\[dt]frac(?![A-Za-z])", r"\\frac", m)
    m = re.sub(r"(\d)\{,\}(?=\d)", r"\1.", m)
    m = re.sub(r"(\d),(?=\d)", r"\1.", m)  # icomma: 0,5 zonder spatie is een decimale komma
    vorige = None
    while vorige != m:  # groepjes cijfers: 45\,000\,000 en 0{,}632\,14
        vorige = m
        m = re.sub(r"(\d)\\,(?=\d{3}(?!\d))", r"\1", m)
        m = re.sub(r"(\.\d+)\\,(?=\d)", r"\1", m)
    m = re.sub(r"\\mathrm\{e\}|\\e(?![A-Za-z])", r"\\e ", m)
    m = re.sub(r"\\(?:cdot|times)(?![A-Za-z])", "*", m)
    m = m.replace("\\!", "")
    return m


def _tokens(m):
    """Lijst van (teken, spatie ervoor): 0 geen, 1 een gewone spatie, 2 een bewuste (\\,). Cijfers en letters
    elk apart; \\naam als één teken."""
    uit, spatie, i = [], 0, 0
    while i < len(m):
        c = m[i]
        if c.isspace():
            spatie, i = max(spatie, 1), i + 1
            continue
        if c == "\\" or c == "~":
            n = re.match(r"\\([A-Za-z]+|.)|~", m[i:])
            if not n:
                raise Onzeker("\\ op het einde")
            i += len(n.group(0))
            if n.group(0).isalpha() or n.group(1) and n.group(1).isalpha():  # een spatie na \naam betekent niets
                while i < len(m) and m[i].isspace():
                    i += 1
            if n.group(0) in SPATIES:
                spatie = 2
                continue
            uit.append((n.group(0), spatie))
            spatie = 0
            continue
        uit.append((c, spatie))
        spatie, i = 0, i + 1
    return uit


class _Lezer:
    def __init__(self, latex):
        self.t, self.i, self.abs = _tokens(_verzorg(latex)), 0, 0

    def kijk(self, verder=0):
        j = self.i + verder
        return self.t[j][0] if j < len(self.t) else None

    def spatie(self):
        return self.i < len(self.t) and self.t[self.i][1]

    def neem(self, verwacht=None):
        t = self.kijk()
        if t is None or (verwacht is not None and t != verwacht):
            raise Onzeker(f"verwacht {verwacht!r}, kreeg {t!r}")
        self.i += 1
        return t

    def alles(self):
        uit = self.som()
        if self.kijk() is not None:
            raise Onzeker(f"rest: {self.kijk()!r}")
        return uit

    def begint_factor(self, t):
        if t is None:
            return False
        if t.isdigit() or (t.isalpha() and len(t) == 1) or t in "([{":
            return True
        if t == "|":
            return self.abs == 0
        return t[1:] in ATOMEN_TEX or t[1:] in FUNCTIES_TEX or t[1:] in GRIEKS

    def som(self):
        uit = ""
        if self.kijk() in ("+", "-"):
            uit = "-" if self.neem() == "-" else ""
        uit += self.product()
        while self.kijk() in ("+", "-"):
            op = self.neem()
            uit += f" {op} {self.product()}"
        return uit

    def product(self):
        uit = self.factor()
        while True:
            t = self.kijk()
            if t == "*":
                self.neem()
                uit += "*" + self.factor()
            elif t == "/":
                self.neem()
                uit += "/" + self.factor()
                if self.begint_factor(self.kijk()):
                    raise Onzeker("a/bc is dubbelzinnig")
            elif self.begint_factor(t):
                if t.isdigit():
                    raise Onzeker("een getal na een factor")
                uit += "*" + self.factor()
            else:
                return uit

    def factor(self):
        basis = self.atoom()
        if self.kijk() == "^":
            self.neem()
            basis = f"({basis})^({self.argument(macht=True)})"
        if self.kijk() in ("^", "!", "'", "_"):
            raise Onzeker(f"{self.kijk()} na een factor")
        return basis

    def argument(self, macht=False):
        """Het argument van \\frac, \\sqrt of ^: {...} of één teken."""
        t = self.kijk()
        if t == "{":
            self.neem()
            uit = self.som()
            self.neem("}")
            return uit
        if t is None or t in "+-" or (macht and t == "\\circ"):
            raise Onzeker("leeg argument")
        if t.isdigit() or (t.isalpha() and len(t) == 1):
            return self.neem()
        return self.atoom()

    def getal(self):
        cijfers = self.neem()
        while self.kijk() is not None and (self.kijk().isdigit() or self.kijk() == ".") and not self.spatie():
            cijfers += self.neem()
        if cijfers.count(".") > 1 or cijfers.endswith("."):
            raise Onzeker(f"vreemd getal {cijfers}")
        return cijfers if "." in cijfers else (cijfers.lstrip("0") or "0")

    def atoom(self):
        t = self.kijk()
        if t is None:
            raise Onzeker("leeg")
        if t.isdigit() or t == ".":
            return self.getal()
        if t.isalpha() and len(t) == 1:
            self.neem()
            naam = "ee" if t == "e" else t  # een gewone e is een letter (de excentriciteit); het getal is \e
            if self.kijk() == "_":  # x_n en t_{n-1} zijn namen
                self.neem()
                index = re.sub(r"\W", "", self.argument())
                if not index:
                    raise Onzeker("vreemde index")
                naam += "_" + index
            return naam
        haakjes = {"(": ")", "[": "]", "{": "}"}
        if t in haakjes:
            self.neem()
            uit = self.som()
            self.neem(haakjes[t])
            return f"({uit})"
        if t in ("|", "\\lvert"):
            self.neem()
            self.abs += 1
            uit = self.som()
            self.neem("|" if t == "|" else "\\rvert")
            self.abs -= 1
            return f"abs({uit})"
        naam = t[1:]
        if naam in FUNCTIES_TEX:
            return self.functie(naam)
        self.neem()
        if naam == "frac":
            teller = self.argument()
            return f"(({teller})/({self.argument()}))"
        if naam == "sqrt":
            if self.kijk() == "[":
                self.neem()
                n = self.som()
                self.neem("]")
                return f"(({self.argument()})^(1/({n})))"
            return f"sqrt({self.argument()})"
        if naam in ("pi", "e"):
            return naam
        if naam in GRIEKS:
            return GRIEKS[naam]
        if naam in ("binom", "tbinom"):
            n, k = self.argument(), self.argument()
            if not (n.isdigit() and k.isdigit()):
                raise Onzeker("\\binom met letters")
            return str(math.comb(int(n), int(k)))
        if naam == "abs":
            return f"abs({self.argument()})"
        if naam == "inv":
            return f"(({self.argument()})^(-1))"
        raise Onzeker(f"onbekend: {t}")

    def functie(self, naam):
        self.neem()
        grondtal = macht = None
        if naam == "log" and self.kijk() == "_":
            self.neem()
            grondtal = self.argument()
        if self.kijk() == "^":
            self.neem()
            macht = self.argument(macht=True)
            if not macht.isdigit():
                raise Onzeker(f"\\{naam}^{macht}")
        if self.kijk() in ("(", "["):
            arg = self.atoom()
            if self.kijk() == "^":
                raise Onzeker(f"\\{naam}(...)^")
        else:
            # Het argument loopt tot de volgende bewerking: \sin 2x = sin(2x), \sin x^2 = sin(x^2), \sin x \cos x
            # en \cos x\,\e^x = cos(x)*e^x: een bewuste spatie sluit het argument af.
            arg = self.factor()
            while self.begint_factor(self.kijk()) and self.kijk()[1:] not in FUNCTIES_TEX and self.spatie() < 2:
                t = self.kijk()
                if self.spatie() or not (t.isdigit() or t.isalpha() or t in ("\\pi", "\\theta")):
                    raise Onzeker(f"waar stopt het argument van \\{naam}?")
                arg += "*" + self.factor()
        if naam == "log":
            uit = f"(log({arg})/log({grondtal or 10}))"
        else:
            uit = f"{FUNCTIES_TEX[naam]}({arg})"
        return f"({uit})^({macht})" if macht else uit


def latex_naar_uitdr(latex):
    """Zet een formule van het boek om naar rekenmachinetekst, of geeft Onzeker."""
    if RELATIES.search(latex) or "=" in latex:
        raise Onzeker("een relatie")
    return _Lezer(latex).alles()


def _diepte0(m, scheiding):
    """Splitst m op scheiding (een regex), alleen buiten {...}."""
    stukken, diepte, begin, i = [], 0, 0, 0
    while i < len(m):
        c = m[i]
        s = scheiding.match(m, i) if diepte == 0 else None
        if s and s.end() > i:
            stukken.append(m[begin:i])
            begin = i = s.end()
            continue
        if c == "\\":  # \{, \, en \% zijn geen haakje en geen scheiding
            i += 2
            continue
        diepte += {"{": 1, "}": -1}.get(c, 0)
        i += 1
    return stukken + [m[begin:]]


def delen(antwoord):
    """Het antwoord als lijst van (is_formule, tekst), gesplitst op $. Een \\% achter de formule gaat erin."""
    t = str(antwoord).replace("\\$", "")
    t = re.sub(r"\$((?:\s|~|\\,)*\\%)", r"\1$", t)
    stukken = t.split("$")
    if len(stukken) % 2 == 0:
        raise Onzeker("oneven aantal $")
    return [(i % 2 == 1, s) for i, s in enumerate(stukken) if s.strip()]


def enkel_formule(antwoord):
    """De formule als het antwoord één formule is (eventueel met een punt erachter), anders None."""
    try:
        d = delen(antwoord)
    except Onzeker:
        return None
    if len(d) == 2 and not d[1][0] and d[1][1].strip() in (".", ","):
        d = d[:1]
    if len(d) == 1 and d[0][0]:
        return d[0][1]
    return None


class Getal:
    """Een getal uit het antwoord van het boek, met wat ervoor en erachter stond."""

    def __init__(self, w, procent=False, decimalen=None, benaderd=False, naam=None, eenheid=False, plusmin=None,
                 woord=False, vrij=False, rechte=False):
        self.w, self.procent, self.decimalen, self.benaderd = w, procent, decimalen, benaderd
        self.naam, self.eenheid, self.plusmin, self.woord = naam, eenheid, plusmin, woord
        self.vrij = vrij or bool(plusmin)  # de volgorde ligt niet vast (a \pm b, of y = ax + b)
        self.rechte = rechte  # a of b uit y = ax + b: nakijken kan ook andere parameters hebben, zoals k(t - E)


EENHEID = re.compile(r"(?:\s|\\[,;: ]|~)*(?:\\(?:text|mathrm|textrm)\{[^{}]*\}(?:\^\{?\d\}?)?|\\%|\\eur(?![A-Za-z])"
                     r"|\^\{?\\circ\}?|\\textdegree)(?:\s|\\[,;: ]|~)*")
NAAM_IN = re.compile(r"=|\\approx(?![A-Za-z])|\\in(?![A-Za-z])")
OPEN = re.compile(r"^(?:[A-Za-z]_?\d?'?\s*|\\diag\s*)?(?:[(\[]|\\\{)")
DICHT = re.compile(r"(?:[)\]]|\\\})$")


def _ontbloot(stuk):
    """Haalt het haakje weg dat overblijft na het splitsen van een punt of verzameling: (4 en 7), ook B(9."""
    for _ in range(2):
        stuk = stuk.strip()
        open_, dicht = len(re.findall(r"[(\[]|\\\{", stuk)), len(re.findall(r"[)\]]|\\\}", stuk))
        if open_ > dicht:
            stuk = OPEN.sub("", stuk)
        elif dicht > open_:
            stuk = DICHT.sub("", stuk)
    return stuk.strip()


def getal_uit(stuk):
    """De Getallen van één stuk van een formule: het deel na het laatste =, \\approx of \\in, of Onzeker.
    Twee getallen bij a \\pm b."""
    stuk = _ontbloot(stuk)
    links = _diepte0(stuk, NAAM_IN)
    rechts, benaderd = _ontbloot(links[-1]), "\\approx" in stuk
    voor = _diepte0(stuk, re.compile("="))
    naam = re.sub(r"\s+", "", voor[0]) if len(voor) > 1 else None
    procent = "\\%" in rechts
    kaal = EENHEID.sub(" ", rechts).strip()
    if not kaal:
        return []
    stukken = _diepte0(kaal, re.compile(r"\\pm(?![A-Za-z])"))
    if len(stukken) > 2:
        raise Onzeker("twee keer \\pm")
    varianten = [kaal] if len(stukken) == 1 else [f"{stukken[0]} + {stukken[1]}", f"{stukken[0]} - {stukken[1]}"]
    uit, plusmin = [], None
    if len(varianten) > 1:
        a = waarde(latex_naar_uitdr(stukken[0]), {}) if stukken[0].strip() else 0
        plusmin = (a, waarde(latex_naar_uitdr(stukken[1]), {}))
    for tekst in varianten:
        calc = latex_naar_uitdr(tekst)
        if len(varianten) == 1 and letters(calc) == ["i"]:
            return complex_getal(calc, naam)
        if len(varianten) == 1 and len(letters(calc)) == 1 and len(links) > 1 and re.search(r"\d", tekst) and \
                not re.search(r"[-+*/=]|(?<![_{])\d", links[-2].strip()) and re.search(r"[A-Za-z]", links[-2]):
            return lineair(calc, naam)  # y = 0,5x + 2 of t_n = 0,9\,t_{n-1} + 3, niet 8 = 2a
        if letters(calc):
            raise Onzeker("letters")
        w = waarde(calc, {})
        if isinstance(w, complex):
            raise Onzeker("complex")
        letterlijk = re.fullmatch(r"-?\d+(?:\.(\d+))?", calc)
        uit.append(Getal(float(w), procent, len(letterlijk.group(1) or "") if letterlijk else None, benaderd, naam,
                         kaal != rechts and not procent, plusmin))
    return uit


def complex_getal(calc, naam):
    """3 - 4i geeft het reële en het imaginaire deel, in die volgorde."""
    f = [waarde(calc, {"i": t}) for t in (0, 1, 2)]
    if any(isinstance(w, complex) for w in f) or abs(f[2] - 2 * f[1] + f[0]) > 1e-9 * max(1, abs(f[2])):
        raise Onzeker("letters")
    return [Getal(f[0], naam=naam), Getal(f[1] - f[0], naam=naam)]


def lineair(calc, naam):
    """y = -0,25x + 2,25 geeft de richtingscoëfficiënt en het snijpunt: twee Getallen, in eender welke volgorde."""
    x = letters(calc)[0]
    f = [waarde(calc, {x: t}) for t in (0, 1, 2, -1.3)]
    if any(isinstance(w, complex) for w in f):
        raise Onzeker("complex")
    a, b = f[1] - f[0], f[0]
    if any(abs(w - (a * t + b)) > 1e-9 * max(1, abs(w)) for w, t in zip(f, (0, 1, 2, -1.3))) or not a:
        raise Onzeker("letters")
    return [Getal(a, naam=naam, vrij=True, rechte=True), Getal(b, naam=naam, vrij=True, rechte=True)]


VECTOREN = {"hc": 3, "rc": 3, "vcr": 3, "vcd": 2, "vc": 0, "kol": 1, "km": 1, "um": 2}  # 0: alleen {...}


def _vectoren(m):
    """Schrijft vectoren en matrices als een lijst: \\hc{1}{3}{0} en \\hc130 worden (1, 3, 0),
    \\km{1 & 2 \\\\ 3 & 4} wordt (1 & 2 \\\\ 3 & 4)."""
    m = re.sub(r"\\begin\{[pbvB]?matrix\}", "(", m)
    m = re.sub(r"\\end\{[pbvB]?matrix\}", ")", m)
    uit, i = "", 0
    for v in re.finditer(r"\\(" + "|".join(VECTOREN) + r")(?![A-Za-z])", m):
        if v.start() < i:
            continue
        aantal, groepen, j = VECTOREN[v.group(1)], [], v.end()
        while j < len(m) and (aantal == 0 or len(groepen) < aantal):
            while j < len(m) and m[j] == " ":
                j += 1
            if j < len(m) and m[j] == "{":
                diepte, k = 0, j
                while k < len(m):
                    diepte += {"{": 1, "}": -1}.get(m[k], 0)
                    if diepte == 0:
                        break
                    k += 1
                groepen.append(m[j + 1:k])
                j = k + 1
            elif aantal and j < len(m) and re.match(r"\w", m[j]):
                groepen.append(m[j])
                j += 1
            else:
                break
        if v.group(1) == "um":
            if not (groepen and re.fullmatch(r"[lcr|]+", groepen[0])):
                continue  # een andere \um, zoals de maandrente u_{12}
            groepen = groepen[1:]
        elif not groepen or (aantal and len(groepen) != aantal):
            continue
        uit += m[i:v.start()] + "(" + ", ".join(groepen) + ")"
        i = j
    m = uit + m[i:]
    return re.sub(r"\{\s*(\([^{}]*\))\s*\}", r"\1", m)  # {\hc{1}{3}{0}}


SCHEIDING = re.compile(r"\s*(?:[,;&]|\\\\|\\q?quad(?![A-Za-z])|\\text\{\s*(?:en|of|and)\s*\}|\\(?:en|of)(?![A-Za-z]))\s*")
TEKSTGETAL = re.compile(r"(?<![\w.,])(-?\d+(?:[.,]\d+)?)(?![\w]|[.,]\d)((?:\s|~|\\,)*\\%)?(?=(\s+[A-Za-z])?)")
TELWOORDEN = {w: i for i, w in enumerate("nul één twee drie vier vijf zes zeven acht negen tien elf twaalf".split())}
TELWOORD = re.compile(r"(?<!\w)(" + "|".join(TELWOORDEN) + r")(?!\w)", re.I)
VEELVOUD = re.compile(r"dubbel|drievoudig|viervoudig|keer een wortel|multipliciteit", re.I)


def waarden(antwoord):
    """De getallen in het antwoord, in volgorde, als Getal, of Onzeker.

    Een formule wordt gesplitst op komma's, puntkomma's, \\quad, & en 'en'/'of'; van elk stuk telt het deel na
    het laatste = of \\approx. Een stuk met een cijfer dat zich niet laat lezen, maakt alles Onzeker. In de
    tekst tellen ook de getallen in woorden (één tot twaalf).
    """
    uit = []
    benaderd_tekst = bool(re.search(r"ongeveer|afgerond|≈", str(antwoord)))
    for formule, tekst in delen(antwoord):
        if not formule:
            tekst = re.sub(r"(\d)\\,(?=\d{3}(?!\d))", r"\1", tekst)  # 56\,000
            tekst = re.sub(r"\\textsuperscript\{\d\}", "", tekst)  # cm\textsuperscript{2}
            if re.search(r"\d[A-Za-z]|[A-Za-z]\d", tekst):
                raise Onzeker("een cijfer in een woord")
            for m in re.finditer(TEKSTGETAL.pattern + "|" + TELWOORD.pattern, tekst, re.I):
                g, procent, woord, telwoord = m.groups()
                if telwoord:
                    uit.append(Getal(float(TELWOORDEN[telwoord.lower()]), decimalen=0, woord=True))
                    continue
                g = g.replace(",", ".")
                uit.append(Getal(float(g), bool(procent), len(g.split(".")[1]) if "." in g else 0, benaderd_tekst,
                                 eenheid=bool(woord)))
            if re.search(r"\d", TEKSTGETAL.sub("", tekst)):
                raise Onzeker("vreemd getal in de tekst")
            continue
        if re.fullmatch(r"\s*\^\{?\d\}?\s*", tekst):  # cm$^2$
            continue
        if re.search(r"\\times(?!\s*10\s*\^)", tekst):
            raise Onzeker("\\times: een product of een formaat?")
        for stuk in _diepte0(_vectoren(tekst), SCHEIDING):
            stuk = _verzorg(stuk).strip()
            if not stuk:
                continue
            try:
                getallen = getal_uit(stuk)
            except NIET_TE_LEZEN:
                if re.search(r"\d", _diepte0(stuk, NAAM_IN)[-1]):
                    raise Onzeker(f"niet te lezen: {stuk}")
                continue
            for g in getallen:
                g.benaderd = g.benaderd or benaderd_tekst
            uit += getallen
    return uit


def past(boek, v, tol):
    """Past het getal v (uit nakijken) bij een Getal uit het boek?"""
    afronding = 0.5 * 10 ** -boek.decimalen * 1.0001 if boek.benaderd and boek.decimalen is not None else 0
    for k, schaal in [(boek.w, 1)] + ([(boek.w / 100, 100)] if boek.procent else []):  # 35 % mag als 35 of 0.35
        if abs(k - v) <= max(tol, 1e-9 * max(1, abs(v)), afronding / schaal):
            return True
    return False


def andere_eenheid(boek, v):
    """Staat er een eenheid bij het getal, en verschilt v een factor 10, 100 of 1000 (cent en euro, cm en m)?"""
    if not boek.eenheid or not boek.w or not v:
        return False
    return any(abs(abs(v / boek.w) - f) < 1e-9 * f for f in (10, 100, 1000, 0.1, 0.01, 0.001, 60, 1 / 60, 3600))


WAAR = re.compile(r"\s*(?:\\textit\{|\\emph\{|\\textbf\{)?\s*(niet waar|onwaar|niet juist|niet geldig|niet altijd|niet goed|ongeldig|fout|vals|neen|nee"
                  r"|waar|juist|geldig|ja)(?![\w])", re.I)


def rechterlid(formule, v):
    """Het deel na het laatste =, zonder + C als die niet in nakijken staat."""
    rechts = _diepte0(_verzorg(formule), re.compile("="))[-1]
    if not {"C", "c"} & set(letters(v)):  # de integratieconstante staat niet in nakijken
        rechts = re.sub(r"\s*\+\s*[Cc]\s*$", "", rechts)
    return rechts


def uitdr_past(formule, v):
    """True, False of None (niet te bepalen); Onzeker als de formule niet te lezen is of andere letters heeft."""
    calc = latex_naar_uitdr(rechterlid(formule, v))
    if letters(calc) != letters(v):
        # x_n in het boek, x in nakijken: alleen als elke letter maar één index heeft
        namen = [n for n in letters(calc) if "_" in n]
        basis = {n: n.split("_")[0] for n in namen}
        if len(set(basis.values())) != len(namen) or set(basis.values()) & set(letters(calc)):
            raise Onzeker("andere letters")
        calc = re.sub(r"[A-Za-z]\w*", lambda m: basis.get(m.group(0), m.group(0)), calc)
        if letters(calc) != letters(v):
            raise Onzeker("andere letters")
    return gelijk(calc, v, letters(v))


def lijst_past(boek, v, nk, tol):
    """Past de lijst getallen van nakijken bij de getallen van het boek? None, een foutmelding, of Onzeker."""
    if len(boek) > len(v) and all(past(b, g, tol) for g, b in zip(v, boek[-len(v):])):
        return GEVONDEN  # de laatste getallen van het antwoord, na een berekening
    if len(boek) != len(v):
        raise Onzeker(f"{len(boek)} getallen in het antwoord, {len(v)} in nakijken")
    rechte = any(b.rechte for b in boek)
    if all(past(b, g, tol) for g, b in zip(v, boek)):
        return GEVONDEN if rechte else None
    over, mis = list(boek), []  # als multiset
    for g in v:
        hit = next((b for b in over if past(b, g, tol)), None)
        if hit is None:
            mis.append(g)
        else:
            over.remove(hit)
    namen = [b.naam for b in boek]
    genoemd = all(namen) and len(set(namen)) == len(namen)
    if rechte:
        if mis:
            raise Onzeker("een rechte, misschien met andere parameters")
        return GEVONDEN
    if not mis:
        # Noemt het boek elke waarde (v = 4, u_1 = 1), dan volgt de volgorde van nakijken de vraag.
        if nk.get("volgorde") == "vrij" or genoemd or any(b.vrij for b in boek):
            return None
        return f"getallen {v} staan in een andere volgorde dan in het antwoord (volgorde: vrij?)"
    if genoemd and (any(re.search(r"[-+*^|]", n) for n in namen) or not any(mis)):
        # Andere grootheden (c = 0,1875 en w^2 = 0,25), of nakijken is een deel ervan
        # (c als complex getal [0.1875, 0]): niet zeker.
        raise Onzeker("waarden met een naam")
    k = next((g / b.w for g, b in zip(v, boek) if b.w), 0)
    if len(v) >= 3 and k and all(abs(g - k * b.w) <= 1e-9 * max(1, abs(g)) for g, b in zip(v, boek)):
        raise Onzeker("een veelvoud (homogene coördinaten?)")
    return f"getallen {v} passen niet bij het antwoord ({', '.join(f'{g:g}' for g in mis)} niet gevonden)"


def letterlijke_getallen(antwoord):
    """Alle getallen die letterlijk in het antwoord staan (ook \\frac{3}{4}), zonder ze te begrijpen."""
    t = _verzorg(str(antwoord))
    t = re.sub(r"(\d)\\,(?=\d{3}(?!\d))", r"\1", t)
    t = re.sub(r"(?<=\d),(?=\d)", ".", t)  # 4,75 in de tekst
    uit = []
    for m in re.finditer(r"\\frac\s*(?:\{(\d+)\}|(\d))\s*(?:\{(\d+)\}|(\d))|(\d+(?:\.\d+)?)", t):
        if m.group(5):
            w, dec = float(m.group(5)), len(m.group(5).partition(".")[2])
        else:
            w, dec = int(m.group(1) or m.group(2)) / int(m.group(3) or m.group(4)), None
        voor = t[:m.start()].rstrip()
        if voor.endswith("-") and not re.search(r"[\w)}]\s*-$", voor):
            w = -w
        uit.append(Getal(w, decimalen=dec, benaderd=True))
    return uit


def gevonden(soort, nk, antwoord, tol):
    """Staat nakijken letterlijk in het antwoord: getal als eerste of laatste getal, getallen als een reeks
    getallen na elkaar? Dan is het gevonden, ook als de rest van het antwoord niet te lezen is."""
    alle = letterlijke_getallen(antwoord)
    v = nk[soort]
    if soort == "getal":
        return bool(alle) and (past(alle[0], v, tol) or past(alle[-1], v, tol))
    for i in range(len(alle) - len(v) + 1):
        stuk = alle[i:i + len(v)]
        if all(past(b, g, tol) for g, b in zip(v, stuk)):
            return True
    return False


def vergelijk(soort, nk, antwoord):
    """Legt nakijken naast het antwoord: None (past), een foutmelding, of Onzeker (niet vergeleken)."""
    v = nk[soort]
    if soort == "waar":
        m = WAAR.match(str(antwoord))
        if not m:
            raise Onzeker("geen waar of niet waar vooraan")
        boek = m.group(1).lower() in ("waar", "juist", "geldig", "ja")
        return None if boek == v else f"waar: {str(v).lower()} past niet bij het antwoord"
    if soort == "uitdr":
        f = enkel_formule(antwoord)
        if f is None:
            # Uitleg en formules door elkaar. Is er maar één formule in dezelfde letters als nakijken, dan is
            # dat het antwoord. Zijn er meer, dan moet nakijken bij één ervan passen; past het bij geen
            # enkele, dan is dat niet zeker een fout.
            kandidaten = []
            for formule in [t for is_f, t in delen(antwoord) if is_f]:
                try:
                    kandidaten.append((formule, uitdr_past(formule, v)))
                except NIET_TE_LEZEN:
                    pass
            if any(uitkomst for _, uitkomst in kandidaten):
                return None if len(kandidaten) == 1 else GEVONDEN
            if len(kandidaten) != 1:
                raise Onzeker("geen formule die past")
            f = kandidaten[0][0]
        uitkomst = uitdr_past(f, v)
        if uitkomst is None:
            raise Onzeker("niet uit te rekenen")
        return None if uitkomst else f"uitdr {v!r} past niet bij het antwoord (gelezen als {latex_naar_uitdr(rechterlid(f, v))!r})"
    tol = nk.get("tol", 0) or 0
    try:
        boek = waarden(antwoord)
    except Onzeker:
        if gevonden(soort, nk, antwoord, tol):
            return GEVONDEN
        raise
    if soort == "getal":
        if len(boek) > 1 and past(boek[-1], v, tol):
            return GEVONDEN  # de uitkomst na een berekening: $10x = 20$: $x = 2$
        if len(boek) != 1:
            if gevonden(soort, nk, antwoord, tol):
                return GEVONDEN
            raise Onzeker(f"{len(boek)} getallen in het antwoord")
        if past(boek[0], v, tol):
            return None
        if andere_eenheid(boek[0], v):
            raise Onzeker("een andere eenheid")
        return f"getal {v} past niet bij het antwoord"
    if soort == "getallen":
        if VEELVOUD.search(str(antwoord)):
            raise Onzeker("een dubbele wortel")
        if any(b.woord for b in boek):
            raise Onzeker("een getal in woorden (twee keer?)")
        lijsten = [boek]
        if any(b.plusmin for b in boek):  # 9,78 \pm 0,04 kan ook een waarde met een marge zijn
            ander, i = [], 0
            while i < len(boek):
                ander += [Getal(boek[i].plusmin[0]), Getal(boek[i].plusmin[1])] if boek[i].plusmin else [boek[i]]
                i += 2 if boek[i].plusmin else 1
            lijsten.append(ander)
        meldingen = []
        for lijst in lijsten:
            try:
                melding = lijst_past(lijst, v, nk, tol)
            except Onzeker as e:
                meldingen.append(e)
                continue
            if melding in (None, GEVONDEN):
                return melding
            meldingen.append(melding)
        if any(isinstance(m, Onzeker) for m in meldingen):
            if gevonden(soort, nk, antwoord, tol):
                return GEVONDEN
            raise Onzeker(str(meldingen[0]))
        return meldingen[0]
    raise Onzeker("geen regel")


def secties(hoofdstuk):
    if not hoofdstuk.exists():
        return None
    tekst = re.sub(r"(?<!\\)%.*", "", hoofdstuk.read_text(encoding="utf-8"))
    return len(re.findall(r"\\section\{", tekst))


def kijk_nakijken(nk, antwoord, waar, tel=None, overgeslagen=None):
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
    if fout or soort == "keuze" or antwoord is None or tel is None:
        return fout
    try:
        melding = vergelijk(soort, nk, antwoord)
    except NIET_TE_LEZEN as e:
        tel[soort][2] += 1
        if overgeslagen is not None:
            overgeslagen.append(f"{waar}: {soort} ({e}): {str(antwoord)[:120]!r}")
        return fout
    if melding == GEVONDEN:
        tel[soort][1] += 1
        return fout
    tel[soort][0] += 1
    if melding:
        fout.append(f"{waar}: {melding}: {str(antwoord)!r}")
    return fout


def kijk_stuk(stuk, waar, n_secties, tel=None, overgeslagen=None):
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
        fout += kijk_nakijken(nk, stuk.get("antwoord"), waar, tel, overgeslagen)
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


VERGELEKEN = ("getal", "getallen", "uitdr", "waar")


def kijk_cursus(bron, overgeslagen=None):
    """Kijkt de bank van één cursus na. Geeft (fouten, telling), met telling["vergeleken"][soort] =
    [vergeleken, gevonden, niet vergeleken]."""
    fout = []
    telling = {"oefeningen": 0, "nakijken": 0, "vergeleken": {s: [0, 0, 0] for s in VERGELEKEN}}
    for map_ in ("oefeningen", "oefenbundel"):
        for bestand in sorted((bron / map_).glob("*.yaml")):
            n_secties = secties(bron / "hoofdstukken" / (bestand.stem + ".tex"))
            for oef in yaml.load(bestand.read_text(encoding="utf-8"), Loader=LADER) or []:
                waar = f"{bron.name}/{map_}/{bestand.name} {oef.get('id')}"
                telling["oefeningen"] += 1
                fout += kijk_stuk(oef, waar, n_secties, telling["vergeleken"], overgeslagen)
                telling["nakijken"] += "nakijken" in oef
                for i, deel in enumerate(oef.get("delen") or []):
                    fout += kijk_stuk(deel, f"{waar} deel {chr(97 + i)}", n_secties, telling["vergeleken"], overgeslagen)
                    telling["nakijken"] += "nakijken" in deel
    return fout, telling


def samenvatting(telling):
    """Eén regel: hoeveel keer nakijken per soort naast het antwoord gelegd is."""
    delen_ = [f"{s} {v + g}/{v + g + n}" for s, (v, g, n) in telling["vergeleken"].items() if v + g + n]
    return f"{telling['nakijken']} keer nakijken; vergeleken met het antwoord: " + (", ".join(delen_) or "niets")


def main(argv):
    toon = "--overgeslagen" in argv
    argv = [a for a in argv if a != "--overgeslagen"]
    filter_ = argv[0] if argv else ""
    alle, met, overgeslagen = [], 0, [] if toon else None
    totaal = {s: [0, 0, 0] for s in VERGELEKEN}
    for bron in sorted(HIER.glob("Handboeken/*/cursussen/*")):
        if filter_.lower() not in bron.name.lower():
            continue
        fout, telling = kijk_cursus(bron, overgeslagen)
        alle += fout
        for s, tellers in telling["vergeleken"].items():
            totaal[s] = [a + b for a, b in zip(totaal[s], tellers)]
        if telling["nakijken"]:
            met += 1
            print(f"{bron.name}: {samenvatting(telling)}; {len(fout)} fouten")
    for regel in overgeslagen or []:
        print("  NIET VERGELEKEN", regel)
    for f in alle:
        print("  FOUT", f)
    print(f"{met} cursussen met nakijken. Naast het antwoord gelegd:")
    print(f"  {'':9} {'vergeleken':>10} {'gevonden':>9} {'niet':>6}")
    for s, (v, g, n) in totaal.items():
        print(f"  {s:9} {v:10} {g:9} {n:6}")
    print(f"{len(alle)} fouten")
    return 1 if alle else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
