"""Bouwt de voorbeelden van het studiemateriaal (Functies, hoofdstuk 2, pakket 5). Vanuit de hoofdmap:

    python Studiemateriaal/voorbeelden/maak-voorbeelden.py [4c 8]

De PDF's komen in Studiemateriaal/voorbeelden/pdf/, de hulpbestanden in bouw/ (allebei niet in git). De bron van de
toets staat in Studiemateriaal/prive/, ook niet in git: wie ze niet heeft, bouwt de rest.
"""
import concurrent.futures
import os
import shutil
import subprocess
import sys
from pathlib import Path

MAP = Path(__file__).resolve().parent
BOUW, PDF, PRIVE = MAP / "bouw", MAP / "pdf", MAP.parent / "prive"
NOTATIE = MAP.parent.parent / "Handboeken" / "2de graad" / "cursussen" / "Functies" / "notatie.tex"
STUKKEN = {  # pdf: (bron, wat ervoor komt)
    "1 lesstarters": ("lesstarters", ""),
    "2 instaptest en herhaalbladen": ("instaptest", ""),
    "4a denkvragen, projectie": ("denkvragen", r"\def\projectie{}\def\welk{vragen}"),
    "4b denkvragen, kaartjes": ("denkvragen", r"\def\welk{kaartjes}"),
    "4c denkvragen, leerkracht": ("denkvragen", r"\def\welk{leerkracht}"),
    "6 afbouwblad": ("afbouwblad", ""),
    "8 toets A en B, sleutel en foutenanalyse": ("toets", ""),
}


def bouw(naam):
    bron, vooraf = STUKKEN[naam]
    job = "s" + naam.split()[0]
    omgeving = {**os.environ, "TEXINPUTS": f"{MAP}{os.pathsep}{BOUW}{os.pathsep}{PRIVE}{os.pathsep}"}
    # Eén ronde volstaat: er zijn geen verwijzingen of overlays
    r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"-jobname={job}", rf"{vooraf}\input{{{bron}.tex}}"],
                       cwd=BOUW, env=omgeving, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode:
        return naam, False, r.stdout[r.stdout.find("\n!"):][:500]
    shutil.copyfile(BOUW / f"{job}.pdf", PDF / f"{naam}.pdf")
    log = (BOUW / f"{job}.log").read_text(encoding="utf-8", errors="replace")
    return naam, True, "\n".join(l for l in log.splitlines() if l.startswith("Overfull"))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    BOUW.mkdir(exist_ok=True)
    PDF.mkdir(exist_ok=True)
    # Stukken voor andere pakketten eruit: hier alleen pakket 5
    sys.path.insert(0, str(MAP.parent.parent / "Opmaak"))
    import pakketten
    tekst = NOTATIE.read_text(encoding="utf-8")
    (BOUW / "notatie-functies.tex").write_text(pakketten.kies(tekst, 5, "2de graad, pakket 5"), encoding="utf-8")
    kies = [n for n in STUKKEN if len(sys.argv) < 2 or n.split()[0] in sys.argv[1:]]  # bv. "4c 8": alleen die
    for n in [n for n in kies if not any((m / f"{STUKKEN[n][0]}.tex").is_file() for m in (MAP, PRIVE))]:
        print("--  ", n, "(bron niet op deze computer)")
        kies.remove(n)
    goed = True
    with concurrent.futures.ThreadPoolExecutor(min(7, os.cpu_count() or 4)) as pool:
        for naam, ok, meld in pool.map(bouw, kies):
            goed &= ok
            print("ok  " if ok else "FOUT", naam, meld)
    sys.exit(not goed)
