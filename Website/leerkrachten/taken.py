"""De taakjes van het Werkplan: taken.yaml (hoofdmap) uitgeschreven per cursus of per hoofdstuk.

    py -3.13 -P taken.py            schrijft server/app/taken.json en toont hoeveel er zijn (maak.py doet dat ook)

De velden staan bovenaan taken.yaml. Een taakje krijgt een vast id, zoals extra-2g-stelsels-01-grafisch: daaraan hangen
op de server het slot en de stand (lib.php). Hernoem je een hoofdstuk, dan is het een nieuw taakje.
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import yaml

HIER = Path(__file__).resolve().parent
REPO = HIER.parent.parent
UIT = HIER / "server" / "app" / "taken.json"
VELDEN = {"id", "plan", "titel", "tekst", "per", "graad", "status", "cursussen", "behalve", "pakketten", "bundel"}


def slug(t):
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def gekozen(graad, naam):
    """De hoofdstukken die minstens één handboek van de cursus kiest (\\hoofdstuk{nr}{bestand} in handboek.tex)."""
    uit = set()
    for f in (REPO / "Handboeken" / f"{graad}de graad").glob(f"**/{naam}/handboek.tex"):
        uit |= set(re.findall(r"^[^%\n]*\\hoofdstuk\{\d+\}\{([^}]+)\}", f.read_text(encoding="utf-8"), re.M))
    return uit


def cursussen():
    """Elke cursus met haar map, hoofdstukken, pakketten (nummers binnen de graad) en stadia (voortgang.yaml)."""
    stand = {}
    for sleutel, status in yaml.safe_load((REPO / "voortgang.yaml").read_text(encoding="utf-8"))["handboeken"].items():
        pakket, naam = sleutel.split("/")[0], sleutel.split("/")[-1]
        graad = 2 if pakket.startswith("2g") else 3
        s = stand.setdefault((graad, naam), {"pakketten": set(), "stadia": set()})
        s["pakketten"].add(int(pakket.removeprefix("2g")))
        s["stadia"].add(status)
    uit = []
    for graad in (2, 3):
        for m in sorted((REPO / "Handboeken" / f"{graad}de graad" / "cursussen").iterdir()):
            if (m / "hoofdstukken").is_dir():
                kies = gekozen(graad, m.name)
                uit.append({"graad": graad, "naam": m.name, "map": m,
                            "hoofdstukken": [h for h in sorted((m / "hoofdstukken").glob("*.tex")) if h.stem in kies],
                            **stand.get((graad, m.name), {"pakketten": set(), "stadia": set()})})
    return uit


def hoofdstuktitel(bestand):
    """De naam van het bestand, leesbaar: 02-boomdiagrammen wordt 'boomdiagrammen (02)'."""
    nr, _, naam = bestand.stem.partition("-")
    return f"{naam.replace('-', ' ')} ({nr})" if naam else bestand.stem


def past(r, c):
    return (r.get("graad") in (None, c["graad"]) and ("status" not in r or r["status"] in c["stadia"])
            and ("cursussen" not in r or c["naam"] in r["cursussen"]) and c["naam"] not in r.get("behalve", [])
            and ("pakketten" not in r or c["pakketten"] & set(r["pakketten"])))


def taken():
    uit, alle = [], cursussen()
    for r in yaml.safe_load((REPO / "taken.yaml").read_text(encoding="utf-8")):
        if set(r) - VELDEN:
            raise ValueError(f"taken.yaml, {r.get('id')}: onbekend veld {sorted(set(r) - VELDEN)}")
        if "per" not in r:
            uit.append({"id": r["id"], "plan": r["plan"], "titel": r["titel"], "tekst": r["tekst"].strip(), "graad": None, "cursus": None})
            continue
        for c in alle:
            if not past(r, c):
                continue
            for hs in c["hoofdstukken"] if r["per"] == "hoofdstuk" else [None]:
                if hs and r.get("bundel") and not (c["map"] / "oefenbundel" / f"{hs.stem}.yaml").is_file():
                    continue
                waarden = {"cursus": c["naam"], "graad": str(c["graad"]), "map": c["map"].relative_to(REPO).as_posix(),
                           "hoofdstuk": hoofdstuktitel(hs) if hs else "", "bestand": hs.stem if hs else ""}
                vul = lambda t: re.sub(r"\{(cursus|graad|map|hoofdstuk|bestand)\}", lambda m: waarden[m.group(1)], t)
                uit.append({"id": "-".join([r["id"], f"{c['graad']}g", slug(c["naam"])] + ([slug(hs.stem)] if hs else [])),
                            "plan": r["plan"], "titel": vul(r["titel"]), "tekst": vul(r["tekst"]).strip(),
                            "graad": c["graad"], "cursus": c["naam"]})
    ids = [t["id"] for t in uit]
    dubbel = sorted({i for i in ids if ids.count(i) > 1})
    if dubbel:
        raise ValueError(f"taken.yaml: dubbele ids {dubbel}")
    return uit


def schrijf():
    lijst = taken()
    UIT.write_text(json.dumps({"taken": lijst}, ensure_ascii=False, indent=1), encoding="utf-8")
    return lijst


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    lijst = schrijf()
    per = {}
    for t in lijst:
        per[t["plan"]] = per.get(t["plan"], 0) + 1
    for plan, n in per.items():
        print(f"{n:4}  {plan}")
    print(f"{len(lijst)} taakjes in {UIT.relative_to(REPO).as_posix()}")
