"""De testreeks van de leerkrachtensite: de echte server (app/lib.php) lokaal met PHP, met een lege databank.

    py -3.13 -P test/test.py              syntaxis + de API van begin tot eind
    py -3.13 -P test/test.py --browser    ook een doorloop in Edge (Playwright), met schermafbeeldingen in test/uit/
    py -3.13 -P test/test.py --open       de testserver laten draaien om zelf te kijken (startcode wordt getoond)

Draai eerst maak.py: de test gebruikt server/app/boeken.json, laatste.json en versies/. De databank en de
configuratie van de test staan in een tijdelijke map (AXIOMATH_CONFIG), nooit in server/app/.
PHP: winget install PHP.PHP.8.3.
"""
import contextlib
import glob
import http.cookiejar
import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

HIER = Path(__file__).resolve().parent
SERVER = HIER.parent / "server"
STARTCODE = "test-start-code"
UITSLAG = []


def php_pad():
    p = shutil.which("php")
    if p:
        return p
    kand = glob.glob(os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\PHP.PHP.8.*\php.exe"))
    if not kand:
        sys.exit("PHP niet gevonden: winget install PHP.PHP.8.3")
    return sorted(kand)[-1]


PHP = php_pad()
_GELADEN = set(subprocess.run([PHP, "-m"], capture_output=True, text=True).stdout.lower().split())
_NODIG = [e for e in ["pdo_sqlite", "sqlite3", "mbstring"] if e not in _GELADEN]
EXT = (["-d", "extension_dir=" + str(Path(PHP).parent / "ext")] if _NODIG else []) + sum((["-d", "extension=" + e] for e in _NODIG), [])


def meld(naam, ok, uitleg=""):
    UITSLAG.append((naam, ok))
    print(("  ok    " if ok else "  FOUT  ") + naam + ("" if ok or not uitleg else "\n        " + str(uitleg)[:600]))
    return ok


def statisch():
    for f in sorted(SERVER.rglob("*.php")):
        if f.name == "config.php":
            continue
        r = subprocess.run([PHP] + EXT + ["-l", str(f)], capture_output=True, text=True)
        meld("php -l " + f.relative_to(SERVER).as_posix(), r.returncode == 0, r.stdout + r.stderr)
    node = shutil.which("node")
    if node:
        for js in ["app.js", "plannen.js", "vak.js", "sw.js"]:
            r = subprocess.run([node, "--check", str(SERVER / "public_html" / js)], capture_output=True, text=True)
            meld(f"node --check {js}", r.returncode == 0, r.stderr)
    for naam in ["boeken.json", "vakken.json", "laatste.json", "taken.json"]:
        meld(f"app/{naam} bestaat (maak.py)", (SERVER / "app" / naam).is_file())
    # de app op het beginscherm: het manifest en zijn iconen (maak.py), de service worker en de link in index.html
    try:
        manifest = json.loads((SERVER / "public_html" / "manifest.webmanifest").read_text(encoding="utf-8"))
        iconen = [i["src"].lstrip("/") for i in manifest["icons"]] + ["icoon-180.png"]
        ontbreekt = [i for i in iconen if not (SERVER / "public_html" / i).is_file()]
        meld("manifest.webmanifest en de iconen", manifest["display"] == "standalone" and not ontbreekt
             and any(i.get("purpose") == "maskable" for i in manifest["icons"]), f"ontbreekt (maak.py): {ontbreekt}")
    except (OSError, ValueError, KeyError) as e:
        meld("manifest.webmanifest en de iconen", False, e)
    index = (SERVER / "public_html" / "index.html").read_text(encoding="utf-8")
    meld("index.html linkt het manifest", 'rel="manifest" href="/manifest.webmanifest"' in index)
    vakken_statisch()


def vakken_statisch():
    """De apps van fysica en chemie (vakken.py): elk een eigen webapp, en elke proef heeft al haar bestanden."""
    import re
    vakken = json.loads((SERVER / "app" / "vakken.json").read_text(encoding="utf-8"))
    for vak, v in vakken.items():
        map_ = SERVER / "public_html" / vak
        m = json.loads((map_ / "manifest.webmanifest").read_text(encoding="utf-8"))
        weg = [i["src"] for i in m["icons"] if not (SERVER / "public_html" / i["src"].lstrip("/")).is_file()]
        meld(f"{vak}: een eigen app (manifest, iconen, service worker)", m["scope"] == m["id"] == f"/{vak}/" and not weg
             and f'AXIOMATH_VAK = "{vak}"' in (map_ / "sw.js").read_text(encoding="utf-8")
             and f'data-vak="{vak}"' in (map_ / "index.html").read_text(encoding="utf-8"), weg)
        fout = []
        for b in v["boeken"]:
            for p in b["proeven"]:
                html = (map_ / "proeven" / f"{p['id']}.html").read_text(encoding="utf-8")
                fout += [f for f in re.findall(r'(?:src|href)="([^"]+)"', html) if not (map_ / "proeven" / f).is_file()]
                fout += ["inline script"] if re.search(r"<script>|\son\w+=", html) else []  # de Content-Security-Policy weigert dat
            fout += [d["url"] for d in b["dossiers"] if not (SERVER / "public_html" / d["url"].lstrip("/")).is_file()]
        meld(f"{vak}: proeven en dossiers compleet", not fout, fout)
        boeken = json.loads((SERVER / "app" / "boeken.json").read_text(encoding="utf-8"))["koepels"]["graden"]
        zelfde = {g: {k: set(r) for k, r in x.items()} for g, x in boeken.items()} == {g: {k: set(r) for k, r in x.items()} for g, x in v["koepels"]["graden"].items()}
        meld(f"{vak}: alle graden, koepels en richtingen van de site van wiskunde", zelfde)


def vrije_poort():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


MAILMAP = [None]
DBPAD = [None]  # de databank van de lopende testserver (om een klas te laten verlopen)


def mails():
    """De mails die de server schreef (mailmap in de testconfiguratie), oudste eerst."""
    import email
    from email.header import decode_header, make_header
    uit = []
    for f in sorted(MAILMAP[0].glob("*.eml")):
        m = email.message_from_bytes(f.read_bytes())
        uit.append({"aan": m["To"], "onderwerp": str(make_header(decode_header(m["Subject"]))), "van": m["From"],
                    "tekst": m.get_payload(decode=True).decode("utf-8")})
    return uit


def vergeten_tests(x, l):
    """Wachtwoord vergeten: een mail met een herstellink, zonder te verraden wie een account heeft."""
    import re
    s, d = x("POST", "herstel/vraag", {"email": "niemand@voorbeeld.be"})
    meld("vergeten: onbekend adres, gewoon antwoord, geen mail", s == 200 and d.get("ok") and not mails(), d)
    s, d0 = x("POST", "herstel/vraag", {"email": "geen-adres"})
    meld("vergeten: ongeldig adres geweigerd", s == 400, d0)
    s, d2 = x("POST", "herstel/vraag", {"email": "An@Voorbeeld.be"})
    m = mails()
    meld("vergeten: bekend adres, zelfde antwoord, één mail", s == 200 and d2 == d and len(m) == 1 and m[0]["aan"] == "an@voorbeeld.be", m)
    code = re.search(r"#/aanmelden\?herstel=([a-z0-9-]+)", m[0]["tekst"]) if m else None
    code = code.group(1) if code else ""
    meld("vergeten: mail met link, afzender en onderwerp", bool(code) and "noreply@" in m[0]["van"] and "wachtwoord" in m[0]["onderwerp"], m)
    x("POST", "herstel/vraag", {"email": "an@voorbeeld.be"})
    meld("vergeten: geen tweede mail binnen twee minuten", len(mails()) == 1, mails())
    s, d = x("POST", "herstel", {"code": code, "wachtwoord": "kort"})
    meld("vergeten: te kort wachtwoord geweigerd", s == 400, d)
    s, d = x("POST", "herstel", {"code": code, "wachtwoord": "wachtwoord-uit-de-mail"})
    meld("vergeten: nieuw wachtwoord met de link", s == 200, d)
    s, d = x("POST", "herstel", {"code": code, "wachtwoord": "nog-eens-een-ander"})
    meld("vergeten: link werkt maar één keer", s == 400, d)
    s, d = l("POST", "aanmelden", {"email": "an@voorbeeld.be", "wachtwoord": "wachtwoord-uit-de-mail"})
    meld("vergeten: aanmelden met het nieuwe wachtwoord", s == 200, d)


def start_server():
    tmp = Path(tempfile.mkdtemp(prefix="axiomath-test-"))
    config = tmp / "config.php"
    (tmp / "mail").mkdir()  # de mails van de server komen hier als bestand (mailmap), zie mails()
    MAILMAP[0] = tmp / "mail"
    DBPAD[0] = tmp / "test.sqlite"
    config.write_text("<?php\nreturn ['databank' => __DIR__ . '/test.sqlite', 'startcode' => '" + STARTCODE + "', 'mailmap' => __DIR__ . '/mail'];\n",
                      encoding="utf-8")
    poort = vrije_poort()
    env = dict(os.environ, AXIOMATH_CONFIG=str(config))
    log = open(tmp / "php.log", "w")
    proc = subprocess.Popen([PHP] + EXT + ["-S", f"127.0.0.1:{poort}", "-t", str(SERVER / "public_html")],
                            env=env, stdout=log, stderr=subprocess.STDOUT)
    url = f"http://127.0.0.1:{poort}"
    for _ in range(50):
        try:
            urllib.request.urlopen(url + "/api/index.php?r=menu", timeout=1)
            break
        except OSError:
            time.sleep(0.1)
    return proc, url, tmp


class Klant:
    """Een browser zonder browser: koekjes, JSON en de X-Axiomath-kop, zoals app.js."""
    def __init__(self, url, sleutel=None):
        self.url = url
        self.sleutel = sleutel  # een sleutel voor Claude, zoals feedback.py: geen koekjes
        self.op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))

    def __call__(self, methode, pad, body=None, kop=True, ruw=False):
        p, _, q = pad.partition("?")
        url = f"{self.url}/api/index.php?r={urllib.parse.quote(p)}" + (f"&{q}" if q else "")
        h = {"User-Agent": "Mozilla/5.0 (test)"}
        if kop:
            h["X-Axiomath"] = "1"
        if methode in ("PATCH", "DELETE"):
            h["X-Methode"] = methode
        if self.sleutel:
            h["X-Axiomath-Sleutel"] = self.sleutel
        data = json.dumps(body).encode() if body is not None else (b"" if methode != "GET" else None)
        if data is not None:
            h["Content-Type"] = "application/json"
        req = urllib.request.Request(url, data=data, headers=h, method="GET" if methode == "GET" else "POST")
        try:
            r = self.op.open(req, timeout=20)
            inhoud = r.read()
            return r.status, (inhoud if ruw else json.loads(inhoud or b"null"))
        except urllib.error.HTTPError as e:
            inhoud = e.read()
            try:
                return e.code, json.loads(inhoud)
            except ValueError:
                return e.code, inhoud


def api_tests(url):
    b, l, x = Klant(url), Klant(url), Klant(url)
    s, d = x("GET", "ik")
    meld("niet aangemeld: ik = null", s == 200 and d is None, d)
    s, gast = x("GET", "boeken")
    publiek = {"handboek", "oefenbundel", "oefenbundel-gesorteerd"}
    meld("zonder account: boekenkast met alleen de publieke edities (handboek en oefenbundel)",
         s == 200 and all(e["editie"] in publiek for bk in gast["boeken"] for e in bk["edities"])
         and any(bk["edities"] for bk in gast["boeken"]), gast if s != 200 else "")
    meld("zonder account: geen feedbacktellingen", s == 200 and all(bk["feedback"] is None for bk in gast["boeken"]))
    s, d = x("GET", "feedback?niveau=algemeen")
    meld("zonder account: feedback geweigerd (401)", s == 401, d)
    s, d = b("POST", "registreer", {"code": "fout-code", "naam": "X", "email": "x@voorbeeld.be", "wachtwoord": "lang-genoeg-ww"})
    meld("ongeldige code geweigerd", s == 400, d)
    s, d = b("POST", "registreer", {"code": STARTCODE, "naam": "Team Lid", "email": "team@voorbeeld.be", "wachtwoord": "geheim-wachtwoord"})
    meld("startcode maakt de eerste beheerder", s == 200, d)
    s, d = b("GET", "ik")
    meld("beheerder aangemeld", s == 200 and d and d["rol"] == "beheerder", d)
    s, d = x("POST", "registreer", {"code": STARTCODE, "naam": "Y", "email": "y@voorbeeld.be", "wachtwoord": "lang-genoeg-ww"})
    meld("startcode werkt geen tweede keer", s == 400, d)
    s, d = b("POST", "beheer/uitnodiging", {"aantal": 2, "rol": "leerkracht"}, kop=False)
    meld("POST zonder X-Axiomath geweigerd (CSRF)", s == 403, d)
    s, d = b("POST", "beheer/uitnodiging", {"aantal": 2, "rol": "leerkracht", "notitie": "test"})
    meld("uitnodigingscodes", s == 200 and len(d["codes"]) == 2, d)
    code = d["codes"][0]
    s, d = l("POST", "registreer", {"code": code, "naam": "An Leerkracht", "email": "an@voorbeeld.be", "wachtwoord": "nog-een-wachtwoord"})
    meld("leerkracht registreert met code", s == 200, d)
    vak_tests(b, l, x)
    s, d = x("POST", "registreer", {"code": code, "naam": "Z", "email": "z@voorbeeld.be", "wachtwoord": "lang-genoeg-ww"})
    meld("code werkt maar één keer", s == 400, d)
    s, d = l("GET", "beheer/gebruikers")
    meld("leerkracht kan niet in beheer", s == 403, d)
    s, d = l("GET", "boeken")
    boek = next((bk for bk in d["boeken"] if len(bk["edities"]) > 1 and bk["edities"][0]["editie"] == "handboek"), None) if s == 200 else None
    meld("boeken met edities en voorkant", bool(boek and boek["omslag"]), d if s != 200 else "geen boek met PDF")
    if not boek:
        return
    h = boek["edities"][0]["hash"]
    s, v = l("GET", f"versie/{h}")
    meld("versie: pagina's en inhoud", s == 200 and v["paginas"] > 0 and len(v["maten"]) == v["paginas"], v)
    meld("versie: lijst met wat verwerkt is", s == 200 and isinstance(v.get("verwerkt"), list)
         and all(1 <= w["pagina"] <= v["paginas"] and len(w["rect"]) == 4 and w["tekst"] for w in v["verwerkt"]), v.get("verwerkt"))
    s, pdf = l("GET", f"pdf/{h}", ruw=True)
    meld("PDF wordt geleverd", s == 200 and pdf[:4] == b"%PDF", pdf[:40])
    ed = {e["editie"]: e["hash"] for e in boek["edities"]}
    s, pdf = x("GET", f"pdf/{ed['handboek']}", ruw=True)
    meld("zonder account: PDF van het handboek", s == 200 and pdf[:4] == b"%PDF", pdf[:40])
    s, v0 = x("GET", f"versie/{ed['handboek']}")
    meld("zonder account: versie van het handboek", s == 200 and v0["editie"] == "handboek", v0)
    andere = next((hh for e, hh in ed.items() if e not in ("handboek", "oefenbundel", "oefenbundel-gesorteerd")), None)
    if andere:
        s, _ = x("GET", f"pdf/{andere}", ruw=True)
        meld("zonder account: geen PDF van de andere edities", s == 401)
        s, _ = x("GET", f"versie/{andere}")
        meld("zonder account: geen versie van de andere edities", s == 401)
    # de oefenbundel: beide versies publiek, de antwoorden alleen met account
    bundel = next((bk for bk in gast["boeken"] if any(e["editie"] == "oefenbundel" for e in bk["edities"])), None)
    if meld("zonder account: een handboek met een oefenbundel (maak.py)", bundel is not None,
            "bouw eerst een oefenbundel, bv. python Opmaak/maak-pdf.py 4/Analyse/Integralen --versie oefenbundel"):
        gast_ed = {e["editie"] for e in bundel["edities"]}
        s, pdf = x("GET", f"pdf/{next(e['hash'] for e in bundel['edities'] if e['editie'] == 'oefenbundel')}", ruw=True)
        meld("zonder account: PDF van de oefenbundel", s == 200 and pdf[:4] == b"%PDF" and "oefenbundel-gesorteerd" in gast_ed, pdf[:40])
        s, d = l("GET", "boeken")
        mee = next(bk for bk in d["boeken"] if bk["sleutel"] == bundel["sleutel"])
        ant = next((e["hash"] for e in mee["edities"] if e["editie"] == "oefenbundel-antwoorden"), None)
        meld("met account: de antwoorden van de oefenbundel", ant is not None and "oefenbundel-antwoorden" not in gast_ed, mee["edities"])
        if ant:
            s, _ = x("GET", f"pdf/{ant}", ruw=True)
            meld("zonder account: geen PDF van de antwoorden van de oefenbundel", s == 401)
    # de studiewijzer per handboek: alleen met account (niet in PUBLIEKE_EDITIES)
    s, d = l("GET", "boeken")
    sw = next((e["hash"] for bk in d["boeken"] for e in bk["edities"] if e["editie"] == "studiewijzer"), None) if s == 200 else None
    if meld("met account: een handboek met een studiewijzer (maak.py)", sw is not None,
            "maak eerst de studiewijzers: python Studiewijzers/maak-studiewijzers.py --per-boek, en draai maak.py"):
        s, pdf = l("GET", f"pdf/{sw}", ruw=True)
        meld("met account: PDF van de studiewijzer", s == 200 and pdf[:4] == b"%PDF", pdf[:40])
        s, _ = x("GET", f"pdf/{sw}", ruw=True)
        meld("zonder account: geen PDF van de studiewijzer", s == 401)
        meld("zonder account: geen studiewijzer in de boekenkast",
             not any(e["editie"] == "studiewijzer" for bk in gast["boeken"] for e in bk["edities"]))
    s, _ = l("GET", "versie/../../app/config")
    meld("ongeldige versie geweigerd", s == 404)
    s, f1 = l("POST", "feedback", {"niveau": "plek", "versie": h, "pagina": min(5, v["paginas"]), "rect": [0.1, 0.2, 0.6, 0.3],
                                    "citaat": "1.1 Domein . . . . . . 4", "soort": "taal", "ernst": "klein", "tekst": "Spatie te veel."})
    meld("feedback op een plek", s == 200 and f1["pagina"] == min(5, v["paginas"]) and f1["citaat"] == "1.1 Domein … 4", f1)
    meld("hoofdstuk uit de inhoudstafel", s == 200 and (f1["hoofdstuk"] is not None or not v["inhoud"]), f1)
    s, d = l("POST", "feedback", {"niveau": "plek", "versie": h, "pagina": 9999, "rect": [0, 0, 1, 1], "soort": "taal", "tekst": "x"})
    meld("onbestaande pagina geweigerd", s == 400, d)
    s, d = l("POST", "feedback", {"niveau": "plek", "versie": h, "pagina": 1, "rect": [0, 0, 1, 1], "soort": "premisse", "tekst": "x"})
    meld("soort 'premisse' alleen algemeen", s == 400, d)
    s, f2 = l("POST", "feedback", {"niveau": "handboek", "sleutel": boek["sleutel"], "soort": "didactiek", "ernst": "dringend", "tekst": "Tempo te hoog."})
    meld("feedback op het handboek", s == 200 and f2["ernst"] == "dringend", f2)
    s, f3 = l("POST", "feedback", {"niveau": "algemeen", "soort": "premisse", "tekst": "Mooi idee."})
    meld("algemene feedback", s == 200 and f3["sleutel"] is None, f3)
    s, d = l("PATCH", f"feedback/{f1['id']}", {"tekst": "Spatie te veel, tweede zin."})
    meld("eigen feedback bewerken", s == 200 and d["tekst"].endswith("tweede zin."), d)
    s, d = b("POST", f"feedback/{f1['id']}/steun")
    meld("steunen", s == 200 and d["steun"] == 1 and d["gesteund"], d)
    s, d = l("POST", f"feedback/{f1['id']}/steun")
    meld("eigen feedback niet steunen", s == 200 and d["steun"] == 1 and not d["gesteund"], d)
    s, d = b("POST", f"feedback/{f2['id']}/reactie", {"tekst": "Dank je, we kijken het na."})
    meld("team antwoordt: status blijft nieuw (antwoorden is niet goedkeuren)", s == 200 and d["status"] == "nieuw" and d["reacties"][0]["team"], d)
    s, d = b("PATCH", f"feedback/{f2['id']}", {"status": "behandeling"})
    meld("team keurt goed", s == 200 and d["status"] == "behandeling", d)
    s, d = l("PATCH", f"feedback/{f2['id']}", {"tekst": "toch anders"})
    meld("goedgekeurd: niet meer bewerken", s == 403, d)
    s, d = l("DELETE", f"feedback/{f2['id']}")
    meld("goedgekeurd: niet meer verwijderen", s == 403, d)
    s, d = l("PATCH", f"feedback/{f2['id']}", {"status": "verwerkt"})
    meld("een leerkracht kan niet goedkeuren of verwerken", s == 403, d)
    s, d = b("PATCH", f"feedback/{f3['id']}", {"status": "verwerkt", "notitie": "opgenomen in README"})
    meld("status en interne notitie", s == 200 and d["status"] == "verwerkt" and d["notitie"] == "opgenomen in README", d)
    s, d = b("PATCH", f"feedback/{f3['id']}", {"status": "afgewezen", "reden": "Dit laten we zo, omdat het de bedoeling is."})
    meld("afkeuren met uitleg: antwoord van het team", s == 200 and d["status"] == "afgewezen" and d["reacties"][-1]["tekst"].startswith("Dit laten we zo") and d["reacties"][-1]["team"], d)
    s, d = b("PATCH", f"feedback/{f3['id']}", {"status": "verwerkt"})
    s, d = b("GET", "beheer/logboek")
    acties = [(x["feedback"], x["actie"], x["naar"]) for x in d] if s == 200 else []
    meld("logboek: ingediend, goedgekeurd, afgekeurd en verwerkt, met wie",
         s == 200 and (f2["id"], "ingediend", "nieuw") in acties and (f2["id"], "status", "behandeling") in acties
         and (f3["id"], "status", "afgewezen") in acties and (f3["id"], "status", "verwerkt") in acties and (f2["id"], "reactie", None) in acties
         and any(x["wie"] == "Team Lid" for x in d), d[:3])
    s, d = b("GET", f"beheer/logboek?feedback={f2['id']}")
    meld("logboek: filter op één opmerking", s == 200 and d and all(x["feedback"] == f2["id"] for x in d), d)
    s, md = b("GET", "beheer/logboek?formaat=md", ruw=True)
    md = md.decode() if isinstance(md, bytes) else str(md)
    meld("logboek: Markdown", s == 200 and f"**#{f3['id']}**" in md and "Goedgekeurd" in md, md[:300])
    s, d = l("GET", "beheer/logboek")
    meld("leerkracht ziet het logboek niet", s == 403, d)
    s, d = l("GET", "feedback?van=ik")
    meld("mijn feedback: 3, zonder interne notitie", s == 200 and len(d) == 3 and all("notitie" not in f for f in d), d)
    s, d = l("GET", f"feedback?versie={h}")
    meld("feedback per versie", s == 200 and [f["id"] for f in d] == [f1["id"]], d)
    s, d = b("GET", "beheer/feedback?status=open")
    meld("beheer: open feedback (nieuw + goedgekeurd)", s == 200 and {f["id"] for f in d} == {f1["id"], f2["id"]}, d)
    s, d = b("GET", "beheer/feedback?status=open")
    meld("beheer: botsingen op dezelfde plek zichtbaar voor het team", s == 200 and all("botsingen" in f for f in d), d)
    s, d = l("GET", "feedback?van=ik")
    meld("leerkracht ziet geen botsingen of notities", s == 200 and all("botsingen" not in f for f in d), d)
    s, d = b("GET", f"beheer/feedback?soort=taal&zoek=tweede")
    meld("beheer: filter en zoeken", s == 200 and [f["id"] for f in d] == [f1["id"]], d)
    s, md = b("GET", "beheer/export?formaat=md", ruw=True)
    md = md.decode() if isinstance(md, bytes) else str(md)
    meld("Markdown-export zonder namen", s == 200 and "Spatie te veel" in md and "An Leerkracht" not in md and "- [ ] **#" in md, md[:300])
    s, csv = b("GET", "beheer/export?formaat=csv", ruw=True)
    meld("CSV-export met namen", s == 200 and csv.startswith("﻿".encode()) and "An Leerkracht".encode() in csv, csv[:200])
    s, d = b("GET", "beheer/overzicht")
    meld("beheer: telling per handboek", s == 200 and sum(r["n"] for r in d["telling"]) == 3, d)
    l("POST", "bezoek"); l("POST", "bezoek"); b("POST", "bezoek")
    s, d = b("GET", "beheer/bezoekers?dagen=7")
    vandaag = d["dagen"][-1] if s == 200 else {}
    meld("bezoekers: uniek per dag, beheerder telt niet mee", s == 200 and len(d["dagen"]) == 7 and vandaag["bezoekers"] == 1 and vandaag["weergaven"] == 2, d)
    s, bks = l("GET", "boeken")
    ed = next((bk for bk in bks["boeken"] if bk["edities"]), None) if s == 200 else None
    if ed:
        hh = ed["edities"][0]["hash"]
        l("POST", "bezoek/lees", {"versie": hh}); l("POST", "bezoek/lees", {"versie": hh}); b("POST", "bezoek/lees", {"versie": hh})
        s, d = b("GET", "beheer/bezoekers?dagen=7")
        r = [x for x in d["boeken"] if x["sleutel"] == ed["sleutel"]] if s == 200 else []
        meld("bezoekers: geopende handboeken", len(r) == 1 and r[0]["lezers"] == 1 and r[0]["weergaven"] == 2, d)
        s, d = l("POST", "bezoek/lees", {"versie": "x"})
        meld("bezoek/lees: ongeldige versie geweigerd", s == 404, d)
    s, d = l("GET", "beheer/bezoekers")
    meld("leerkracht ziet geen bezoekers", s == 403, d)
    s, d = b("GET", "beheer/gebruikers")
    an = next((g for g in d["gebruikers"] if g["email"] == "an@voorbeeld.be"), None) if s == 200 else None
    meld("beheer: accounts en open codes", bool(an) and len(d["codes"]) == 1, d)
    werkplan_tests(b, l)
    studiemateriaal_tests(b, l, x)
    profiel_tests(b, l, x, bks)
    sleutel_tests(url, b, l, f1, f2)
    claim_tests(url, b, l, f1)
    taken_tests(url, b, l)
    klas_token = klas_tests(url, b, l, x, bks)
    s, d = b("POST", f"beheer/herstel/{an['id']}")
    herstel = d.get("code") if s == 200 else None
    meld("herstelcode", bool(herstel), d)
    s, d = x("POST", "herstel", {"code": herstel, "wachtwoord": "een-nieuw-wachtwoord"})
    meld("wachtwoord herstellen met code", s == 200, d)
    s, d = l("GET", "ik")
    meld("herstel meldt oude sessies af", s == 200 and d is None, d)
    s, d = l("POST", "aanmelden", {"email": "an@voorbeeld.be", "wachtwoord": "een-nieuw-wachtwoord"})
    meld("aanmelden met nieuw wachtwoord", s == 200, d)
    vergeten_tests(x, l)
    s, d = b("PATCH", f"beheer/gebruiker/{an['id']}", {"actief": False})
    s2, d2 = l("GET", "ik")
    meld("geblokkeerd account is afgemeld", s == 200 and d2 is None, d2)
    if klas_token:
        s, d = x("GET", f"klas/{klas_token}")
        meld("klas: de klaslink van een geblokkeerd account werkt niet meer", s == 404, d)
    for _ in range(10):
        x("POST", "aanmelden", {"email": "team@voorbeeld.be", "wachtwoord": "fout"})
    s, d = x("POST", "aanmelden", {"email": "team@voorbeeld.be", "wachtwoord": "geheim-wachtwoord"})
    meld("snelheidsrem na 10 mislukte aanmeldingen", s == 429, d)


def vak_tests(b, l, x):
    """De apps van fysica en chemie: dezelfde regels voor edities en feedback als bij wiskunde. Ruimt de feedback weer op."""
    s, menu = x("GET", "menu")
    meld("vakken: in het menu", s == 200 and set(menu["vakken"]) == {"fysica", "chemie"}, menu.get("vakken"))
    s, d = x("GET", "vak/geschiedenis")
    meld("vakken: onbekend vak geeft 404", s == 404, d)
    s, wis = x("GET", "boeken")
    meld("vakken: niet tussen de boeken van wiskunde", not any(bk["sleutel"].startswith(("fysica/", "chemie/")) for bk in wis["boeken"]))
    for vak in ("fysica", "chemie"):
        s, gast = x("GET", f"vak/{vak}")
        s2, ik = l("GET", f"vak/{vak}")
        met = [bk for bk in ik["boeken"] if bk["edities"]]
        meld(f"{vak}: zonder account alleen het handboek", s == 200 and all(e["editie"] == "handboek" for bk in gast["boeken"] for e in bk["edities"]), gast if s != 200 else "")
        meld(f"{vak}: met account ook de leerkrachtenversie", s2 == 200 and met and all(any(e["editie"] == "leerkracht" for e in bk["edities"]) for bk in met))
        if not met:
            continue
        bk = met[0]
        leerkracht = next(e["hash"] for e in bk["edities"] if e["editie"] == "leerkracht")
        meld(f"{vak}: leerkrachtenversie geweigerd zonder account", x("GET", f"pdf/{leerkracht}", ruw=True)[0] == 401)
        s, pdf = x("GET", f"pdf/{bk['edities'][0]['hash']}", ruw=True)
        meld(f"{vak}: PDF van het handboek", s == 200 and pdf[:4] == b"%PDF", pdf[:40])
        s, f = l("POST", "feedback", {"niveau": "handboek", "sleutel": bk["sleutel"], "soort": "pluim", "ernst": "klein", "tekst": "Test van een vak."})
        s2, md = b("GET", f"beheer/export?formaat=md&sleutel={urllib.parse.quote(bk['sleutel'])}", ruw=True)
        meld(f"{vak}: feedback, met de naam van het vak in de export", s == 200 and s2 == 200 and f"{bk['titel']} ({vak.capitalize()}, 2de graad)" in md.decode(), (f, md[:200]))
        s, d = l("DELETE", f"feedback/{f.get('id')}")
        meld(f"{vak}: feedback verwijderd", s == 200, d)


def klas_tests(url, b, l, x, bks):
    """Mijn klassen en de klaslink (trap 1 van de klasomgeving): l is de leerkracht, b een andere leerkracht (hier de
    beheerder), x een leerling zonder account. Geeft het token van een klas die blijft bestaan (voor de test met een
    geblokkeerd account)."""
    import datetime
    import re
    import sqlite3
    vol = [bk for bk in bks["boeken"] if {e["editie"] for e in bk["edities"]} >= {"handboek", "leerkracht", "zelfstudie", "oplossingen", "uitwerkingen"}]
    if len(vol) < 3:
        meld("klas: drie handboeken met alle edities (maak.py)", False, len(vol))
        return None
    A, B, C = vol[0], vol[1], vol[2]
    ed = lambda bk: {e["editie"]: e["hash"] for e in bk["edities"]}
    eA, eB, eC = ed(A), ed(B), ed(C)
    s, d = x("GET", "klassen")
    meld("klas: Mijn klassen alleen met een account", s == 401, d)
    rek = [{"sleutel": A["sleutel"], "edities": {"handboek": None, "oplossingen": "2099-01-01", "uitwerkingen": "2020-01-01"}},
           {"sleutel": B["sleutel"], "edities": {"handboek": None}}]
    s, k = l("POST", "klassen", {"naam": "5B wiskunde", "koepel": "KOV", "rek": rek})
    nu = datetime.date.today()
    einde = f"{nu.year + (1 if nu.month >= 7 else 0)}-09-01"
    meld("klas: maken, met een lange willekeurige link en actief tot 1 september", s == 200 and re.fullmatch(r"[0-9a-f]{32}", k.get("token", ""))
         and k["link"].endswith("/#/klas/" + k["token"]) and k["status"] == "actief" and k["actief_tot"].startswith(einde), k)
    if s != 200:
        return None
    meld("klas: rek in volgorde, met edities en datums", [r["sleutel"] for r in k["rek"]] == [A["sleutel"], B["sleutel"]]
         and k["rek"][0]["edities"] == {"handboek": None, "oplossingen": "2099-01-01", "uitwerkingen": "2020-01-01"}, k["rek"])
    for naam, slecht in [("de leerkrachtenversie", {"leerkracht": None}), ("een onbekende editie", {"x": None}), ("een ongeldige datum", {"handboek": "2027-02-30"})]:
        s, d = l("POST", "klassen", {"naam": "Fout", "rek": [{"sleutel": A["sleutel"], "edities": slecht}]})
        meld(f"klas: {naam} geweigerd bij het maken", s == 400, d)
    s, d = l("PATCH", f"klassen/{k['id']}", {"rek": [{"sleutel": A["sleutel"], "edities": ["handboek", "leerkracht"]}]})
    meld("klas: de leerkrachtenversie geweigerd bij het bewerken", s == 400, d)
    s, d = l("POST", "klassen", {"naam": "Fout", "rek": [{"sleutel": "bestaat/niet", "edities": {}}]})
    meld("klas: onbekend handboek geweigerd", s == 400, d)
    s, d = l("POST", "klassen", {"naam": " ", "rek": []})
    meld("klas: naam verplicht", s == 400, d)
    s, k = l("PATCH", f"klassen/{k['id']}", {"rek": list(reversed(rek))})
    meld("klas: volgorde wijzigen", s == 200 and [r["sleutel"] for r in k["rek"]] == [B["sleutel"], A["sleutel"]], k)
    t = k["token"]

    # de leerling, zonder account
    s, d = x("GET", f"klas/{t}")
    boeken = d.get("boeken", []) if s == 200 else []
    meld("klaslink: de leerling ziet het rek in de volgorde van de leerkracht", s == 200 and d["naam"] == "5B wiskunde"
         and [bk["sleutel"] for bk in boeken] == [B["sleutel"], A["sleutel"]], d)
    tekst = json.dumps(d, ensure_ascii=False)
    meld("klaslink: geen naam of e-mailadres van de leerkracht", "An Leerkracht" not in tekst and "voorbeeld.be" not in tekst and "token" not in d, d)
    a = boeken[1] if len(boeken) == 2 else {}
    meld("klaslink: alleen de gekozen edities die open zijn, de rest met een datum", [e["editie"] for e in a.get("edities", [])] == ["handboek", "uitwerkingen"]
         and a.get("straks") == [{"editie": "oplossingen", "label": "Oplossingen", "vanaf": "2099-01-01"}]
         and all(e["editie"] != "leerkracht" for bk in boeken for e in bk["edities"]), a)
    req = urllib.request.Request(f"{url}/api/index.php?r=klas/{t}", headers={"User-Agent": "Mozilla/5.0 (test)"})
    with urllib.request.urlopen(req, timeout=20) as r:
        meld("klaslink: geen koekjes voor leerlingen", r.headers.get("Set-Cookie") is None, r.headers.get("Set-Cookie"))
    s, v = x("GET", f"klas/{t}/versie/{eA['uitwerkingen']}")
    meld("klaslink: de uitgewerkte oplossingen lezen (de leerkracht koos ze)", s == 200 and v["editie"] == "uitwerkingen" and v["verwerkt"] == [], v)
    s, pdf = x("GET", f"klas/{t}/pdf/{eA['uitwerkingen']}", ruw=True)
    meld("klaslink: PDF van een open editie", s == 200 and pdf[:4] == b"%PDF", pdf[:40])
    s, pdf = x("GET", f"pdf/{eA['uitwerkingen']}", ruw=True)
    meld("klaslink: zonder de klas blijft dezelfde PDF dicht", s == 401)
    for naam, pad in [("de leerkrachtenversie (PDF)", f"pdf/{eA['leerkracht']}"), ("de leerkrachtenversie (versie)", f"versie/{eA['leerkracht']}"),
                      ("een editie die nog niet open is", f"pdf/{eA['oplossingen']}"), ("een editie die de leerkracht niet koos", f"pdf/{eA['zelfstudie']}"),
                      ("een handboek buiten het rek", f"pdf/{eC['handboek']}")]:
        s, d = x("GET", f"klas/{t}/{pad}", ruw=True)
        meld(f"klaslink: {naam} geweigerd", s == 403, d[:80] if isinstance(d, bytes) else d)
    s, d = x("POST", "bezoek/lees", {"versie": eA["uitwerkingen"], "klas": t})
    s2, d2 = x("POST", "bezoek/lees", {"versie": eA["leerkracht"], "klas": t})
    meld("klaslink: de bezoekersteller telt een open editie, niet de leerkrachtenversie", s == 200 and s2 == 403, (d, d2))
    s, d = x("GET", "klas/abc")
    s2, d2 = x("GET", f"klas/{'0' * 32}")
    meld("klaslink: onbekende link", s == 404 and s2 == 404 and "werkt niet" in d2.get("fout", ""), (d, d2))

    # een andere leerkracht ziet en wijzigt de klas niet
    s, d = b("GET", "klassen")
    meld("klas: een andere leerkracht ziet ze niet", s == 200 and all(x2["id"] != k["id"] for x2 in d), d)
    for m, pad, body in [("GET", "", None), ("PATCH", "", {"naam": "Van mij"}), ("POST", "/link", None), ("POST", "/actief", {"actief": False}),
                         ("POST", "/kopie", None), ("DELETE", "", None)]:
        s, d = b(m, f"klassen/{k['id']}{pad}", body)
        meld(f"klas: een andere leerkracht kan niet {m} klassen/<id>{pad}", s == 404, d)
    s, d = x("GET", f"klas/{t}")
    meld("klas: na de pogingen van een ander ongewijzigd", s == 200 and d["naam"] == "5B wiskunde", d)

    # nieuwe link, uitzetten, verlopen, kopiëren, wissen
    s, k2 = l("POST", f"klassen/{k['id']}/link")
    s1, d1 = x("GET", f"klas/{t}")
    s2, d2 = x("GET", f"klas/{k2.get('token')}")
    meld("klas: een nieuwe link maakt de oude ongeldig", s == 200 and k2["token"] != t and s1 == 404 and s2 == 200, (k2, d1))
    s1, d1 = x("GET", f"klas/{t}/pdf/{eB['handboek']}", ruw=True)
    meld("klas: ook de PDF via de oude link is dicht", s1 == 404)
    t = k2["token"]
    s, d = l("POST", f"klassen/{k['id']}/actief", {"actief": False})
    s2, d2 = x("GET", f"klas/{t}")
    meld("klas: uitgezet, de link werkt niet", s == 200 and d["status"] == "uit" and s2 == 404, (d, d2))
    s, d = l("POST", f"klassen/{k['id']}/actief", {"actief": True})
    s2, _ = x("GET", f"klas/{t}")
    meld("klas: weer actief", s == 200 and d["status"] == "actief" and s2 == 200, d)
    with contextlib.closing(sqlite3.connect(DBPAD[0])) as db, db:
        db.execute("UPDATE klassen SET actief_tot = ? WHERE id = ?", (int(time.time()) - 60, k["id"]))
    s, d = l("GET", f"klassen/{k['id']}")
    s2, _ = x("GET", f"klas/{t}")
    meld("klas: na 1 september inactief (schooljaar voorbij)", s == 200 and d["status"] == "verlopen" and s2 == 404, d)
    s, d = l("POST", f"klassen/{k['id']}/actief", {"actief": True})
    s2, _ = x("GET", f"klas/{t}")
    meld("klas: opnieuw activeren, tot de volgende 1 september", s == 200 and d["status"] == "actief" and d["actief_tot"].startswith(einde) and s2 == 200, d)
    s, kk = l("POST", f"klassen/{k['id']}/kopie")
    meld("klas: kopiëren, met hetzelfde rek en een eigen link", s == 200 and kk["id"] != k["id"] and kk["token"] != t
         and kk["rek"] == d["rek"] and kk["naam"] == "5B wiskunde (kopie)", kk)
    with contextlib.closing(sqlite3.connect(DBPAD[0])) as db, db:
        db.execute("UPDATE klassen SET actief_tot = ? WHERE id = ?", (int(time.time()) - 366 * 86400, kk["id"]))
    s, d = l("GET", "klassen")
    meld("klas: een vol schooljaar inactief wordt gewist", s == 200 and [x2["id"] for x2 in d] == [k["id"]], d)
    s, k3 = l("POST", "klassen", {"naam": "Weg", "koepel": "KOV", "rek": []})
    s, d = l("DELETE", f"klassen/{k3['id']}")
    s2, _ = x("GET", f"klas/{k3['token']}")
    meld("klas: wissen", s == 200 and all(x2["id"] != k3["id"] for x2 in d) and s2 == 404, d)
    s, d = l("POST", "klassen", {"naam": "Fout", "koepel": "XYZ", "rek": []})
    meld("klas: onbekende koepel geweigerd", s == 400, d)
    return t


def werkplan_tests(b, l):
    """Beheer → Werkplan: de grote TODO's uit app/werkplan.json (maak.py), in de volgorde die het team bewaart."""
    s, d = b("GET", "beheer/werkplan")
    items = d["items"] if s == 200 else []
    meld("werkplan: de TODO's uit werkplan.json, nog zonder volgorde", len(items) > 1 and d["bewaard"] is None
         and not any(i["nieuw"] for i in items), d)
    if len(items) < 2:
        return
    omgekeerd = [i["sleutel"] for i in reversed(items)]
    s, d = b("POST", "beheer/werkplan", {"volgorde": omgekeerd[:-1] + ["bestaat niet"]})
    meld("werkplan: volgorde bewaard, wat ontbreekt komt achteraan als nieuw", s == 200
         and [i["sleutel"] for i in d["items"]] == omgekeerd and d["items"][-1]["nieuw"] and not d["items"][0]["nieuw"]
         and d["bewaard"]["naam"] == "Team Lid", d)
    s, d = b("GET", "beheer/werkplan")
    meld("werkplan: volgorde blijft", s == 200 and [i["sleutel"] for i in d["items"]][:-1] == omgekeerd[:-1], d)
    s, d = b("POST", "beheer/werkplan", {"volgorde": "x"})
    meld("werkplan: ongeldige volgorde geweigerd", s == 400, d)
    s, d = l("GET", "beheer/werkplan")
    meld("leerkracht ziet het werkplan niet", s == 403, d)
    # een eigen TODO komt bovenaan; Ingmar aan of af; feedback per TODO
    s, d = b("POST", "beheer/werkplan/nieuw", {"titel": "Zelf geschreven", "tekst": "- een punt", "ingmar": True})
    eigen = d["items"][0] if s == 200 else {}
    meld("werkplan: eigen TODO bovenaan, voor Ingmar", eigen.get("eigen") and eigen["titel"] == "Zelf geschreven" and eigen["ingmar"]
         and eigen["door"] == "Team Lid" and len(d["items"]) == len(items) + 1 and not any(i["nieuw"] for i in d["items"][:-1]), d)
    s, d = b("PATCH", f"beheer/werkplan/eigen/{eigen.get('id')}", {"titel": "Zelf herschreven", "tekst": ""})
    meld("werkplan: eigen TODO bewerken", s == 200 and d["items"][0]["titel"] == "Zelf herschreven", d)
    eerste = items[0]["sleutel"]
    s, d = b("POST", "beheer/werkplan/ingmar", {"sleutel": eerste, "ingmar": not items[0]["ingmar"]})
    meld("werkplan: Ingmar omzetten", s == 200 and next(i for i in d["items"] if i["sleutel"] == eerste)["ingmar"] != items[0]["ingmar"], d)
    s, d = b("POST", "beheer/werkplan/ingmar", {"sleutel": "bestaat niet", "ingmar": True})
    meld("werkplan: Ingmar op een onbekende TODO geweigerd", s == 404, d)
    s, d = b("POST", "beheer/werkplan/reactie", {"sleutel": eerste, "tekst": "Eerst dit, voor de examens."})
    r = next(i for i in d["items"] if i["sleutel"] == eerste)["reacties"] if s == 200 else []
    meld("werkplan: feedback op een TODO", len(r) == 1 and r[0]["naam"] == "Team Lid" and r[0]["van_mij"], d)
    s, d = b("POST", "beheer/werkplan/reactie", {"sleutel": eerste, "tekst": " "})
    meld("werkplan: lege feedback geweigerd", s == 400, d)
    s, d = b("POST", "beheer/werkplan/reactie", {"sleutel": eigen.get("sleutel"), "tekst": "Weg ermee"})
    s, d = b("DELETE", f"beheer/werkplan/eigen/{eigen.get('id')}")
    meld("werkplan: eigen TODO verwijderen", s == 200 and all(i["sleutel"] != eigen.get("sleutel") for i in d["items"]), d)
    s, d = b("POST", "beheer/werkplan/reactie", {"sleutel": eerste, "tekst": "Weg"})
    rid = next(i for i in d["items"] if i["sleutel"] == eerste)["reacties"][-1]["id"]
    s, d = b("DELETE", f"beheer/werkplan/reactie/{rid}")
    meld("werkplan: feedback verwijderen", s == 200 and len(next(i for i in d["items"] if i["sleutel"] == eerste)["reacties"]) == 1, d)


def studiemateriaal_tests(b, l, x):
    """Beheer → Nieuw studiemateriaal: alleen beheerders zien iets, want er zit een toets met sleutel bij."""
    map_ = SERVER / "app" / "studiemateriaal"
    if not (map_ / "lijst.json").is_file():
        print("  --    studiemateriaal niet gebouwd (studiemateriaal.py): overgeslagen")
        return
    for pad in ["", "/pdf/toets", "/online/oefenen"]:
        s1, d1 = l("GET", "beheer/studiemateriaal" + pad)
        s2, d2 = x("GET", "beheer/studiemateriaal" + pad)
        meld(f"studiemateriaal{pad}: niet voor een leerkracht of zonder account", s1 == 403 and s2 == 401, (s1, s2))
    s, d = l("POST", "beheer/studiemateriaal/oordeel", {"stuk": "toets", "oordeel": "goed"})
    meld("studiemateriaal: een leerkracht geeft geen oordeel", s == 403, d)
    s, d = b("GET", "beheer/studiemateriaal")
    meld("studiemateriaal: de lijst voor een beheerder", s == 200 and len(d["stukken"]) == 11 and all(not i["oordelen"] and not i["opmerkingen"] for i in d["stukken"]), d)
    for i in d["stukken"]:
        for deel in i["delen"]:
            s, pdf = b("GET", f"beheer/studiemateriaal/pdf/{deel['id']}", ruw=True)
            meld(f"studiemateriaal: PDF {deel['id']}", s == 200 and pdf[:5] == b"%PDF-", s)
    for i in [i["id"] for i in d["stukken"] if i["online"]]:
        s, html = b("GET", f"beheer/studiemateriaal/online/{i}", ruw=True)
        meld(f"studiemateriaal: de pagina {i} is één bestand", s == 200 and b"</html>" in html and b"<script src" not in html and b"<link" not in html, s)
    s, d2 = b("GET", "beheer/studiemateriaal/online/toets")
    meld("studiemateriaal: geen pagina voor een stuk zonder online versie", s == 404, d2)
    s, d = b("GET", "beheer/studiemateriaal/pdf/..%2f..%2fconfig")
    meld("studiemateriaal: geen andere bestanden", s == 404, d)
    stuk = lambda d, i: next(k for k in d["stukken"] if k["id"] == i)
    b("POST", "beheer/studiemateriaal/oordeel", {"stuk": "toets", "oordeel": "goed"})
    s, d = b("POST", "beheer/studiemateriaal/oordeel", {"stuk": "toets", "oordeel": "aanpassen"})
    meld("studiemateriaal: één oordeel per beheerder", s == 200 and [o["oordeel"] for o in stuk(d, "toets")["oordelen"]] == ["aanpassen"], d)
    s, d = b("POST", "beheer/studiemateriaal/oordeel", {"stuk": "toets", "oordeel": None})
    meld("studiemateriaal: oordeel weer weg", s == 200 and not stuk(d, "toets")["oordelen"], d)
    s, d = b("POST", "beheer/studiemateriaal/oordeel", {"stuk": "toets", "oordeel": "misschien"})
    s2, d2 = b("POST", "beheer/studiemateriaal/oordeel", {"stuk": "bestaat-niet", "oordeel": "goed"})
    meld("studiemateriaal: onbekend oordeel of stuk geweigerd", s == 400 and s2 == 404, (d, d2))
    s, d = b("POST", "beheer/studiemateriaal/opmerking", {"stuk": "toets", "deel": "toets", "pagina": 2, "tekst": "Vraag 3 is te lang."})
    o = stuk(d, "toets")["opmerkingen"] if s == 200 else []
    meld("studiemateriaal: opmerking bij een pagina", len(o) == 1 and o[0]["pagina"] == 2 and o[0]["van_mij"], d)
    fouten = [b("POST", "beheer/studiemateriaal/opmerking", {"stuk": "toets", "tekst": "x", **w})[0] for w in ({"deel": "toets", "pagina": 99}, {"deel": "lesstarters", "pagina": 1}, {"tekst": " "})]
    meld("studiemateriaal: onbekende pagina of lege tekst geweigerd", fouten == [400] * 3, fouten)
    s, d = b("DELETE", f"beheer/studiemateriaal/opmerking/{o[0]['id'] if o else 0}")
    meld("studiemateriaal: eigen opmerking verwijderen", s == 200 and not stuk(d, "toets")["opmerkingen"], d)


def profiel_tests(b, l, x, bks):
    """Mijn lesopdracht en Beheer → Dekking."""
    s, d = l("GET", "ik")
    meld("lesopdracht: nog niet ingevuld", s == 200 and d.get("profiel") == "nodig", d)
    s, d = l("POST", "profiel/later")
    s, d = l("GET", "ik")
    meld("lesopdracht: later stelt de vraag uit", s == 200 and d.get("profiel") == "uitgesteld", d)
    graden = (bks.get("koepels") or {}).get("graden", {})
    richting = next((f"{g}|{n}" for g, per in graden.items() for n in per.get("KOV", {})), None)
    if not richting:
        meld("lesopdracht: een richting uit boeken.json", False, "geen richtingen")
        return
    s, d = l("POST", "profiel", {"koepel": "Vlaams", "finaliteiten": ["D"], "jaren": [5], "richtingen": [richting]})
    meld("lesopdracht: onbekende koepel geweigerd", s == 400, d)
    s, d = l("POST", "profiel", {"koepel": "KOV", "finaliteiten": [], "jaren": [5], "richtingen": [richting]})
    meld("lesopdracht: finaliteit verplicht", s == 400, d)
    s, d = l("POST", "profiel", {"koepel": "KOV", "finaliteiten": ["D"], "jaren": [5], "richtingen": ["3|Bestaat niet"]})
    meld("lesopdracht: onbekende richting telt niet (en zonder richting of opmerking: geweigerd)", s == 400, d)
    s, d = l("POST", "profiel", {"koepel": "VO", "finaliteiten": [], "jaren": [], "richtingen": []})
    meld("lesopdracht: volwassenenonderwijs zonder richting vraagt de opleiding", s == 400 and "opleiding" in d.get("fout", ""), d)
    s, d = l("POST", "profiel", {"koepel": "VO", "finaliteiten": [], "jaren": [], "richtingen": [], "opmerking": "AAV en ASO3"})
    meld("lesopdracht: volwassenenonderwijs zonder leerjaar en finaliteit", s == 200 and d["koepel"] == "VO" and "VO" in d["vrij"], d)
    s, d = l("POST", "profiel", {"koepel": "geen", "finaliteiten": [], "jaren": [], "richtingen": []})
    meld("lesopdracht: geen school (bijles, pensioen) mag leeg", s == 200 and d["koepel"] == "geen", d)
    s, d = l("POST", "profiel", {"koepel": "KOV", "finaliteiten": ["D", "DA", "X"], "jaren": [6, "5", 9],
                                  "richtingen": [richting, "3|Bestaat niet"], "opmerking": "Ook een uur STEM."})
    meld("lesopdracht: bewaren, ongeldige waarden weggelaten", s == 200 and d["finaliteiten"] == ["D", "DA"] and d["jaren"] == [5, 6]
         and d["richtingen"] == [richting] and d["ingevuld"], d)
    s, d = l("GET", "ik")
    meld("lesopdracht: daarna ingevuld", s == 200 and d.get("profiel") == "ingevuld", d)
    s, d = x("GET", "profiel")
    meld("lesopdracht: niet zonder account", s == 401, d)
    s, d = l("GET", "beheer/dekking")
    meld("dekking: alleen voor beheerders", s == 403, d)
    s, d = b("GET", "beheer/dekking")
    tekst = json.dumps(d, ensure_ascii=False)
    meld("dekking: profielen zonder namen", s == 200 and len(d["profielen"]) == 1 and d["profielen"][0]["richtingen"] == [richting]
         and "An Leerkracht" not in tekst and "an@voorbeeld.be" not in tekst and d["accounts"] >= 2, d)


def herplaats_tests(k, l, f1):
    """herplaats.py hangt open feedback aan de nieuwste versie (POST feedback/<id>/plek, alleen met de sleutel)."""
    app = HIER.parent / "server" / "app" / "versies"
    andere = None
    for j in sorted(app.glob("*.json")):
        m = json.loads(j.read_text(encoding="utf-8"))
        if m.get("sleutel") == f1["sleutel"] and m.get("editie") == f1["editie"] and m.get("hash") != f1["versie"]:
            andere = m
            break
    if not andere:
        meld("herplaatsen: geen tweede versie van dit handboek om mee te testen", True)
        return
    oud = (f1["versie"], f1["pagina"])
    s, d = k("POST", f"feedback/{f1['id']}/plek", {"versie": andere["hash"], "pagina": 1, "rect": [0.12, 0.1, 0.88, 0.14], "benaderd": True})
    meld("herplaatsen: naar een andere versie, oude plek bewaard", s == 200 and d["versie"] == andere["hash"] and d["pagina"] == 1
         and d["benaderd"] and (d["oorspronkelijk"] or {}).get("versie") == oud[0] and d["oorspronkelijk"]["pagina"] == oud[1], d)
    s, d = k("POST", f"feedback/{f1['id']}/plek", {"versie": oud[0], "pagina": oud[1], "rect": f1["rect"]})
    meld("herplaatsen: de eerste oude plek blijft, ook na een tweede verplaatsing", s == 200 and d["versie"] == oud[0]
         and not d["benaderd"] and d["oorspronkelijk"]["versie"] == oud[0], d)
    s, d = k("POST", f"feedback/{f1['id']}/plek", {"versie": oud[0], "pagina": 1, "rect": [0, 0, 1, 1]})
    meld("herplaatsen: niet naar dezelfde versie", s == 400, d)
    s, d = k("POST", f"feedback/{f1['id']}/plek", {"versie": andere["hash"], "pagina": 99999, "rect": [0, 0, 1, 1]})
    meld("herplaatsen: onbestaande pagina geweigerd", s == 400, d)
    s, d = l("POST", f"feedback/{f1['id']}/plek", {"versie": andere["hash"], "pagina": 1, "rect": [0, 0, 1, 1]})
    meld("herplaatsen: een leerkracht kan niet verplaatsen", s >= 400, d)
    s, d = k("GET", "logboek")
    meld("herplaatsen: in het logboek", s == 200 and any(x["actie"] == "verplaatst" and x["feedback"] == f1["id"] for x in d), d[:3] if s == 200 else d)


def claim_tests(url, b, l, f1):
    """Twee medewerkers met elk een sleutel: wie een handboek verwerkt, legt het vast (claims)."""
    sl1 = b("POST", "beheer/sleutel", {"naam": "Eerste"})[1].get("sleutel")
    sl2 = b("POST", "beheer/sleutel", {"naam": "Tweede"})[1].get("sleutel")
    k1, k2, boek = Klant(url, sl1), Klant(url, sl2), f1["sleutel"]
    b("POST", "feedback", {"niveau": "handboek", "sleutel": boek, "soort": "didactiek", "ernst": "klein",
                           "tekst": "Een opmerking van het team, meteen goedgekeurd."})
    s, d = k1("POST", "claim", {"boek": boek})
    meld("claim: een handboek vastleggen", s == 200 and [c["boek"] for c in d] == [boek] and d[0]["naam"] == "Eerste", d)
    s, d = k1("POST", "claim", {"boek": boek, "uren": 2})
    meld("claim: dezelfde sleutel mag verlengen", s == 200 and len(d) == 1, d)
    s, d = k2("POST", "claim", {"boek": boek})
    meld("claim: een andere sleutel botst, met wie en tot wanneer", s == 409 and "Eerste" in (d or {}).get("fout", ""), d)
    s, d = k2("POST", "claim", {"boek": "bestaat/niet"})
    meld("claim: onbekend handboek", s == 404, d)
    s, d = b("GET", "beheer/claims")
    meld("claim: de beheerder ziet wie bezig is", s == 200 and [c["naam"] for c in d] == ["Eerste"], d)
    s, d = l("GET", "beheer/claims")
    meld("claim: een leerkracht niet", s == 403, d)
    s, d = k2("DELETE", "claim", {"boek": boek})
    meld("claim: een ander kan niet vrijgeven", s == 200 and len(d) == 1, d)
    # feedback.py: haal <handboek> legt vast, en stopt als een ander bezig is; vrij geeft vrij
    uit = Path(tempfile.mkdtemp(prefix="axiomath-claim-"))
    script = [sys.executable, "-P", str(HIER.parent / "feedback.py")]
    env2 = dict(os.environ, AXIOMATH_URL=url, AXIOMATH_SLEUTEL=sl2, AXIOMATH_UIT=str(uit), PYTHONIOENCODING="utf-8")
    titel = (boek_van(b, boek) or {}).get("titel") or boek
    r = subprocess.run(script + ["haal", titel], env=env2, capture_output=True, text=True, encoding="utf-8")
    meld("feedback.py haal: stopt als een ander het handboek verwerkt", r.returncode != 0 and "Eerste" in r.stderr
         and not (uit / "open.json").exists(), r.stdout + r.stderr)
    env1 = dict(env2, AXIOMATH_SLEUTEL=sl1)
    r = subprocess.run(script + ["vrij", titel], env=env1, capture_output=True, text=True, encoding="utf-8")
    s, d = k2("GET", "claims")
    meld("feedback.py vrij", r.returncode == 0 and s == 200 and d == [], r.stdout + r.stderr)
    r = subprocess.run(script + ["haal", titel], env=env2, capture_output=True, text=True, encoding="utf-8")
    s, d = k1("GET", "claims")
    meld("feedback.py haal <handboek>: legt vast", r.returncode == 0 and s == 200 and [c["naam"] for c in d] == ["Tweede"], r.stdout + r.stderr)
    r = subprocess.run(script + ["bezig"], env=env1, capture_output=True, text=True, encoding="utf-8")
    meld("feedback.py bezig", r.returncode == 0 and "Tweede" in r.stdout, r.stdout + r.stderr)
    shutil.rmtree(uit, ignore_errors=True)
    for x in b("GET", "beheer/gebruikers")[1].get("sleutels", []):
        b("DELETE", f"beheer/sleutel/{x['id']}")


def taken_tests(url, b, l):
    """De taakjes van het Werkplan: nemen (op slot), vrijgeven, een PR indienen (melding, geen mail) en wat het team beslist."""
    from concurrent.futures import ThreadPoolExecutor
    maak = lambda naam: Klant(url, b("POST", "beheer/sleutel", {"naam": naam})[1].get("sleutel"))
    k1, k2 = maak("Medewerker Een"), maak("Medewerker Twee")
    s, d = k1("GET", "taken")
    if not meld("taken: de lijst uit taken.json, alles vrij", s == 200 and len(d["taken"]) > 3 and all(t["status"] == "open" for t in d["taken"]), str(d)[:300]):
        return
    plannen = {p["sleutel"] for p in d["plannen"]}
    los = {t["plan"] for t in d["taken"]} - plannen
    meld("taken: elk punt uit taken.yaml bestaat in het Werkplan", all(p.startswith("eigen:") for p in los), los)
    a, c = d["taken"][0]["id"], d["taken"][1]["id"]
    van = lambda d, i: next(t for t in d["taken"] if t["id"] == i)
    s, d = l("GET", "beheer/taken")
    meld("taken: een leerkracht zonder sleutel ziet ze niet", s == 403, d)
    s, d = k1("POST", "taken/neem", {"id": a})
    meld("taken: nemen zet het op slot", s == 200 and van(d, a)["status"] == "bezig" and van(d, a)["van_mij"] and van(d, a)["tot"], str(d)[:300])
    s, d = k2("POST", "taken/neem", {"id": a})
    meld("taken: een ander krijgt het niet, en hoort door wie", s == 409 and "Medewerker Een" in d["fout"], d)
    s, d = k2("POST", "taken/laat", {"id": a})
    meld("taken: een ander geeft het niet vrij", s == 409, d)
    s, d = k2("POST", "taken/indienen", {"id": a, "pr": "63"})
    meld("taken: een ander dient het niet in", s == 409 and not b("GET", "beheer/meldingen")[1], d)
    s, d = k1("POST", "taken/neem", {"id": a})
    meld("taken: opnieuw nemen verlengt", s == 200 and van(d, a)["van_mij"], str(d)[:300])
    s, d = k1("POST", "taken/neem", {"id": "bestaat-niet"})
    meld("taken: onbekend taakje", s == 404, d)
    klanten = [maak(f"Tegelijk {i}") for i in range(8)]
    with ThreadPoolExecutor(8) as pool:
        codes = [r[0] for r in pool.map(lambda k: k("POST", "taken/neem", {"id": c}), klanten)]
    meld("taken: acht tegelijk, één krijgt het slot", sorted(codes) == [200] + [409] * 7, codes)
    import sqlite3
    with contextlib.closing(sqlite3.connect(DBPAD[0], timeout=5)) as db, db:
        db.execute("UPDATE taken SET tot = 1 WHERE id = ?", (c,))
    s, d = k2("POST", "taken/neem", {"id": c})
    meld("taken: een vervallen slot is weer vrij", s == 200 and van(d, c)["naam"] == "Medewerker Twee", str(d)[:300])
    s, d = k2("POST", "taken/laat", {"id": c})
    meld("taken: vrijgeven", s == 200 and van(d, c)["status"] == "open", str(d)[:300])

    # indienen: een melding op de site, geen mail
    for slecht in ("https://voorbeeld.be/pull/3", "https://github.com/iemand/anders/pull/3", "x", ""):
        s, d = k1("POST", "taken/indienen", {"id": a, "pr": slecht})
        meld(f"indienen: geen PR van Axiomath geweigerd ({slecht or 'leeg'})", s == 400, d)
    voor = len(mails())
    s, d = k1("POST", "taken/indienen", {"id": a, "pr": "63", "tekst": "Alles nagerekend."})
    t = van(d, a) if s == 200 else {}
    meld("indienen: het taakje blijft dicht, met de PR", t.get("status") == "ingediend" and t["pr"].endswith("/axiomath/pull/63"), t or d)
    k1("POST", "taken/indienen", {"id": a, "pr": "https://github.com/Klaasvdb/axiomath/pull/63/"})
    meld("indienen: geen mail aan het team", len(mails()) == voor, mails()[voor:])
    s, d = k2("POST", "taken/neem", {"id": a})
    meld("indienen: niemand neemt een ingediend taakje", s == 409, d)
    s, d = k2("POST", "taken/indienen", {"pr": "64"})
    s, d = b("GET", "ik")
    meld("meldingen: de teller voor de beheerder", s == 200 and d["meldingen"] == 2, d)
    s, d = l("GET", "ik")
    meld("meldingen: niet voor een leerkracht", "meldingen" not in d and l("GET", "beheer/meldingen")[0] == 403, d)
    s, d = b("GET", "beheer/meldingen")
    meld("meldingen: de lijst, ook een PR zonder taakje", s == 200 and [(x["titel"] is None, x["nieuw"], x["status"]) for x in d] == [(True, True, None), (False, True, "ingediend")], d)
    meld("meldingen: daarna gezien", b("GET", "ik")[1]["meldingen"] == 0)
    s, d = b("POST", "beheer/taken/stand", {"id": a, "status": "klaar"})
    meld("taken: het team zet het op klaar", s == 200 and van(d, a)["status"] == "klaar", str(d)[:300])
    meld("taken: klaar is niet meer te nemen", k1("POST", "taken/neem", {"id": a})[0] == 409)

    # een taakje dat alleen op de site staat
    punt = next(iter(plannen))
    s, d = b("POST", "beheer/taken/nieuw", {"sleutel": punt, "titel": "Los taakje", "tekst": "- doe iets"})
    eigen = next((t for t in d["taken"] if t["titel"] == "Los taakje"), None) if s == 200 else None
    meld("taken: het team schrijft er een bij", bool(eigen) and eigen["plan"] == punt, str(d)[:300])
    # feedback.py
    sl = b("POST", "beheer/sleutel", {"naam": "Script"})[1]["sleutel"]
    env = dict(os.environ, AXIOMATH_URL=url, AXIOMATH_SLEUTEL=sl, PYTHONIOENCODING="utf-8")
    fb = lambda *a: subprocess.run([sys.executable, "-P", str(HIER.parent / "feedback.py"), *a], env=env, capture_output=True, text=True, encoding="utf-8")
    r = fb("taken", "Los taakje")
    meld("feedback.py taken", r.returncode == 0 and eigen["id"] in r.stdout, r.stdout + r.stderr)
    r = fb("neem", eigen["id"])
    meld("feedback.py neem: met de tekst", r.returncode == 0 and "- doe iets" in r.stdout, r.stdout + r.stderr)
    r = fb("neem", a)
    meld("feedback.py neem: weigert wat klaar is", r.returncode != 0 and "klaar" in r.stderr, r.stdout + r.stderr)
    r = fb("indienen", eigen["id"], "--pr", "65", "--tekst", "Klaar")
    meld("feedback.py indienen", r.returncode == 0 and b("GET", "beheer/meldingen")[1][0]["pr"].endswith("/65"), r.stdout + r.stderr)
    # de teller komt hoogstens één keer per 24 uur terug
    k2("POST", "taken/indienen", {"pr": "66"})
    meld("meldingen: binnen 24 uur geen nieuwe teller", b("GET", "ik")[1]["meldingen"] == 0)
    with contextlib.closing(sqlite3.connect(DBPAD[0], timeout=5)) as db, db:
        db.execute("UPDATE gebruikers SET melding_tijd = melding_tijd - 86401 WHERE melding_tijd IS NOT NULL")
    meld("meldingen: na 24 uur weer een teller, met alles samen", b("GET", "ik")[1]["meldingen"] == 1)
    b("GET", "beheer/meldingen")
    meld("meldingen: na het bekijken weer 24 uur rust", b("GET", "ik")[1]["meldingen"] == 0)
    r = fb("werkplan", "--start")
    meld("feedback.py werkplan --start: een medewerker krijgt taakjes, niet het werk van Klaas", "taak-doen" in r.stdout and "Voor Klaas" not in r.stdout, r.stdout + r.stderr)
    # een ingetrokken sleutel laat geen slot achter
    k2("POST", "taken/neem", {"id": c})
    for x in b("GET", "beheer/gebruikers")[1]["sleutels"]:
        b("DELETE", f"beheer/sleutel/{x['id']}")
    s, d = b("GET", "beheer/taken")
    meld("taken: een ingetrokken sleutel geeft zijn taakjes vrij", van(d, c)["status"] == "open" and van(d, eigen["id"])["status"] == "ingediend", van(d, c))
    s, d = b("DELETE", f"beheer/taken/eigen/{eigen['id'][6:]}")
    meld("taken: een eigen taakje verwijderen", s == 200 and all(t["id"] != eigen["id"] for t in d["taken"]), str(d)[:200])
    for f in MAILMAP[0].glob("*.eml"):  # de tests hierna beginnen met een lege mailmap
        f.unlink()


def boek_van(b, sleutel):
    s, d = b("GET", "boeken")
    return next((x for x in d.get("boeken", []) if x["sleutel"] == sleutel), None) if s == 200 else None


def sleutel_tests(url, b, l, f1, f2):
    """Sleutels voor Claude: zonder account, met een naam. Feedback ophalen en verwerken, ook met feedback.py."""
    s, d = l("POST", "beheer/sleutel", {"naam": "Iemand"})
    meld("sleutel: leerkracht maakt geen sleutel", s == 403, d)
    s, d = b("POST", "beheer/sleutel", {"naam": " "})
    meld("sleutel: naam verplicht", s == 400, d)
    s, d = b("POST", "beheer/sleutel", {"naam": "Ingmar"})
    sl = d.get("sleutel") if s == 200 else None
    meld("sleutel: beheerder maakt een sleutel zonder account", bool(sl) and sl.startswith("axm-"), d)
    if not sl:
        return
    k = Klant(url, sl)
    s, d = k("GET", "ik")
    meld("sleutel: ik", s == 200 and d.get("sleutel") is True and d.get("naam") == "Ingmar" and "email" not in d, d)
    s, d = Klant(url, "axm-fout")("GET", "ik")
    meld("sleutel: ongeldige sleutel geweigerd", s == 401, d)
    s, d = k("GET", "feedback?status=open")
    ids = {f["id"] for f in d} if s == 200 else set()
    meld("sleutel: open feedback", ids == {f1["id"], f2["id"]}, d)
    tekst = json.dumps(d, ensure_ascii=False)
    meld("sleutel: zonder namen", s == 200 and "An Leerkracht" not in tekst and "Team Lid" not in tekst and "auteur" not in tekst, tekst[:400])
    plek = next((f for f in d if f["id"] == f1["id"]), {}) if s == 200 else {}
    meld("sleutel: map in de repo en link naar de plek", (plek.get("map") or "").startswith("Handboeken/")
         and f"#/lees/{plek.get('versie')}?p={plek.get('pagina')}&f={f1['id']}" in (plek.get("link") or ""), plek)
    s, md = k("GET", "feedback?status=open&formaat=md", ruw=True)
    md = md.decode() if isinstance(md, bytes) else str(md)
    meld("sleutel: Markdown", s == 200 and f"**#{f1['id']}**" in md and "An Leerkracht" not in md, md[:300])
    s, d = k("GET", "werkplan")
    s2, d2 = k("POST", "werkplan", {"volgorde": []})
    meld("sleutel: leest het werkplan, maar ordent het niet", s == 200 and len(d["items"]) > 1 and s2 == 403, (d2,))
    r = [x for i in d["items"] for x in i["reacties"]] if s == 200 else []
    meld("sleutel: feedback op het werkplan zonder namen", r and all(x["naam"] == "Team" for x in r) and "naam" not in (d["bewaard"] or {}), d)
    s, d = k("PATCH", f"feedback/{f1['id']}", {"status": "behandeling"})
    meld("sleutel: kan niet goedkeuren", s == 403, d)
    s, d = k("PATCH", f"feedback/{f1['id']}", {"status": "verwerkt"})
    meld("sleutel: een nieuwe (niet goedgekeurde) opmerking niet op verwerkt", s == 403, d)
    s, d = k("PATCH", f"feedback/{f1['id']}", {"notitie": "Claude kijkt"})
    meld("sleutel: notitie", s == 200 and d["notitie"] == "Claude kijkt", d)
    s, d = k("GET", "logboek")
    meld("sleutel: logboek zonder namen", s == 200 and d and all(x["wie"] in ("Team", "Leerkracht") for x in d), d[:2] if s == 200 else d)
    s, d = k("POST", f"feedback/{f1['id']}/reactie", {"tekst": "De spatie is weg, dank je."})
    meld("sleutel: antwoord als team, zonder namen", s == 200 and d["reacties"][-1]["team"] and d["reacties"][-1]["naam"] is None, d)
    s, d = l("GET", "feedback?van=ik")
    r = next((f for f in d if f["id"] == f1["id"]), {}) if s == 200 else {}
    meld("sleutel: de leerkracht ziet het antwoord van het team, met de naam van de sleutel",
         bool(r.get("reacties")) and r["reacties"][-1]["team"] and r["reacties"][-1]["naam"] == "Ingmar", r)
    s, d = k("DELETE", f"feedback/{f1['id']}")
    meld("sleutel: niet verwijderen", s == 403, d)
    s, d = k("POST", f"feedback/{f1['id']}/steun")
    meld("sleutel: niet steunen", s == 403, d)
    s, d = k("GET", "beheer/gebruikers")
    meld("sleutel: geen beheer", s == 403, d)
    herplaats_tests(k, l, f1)
    # feedback.py, van begin tot eind, met een eigen uitvoermap
    uit = Path(tempfile.mkdtemp(prefix="axiomath-feedback-"))
    env = dict(os.environ, AXIOMATH_URL=url, AXIOMATH_SLEUTEL=sl, AXIOMATH_UIT=str(uit), PYTHONIOENCODING="utf-8")
    script = [sys.executable, "-P", str(HIER.parent / "feedback.py")]
    r = subprocess.run(script + ["haal"], env=env, capture_output=True, text=True, encoding="utf-8")
    js = json.loads((uit / "open.json").read_text(encoding="utf-8")) if (uit / "open.json").is_file() else []
    meld("feedback.py haal: alleen goedgekeurde opmerkingen", r.returncode == 0 and [f["id"] for f in js] == [f2["id"]] and (uit / "open.md").is_file(), r.stdout + r.stderr)
    r = subprocess.run(script + ["haal", plek.get("handboek") or "?", "--status", "open"], env=env, capture_output=True, text=True, encoding="utf-8")
    js = json.loads((uit / "open.json").read_text(encoding="utf-8")) if (uit / "open.json").is_file() else []
    md = (uit / "open.md").read_text(encoding="utf-8") if (uit / "open.md").is_file() else ""
    meld("feedback.py haal <handboek>: alleen dat handboek", r.returncode == 0 and {f["id"] for f in js} == {f1["id"], f2["id"]}
         and md.count("# Feedback Axiomath") == 1, r.stdout + r.stderr)
    r = subprocess.run(script + ["zet", str(f2["id"]), "verwerkt", "--antwoord", "Het tempo ligt nu lager."], env=env,
                       capture_output=True, text=True, encoding="utf-8")
    s, d = b("GET", "beheer/feedback?status=verwerkt")
    f = next((x for x in d if x["id"] == f2["id"]), {}) if s == 200 else {}
    meld("feedback.py zet: verwerkt, met antwoord", r.returncode == 0 and f.get("status") == "verwerkt"
         and f["reacties"][-1]["tekst"] == "Het tempo ligt nu lager." and f["reacties"][-1]["team"], r.stdout + r.stderr)
    r = subprocess.run(script + ["zet", str(f1["id"]), "goedgekeurd"], env=env, capture_output=True, text=True, encoding="utf-8")
    meld("feedback.py zet: feedback van een leerkracht goedkeuren kan niet", r.returncode != 0, r.stdout + r.stderr)
    # feedback van het team: meteen goedgekeurd; staat ze toch op nieuw, dan mag de sleutel ze goedkeuren
    s, ft = b("POST", "feedback", {"niveau": "algemeen", "soort": "andere", "tekst": "Opmerking van het team."})
    meld("feedback van het team is meteen goedgekeurd", s == 200 and ft.get("status") == "behandeling", ft)
    if s == 200:
        b("PATCH", f"feedback/{ft['id']}", {"status": "nieuw"})
        r = subprocess.run(script + ["zet", str(ft["id"]), "goedgekeurd"], env=env, capture_output=True, text=True, encoding="utf-8")
        s, d = b("GET", "beheer/feedback?status=behandeling")
        meld("feedback.py zet: feedback van het team goedkeuren", r.returncode == 0 and s == 200 and any(x["id"] == ft["id"] for x in d), r.stdout + r.stderr)
    r = subprocess.run(script + ["logboek"], env=env, capture_output=True, text=True, encoding="utf-8")
    meld("feedback.py logboek", r.returncode == 0 and (uit / "logboek.md").is_file() and f"**#{f2['id']}**" in (uit / "logboek.md").read_text(encoding="utf-8"), r.stdout + r.stderr)
    r = subprocess.run(script + ["haal"], env=dict(env, AXIOMATH_SLEUTEL="axm-fout"), capture_output=True, text=True, encoding="utf-8")
    meld("feedback.py: duidelijke fout bij een ongeldige sleutel", r.returncode != 0 and "401" in r.stderr, r.stdout + r.stderr)
    shutil.rmtree(uit, ignore_errors=True)
    s, d = b("GET", "beheer/gebruikers")
    lijst = d.get("sleutels", []) if s == 200 else []
    meld("sleutel: lijst in beheer, met laatst gebruikt", len(lijst) == 1 and lijst[0]["naam"] == "Ingmar" and lijst[0]["gebruikt"], d)
    s, d = b("DELETE", f"beheer/sleutel/{lijst[0]['id']}") if lijst else (0, None)
    s2, d2 = k("GET", "ik")
    meld("sleutel: ingetrokken sleutel werkt niet meer", s == 200 and s2 == 401, d2)


def main(argv):
    print("syntaxis")
    statisch()
    proc, url, tmp = start_server()
    try:
        print(f"API ({url})")
        api_tests(url)
        if "--browser" in argv:
            print("browser")
            proc.terminate(); proc.wait()
            (tmp / "test.sqlite").unlink(missing_ok=True)
            proc, url, tmp2 = start_server()
            sys.path.insert(0, str(HIER))
            import browser
            for naam, ok, uitleg in browser.doorloop(url, STARTCODE, HIER / "uit"):
                meld(naam, ok, uitleg)
        if "--open" in argv:
            proc.terminate(); proc.wait()
            (tmp / "test.sqlite").unlink(missing_ok=True)
            proc, url, _ = start_server()
            print(f"\nDe testserver draait op {url}  (startcode: {STARTCODE}). Ctrl+C stopt.")
            proc.wait()
    except KeyboardInterrupt:
        pass
    finally:
        proc.terminate()
    fout = [n for n, ok in UITSLAG if not ok]
    print(f"\n{len(UITSLAG) - len(fout)} van de {len(UITSLAG)} ok" + (": FOUT bij " + ", ".join(fout) if fout else ""))
    if fout:
        print(f"PHP-log: {tmp / 'php.log'}")
    return not fout


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(0 if main(sys.argv[1:]) else 1)
