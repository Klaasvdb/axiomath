"""De kleuren van de hoofdstukken (ontwerpregels, deel Kleur en herkenbaarheid).

Zes kleuren, elk met een donkere tint (uitleg) en een felle tint (opdrachten). De waarden staan in opmaak.tex
(\\definecolor{<kleur>-donker} en \\definecolor{<kleur>-fel}); dit script leest daar alleen de namen.

De volgorde is willekeurig per handboek, maar vast: het zaad is het pad van het handboek onder Handboeken/,
dus elke bouw (en elke versie: handboek, leerkracht, zelfstudie, oefenbundel) geeft dezelfde kleuren.
Tot zes hoofdstukken krijgt elk hoofdstuk een andere kleur; daarna volgt een nieuwe schudding, en twee
opeenvolgende hoofdstukken hebben nooit dezelfde kleur.

Gebruikt door maak-pdf.py (gen/kleuren.tex) en Studiewijzers/maak-studiewijzers.py.
"""
import hashlib
import random
import re
from functools import lru_cache
from pathlib import Path

OPMAAK = Path(__file__).resolve().parent
HANDBOEKEN = OPMAAK.parent / "Handboeken"
AANTAL = 20  # ruim genoeg: het grootste handboek heeft 8 hoofdstukken, plus Gemengd in de oefenbundel


@lru_cache(None)
def namen():
    """De zes kleuren, in de volgorde van opmaak.tex."""
    tekst = (OPMAAK / "opmaak.tex").read_text(encoding="utf-8")
    return tuple(dict.fromkeys(re.findall(r"\\definecolor\{(\w+)-donker\}", tekst)))


def volgorde(map_, aantal=AANTAL):
    """De kleur van hoofdstuk 1, 2, ... van het handboek in map_ (een lijst namen, bv. ['oranje', 'blauw', ...])."""
    pad = Path(map_).resolve()
    try:
        sleutel = pad.relative_to(HANDBOEKEN).as_posix()
    except ValueError:  # een map buiten Handboeken/
        sleutel = pad.name
    rng = random.Random(int(hashlib.sha1(sleutel.encode("utf-8")).hexdigest(), 16))
    kleuren, uit = list(namen()), []
    while len(uit) < aantal:
        blok = kleuren[:]
        rng.shuffle(blok)
        while uit and blok[0] == uit[-1]:
            rng.shuffle(blok)
        uit += blok
    return uit[:aantal]


def tex(map_):
    """De inhoud van gen/kleuren.tex: hd<n> en hf<n> voor elk hoofdstuk (zie \\hoofdstukkleuren in opmaak.tex)."""
    return "% maak-pdf.py, uit Opmaak/kleuren.py: de kleur van elk hoofdstuk van dit handboek\n" \
           f"\\hoofdstukkleuren{{{','.join(volgorde(map_))}}}\n"
