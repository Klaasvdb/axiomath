"""Maakt de formularia: per graad, jaar en pakket één PDF (A4, liefst één bladzijde, hoogstens twee) met de
kernformules die dat pakket in dat jaar ziet. Uitvoeren vanuit de hoofdmap van de repo:

    python Formularia/maak-formularia.py                          alles
    python Formularia/maak-formularia.py --alleen "2de graad/3de jaar/5"     één formularium (ook "2de graad/3de jaar")
    python Formularia/maak-formularia.py --zonder-uitleg          een toetsversie: de formules zonder de uitleg (bij)
    python Formularia/maak-formularia.py --controleer             alleen de controles, zonder PDF's

Gegevens:
- Formularia/<graad>/<jaar>.yaml: de rubrieken en formules (het schema staat in Formularia/README.md).
- Ontwerp/voorkanten/maak-voorkanten.py: de pakketten, hun handboeken en het voorgestelde jaar (jaar_voorstel),
  en via koepeltabel() de richtingen uit Handboeken/koepels.yaml.
- Studiewijzers/lestijden.yaml (`jaar`): waar de studiewijzers een handboek in een ander jaar zetten dan de site.
  Een cursus hoort bij een jaar als de site of de studiewijzer haar in dat jaar zet.
- Opmaak/opmaak.tex: het lettertype en de kleuren; de notatie (\\vect, \\abs, ...) uit notatie.tex van de cursussen.

De PDF's komen in Formularia/<graad>/<jaar>/pakket-<n>.pdf (met --zonder-uitleg: pakket-<n>-zonder-uitleg.pdf) en
horen niet in git. LaTeX bouwt in Formularia/bouw/.
"""
import argparse
import concurrent.futures
import functools
import importlib.util
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

import yaml

MAP = Path(__file__).resolve().parent
HOOFD = MAP.parent
HANDBOEKEN = HOOFD / "Handboeken"
OPMAAK = HOOFD / "Opmaak"
LESTIJDEN = HOOFD / "Studiewijzers" / "lestijden.yaml"
BOUWMAP = MAP / "bouw"  # tijdelijke LaTeX-bestanden (niet in git)
GRAADMAP = {2: "2de graad", 3: "3de graad"}
JAREN = {2: (3, 4), 3: (5, 6)}
FINALITEITNAAM = {"D": "DOORSTROOM", "DA": "DUBBELE FINALITEIT", "A": "ARBEIDSMARKTFINALITEIT"}
MAX_BLADZIJDEN = 2


def _laad(naam, pad):
    spec = importlib.util.spec_from_file_location(naam, pad)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


MV = _laad("maak_voorkanten", HOOFD / "Ontwerp" / "voorkanten" / "maak-voorkanten.py")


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
# Pakketten, handboeken en jaren
# --------------------------------------------------------------------------------------------------------------
def pakketten_van(graad):
    """{nummer: naam van de pakketmap} van een graad."""
    alle = MV.PAKKETTEN_2_ALLE if graad == 2 else MV.PAKKETTEN_3_ALLE
    return {int(p.split()[0]): p for p in alle}


def handboeken_van(graad):
    """{pakketnummer: {cursus: map}}: de cursus is de laatste map ("Analyse/Functies" -> "Functies")."""
    uit = {}
    for p, m, _, _ in MV.ALLE_HANDBOEKEN:
        if MV.graad(p) == graad:
            uit.setdefault(int(p.split()[0]), {})[m.rsplit("/", 1)[-1]] = m
    return uit


def _jaar_studiewijzer(graad):
    """{pakket-id: {cursus: {jaar 1 of 2, ...}}} uit `jaar` in lestijden.yaml, voor alle koepels samen."""
    if not LESTIJDEN.exists():
        return {}
    over = (yaml.safe_load(LESTIJDEN.read_text(encoding="utf-8")) or {}).get("jaar", {}).get(graad, {}) or {}
    uit = {}
    for sleutel, cursussen in over.items():
        pid = str(sleutel).split(":")[1] if ":" in str(sleutel) else str(sleutel)
        for cursus, j in (cursussen or {}).items():
            jaren = {int(x) for x in j.values()} if isinstance(j, dict) else {int(j)}
            uit.setdefault(pid, {}).setdefault(cursus, set()).update(jaren)
    return uit


def jaren_van(graad, nummer, cursus):
    """De leerjaren (3 en/of 4, 5 en/of 6) waarin de cursus in dit pakket valt: het voorstel van de site en de
    studiewijzer samen. Een cursus zonder voorstel valt in beide jaren. Leeg: het pakket heeft de cursus niet."""
    p = pakketten_van(graad)[nummer]
    m = handboeken_van(graad).get(nummer, {}).get(cursus)
    if m is None:
        return set()
    eerste, tweede = JAREN[graad]
    jaren = set()
    voorstel = MV.jaar_voorstel(p, m)
    if voorstel:
        jaren.add(int(voorstel.split("de")[0]))
    sw = _jaar_studiewijzer(graad)
    pid = MV.pakket_id(p)
    for sleutel in (pid, "*"):
        for j in sw.get(sleutel, {}).get(cursus, set()):
            jaren.add(eerste if j == 1 else tweede)
    return jaren or {eerste, tweede}


def richtingen_tekst(graad, nummer):
    """De richtingen van het pakket bij KOV en GO!, uit koepels.yaml (koepeltabel)."""
    pid = MV.pakket_id(pakketten_van(graad)[nummer])
    tabel = koepeltabel()
    per = {k: [r for r, rec in tabel[graad].get(k, {}).items() if str(rec.get("pakket")) == pid] for k in ("KOV", "GO")}
    kov, go = per["KOV"], per["GO"]
    if not kov and not go:
        return ""
    if set(kov) == set(go):
        return f"KOV en GO!: {', '.join(kov)}"
    delen = [f"KOV: {', '.join(kov)}"] if kov else []
    if go and kov and set(kov) < set(go):
        delen.append(f"GO!: dezelfde, en ook {', '.join(r for r in go if r not in kov)}")
    elif go:
        delen.append(f"GO!: {', '.join(go)}")
    return " \\newline ".join(delen)


@functools.cache
def koepeltabel():
    return MV.koepeltabel()


# --------------------------------------------------------------------------------------------------------------
# De bronnen: Formularia/<graad>/<jaar>.yaml
# --------------------------------------------------------------------------------------------------------------
def bronnen():
    return sorted(p for p in MAP.glob("*/*.yaml") if p.parent.name in GRAADMAP.values())


def _pakketlijst(waarde, waar, fouten):
    if waarde is None:
        return None
    if not isinstance(waarde, list) or not all(isinstance(x, int) for x in waarde) or not waarde:
        fouten.append(f"{waar}: pakketten moet een lijst met nummers zijn, bv. [1, 2, 3]")
        return None
    return waarde


def lees(pad):
    """(gegevens, fouten, opmerkingen). Gegevens: {graad, jaar, titel, rubrieken: [{titel, cursus, pakketten,
    formules: [{tex|tekst, bij, pakketten}]}]}, met pakketten al ingevuld en gecontroleerd."""
    fouten, opm = [], []
    naam = pad.relative_to(MAP).as_posix()
    try:
        data = yaml.safe_load(pad.read_text(encoding="utf-8")) or {}
    except yaml.YAMLError as e:
        return None, [f"{naam}: geen geldige YAML ({e})"], opm
    onbekend = set(data) - {"graad", "jaar", "titel", "rubrieken"}
    if onbekend:
        fouten.append(f"{naam}: onbekende sleutels {sorted(onbekend)}")
    graad, jaar = data.get("graad"), data.get("jaar")
    if graad not in JAREN:
        return None, fouten + [f"{naam}: graad moet 2 of 3 zijn"], opm
    if jaar not in JAREN[graad]:
        return None, fouten + [f"{naam}: jaar moet {' of '.join(map(str, JAREN[graad]))} zijn"], opm
    if pad.parent.name != GRAADMAP[graad] or pad.stem != f"{jaar}de jaar":
        fouten.append(f"{naam}: hoort in {GRAADMAP[graad]}/{jaar}de jaar.yaml")
    if "titel" in data and not isinstance(data["titel"], str):
        fouten.append(f"{naam}: titel moet tekst zijn")
    rubrieken = data.get("rubrieken")
    if not isinstance(rubrieken, list) or not rubrieken:
        return None, fouten + [f"{naam}: geen rubrieken"], opm
    pakketten = pakketten_van(graad)
    cursusmap = HANDBOEKEN / GRAADMAP[graad] / "cursussen"
    alle_cursussen = {c for hb in handboeken_van(graad).values() for c in hb}
    uit = {"graad": graad, "jaar": jaar, "titel": data.get("titel") or f"Formularium {jaar}de jaar", "rubrieken": []}
    for i, r in enumerate(rubrieken, 1):
        waar = f"{naam}, rubriek {i}"
        if not isinstance(r, dict):
            fouten.append(f"{waar}: geen woordenboek")
            continue
        onbekend = set(r) - {"titel", "cursus", "pakketten", "formules"}
        if onbekend:
            fouten.append(f"{waar}: onbekende sleutels {sorted(onbekend)}")
        titel, cursus = r.get("titel"), r.get("cursus")
        if not isinstance(titel, str) or not titel.strip():
            fouten.append(f"{waar}: geen titel")
            continue
        waar = f"{naam}, rubriek '{titel}'"
        if not isinstance(cursus, str) or not cursus.strip():
            fouten.append(f"{waar}: geen cursus")
            continue
        if not (cursusmap / cursus).is_dir() and cursus not in alle_cursussen:
            fouten.append(f"{waar}: cursus '{cursus}' bestaat niet in {GRAADMAP[graad]}")
            continue
        # de pakketten met deze cursus in dit jaar
        mogelijk = [n for n in pakketten if jaar in jaren_van(graad, n, cursus)]
        gevraagd = _pakketlijst(r.get("pakketten"), waar, fouten)
        if gevraagd is None:
            gekozen = mogelijk
        else:
            gekozen = []
            for n in gevraagd:
                if n not in pakketten:
                    fouten.append(f"{waar}: pakket {n} bestaat niet in {GRAADMAP[graad]}")
                elif not jaren_van(graad, n, cursus):
                    fouten.append(f"{waar}: '{cursus}' zit niet in de handboeken van pakket {n}")
                elif n not in mogelijk:
                    fouten.append(f"{waar}: '{cursus}' valt in pakket {n} niet in het {jaar}de jaar "
                                  f"(wel in het {' en '.join(f'{j}de' for j in sorted(jaren_van(graad, n, cursus)))})")
                else:
                    gekozen.append(n)
        if not gekozen:
            fouten.append(f"{waar}: geen enkel pakket heeft '{cursus}' in het {jaar}de jaar")
            continue
        formules = []
        for j, f in enumerate(r.get("formules") or [], 1):
            fwaar = f"{waar}, formule {j}"
            if not isinstance(f, dict):
                fouten.append(f"{fwaar}: geen woordenboek")
                continue
            onbekend = set(f) - {"tex", "tekst", "bij", "pakketten"}
            if onbekend:
                fouten.append(f"{fwaar}: onbekende sleutels {sorted(onbekend)}")
            if ("tex" in f) == ("tekst" in f):
                fouten.append(f"{fwaar}: geef tex of tekst (precies één van beide)")
                continue
            inhoud = f.get("tex", f.get("tekst"))
            if not isinstance(inhoud, str) or not inhoud.strip():
                fouten.append(f"{fwaar}: lege formule")
                continue
            if "tex" in f and "$" in inhoud:
                fouten.append(f"{fwaar}: tex is al wiskunde, zonder $")
            if "tekst" in f and inhoud.count("$") % 2:
                fouten.append(f"{fwaar}: oneven aantal $ in tekst")
            if inhoud.count("{") != inhoud.count("}"):
                fouten.append(f"{fwaar}: accolades niet in evenwicht")
            bij = f.get("bij")
            if bij is not None and (not isinstance(bij, str) or bij.count("$") % 2):
                fouten.append(f"{fwaar}: bij moet tekst zijn (met een even aantal $)")
                bij = None
            elif bij and sum(1 for w in re.sub(r"\$[^$]*\$", " ", bij).split() if len(re.sub(r"[^a-zA-Zë]", "", w)) > 1) > 8:
                opm.append(f"{fwaar}: bij is lang ({bij!r}): liefst hoogstens zes woorden")
            fp = _pakketlijst(f.get("pakketten"), fwaar, fouten)
            if fp is not None:
                buiten = [n for n in fp if n not in gekozen]
                if buiten:
                    fouten.append(f"{fwaar}: pakket {', '.join(map(str, buiten))} niet in de rubriek "
                                  f"(rubriek: {', '.join(map(str, gekozen))})")
                fp = [n for n in fp if n in gekozen]
            formules.append({"soort": "tex" if "tex" in f else "tekst", "inhoud": inhoud.strip(), "bij": bij,
                             "pakketten": fp if fp is not None else list(gekozen)})
        if not formules:
            fouten.append(f"{waar}: geen formules")
            continue
        uit["rubrieken"].append({"titel": titel.strip(), "cursus": cursus, "pakketten": gekozen, "formules": formules})
    return uit, fouten, opm


def formularia(bronlijst):
    """[(graad, jaar, pakket, titel, [(rubriektitel, cursus, [formules])])]: alleen pakketten met formules."""
    uit = []
    for b in bronlijst:
        for n in sorted(pakketten_van(b["graad"])):
            rubrieken = []
            for r in b["rubrieken"]:
                fs = [f for f in r["formules"] if n in f["pakketten"]]
                if n in r["pakketten"] and fs:
                    rubrieken.append((r["titel"], r["cursus"], fs))
            if rubrieken:
                uit.append((b["graad"], b["jaar"], n, b["titel"], rubrieken))
    return uit


# --------------------------------------------------------------------------------------------------------------
# LaTeX
# --------------------------------------------------------------------------------------------------------------
def kleuren():
    opmaak = (OPMAAK / "opmaak.tex").read_text(encoding="utf-8")
    return "\n".join(re.findall(r"\\definecolor\{(?:inkt|grijs|lijngrijs)\}\{HTML\}\{[0-9A-F]{6}\}", opmaak))


def accentkleuren(graad):
    if graad == 2:
        return MV.KLEUR_2
    opmaak = (OPMAAK / "opmaak.tex").read_text(encoding="utf-8")
    m = re.search(r"\\providecommand\{\\omslagaccent\}\{(\w+)\}\\providecommand\{\\omslagfel\}\{(\w+)\}", opmaak)
    return m.group(1), m.group(2)


# Notatie die elk formularium kent (zoals in de notatie.tex van de cursussen). Daarna komen de eenvoudige macro's uit
# notatie.tex van de gebruikte cursussen, als \providecommand: wat hier staat, gaat voor.
NOTATIE = r"""\providecommand{\N}{\mathbb{N}}\providecommand{\Z}{\mathbb{Z}}\providecommand{\Q}{\mathbb{Q}}
\providecommand{\R}{\mathbb{R}}\providecommand{\C}{\mathbb{C}}
\providecommand{\abs}[1]{\lvert #1\rvert}\providecommand{\lengte}[1]{\lvert #1\rvert}
\providecommand{\norm}[1]{\lVert #1\rVert}\providecommand{\vect}[1]{\overrightarrow{#1}}
\providecommand{\nulvec}{\vect{0}}\providecommand{\vc}[2]{({#1}, {#2})}
\providecommand{\hoek}[1]{\widehat{#1}}\providecommand{\drieh}[1]{\triangle #1}\providecommand{\gv}{\sim}
\providecommand{\boog}[1]{\overset{\frown}{#1}}
\providecommand{\xbar}{\overline{x}}\providecommand{\ybar}{\overline{y}}
\providecommand{\Me}{\mathrm{Me}}\providecommand{\Mo}{\mathrm{Mo}}
\providecommand{\IKA}{\mathrm{IKA}}\providecommand{\VB}{\mathrm{VB}}
\providecommand{\niet}{\neg}\providecommand{\en}{\wedge}\providecommand{\of}{\vee}
\providecommand{\dan}{\Rightarrow}\providecommand{\asa}{\Leftrightarrow}
\providecommand{\minf}{{-\infty}}\providecommand{\pinf}{{+\infty}}
\providecommand{\ivgg}[2]{\mathopen{[}{#1}{,}\;{#2}\mathclose{]}}
\providecommand{\ivgo}[2]{\mathopen{[}{#1}{,}\;{#2}\mathclose{[}}
\providecommand{\ivog}[2]{\mathopen{]}{#1}{,}\;{#2}\mathclose{]}}
\providecommand{\ivoo}[2]{\mathopen{]}{#1}{,}\;{#2}\mathclose{[}}
\providecommand{\dom}{\operatorname{dom}}\providecommand{\ber}{\operatorname{ber}}
\providecommand{\gr}{\operatorname{gr}}\providecommand{\e}{\mathrm{e}}
\providecommand{\stelsel}[2]{\left\{\renewcommand{\arraystretch}{1.2}\begin{array}{@{}r@{}>{{}}l@{}}#1\\#2\end{array}\right.}
"""

DEFINITIE = re.compile(r"\\(?:re)?newcommand\*?\s*\{?\\([A-Za-z]+)\}?((?:\s*\[[^\]]*\])*)\s*\{")
OPERATOR = re.compile(r"\\DeclareMathOperator\*?\s*\{\\([A-Za-z]+)\}\s*\{([^{}]*)\}")
NIET_IN_FORMULE = ("tikz", "pgf", "\\draw", "\\node", "\\foreach", "\\fill", "\\path", "\\begin{", "\\lstset", "@")


def _sluit(tekst, open_):
    diepte, i = 1, open_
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
                return i
        i += 1
    return None


def cursusnotatie(graad, cursussen):
    """De eenvoudige macro's (geen figuren) uit notatie.tex van de cursussen, als \\providecommand."""
    regels = []
    for c in dict.fromkeys(cursussen):
        pad = HANDBOEKEN / GRAADMAP[graad] / "cursussen" / c / "notatie.tex"
        if not pad.exists():
            continue
        tekst = "\n".join(re.sub(r"(?<!\\)%.*", "", r) for r in pad.read_text(encoding="utf-8").splitlines())
        for m in DEFINITIE.finditer(tekst):
            einde = _sluit(tekst, m.end())
            if einde is None:
                continue
            lijf = tekst[m.end():einde]
            if any(x in lijf for x in NIET_IN_FORMULE):
                continue
            regels.append(f"\\providecommand{{\\{m.group(1)}}}{m.group(2).strip()}{{{lijf}}}")
        for m in OPERATOR.finditer(tekst):
            regels.append(f"\\providecommand{{\\{m.group(1)}}}{{\\operatorname{{{m.group(2)}}}}}")
    return "\n".join(regels)


def tex_tekst(s):
    """Gewone tekst (titels, richtingen) veilig voor LaTeX; $...$ blijft wiskunde."""
    delen = re.split(r"(\$[^$]*\$)", s)
    vervang = {"&": r"\&", "%": r"\%", "#": r"\#", "_": r"\_"}
    # B+S'' blijft twee apostrofs (anders maakt TeX er een aanhalingsteken van), zoals in Opmaak/pakketten.py
    return "".join(d if d.startswith("$") else "".join(vervang.get(c, c) for c in d).replace("''", "'{}'")
                   for d in delen)


def tekst_met_procent(s):
    """Een bij of tekst uit de YAML: wiskunde tussen $ blijft, een % buiten wiskunde wordt \\%."""
    delen = re.split(r"(\$[^$]*\$)", s)
    return "".join(d if d.startswith("$") else re.sub(r"(?<!\\)%", r"\\%", d) for d in delen)


VOORAF = r"""\documentclass[@@GROOTTE@@,a4paper]{article}
\usepackage[a4paper,left=1.3cm,right=1.3cm,top=1.2cm,bottom=1.5cm,footskip=7mm]{geometry}
\usepackage[dutch]{babel}
\usepackage{amsmath,amssymb}
\usepackage[T1]{fontenc}
\usepackage[default]{sourcesanspro}
\usepackage{newtxsf}
\renewcommand{\familydefault}{\sfdefault}
\usepackage{icomma}
\usepackage{ragged2e}
\usepackage{array}
\usepackage{xcolor}
\usepackage{tikz}
\usepackage{multicol}
\usepackage{fancyhdr}
\usepackage{needspace}
\usepackage{graphicx}
\usepackage{refcount}
\usepackage[hidelinks]{hyperref}
@@KLEUREN@@
\definecolor{accent}{HTML}{@@ACCENT@@}\definecolor{fel}{HTML}{@@FEL@@}
@@NOTATIE@@
\setlength{\parindent}{0pt}\setlength{\parskip}{0pt}\frenchspacing
\setlength{\columnsep}{7mm}\setlength{\columnseprule}{.4pt}\renewcommand{\columnseprulecolor}{\color{fel}}
\pagestyle{fancy}\fancyhf{}\renewcommand{\headrulewidth}{0pt}
\fancyfoot[L]{\sffamily\scriptsize\color{grijs}@@VOET@@}
\fancyfoot[R]{\sffamily\scriptsize\color{grijs}\ifnum\getpagerefnumber{laatste}>1 \thepage/\getpagerefnumber{laatste}\fi}
% een rubriek: titel in de kleur van de graad, met een lijn
\newcommand{\rubriek}[1]{\par\addvspace{3.4mm}\needspace{6\baselineskip}{\color{accent}\bfseries\large #1}\par\nobreak
  \vspace{.8mm}{\color{fel}\hrule height 1.2pt}\nobreak\vspace{.6mm}}
% een formule met uitleg: links de uitleg, rechts de formule; is de formule te breed, dan de uitleg erboven
% en de formule in het midden van de kolom
\newlength{\uitlegbreedte}\setlength{\uitlegbreedte}{.158\textwidth}
\newcommand{\uitleg}{\footnotesize\color{grijs}\RaggedRight\hyphenpenalty=2000\exhyphenpenalty=2000\relax}
\newsavebox{\formbox}
\newcommand{\formule}[2]{\par\sbox{\formbox}{$\displaystyle #2$}%
  \ifdim\wd\formbox>\dimexpr\linewidth-\uitlegbreedte-2mm\relax
    \addvspace{2.8mm}\if\relax\detokenize{#1}\relax\else{\uitleg #1\par}\nopagebreak\vspace{.6mm}\fi
    \noindent\hfil\usebox{\formbox}\hfil\par
  \else
    \addvspace{2mm}\begin{minipage}[c]{\uitlegbreedte}\uitleg #1\end{minipage}\hspace{2mm}%
    \begin{minipage}[c]{\dimexpr\linewidth-\uitlegbreedte-2mm\relax}\usebox{\formbox}\end{minipage}\par
  \fi\addvspace{2mm}}
\newcommand{\formulekaal}[1]{\par\addvspace{1.6mm}\hspace*{3mm}$\displaystyle #1$\par\addvspace{1.6mm}}
\newcommand{\regel}[2]{\par\addvspace{2mm}\begin{minipage}[t]{\uitlegbreedte}\uitleg #1%
  \end{minipage}\hspace{2mm}\begin{minipage}[t]{\dimexpr\linewidth-\uitlegbreedte-2mm\relax}\RaggedRight
  \hyphenpenalty=5000\relax #2\end{minipage}\par\addvspace{2mm}}
\newcommand{\regelkaal}[1]{\par\addvspace{1.6mm}\hspace*{3mm}\begin{minipage}[t]{\dimexpr\linewidth-3mm\relax}\RaggedRight
  #1\end{minipage}\par\addvspace{1.6mm}}
\renewcommand{\arraystretch}{1.15}
\begin{document}
"""


def kop(graad, jaar, nummer, titel):
    p = pakketten_van(graad)[nummer]
    fin = MV.finaliteit(p)
    naam = MV.pakket_naam(p)
    richtingen = richtingen_tekst(graad, nummer)
    logo = os.path.relpath(HOOFD / "Ontwerp" / "logo" / "axiomath-logo-wit.pdf", BOUWMAP).replace(os.sep, "/")
    return rf"""\noindent\begin{{tikzpicture}}
\node[fill=accent,anchor=north west,inner xsep=4mm,inner ysep=2.6mm,text width=\linewidth-8mm,align=left,text=white,
  minimum height=19mm] (band) at (0,0) {{{{\color{{fel}}\bfseries\small {tex_tekst(titel.upper())} \textperiodcentered\ {graad}DE GRAAD {FINALITEITNAAM[fin]}}}\par\vspace{{.8mm}}
  {{\bfseries\LARGE Pakket {nummer} \textperiodcentered\ {tex_tekst(naam)}}}\par\vspace{{.8mm}}
  \parbox{{\dimexpr\linewidth-34mm\relax}}{{\RaggedRight\footnotesize {tex_tekst(richtingen)}}}}};
\node[anchor=north east,inner sep=0] at ([xshift=-4mm,yshift=-3mm]band.north east)
  {{\includegraphics[height=7mm]{{{logo}}}}};
\end{{tikzpicture}}\par\vspace{{2mm}}
"""


def formuletekst(f, met_uitleg):
    """Met uitleg staat elke formule in de kolom naast de uitleg (ook zonder bij, zodat alles uitlijnt)."""
    bij = tekst_met_procent(f["bij"] or "")
    if f["soort"] == "tex":
        inhoud = f["inhoud"]
        if "\\\\" in inhoud and "\\begin" not in inhoud:
            inhoud = rf"\begin{{gathered}}{inhoud}\end{{gathered}}"
        return rf"\formule{{{bij}}}{{{inhoud}}}" if met_uitleg else rf"\formulekaal{{{inhoud}}}"
    tekst = tekst_met_procent(f["inhoud"])
    return rf"\regel{{{bij}}}{{{tekst}}}" if met_uitleg else rf"\regelkaal{{{tekst}}}"


def document(graad, jaar, nummer, titel, rubrieken, met_uitleg=True):
    a, f = accentkleuren(graad)
    p = pakketten_van(graad)[nummer]
    voet = (f"Axiomath \\textperiodcentered\\ {tex_tekst(titel)}, {graad}de graad, pakket {nummer} "
            f"({tex_tekst(MV.pakket_naam(p))}){'' if met_uitleg else ', zonder uitleg'} \\textperiodcentered\\ "
            r"vrij en niet-commercieel: CC BY-NC-SA 4.0 \textperiodcentered\ axiomath.be")
    aantal = sum(len(fs) for _, _, fs in rubrieken)
    grootte = "12pt" if aantal <= 16 else "11pt" if aantal <= 22 else "10pt"  # weinig formules: groter
    tekst = (VOORAF.replace("@@GROOTTE@@", grootte).replace("@@KLEUREN@@", kleuren()).replace("@@ACCENT@@", a).replace("@@FEL@@", f)
             .replace("@@NOTATIE@@", NOTATIE + cursusnotatie(graad, [c for _, c, _ in rubrieken]))
             .replace("@@VOET@@", voet))
    tekst += kop(graad, jaar, nummer, titel)
    tekst += "\\begin{multicols}{2}\\raggedcolumns\n"
    for rtitel, _, fs in rubrieken:
        tekst += f"\\rubriek{{{tex_tekst(rtitel)}}}\n"
        tekst += "\n".join(formuletekst(x, met_uitleg) for x in fs) + "\n"
    tekst += "\\end{multicols}\n\\label{laatste}\n\\end{document}\n"
    return tekst


def doel(graad, jaar, nummer, met_uitleg=True):
    return MAP / GRAADMAP[graad] / f"{jaar}de jaar" / f"pakket-{nummer}{'' if met_uitleg else '-zonder-uitleg'}.pdf"


def maak_pdf(item, met_uitleg=True):
    """Bouwt één formularium. Geeft (pad, aantal bladzijden)."""
    graad, jaar, nummer, titel, rubrieken = item
    BOUWMAP.mkdir(exist_ok=True)
    naam = f"g{graad}-j{jaar}-p{nummer}{'' if met_uitleg else '-kaal'}"
    (BOUWMAP / f"{naam}.tex").write_text(document(graad, jaar, nummer, titel, rubrieken, met_uitleg), encoding="utf-8")
    for _ in range(2):  # tweede ronde: het aantal bladzijden in de voet
        r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"{naam}.tex"], cwd=BOUWMAP,
                           capture_output=True, text=True, encoding="latin-1", errors="replace")
        if r.returncode:
            print(r.stdout[-3000:])
            raise SystemExit(f"LaTeX-fout in {BOUWMAP.relative_to(HOOFD)}/{naam}.tex")
    log = (BOUWMAP / f"{naam}.log").read_text(encoding="latin-1")
    te_breed = re.findall(r"Overfull \\hbox \((\d+(?:\.\d+)?)pt too wide\)", log)
    pad = doel(graad, jaar, nummer, met_uitleg)
    pad.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(BOUWMAP / f"{naam}.pdf", pad)
    m = re.search(r"Output written on .*?\((\d+) pages?", log)
    return pad, int(m.group(1)) if m else 0, max((float(x) for x in te_breed), default=0)


# --------------------------------------------------------------------------------------------------------------
def kies(items, alleen):
    """--alleen "2de graad/3de jaar/5", "2de graad/3de jaar" of "2de graad" (ook "2/3/5")."""
    if not alleen:
        return items
    gevraagd = [re.sub(r"\D", "", d.split()[0]) if d.strip() else "" for d in alleen.strip("/").split("/")]
    return [it for it in items if all(g == str(e) for g, e in zip(gevraagd, it[:3]))]


def main():
    parser = argparse.ArgumentParser(description="Maakt de formularia (zie de uitleg bovenaan dit script).")
    parser.add_argument("--alleen", help='alleen dit formularium: "2de graad/3de jaar/5" (of een graad of jaar)')
    parser.add_argument("--controleer", action="store_true", help="alleen controleren, geen PDF's")
    parser.add_argument("--zonder-uitleg", action="store_true",
                        help="de formules zonder uitleg (bij), bv. voor een toets: pakket-<n>-zonder-uitleg.pdf")
    parser.add_argument("--parallel", type=int, default=6, help="zoveel PDF's tegelijk bouwen")
    args = parser.parse_args()
    fouten, opmerkingen, gelezen = [], [], []
    for pad in bronnen():
        data, f, o = lees(pad)
        fouten += f
        opmerkingen += o
        if data:
            gelezen.append(data)
    items = kies(formularia(gelezen), args.alleen)
    print(f"{'formularium':28} {'rubrieken':>9} {'formules':>8}")
    for g, j, n, _, rub in items:
        print(f"{GRAADMAP[g]}/{j}de jaar/pakket {n:<4} {len(rub):>9} {sum(len(fs) for _, _, fs in rub):>8}")
    for o in opmerkingen:
        print(f"  let op: {o}")
    if fouten:
        print("\n".join(f"  FOUT {f}" for f in fouten))
    else:
        print(f"controle: {len(bronnen())} bronnen, elke cursus bestaat en zit in dat jaar in de handboeken van het pakket")
    if not items:
        sys.exit(f"geen formularium gevonden{' voor ' + args.alleen if args.alleen else ''}")
    if args.controleer:
        sys.exit(1 if fouten else 0)
    if not pdflatex_in_pad():
        sys.exit("pdflatex niet gevonden: zet TeX Live in het PATH")
    met_uitleg = not args.zonder_uitleg
    with concurrent.futures.ThreadPoolExecutor(args.parallel) as pool:
        resultaten = list(pool.map(lambda it: maak_pdf(it, met_uitleg), items))
    for pad, blz, breed in resultaten:
        if blz > MAX_BLADZIJDEN:
            fouten.append(f"{pad.relative_to(MAP)}: {blz} bladzijden (hoogstens {MAX_BLADZIJDEN})")
        if breed > 1:
            fouten.append(f"{pad.relative_to(MAP)}: een formule is {breed:.0f}pt te breed voor de kolom")
    een = sum(1 for _, blz, _ in resultaten if blz == 1)
    print(f"{len(resultaten)} PDF's in {MAP.relative_to(HOOFD)}/ ({een} van één bladzijde, "
          f"{len(resultaten) - een} van twee)")
    if fouten:
        print("\n".join(f"  FOUT {f}" for f in fouten))
    sys.exit(1 if fouten else 0)


if __name__ == "__main__":
    main()
