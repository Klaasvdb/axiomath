"""De feedback van leerkrachten op axiomath.be ophalen en verwerken, met Claude Code of met de hand.

    py -3.13 -P feedback.py haal                        de GOEDGEKEURDE feedback (nog te verwerken)
    py -3.13 -P feedback.py haal Integralen             alleen handboeken waarvan titel of map 'Integralen' bevat
    py -3.13 -P feedback.py haal --pakket 4 --soort fout --status nieuw   (om te bekijken; niet om te verwerken)
    py -3.13 -P feedback.py zet 12 verwerkt --antwoord "Aangepast, dank je!" --notitie "commit abc123"
    py -3.13 -P feedback.py logboek [Integralen]        het logboek van alle stappen naar feedback/logboek.md
    py -3.13 -P feedback.py bezig                       wie verwerkt nu welk handboek
    py -3.13 -P feedback.py vrij Integralen             het handboek vrijgeven als je klaar bent
    py -3.13 -P feedback.py werkplan                    het Werkplan van de site, in de volgorde van het team
    py -3.13 -P feedback.py taken [stelsels]            de vrije taakjes van het Werkplan (--alles: ook wat bezet of klaar is)
    py -3.13 -P feedback.py neem <id>                   een taakje nemen: 3 dagen op slot voor anderen (opnieuw nemen verlengt)
    py -3.13 -P feedback.py laat <id>                   het taakje weer vrijgeven
    py -3.13 -P feedback.py indienen <id> --pr 63 --tekst "Wat er klaar is"   het team krijgt een melding (zonder id: een PR zonder taakje)

'werkplan' schrijft feedback/werkplan.md (elke TODO met de tekst en de reacties van het team) en toont de lijst. Met
--start (de hook SessionStart in .claude/settings.json) geeft het een korte versie voor de context van Claude en stopt
het nooit met een fout: zonder sleutel of verbinding zegt het alleen dat de volgorde ontbreekt.

Met een handboek legt 'haal' dat handboek 4 uur vast (--uren), zodat twee medewerkers niet tegelijk dezelfde
feedback verwerken. Is het al vastgelegd door een andere sleutel, dan stopt 'haal' en zegt het door wie en tot wanneer.
Geef het vrij met 'vrij' zodra je klaar bent; anders vervalt het vanzelf.

Het team (Klaas of Ingmar) keurt op de site elke opmerking goed of af. Claude verwerkt ALLEEN goedgekeurde opmerkingen en
zet ze daarna op verwerkt: met een sleutel kan je niet goed- of afkeuren. Zo maakt de feedback van de ene leerkracht
niet ongedaan wat een andere vroeg. Lees het logboek voor je aan een plek werkt waar al iets verwerkt werd.

'haal' schrijft feedback/open.md (leesbaar, per handboek, hoofdstuk en pagina) en feedback/open.json
(dezelfde opmerkingen met id, map in de repo, citaat en link naar de plek). De map feedback/ staat in .gitignore.
Er staan nooit namen van leerkrachten in.

De sleutel: een beheerder maakt hem bij Beheer > Leerkrachten > 'Sleutels voor Claude' (geen account nodig). Zet hem in het bestand
~/.axiomath-sleutel of in de omgevingsvariabele AXIOMATH_SLEUTEL. Een andere server (de testreeks): AXIOMATH_URL;
een andere uitvoermap: AXIOMATH_UIT.
Alleen de standaardbibliotheek van Python.
"""
import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

HIER = Path(__file__).resolve().parent
UIT = Path(os.environ.get("AXIOMATH_UIT") or HIER / "feedback")
STATUSSEN = ["nieuw", "goedgekeurd", "verwerkt", "afgekeurd"]
SERVER = {"goedgekeurd": "behandeling", "afgekeurd": "afgewezen"}  # de namen op de server


def sleutel():
    s = os.environ.get("AXIOMATH_SLEUTEL", "").strip()
    pad = Path.home() / ".axiomath-sleutel"
    for kandidaat in (pad, pad.with_name(pad.name + ".txt")):  # Windows zet er soms .txt achter
        if not s and kandidaat.is_file():
            s = kandidaat.read_text(encoding="utf-8").strip()
    if not s:
        sys.exit("Geen sleutel. Vraag het team om een sleutel voor Claude "
                 f"en zet ze in {pad} of in AXIOMATH_SLEUTEL.")
    return s


def api(methode, pad, params=None, body=None, timeout=60):
    url = os.environ.get("AXIOMATH_URL", "https://axiomath.be").rstrip("/")
    q = urllib.parse.urlencode({"r": pad, **{k: v for k, v in (params or {}).items() if v}})
    h = {"X-Axiomath-Sleutel": sleutel(), "X-Axiomath": "1", "User-Agent": "axiomath-feedback"}
    if methode in ("PATCH", "DELETE"):
        h["X-Methode"] = methode
    data = None
    if methode != "GET":
        data = json.dumps(body or {}).encode()
        h["Content-Type"] = "application/json"
    req = urllib.request.Request(f"{url}/api/index.php?{q}", data=data, headers=h, method="GET" if methode == "GET" else "POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            inhoud = r.read().decode("utf-8")
            return json.loads(inhoud) if "json" in r.headers.get("Content-Type", "") else inhoud
    except urllib.error.HTTPError as e:
        try:
            fout = json.loads(e.read()).get("fout")
        except ValueError:
            fout = None
        sys.exit(f"De server weigert ({e.code}): {fout or e.reason}")
    except urllib.error.URLError as e:
        sys.exit(f"Geen verbinding met {url}: {e.reason}")


def haal(a):
    status = "" if a.status == "alles" else SERVER.get(a.status, a.status)
    params = {"status": status, "pakket": a.pakket, "soort": a.soort,
              "ernst": a.ernst, "niveau": a.niveau}
    rijen = api("GET", "feedback", params)
    if a.handboek:
        z = a.handboek.lower()
        rijen = [r for r in rijen if z in (r["handboek"] or "").lower() or z in (r["map"] or "").lower()
                 or z in (r["sleutel"] or "").lower()]
    if a.handboek and a.status == "goedgekeurd":  # verwerken: eerst de handboeken vastleggen (niet bij bekijken)
        boeken = sorted({r["sleutel"] for r in rijen if r["sleutel"]})
        for s in boeken:
            api("POST", "claim", body={"boek": s, "uren": a.uren})  # stopt met een duidelijke fout als iemand anders bezig is
        if boeken:
            print(f"Vastgelegd voor {a.uren:g} uur: " + ", ".join(boeken) + " (vrijgeven: feedback.py vrij)")
    UIT.mkdir(exist_ok=True)
    (UIT / "open.json").write_text(json.dumps(rijen, ensure_ascii=False, indent=1), encoding="utf-8")
    # De Markdown komt van de server, in dezelfde volgorde als de export in Beheer. Met een filter op het
    # handboek vragen we ze per gevonden handboek op.
    sleutels = sorted({r["sleutel"] for r in rijen if r["sleutel"]}) if a.handboek else [""]
    md = [api("GET", "feedback", {**params, "sleutel": s, "formaat": "md"}) for s in sleutels] if rijen else []
    md = md[:1] + [m.split("\n", 1)[1] for m in md[1:]]  # één titel bovenaan
    (UIT / "open.md").write_text("\n".join(md) or "# Geen feedback met dit filter\n", encoding="utf-8")
    per = {}
    for r in rijen:
        per[r["handboek"] or "Algemeen"] = per.get(r["handboek"] or "Algemeen", 0) + 1
    print(f"{len(rijen)} opmerking(en) in {UIT / 'open.md'} en {UIT / 'open.json'}")
    for titel, n in sorted(per.items(), key=lambda x: -x[1]):
        print(f"  {n:3}  {titel}")


def bezig(a):
    rijen = api("GET", "claims")
    if not rijen:
        print("Niemand verwerkt nu een handboek.")
    for r in rijen:
        print(f"  {r['titel'] or r['boek']}: {r['naam']}, tot {r['tot'][:16].replace('T', ' ')}")


def vrij(a):
    z = a.handboek.lower()
    mijn = [r for r in api("GET", "claims") if z in r["boek"].lower() or z in (r["titel"] or "").lower()]
    for r in mijn:
        api("DELETE", "claim", body={"boek": r["boek"]})
    over = {r["boek"] for r in api("GET", "claims")}
    vrijgegeven = [r["boek"] for r in mijn if r["boek"] not in over]
    print("Vrijgegeven: " + ", ".join(vrijgegeven) if vrijgegeven else "Niets vrijgegeven (geen claim van deze sleutel).")


def ben_ingmar():
    """Werkt deze checkout voor Ingmar? Volgens de naam en het e-mailadres van git (de TODO's met [Ingmar] zijn voor hem,
    de andere voor Klaas)."""
    import subprocess
    wie = ""
    for veld in ("user.name", "user.email"):
        try:
            wie += subprocess.run(["git", "config", veld], cwd=HIER, capture_output=True, text=True, timeout=5).stdout.lower()
        except (OSError, subprocess.SubprocessError):
            pass
    return "ingmar" in wie or "ingdas" in wie


def medewerker(naam):
    """Is deze sleutel van een medewerker, en niet van Klaas of Ingmar? Dan zijn de taakjes voor hem, niet het Werkplan."""
    return bool(naam) and not any(x in naam.lower() for x in ("klaas", "ingmar"))


def toon_taak(t):
    stand = {"open": "vrij", "klaar": "klaar", "ingediend": f"ingediend door {t['naam']}: {t['pr']}",
             "bezig": f"{'van jou' if t['van_mij'] else 'bezet door ' + (t['naam'] or '?')}, tot {(t['tot'] or '')[:16].replace('T', ' ')}"}
    print(f"  {t['id']}\n      {t['titel']}" + ("" if t["status"] == "open" else f"  [{stand[t['status']]}]"))


def taken(a):
    d = api("GET", "taken")
    z = (a.zoek or "").lower()
    lijst = [t for t in d["taken"] if z in f"{t['id']} {t['titel']}".lower()]
    mijn = [t for t in d["taken"] if t["van_mij"] and t["status"] != "klaar"]
    if mijn:
        print("Van jou:")
        for t in mijn:
            toon_taak(t)
        print()
    rest = [t for t in lijst if a.alles or t["status"] == "open"]
    for plan in d["plannen"] + [None]:  # in de volgorde van het Werkplan; None: punten die er niet meer op staan
        bekend = {p["sleutel"] for p in d["plannen"]}
        groep = [t for t in rest if (t["plan"] == plan["sleutel"] if plan else t["plan"] not in bekend)]
        if not groep:
            continue
        print(f"{plan['titel'] if plan else 'Andere'} ({len(groep)})")
        for t in groep if a.alles or z else groep[:5]:
            toon_taak(t)
        if not (a.alles or z) and len(groep) > 5:
            print(f"  … en nog {len(groep) - 5}: zoek op een cursus, bv. feedback.py taken stelsels")
    if not rest:
        print("Geen vrije taakjes" + (f" met '{a.zoek}'." if z else "."))
    print("\nNemen: feedback.py neem <id>")


def neem(a):
    d = api("POST", "taken/neem", body={"id": a.id})
    t = next(x for x in d["taken"] if x["id"] == a.id)
    print(f"Van jou tot {t['tot'][:16].replace('T', ' ')}: {t['titel']}\n\n{t['tekst']}\n\n"
          "Werkwijze: de skill taak-doen (.claude/skills/taak-doen/SKILL.md).\n"
          f"Klaar? Maak een pull request en meld ze: feedback.py indienen {a.id} --pr <nummer>\n"
          f"Toch niet? Geef het vrij: feedback.py laat {a.id}")


def laat(a):
    api("POST", "taken/laat", body={"id": a.id})
    print(f"Vrijgegeven: {a.id}")


def indienen(a):
    api("POST", "taken/indienen", body={"pr": a.pr, "tekst": a.tekst or "", **({"id": a.id} if a.id else {})})
    print("Ingediend. Het team krijgt een melding en kijkt je pull request na.")


def werkplan(a):
    if a.start:
        try:
            d = api("GET", "werkplan", timeout=10)
        except SystemExit as e:  # geen sleutel of geen verbinding: de sessie mag niet blokkeren
            print(f"Werkplan: de volgorde van het team kon niet opgehaald worden ({e}). Lees ze op axiomath.be "
                  "(Beheer > Werkplan) of vraag ze, voor je aan een TODO begint. Volg niet zomaar de volgorde van TODO.md.")
            return
    else:
        d = api("GET", "werkplan")
    items = d["items"]
    if a.start and medewerker(d.get("ik")):
        print(f"AXIOMATH: deze checkout werkt met de sleutel van {d['ik']}, een medewerker. Het werk bestaat uit taakjes van het "
              "Werkplan. Volg de skill taak-doen: toon wat vrij is (py -3.13 -P Website/leerkrachten/feedback.py taken [cursus]), laat de "
              "gebruiker kiezen, neem het taakje (neem <id>) VOOR je begint, en meld de pull request op het eind (indienen <id> --pr <nr>). "
              "Werk nooit aan een taakje dat bezet is, en maak niets dat geen taakje is zonder het eerst aan het team voor te stellen.")
        return
    ingmar = ben_ingmar()
    voor_mij = items  # alles staat open voor iedereen met een sleutel (24 dec 2026); [Ingmar] is alleen nog een label

    def kop(i, it):
        merk = (" [Ingmar]" if it["ingmar"] else "") + (" (alleen op de site)" if it["eigen"] else "") + (" (nieuw)" if it["nieuw"] else "")
        return f"{i}. {it['titel']}{merk}" + (f"  ({it['groep']})" if it.get("groep") else "")

    md = ["# Werkplan van axiomath.be", "", "In de volgorde die het team koos (Beheer > Werkplan). Bovenaan = eerst.", ""]
    for i, it in enumerate(items, 1):
        md += [f"## {kop(i, it)}", "", (it["tekst"] or "").strip() or "_(geen tekst)_", ""]
        for r in it["reacties"]:
            md.append(f"> **{r['naam']}** ({r['tijd'][:10]}): {r['tekst']}")
        if it["reacties"]:
            md.append("")
    UIT.mkdir(exist_ok=True)
    (UIT / "werkplan.md").write_text("\n".join(md), encoding="utf-8")

    wie = "Ingmar" if ingmar else "Klaas"
    if a.start:
        print(f"WERKPLAN van axiomath.be (Beheer > Werkplan): de volgorde die het team koos. Deze checkout werkt voor {wie} "
              f"(volgens git). Bij 'werk verder' of een vraag zonder duidelijke taak: neem het BOVENSTE punt voor {wie}, "
              "niet de volgorde van TODO.md. Punten 'alleen op de site' staan niet in TODO.md. Nieuwe functies die niet op "
              "het werkplan staan: eerst voorstellen, niet bouwen. Alles met tekst en reacties: "
              f"py -3.13 -P Website/leerkrachten/feedback.py werkplan (schrijft {UIT.relative_to(HIER.parent.parent).as_posix()}/werkplan.md).")
    print(f"Voor {wie}, in volgorde:")
    for it in voor_mij:
        print("  " + kop(items.index(it) + 1, it))
    if voor_mij:
        eerste = voor_mij[0]
        print(f"\nBovenaan voor {wie}: {eerste['titel']}")
        tekst = (eerste["tekst"] or "").strip()
        print(tekst[:1500] + (" …" if len(tekst) > 1500 else "") if tekst else "(geen tekst)")
        for r in eerste["reacties"]:
            print(f"  Reactie van {r['naam']} ({r['tijd'][:10]}): {r['tekst']}")
    if not a.start:
        print(f"\nAlles (ook voor de anderen), met tekst en reacties: {UIT / 'werkplan.md'}")


def logboek(a):
    UIT.mkdir(exist_ok=True)
    md = api("GET", "logboek", {"max": "5000", "formaat": "md"})
    if a.handboek:  # de kop (3 regels) en de stappen van dat handboek: een stap is een regel met een inspringende vervolgregel
        z, regels = a.handboek.lower(), md.split("\n")
        uit = regels[:4]
        i = 4
        while i < len(regels):
            blok = [regels[i]]
            i += 1
            while i < len(regels) and regels[i].startswith("  "):
                blok.append(regels[i])
                i += 1
            if z in blok[0].lower():
                uit += blok
        md = "\n".join(uit) + "\n"
    (UIT / "logboek.md").write_text(md, encoding="utf-8")
    print(f"Logboek in {UIT / 'logboek.md'}")


def zet(a):
    if a.status:
        status = {"goedgekeurd": "behandeling"}.get(a.status, a.status)  # goedkeuren: alleen feedback van het team zelf (de server controleert)
        api("PATCH", f"feedback/{a.id}", body={"status": status, **({"notitie": a.notitie} if a.notitie is not None else {})})
    elif a.notitie is not None:
        api("PATCH", f"feedback/{a.id}", body={"notitie": a.notitie})
    if a.antwoord:
        api("POST", f"feedback/{a.id}/reactie", body={"tekst": a.antwoord})
    if not (a.status or a.notitie is not None or a.antwoord):
        sys.exit("Geef een status, --antwoord of --notitie.")
    print(f"#{a.id}: " + ", ".join(x for x in [a.status and f"status {a.status}", a.antwoord and "antwoord gegeven",
                                                  a.notitie is not None and "notitie gezet"] if x))


def main():
    p = argparse.ArgumentParser(description="Feedback van axiomath.be ophalen en verwerken.")
    sub = p.add_subparsers(dest="actie", required=True)
    h = sub.add_parser("haal", help="de feedback ophalen naar feedback/open.md en open.json")
    h.add_argument("handboek", nargs="?", help="deel van de titel of de map van een handboek")
    h.add_argument("--status", default="goedgekeurd", choices=["open", "alles"] + STATUSSEN, help="standaard: goedgekeurd (nog te verwerken)")
    h.add_argument("--pakket", help="1 tot 4 (3de graad) of 2g1 tot 2g5 (2de graad)")
    h.add_argument("--soort", help="fout, taal, oefening, uitleg, figuur, leerplan, didactiek, pluim, vraag, andere, premisse, website")
    h.add_argument("--ernst", choices=["klein", "belangrijk", "dringend"])
    h.add_argument("--niveau", choices=["plek", "handboek", "algemeen"])
    h.add_argument("--uren", type=float, default=4, help="hoe lang het handboek vastgelegd blijft (standaard 4)")
    z = sub.add_parser("zet", help="status, antwoord aan de leerkracht of interne notitie")
    z.add_argument("id", type=int)
    z.add_argument("status", nargs="?", choices=["verwerkt", "goedgekeurd"], help="verwerkt; goedgekeurd alleen voor feedback van het team zelf")
    z.add_argument("--antwoord", help="zichtbaar voor de leerkracht, als antwoord van het team")
    z.add_argument("--notitie", help="interne notitie, alleen voor het team")
    lg = sub.add_parser("logboek", help="het logboek van alle stappen ophalen")
    lg.add_argument("handboek", nargs="?", help="deel van de titel van een handboek")
    sub.add_parser("bezig", help="wie verwerkt nu welk handboek")
    v = sub.add_parser("vrij", help="een handboek vrijgeven na het verwerken")
    v.add_argument("handboek", help="deel van de titel of de map van een handboek")
    w = sub.add_parser("werkplan", help="het Werkplan van de site, in de volgorde van het team")
    w.add_argument("--start", action="store_true", help="kort, voor de hook SessionStart; stopt nooit met een fout")
    t = sub.add_parser("taken", help="de vrije taakjes van het Werkplan")
    t.add_argument("zoek", nargs="?", help="deel van de titel, bv. een cursus")
    t.add_argument("--alles", action="store_true", help="ook wat bezet, ingediend of klaar is")
    for naam, uitleg in (("neem", "een taakje nemen: 3 dagen op slot voor anderen"), ("laat", "een taakje weer vrijgeven")):
        sub.add_parser(naam, help=uitleg).add_argument("id")
    i = sub.add_parser("indienen", help="je pull request melden aan het team")
    i.add_argument("id", nargs="?", help="het taakje; laat weg voor een pull request zonder taakje")
    i.add_argument("--pr", required=True, help="het nummer of de link van de pull request")
    i.add_argument("--tekst", help="een korte uitleg voor het team")
    a = p.parse_args()
    {"haal": haal, "zet": zet, "logboek": logboek, "bezig": bezig, "vrij": vrij, "werkplan": werkplan,
     "taken": taken, "neem": neem, "laat": laat, "indienen": indienen}[a.actie](a)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
