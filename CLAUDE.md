# Axiomath

Vrije, niet-commerciële handboeken wiskunde voor de 2de en 3de graad secundair (Vlaanderen): doorstroom, dubbele finaliteit (D/A) en, alleen in de 2de graad en op aanvraag, de arbeidsmarktfinaliteit (A), met een oefeningenbank als bron voor PDF's, website en later testen. Taal: Nederlands. Zie `README.md` en `CONTRIBUTING.md`.

## Regels

- **De ontwerpregels staan in `Ontwerp/ontwerpregels.md`.** Pas ze daar aan, niet hier. Voor een nieuw hoofdstuk of een nieuwe cursus: gebruik de skill `handboek-hoofdstuk` (`.claude/skills/`).
- **Alleen eigen werk.** Neem nooit opgaven, teksten of figuren over uit bestaande handboeken, ook niet met andere getallen. Neem geen leerplantekst over: verwijs naar de nummers van de leerplandoelen.
- Alles is vrij en niet-commercieel (`LICENSE.md`): inhoud CC BY-NC-SA 4.0, code PolyForm Noncommercial. Afbeeldingen alleen publiek domein, met de bron erbij.
- Geen persoonsgegevens, schoolnamen of lokale paden in de repo.
- Commit en push alleen met toestemming van de gebruiker.
- **De volgorde van het werk staat op de site, niet in `TODO.md`.** Het team ordent de TODO's op axiomath.be (Beheer → Werkplan), met TODO's die alleen op de site staan. De hook bij de start van een sessie (`.claude/settings.json`) zet die volgorde in je context; anders: `py -3.13 -P Website/leerkrachten/feedback.py werkplan` (met een sleutel voor Claude). Bij "werk verder" of een vraag zonder duidelijke taak: neem het **bovenste** punt (ook als er nog *Ingmar* bij staat: sinds 24 dec 2026 is alles voor iedereen met een sleutel; neem eerst het taakje als er een is), werk het af voor je aan het volgende begint, en zeg welk punt je neemt. Een nieuwe functie die niet op het werkplan staat, stel je eerst voor: niet zelf bouwen.
- **Medewerkers** (een sleutel die niet van Klaas of Ingmar is) werken met taakjes: volg de skill `taak-doen`. Neem een taakje vóór je begint (`feedback.py neem <id>`), zodat niemand anders eraan werkt. De taakjes staan in `taken.yaml`; wie er een heeft, weet alleen de server.

## Indeling

- `Handboeken/3de graad/<pakket>/<rubriek>/<cursus>/`: doorstroom 1-4 (Basis, B+S, B+S', B+S''), dubbele finaliteit 5-8 (D/A Basis tot D/A B+S''). Zie `Handboeken/README.md`.
- `Handboeken/2de graad/<pakket>/<rubriek>/<cursus>/`: de 2de graad, doorstroom 1-5 (Basis, B+, B+S', B+S, B+S''), D/A 6-7 (Basis, B+S) en A 8 (één handboek op aanvraag), bordeaux voorkant. De indeling per handboek staat in `Handboeken/2de graad/README.md`.
- `Opmaak/`: de opmaak (`opmaak.tex`), het documentskelet (`boek.tex`), `maak-pdf.py` en `oefeningenbank.py`, gedeeld door alle cursussen. **Pas ze alleen daar aan en kopieer ze nooit naar een cursus.**
- **Eén bron per cursus:** `Handboeken/<graad>/cursussen/<cursus>/` bevat de hoofdstukken (`hoofdstukken/`), de oefeningen (`oefeningen/*.yaml`), de eigen macro's (`notatie.tex`) en de afbeeldingen, voor alle pakketten. Wat per pakket verschilt, staat erin met `\alleenvoor{…}` en `pakketten:` (zie `Opmaak/pakketten.py`). **Maak nooit een kopie per pakket.** De map per pakket (`<pakket>/<rubriek>/<cursus>/`) heeft alleen `handboek.tex` (titel en keuze van de hoofdstukken), de voorkant, de README, Feedback en de PDF's. Het voorbeeld is Integralen: `cursussen/Integralen/` en `4 .../Analyse/Integralen/`.
- `Ontwerp/`: ontwerpregels, `logo/`, `voorkanten/` (gedeeld door alle handboeken) en `omslagen/` (schilderijen).
- `Website/`: voorbeeld van de online versie; `maak-site.py` leest de oefeningenbank van Integralen.
- `Studiewijzers/`: per richting en koepel een graadoverzicht (kalender met vier semesters) en per hoofdstuk een studiewijzer les per les, uit `koepels.yaml`, de handboeken (`handboek.aux`) en `lestijden.yaml`. `python Studiewijzers/maak-studiewijzers.py`; de PDF's horen niet in git. Zie de README daar.
- `Formularia/`: per graad, jaar en pakket een formularium (kernformules, liefst één bladzijde), uit `Formularia/<graad>/<jaar>.yaml` en de handboeken van het pakket in dat jaar. `python Formularia/maak-formularia.py` (`--controleer`, `--alleen`, `--zonder-uitleg`); de PDF's horen niet in git. Zie de README daar.
- `Website/leerkrachten/`: de leerkrachtensite op axiomath.be (PHP en SQLite op Vimexx, zoals Puntmuts): lezen en feedback geven. `maak.py`, `test/test.py`, `uitrol.py`; zie de README daar. De apps axiomath.be/fysica en /chemie draaien op dezelfde code (`vakken.py`, `vak.js`), met de indeling uit `Fysica/indeling.yaml` en `Chemie/indeling.yaml`. Uitrollen alleen met toestemming van de gebruiker.
- `Studiemateriaal/` (voorbeelden sinds 24 dec 2026, zie de README daar): lesstarters, instaptesten met herhaalbladen, denkvragen, afbouwbladen en toetsen in twee reeksen. Online oefenen met uitleg bij de fout is eerst een test bij Natuurwetenschappen (2de graad, pakket 5). Van elke soort eerst een proef op Functies (2de graad), pas na goedkeuring de andere cursussen. **Echte toetsen en verbetersleutels nooit in de repo: die is publiek.**
- `Fysica/` en `Chemie/` (gepland, beslist op 24 dec 2026): eigen mappen met eigen ontwerpregels; opmaak, bank en site gedeeld met wiskunde. Tekenstijl: zachte, ingekleurde lijntekeningen die deels echt lijken, maar vooral getekend; altijd eigen werk (`Ontwerp/tekenstijl/`, gepland). Chemie krijgt ook veel actualiteit, in aparte dossiers met bron en datum. Bijdragers maken dit via taakjes: bouw het niet zelf, tenzij de gebruiker het vraagt.

## Bouwen

- Python 3.13 met `pymupdf`, `pillow`, `pyyaml`; TeX Live 2024 of recenter. Vanuit de hoofdmap: `python Opmaak/maak-pdf.py 4/Analyse/Integralen` (of `--hoofdstuk 2` voor één hoofdstuk).
- LaTeX leest `gen/`, dus draai altijd eerst `Opmaak/maak-pdf.py`, ook vóór een gewone `latexmk`.
- Voorkanten: `python maak-voorkanten.py` in `Ontwerp/voorkanten/`. Pas ze daar aan: de cursussen lezen de voorkant rechtstreeks, en het script schrijft alleen `voorkant-gegevens.tex` in een cursus.
- Voortgang: zet de status van een handboek in `voortgang.yaml` en draai `python maak-voortgang.py`. Dat vult het overzicht in `README.md` tussen de markeringen: pas dat deel nooit met de hand aan.
- Bekijk na het bouwen de pagina's echt (render naar PNG): de meeste fouten zie je alleen op de pagina.
