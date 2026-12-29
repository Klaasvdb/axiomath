"""Leest de concordantietabellen van KOV en de koppeltabellen van GO! en schrijft kov.yaml en go.yaml.

    python Ontwerp/doelen/lees-leerplannen.py <map>

<map> is een lege map buiten de repo (bv. in /tmp): het script zet er de PDF's en het Word-bestand van de
leerplannen in. Daarna leest het alleen nummers: geen leerplantekst in de repo (CLAUDE.md). Draai het opnieuw
als een koepel een nieuwe versie publiceert, en pas dan VERSIES hieronder aan. Na te kijken met `git diff`.

KOV: elk leerplan heeft achteraan een concordantietabel "leerplandoel -> minimumdoelen (MD), specifieke
minimumdoelen (SMD, 3de graad), cesuurdoelen (CD, 2de graad) of differentiële doelen (DD)".
GO!: in het deel "Leerplandoelen" staat onder elk GO!-nummer (BV3_06.xx, WD3_06.08.yy, ...) het nummer van de
overheid, als het doel er een heeft. Een GO!-doel zonder nummer is een eigen doel van GO! en komt niet in go.yaml.
"""
import re
import subprocess
import sys
import zipfile
from pathlib import Path

import pymupdf

HIER = Path(__file__).resolve().parent
KOV_URL = "https://pro.katholiekonderwijs.vlaanderen/download/content/"
GO_URL = "https://pro.g-o.be/download/"

# KOV: code, naam zoals \pakketnaam, graad, versie, pad op de site van KOV
KOV = [
    ("II-Wis-d", "Basis", 2, "oktober 2024", "36e51f36-15a9-45e4-a77c-bbc8f2862691/attachments/II-Wis-d_oktober_24.pdf"),
    ("II-Wis'-d", "B+", 2, "oktober 2024", "1b492345-cca4-49bf-a106-97724a6dcb66/attachments/II-Wis'-d_oktober_24.pdf"),
    ("II-WisS'-d", "B+S'", 2, "juni 2024", "b3d34d48-4fdb-4bd4-b93f-01b723a5a454/attachments/II-WisS'-d_oktober_24.pdf"),
    ("II-WisS-d", "B+S", 2, "oktober 2024", "0f8420af-1119-4904-8320-6a3eac1058d6/attachments/II-WisS-d_oktober_24.pdf"),
    ("II-WisS''-d", "B+S''", 2, "oktober 2024", "88330b3d-a190-4056-8c5a-0ef2fb41ac56/attachments/II-WisS''-d_oktober_24.pdf"),
    ("II-Wis-da", "D/A Basis", 2, "januari 2024", "dcdd4e3b-ac91-49a1-8f24-9eee64aa1469/attachments/II-Wis-da_januari_24.pdf"),
    ("II-WisS-da", "D/A B+S", 2, "oktober 2024", "0825b9ce-1cca-4c71-867e-a13f92f2890a/attachments/II-WisS-da_oktober_24.pdf"),
    ("II-Wis-a", "A", 2, "januari 2024", "fffd3abf-be34-4ab1-9da4-f6f663d76cfe/attachments/II-Wis-a_januari_24.pdf"),
    ("III-Wis-d", "Basis", 3, "oktober 2024", "bdbad52f-baf1-454b-994e-b09968ee8760/attachments/III-Wis-d_oktober_24.pdf"),
    ("III-WisS-d", "B+S", 3, "oktober 2024", "20ce7821-4a70-4e60-9160-eadf2d34de5c/attachments/III-WisS-d_oktober_24.pdf"),
    ("III-WisS'-d", "B+S'", 3, "oktober 2024", "e4a12b53-39e7-47ed-b024-570a30bdfd32/attachments/III-WisS'-d_oktober_24.pdf"),
    ("III-WisS''-d", "B+S''", 3, "oktober 2024", "33609207-68a9-403e-a47f-c894675cbc3d/attachments/III-WisS''-d_oktober_24.pdf"),
    ("III-Sta-d", "Statistiek", 3, "oktober 2024", "c8044ed1-1526-46b5-af57-b927632e4e3d/attachments/III-Sta-d_oktober_24.docx"),
    ("III-Sta'-d", "Statistiek'", 3, "januari 2024", "6b41aa0e-2622-468a-8b7c-ce739133ef9b/attachments/III-Sta'-d_januari_24.pdf"),
    ("III-WiCo-d", "Complementair", 3, "september 2025", "b6ef5b91-c39a-479b-954a-6d2b36e8da47/attachments/III-WiCo-d_september_25.pdf"),
    ("III-Wis-da", "D/A Basis", 3, "januari 2024", "620f8fe1-cfd8-424e-9114-a483de7152f3/attachments/III-Wis-da_januari_24.pdf"),
    ("III-WisS-da", "D/A B+S", 3, "oktober 2024", "5a6d1db8-04fd-4f71-9768-3fbee4b1d9eb/attachments/III-WisS-da_oktober_24.pdf"),
    ("III-WisS'-da", "D/A B+S'", 3, "januari 2024", "76f9633c-750e-4d15-88d8-ed4b952b6d8c/attachments/III-WisS'-da_januari_24.pdf"),
    ("III-WisS''-da", "D/A B+S''", 3, "oktober 2024", "aae6f015-39d0-4747-9e9d-5dcced240eab/attachments/III-WisS''-da_oktober_24.pdf"),
]

# GO!: per graad de leerplannen waaruit we de nummers lezen (versie 31/01/2025), met wat ze opleveren
GO = [
    (3, "Basisvorming", "GOPRO-1830562155-27569", "BV3_06.xx bij MD 06.xx"),
    (3, "Wetenschappen-wiskunde", "GOPRO-1830562155-27602", "06.08 (gevorderde wiskunde), 01.01.01"),
    (3, "Moderne talen-wetenschappen", "GOPRO-1830562155-27592", "06.04 (wiskunde in functie van wetenschappen)"),
    (3, "Economie-moderne talen", "GOPRO-1830562155-27581", "06.05 (wiskunde in functie van economie)"),
    (3, "Humane wetenschappen", "GOPRO-1830562155-27586", "06.01 (statistiek)"),
    (3, "Welzijnswetenschappen", "GOPRO-1830562155-27601", "06.02 (pakket uit statistiek)"),
    (2, "Basisvorming", "GOPRO-1830562155-27484", "BV2_06.xx bij MD 06.xx"),
    (2, "Natuurwetenschappen", "GOPRO-1830562155-27433", "06.04, het optiepakket (OP2_WI.0n bij DD n)"),
    (2, "Bedrijfswetenschappen", "GOPRO-1830562155-27441", "06.05"),
    (2, "Humane wetenschappen", "GOPRO-1830562155-27428", "06.07 en 06.01"),
]
# Niet ingelezen: het GO!-leerplan Basisvorming van de 2de graad A-finaliteit (GOPRO-1830562155-27482, versie 31/01/2025).
# Zijn wiskundedoelen BV2_06.01-06.06 dragen de nummers van de minimumdoelen MD 06.01-06.06 van de A-finaliteit, dus de
# koppeling graad2 in go.yaml geeft al het juiste GO!-nummer. Maar de lijst van de A-finaliteit is een andere dan die van de
# doorstroom (MD 06.07 en verder zijn daar wetenschappen): inlezen zou graad2 vervuilen. Nagegaan op 15 december 2026.
# Op 22 december 2026 ook de leerplannen per A-richting en per duale opleiding (OK2) van GO!: geen wiskunde, en de
# basisvorming heeft bij wiskunde geen GO!-doelen. Zie "GO! A-finaliteit" in Ontwerp/koepels.md.
# Ter controle gelezen: de andere richtingen van dezelfde cluster nummeren hun doelen wiskunde net zo
# (3de graad: Economie-wiskunde, Latijn-wetenschappen, Bedrijfswetenschappen; 2de graad: Economische wetenschappen).


def haal(url, doel):
    if not doel.exists():
        subprocess.run(["curl", "-sfL", "-A", "Mozilla/5.0", "-o", str(doel), url], check=True)
    return doel


def tekst_pdf(pad):
    return "\n".join(p.get_text() for p in pymupdf.open(pad))


# ---------------------------------------------------------------- KOV

LPD = re.compile(r"^(\d+|[BK]\d+) ?(\+)?$")
CODE = re.compile(r"\b(MD|SMD|CD|DD) ?(\d+(?:\.\d+)*)")


def codes(tekst):
    return [f"{soort} {nummer}" for soort, nummer in CODE.findall(tekst)]


def kov_pdf(tekst):
    """De concordantietabel: {lpd: [codes]}, en de codes die alleen voor Freinetpedagogie gelden."""
    begin = tekst.index("De concordantietabel geeft")
    einde = re.search(r"\n\s*\d\.2\s*\n|\n\s*\d\.2 ", tekst[begin:])
    regels = [r.strip() for r in tekst[begin:begin + einde.start()].splitlines()]
    regels = [r for r in regels if r and not re.match(r"^(Wiskunde|Statistiek|D/20|II+-)", r)]
    regels = regels[regels.index("Leerplandoel") + 2:]  # de koppen van de tabel
    tabel, freinet, huidig = {}, {}, None
    for i, r in enumerate(regels):
        m = LPD.match(r)
        volgende = regels[i + 1] if i + 1 < len(regels) else ""
        if m and (CODE.match(volgende) or volgende.startswith("-")):
            huidig = m.group(1)
            tabel[huidig] = []
        elif m:
            continue  # een paginanummer
        elif huidig:
            tabel[huidig].append(r)
    uit = {}
    for lpd, stukken in tabel.items():
        # II-WisS-d: "CD 06.04.07 (alle studierichtingen ... met uitzondering van Freinetpedagogie) - (Freinetpedagogie)"
        delen = re.split(r"\(([^()]*)\)", " ".join(stukken))
        hoofd = []
        for j in range(0, len(delen), 2):
            haakje = delen[j + 1] if j + 1 < len(delen) else ""
            if haakje.strip() == "Freinetpedagogie":
                freinet[lpd] = codes(delen[j])
            else:
                hoofd += codes(delen[j])
        uit[lpd] = hoofd
    return uit, freinet


def kov_docx(pad):
    """III-Sta-d: een Word-bestand; de leerplandoelen in de tabel zijn automatisch genummerd (1, 2, ...)."""
    xml = zipfile.ZipFile(pad).read("word/document.xml").decode("utf-8")
    begin = xml.index("De concordantietabel geeft")
    tabel = xml[begin:xml.index("</w:tbl>", begin)]
    rijen = re.findall(r"<w:tr[ >].*?</w:tr>", tabel)[1:]
    return {str(i): codes(re.sub(r"<[^>]+>", "", rij)) for i, rij in enumerate(rijen, 1)}, {}


# ---------------------------------------------------------------- GO!

GO_CODE = re.compile(r"^\s*((?:WD[23]_\d\d\.\d\d(?:\.\d\d){1,2})|(?:BV[23]_06\.\d\d)|(?:OP2_WI\.\d\d))\s*$")
OVERHEID = re.compile(r"^\s*(\d\d\.\d\d(?:\.\d\d)?)\s*$")


def go_pdf(tekst, graad):
    """{GO!-code: code van de overheid} uit het deel "Leerplandoelen" (zonder de koppeltabel achteraan)."""
    regels = tekst.splitlines()
    groot = next(i for i, r in enumerate(regels) if r.strip() == "LEERPLANDOELEN")
    begin = next(i for i in range(groot, len(regels)) if regels[i].strip() == "Leerplandoelen")
    uit, gezien = {}, set()
    for i in range(begin, len(regels)):
        m = GO_CODE.match(regels[i])
        if not m or m.group(1) in gezien or m.group(1)[2] != str(graad):
            continue  # alleen de eerste keer (niet in de koppeltabel achteraan), en alleen de codes van deze graad
        gezien.add(m.group(1))
        j = i + 1
        while j < len(regels) and (not regels[j].strip() or regels[j].strip().startswith("Subdoel")):
            j += 1
        nr = regels[j].strip() if j < len(regels) else ""
        if m.group(1).startswith("OP2_WI") and nr.isdigit():
            uit[m.group(1)] = f"DD {int(nr)}"  # het optiepakket nummert de differentiële doelen 1-6
        elif (g := OVERHEID.match(nr)) and g.group(1).startswith(("06.", "01.01.")):  # wiskunde, onderzoekscompetentie
            n = g.group(1)
            soort = "MD" if n.count(".") == 1 else ("CD" if graad == 2 else "SMD")
            uit[m.group(1)] = f"{soort} {n}"
    return uit


# ---------------------------------------------------------------- schrijven

def lijst(waarden):
    return "[" + ", ".join(waarden) + "]"


def sleutel(code):
    """Sorteert 'SMD 06.08.9' en 'MD 06.10' op hun nummers."""
    soort, nummer = code.split(" ")
    return (["MD", "SMD", "CD", "DD"].index(soort), [int(x) for x in nummer.split(".")])


def lpd_sleutel(lpd):
    return (lpd[0].isdigit() is False, lpd[0] if not lpd[0].isdigit() else "", int(re.sub(r"\D", "", lpd)))


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    map_ = Path(sys.argv[1])
    map_.mkdir(parents=True, exist_ok=True)

    kov = ["# KOV: per leerplan wiskunde, per leerplandoel (LPD) de doelen van de overheid die het realiseert.",
           "# Gemaakt door lees-leerplannen.py: pas het daar aan, niet hier.",
           "# Bron: de concordantietabel achteraan elk leerplan (hoofdstuk Concordantie), op",
           "# pro.katholiekonderwijs.vlaanderen/<code>/leerplan, gelezen op 1 december 2026 (de versie per leerplan staat erbij).",
           "# MD = minimumdoel van de basisvorming, SMD = specifiek minimumdoel (3de graad), CD = cesuurdoel (2de graad),",
           "# DD = differentieel doel (2de graad, B+S'' B1-B6). De MD-nummers van de 2de en de 3de graad zijn verschillende lijsten.",
           "# Een lege lijst: het leerplan koppelt het doel aan geen doel van de overheid (een eigen doel, met + in het leerplan).",
           "# Keuzedoelen (K1, K2, ...) staan niet in de concordantietabel en dus ook niet hier.",
           "# Alleen nummers, geen leerplantekst.", "", "leerplannen:"]
    for code, naam, graad, versie, pad in KOV:
        bestand = haal(KOV_URL + pad, map_ / Path(pad).name)
        kov.append(f"  {code}:")
        kov.append(f"    naam: \"{naam}\"")
        kov.append(f"    graad: {graad}")
        kov.append(f"    versie: {versie}")
        kov.append(f"    bron: \"{KOV_URL + pad}\"")
        if code == "III-WiCo-d":
            kov.append("    opmerking: geen concordantietabel; een complementair leerplan realiseert geen doelen van de overheid")
            kov.append("    lpd: {}")
            continue
        tabel, freinet = kov_docx(bestand) if bestand.suffix == ".docx" else kov_pdf(tekst_pdf(bestand))
        if freinet:
            kov.append("    opmerking: voor Freinetpedagogie realiseren deze LPD's alleen wat onder freinet staat")
        kov.append("    lpd:")
        for lpd in sorted(tabel, key=lpd_sleutel):
            kov.append(f"      \"{lpd}\": {lijst(tabel[lpd])}")
        if freinet:
            kov.append("    freinet:")
            for lpd in sorted(freinet, key=lpd_sleutel):
                kov.append(f"      \"{lpd}\": {lijst(freinet[lpd])}")
    (HIER / "kov.yaml").write_text("\n".join(kov) + "\n", encoding="utf-8")

    go = ["# GO!: van de doelen van de overheid naar de nummers van GO!, per graad.",
          "# Gemaakt door lees-leerplannen.py: pas het daar aan, niet hier (behalve het deel `rechtstreeks` onderaan).",
          "# Bron: de leerplannen van GO! (versie 31/01/2025) op pro.g-o.be, gelezen op 1 december 2026: in het deel",
          "# Leerplandoelen staat onder elk GO!-nummer het nummer van de overheid. BV = basisvorming, WD = specifiek",
          "# gedeelte, OP2_WI = het optiepakket wiskunde van de 2de graad (OP2_WI.0n hoort bij DD n).",
          "# Een doel met een subdoel: het subdoel dat het nummer van de overheid draagt (bv. WD3_06.08.28.01).",
          "# De GO!-doelen zonder nummer van de overheid (eigen doelen van GO!) staan hier niet.",
          "# In de 2de graad nummert GO! de specifieke doelen altijd WD2_06.04.xx, ook bij 06.05 en 06.07.",
          "# Alleen nummers, geen leerplantekst.", "", "bronnen:"]
    paren = {2: {}, 3: {}}
    for graad, richting, sleutel_, wat in GO:
        bestand = haal(GO_URL + sleutel_, map_ / f"go-{graad}-{sleutel_}.pdf")
        go.append(f"  - {{graad: {graad}, leerplan: \"{richting}\", versie: 31/01/2025, levert: \"{wat}\", "
                  f"bron: \"{GO_URL + sleutel_}\"}}")
        for go_code, overheid in go_pdf(tekst_pdf(bestand), graad).items():
            paren[graad].setdefault(overheid, [])
            if go_code not in paren[graad][overheid]:
                paren[graad][overheid].append(go_code)
    for graad in (3, 2):
        go += ["", f"graad{graad}:"]
        for overheid in sorted(paren[graad], key=sleutel):
            go.append(f"  {overheid}: {lijst(paren[graad][overheid])}")
    go += ["",
           "# Rechtstreeks van een KOV-leerplandoel naar een GO!-doel, waar geen doel van de overheid tussen zit.",
           "# Eigen vergelijking op inhoud (zie Ontwerp/koepels.md), niet uit een tabel van een koepel: met de hand.",
           "rechtstreeks:",
           "  III-WiCo-d:",
           "    \"35\": [WD3_06.08.01]   # getaltheorie: deelbaarheid, Euclides, modulorekenen, priemfactoren"]
    tekst = "\n".join(go) + "\n"
    oud = (HIER / "go.yaml").read_text(encoding="utf-8") if (HIER / "go.yaml").exists() else ""
    if "rechtstreeks:" in oud:  # het deel met de hand blijft zoals het is
        tekst = tekst[:tekst.index("\n# Rechtstreeks")] + "\n" + oud[oud.index("# Rechtstreeks"):]
    (HIER / "go.yaml").write_text(tekst, encoding="utf-8")
    print("kov.yaml en go.yaml geschreven")


if __name__ == "__main__":
    main()
