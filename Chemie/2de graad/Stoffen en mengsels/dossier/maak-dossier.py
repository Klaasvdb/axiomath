"""Bouwt het dossier (pdflatex): python maak-dossier.py. De opmaak komt van Studiemateriaal/proeven/stijl-proef.tex."""
import os
import subprocess
import sys
from pathlib import Path

MAP = Path(__file__).resolve().parent
STUDIE = MAP.parents[3] / "Studiemateriaal"
omgeving = {**os.environ, "TEXINPUTS": os.pathsep.join([str(STUDIE / "proeven"), str(STUDIE / "voorbeelden"), ""])}
for _ in range(2):
    p = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "pfas.tex"], cwd=MAP, env=omgeving, stdout=subprocess.DEVNULL)
log = (MAP / "pfas.log").read_text(encoding="utf-8", errors="replace")
print(*[r for r in log.splitlines() if r.startswith(("!", "Overfull", "Output written"))], sep="\n")
for eind in (".aux", ".log", ".out"):
    (MAP / f"pfas{eind}").unlink(missing_ok=True)
sys.exit(p.returncode)
