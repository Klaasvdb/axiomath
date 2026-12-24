"""De oefenpagina (test) voor Natuurwetenschappen, 2de graad, pakket 5. Vanuit de hoofdmap:

    python Studiemateriaal/online-oefenen/maak-oefenen.py

Leest de bank van vijf cursussen (oefeningen/ en oefenbundel/) zoals pakket 5 ze ziet, neemt elke deelvraag met
`nakijken` die zonder figuur kan, en schrijft vragen.js. De omzetting en het nakijken komen uit Website/maak-site.py en
Website/assets/oefen.js. Pas de oefeningen aan in de bank, nooit in vragen.js.
"""
import importlib.util
import json
import re
import sys
from pathlib import Path

import yaml

MAP = Path(__file__).resolve().parent
REPO = MAP.parent.parent
_spec = importlib.util.spec_from_file_location("maak_site", REPO / "Website" / "maak-site.py")
site = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(site)

GRAAD, PAKKET = REPO / "Handboeken" / "2de graad", 5
CURSUSSEN = ["Reële getallen", "Eerstegraadsvergelijkingen", "Functies", "Stelsels", "Driehoeksmeting"]
OVER = re.compile(r"\\[A-Za-z]+|[{}]")  # LaTeX buiten de formules die de pagina niet kent


class NietOnline(Exception):
    pass


def argument(t, i):
    """Leest [..] of {..} vanaf plaats i (spaties overgeslagen). Geeft (inhoud, einde)."""
    while t[i].isspace():
        i += 1
    if t[i] == "[":
        j = t.index("]", i)
        return t[i + 1:j], j + 1
    j = site.binnen_haakjes(t, i)
    return t[i + 1:j], j + 1


def tabellen(t, om, bewaard):
    r"""\waardetabel[x][y]{n}{..}{..} wordt een HTML-tabel, bewaard onder een merkteken tot de rest omgezet is."""
    while (p := t.find(r"\waardetabel")) >= 0:
        i, koppen = p + len(r"\waardetabel"), ["$x$", "$f(x)$"]
        for k in (0, 1):
            if t[i] == "[":
                koppen[k], i = argument(t, i)
        _, i = argument(t, i)
        rijen = []
        for k in (0, 1):
            inhoud, i = argument(t, i)
            cellen = ["…" if r"\vak" in c else f"${c.strip()}$" for c in inhoud.split("&")]
            rijen.append(f"<tr><th>{om.html(koppen[k])}</th>" + "".join(f"<td>{c}</td>" for c in cellen) + "</tr>")
        bewaard.append(f'<table class="wt">{"".join(rijen)}</table>')
        t = f"{t[:p]}@@{len(bewaard) - 1}@@{t[i:]}"
    return t


def html(t, om):
    if not t:
        return ""
    if "tikzpicture" in t or r"\begin{" in re.sub(r"\$[^$]*\$", "", t):
        raise NietOnline("figuur of omgeving")
    bewaard = []
    t = tabellen(t, om, bewaard)
    t = re.sub(r"\\(par|smallskip|medskip|noindent)(?![A-Za-z])|\\[vh]space\*?\{[^}]*\}", " ", t)
    t = re.sub(r"\\(textit|emph)\{([^}]*)\}", r"\2", t)
    t = re.sub(r"\\eur(?![A-Za-z])(\{\})?|\\texteuro(\{\})?", "€", t)
    uit = om.html(re.sub(r"\\blokkop\{([^}]*)\}", r"\\textbf{\1.}", t))
    if OVER.search(re.sub(r"\$[^$]*\$", "", uit)):
        raise NietOnline("LaTeX buiten een formule")
    return re.sub(r"@@(\d+)@@", lambda m: bewaard[int(m.group(1))], uit)


def vragen(bestand, om, waarschuwingen, weg):
    for oef in yaml.safe_load(bestand.read_text(encoding="utf-8")) or []:
        if PAKKET not in oef.get("pakketten", [PAKKET]):
            continue
        for nr, deel in enumerate(oef.get("delen") or [None]):
            stuk = deel or oef
            if not stuk.get("nakijken") or PAKKET not in stuk.get("pakketten", [PAKKET]):
                continue
            plaats = f"{oef['id']}{'-' + str(nr + 1) if deel else ''}"
            try:
                if oef.get("figuur") or stuk.get("figuur"):
                    raise NietOnline("figuur")
                v = {"id": plaats, "n": oef.get("niveau") or 1, "s": oef.get("sectie") or 99,
                     "o": html(oef.get("opgave"), om), "a": html(stuk.get("antwoord"), om),
                     "c": site.controle(stuk, om, plaats, waarschuwingen)}
                if deel:
                    v["d"] = html(deel["opgave"], om)
                if u := stuk.get("uitwerking"):
                    try:
                        v["u"] = html(u, om)
                    except NietOnline:
                        pass
                yield v
            except NietOnline as e:
                weg[str(e)] = weg.get(str(e), 0) + 1


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    om, uit, waarschuwingen, weg = site.Omzetter([]), [], [], {}
    for cursus in CURSUSSEN:
        bron = GRAAD / "cursussen" / cursus
        hoofdstukken = []
        for tex in sorted((bron / "hoofdstukken").glob("*.tex")):
            bron_tex = site.pakketten.kies(tex.read_text(encoding="utf-8"), PAKKET)
            kop = re.search(r"\\mychapter\{(\d+)\}", bron_tex)
            titel = om.html(argument(bron_tex, kop.end())[0])
            lijst = [v for m in ("oefeningen", "oefenbundel") if (b := bron / m / f"{tex.stem}.yaml").is_file()
                     for v in vragen(b, om, waarschuwingen, weg)]
            hoofdstukken.append({"nr": int(kop[1]), "titel": titel, "vragen": lijst})
            met = sum("fouten" in v["c"] for v in lijst)
            print(f"{cursus} {kop[1]}, {titel}: {len(lijst)} vragen, {met} met uitleg bij een typische fout")
        uit.append({"titel": cursus, "hoofdstukken": hoofdstukken})
    (MAP / "vragen.js").write_text("// Gemaakt door maak-oefenen.py uit de oefeningenbank. Niet met de hand aanpassen.\n"
                                   f"window.OEFENEN = {json.dumps(uit, ensure_ascii=False, separators=(',', ':'))};\n", encoding="utf-8")
    print("Niet online:", weg, *waarschuwingen, sep="\n  ")


if __name__ == "__main__":
    main()
