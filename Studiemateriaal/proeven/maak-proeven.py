"""Bouwt de proeven voor fysica en chemie. Vanuit de hoofdmap:

    CHROME=pad/naar/chrome python Studiemateriaal/proeven/maak-proeven.py

figuren.js tekent de figuren (node, met puppeteer-core) en pdflatex maakt pdf/fysica.pdf en pdf/chemie.pdf. De pagina's
fysica.html en chemie.html gebruiken dezelfde tekeningen en openen met een dubbelklik.
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

MAP = Path(__file__).resolve().parent
goed = True
(MAP / "pdf").mkdir(exist_ok=True)
subprocess.run(["node", str(MAP / "figuren.js")], check=True)
omgeving = {**os.environ, "TEXINPUTS": os.pathsep.join([str(MAP), str(MAP.parent / "voorbeelden"), ""])}
loop = [(v, subprocess.Popen(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "-output-directory=bouw", f"{v}.tex"], cwd=MAP, env=omgeving,
                             stdout=subprocess.DEVNULL)) for v in ("fysica", "chemie")]
for vak, p in loop:
    p.wait()
    log = (MAP / "bouw" / f"{vak}.log").read_text(encoding="utf-8", errors="replace")
    if p.returncode:
        goed = False
        print("FOUT", vak, log[log.find("\n!"):][:600])
        continue
    shutil.copyfile(MAP / "bouw" / f"{vak}.pdf", MAP / "pdf" / f"{vak}.pdf")
    print("ok  ", vak, *[r for r in log.splitlines() if r.startswith(("Overfull", "Output written"))], sep="\n  ")
sys.exit(not goed)
