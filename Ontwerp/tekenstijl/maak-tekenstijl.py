"""Bouwt de voorbeelden van de tekenstijl. Vanuit de hoofdmap:

    CHROME=pad/naar/chrome python Ontwerp/tekenstijl/maak-tekenstijl.py

Studiemateriaal/proeven/figuren.js tekent voorbeelden.js (node, met puppeteer-core), en pdflatex maakt er twee bladen mee: pdf/overzicht.pdf
(A3, op ware grootte) en pdf/klein.pdf (A4, elke tekening 6 cm breed). In beelden/ staan die bladen als PNG, in kleur en in grijs zoals op
een schoolkopie. Niets daarvan staat in git.
"""
import shutil
import subprocess
import sys
from pathlib import Path

import pymupdf
from PIL import Image, ImageFilter

MAP = Path(__file__).resolve().parent
BOUW, PDF, BEELDEN = MAP / "bouw", MAP / "pdf", MAP / "beelden"
DPI = 200


def beelden(blad):
    """Het blad als PNG in kleur en in grijs: zonder kleur, wat waziger en met meer contrast, zodat lichte tinten wegvallen
    zoals op een kopie."""
    with pymupdf.open(PDF / f"{blad}.pdf") as doc:
        if len(doc) != 1:
            sys.exit(f"{blad} heeft {len(doc)} bladzijden in plaats van 1")
        p = doc[0].get_pixmap(dpi=DPI)
    kleur = Image.frombytes("RGB", (p.width, p.height), p.samples)
    kleur.save(BEELDEN / f"{blad}-kleur.png")
    grijs = kleur.convert("L").filter(ImageFilter.GaussianBlur(DPI / 250))
    grijs.point([min(255, max(0, round((v - 128) * 1.35 + 150))) for v in range(256)]).save(BEELDEN / f"{blad}-grijs.png")


if __name__ == "__main__":
    for m in (BOUW, PDF, BEELDEN):
        m.mkdir(exist_ok=True)
    subprocess.run(["node", str(MAP / "../../Studiemateriaal/proeven/figuren.js"), str(MAP / "voorbeelden.js"), str(BOUW)], check=True)
    loop = [(b, subprocess.Popen(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"../{b}.tex"], cwd=BOUW, stdout=subprocess.DEVNULL)) for b in ("overzicht", "klein")]
    goed = True
    for blad, p in loop:
        p.wait()
        log = (BOUW / f"{blad}.log").read_text(encoding="utf-8", errors="replace")
        if p.returncode:
            goed = False
            print("FOUT", blad, log[log.find("\n!"):][:600])
            continue
        shutil.copyfile(BOUW / f"{blad}.pdf", PDF / f"{blad}.pdf")
        beelden(blad)
        print("ok  ", blad, *[r for r in log.splitlines() if r.startswith(("Overfull", "Output written"))], sep="\n  ")
    sys.exit(not goed)
