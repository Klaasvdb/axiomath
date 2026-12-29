# Studiemateriaal

Materiaal naast de handboeken, om leerstof later terug te halen, snel feedback te geven en te tonen wat fout loopt (zie `Ontwerp/ideale-cursus.md`, deel 2). Dit zijn **voorbeelden**, allemaal bij hetzelfde hoofdstuk: *Eerstegraadsfuncties* (Functies, hoofdstuk 2) voor Natuurwetenschappen, 2de graad, pakket 5. Eerste versie, 24 december 2026, nog niet nagekeken door een leerkracht.

| Wat | Bron | Wanneer |
|---|---|---|
| Lesstarters (5 lessen) | `voorbeelden/lesstarters.tex` | eerste vijf minuten van elke les |
| Instaptest met 3 herhaalbladen | `voorbeelden/instaptest.tex` | een paar dagen voor het hoofdstuk |
| Online oefenen (test, 5 cursussen) | `online-oefenen/` | thuis |
| Denkvragen (projectie, kaartjes, leerkracht) | `voorbeelden/denkvragen.tex` | tijdens de uitleg |
| Afbouwblad | `voorbeelden/afbouwblad.tex` | voor wie vastloopt |
| Toets A en B, sleutel, foutenanalyse | niet in git (`prive/`) | na het hoofdstuk |

**Toetsen en verbetersleutels komen nooit in deze repo**, ook geen voorbeelden: leerlingen zouden ze vinden. Ze staan lokaal in `prive/` (git negeert die map). Het team bekijkt al dit materiaal, met de toets erbij, op axiomath.be: *Beheer → Nieuw studiemateriaal* (alleen beheerders).

## Maken

Vanuit de hoofdmap:

```
python Studiemateriaal/voorbeelden/maak-voorbeelden.py         alle PDF's, in voorbeelden/pdf/ (niet in git)
python Studiemateriaal/voorbeelden/maak-voorbeelden.py 4c 8    alleen die stukken
python Studiemateriaal/online-oefenen/maak-oefenen.py          vragen.js uit de oefeningenbank
CHROME=... node Studiemateriaal/online-oefenen/test-oefenen.js kijkt elke vraag na en doorloopt een reeks
```

Open daarna `online-oefenen/index.html` met een dubbelklik. De nummers van voorbeelden en oefeningen in de foutenanalyse en het afbouwblad zijn die van het handboek van pakket 5: kijk ze na als het hoofdstuk verandert.

## Fysica en chemie: een eerste proef

`proeven/` bevat per vak een korte les met opdrachten (PDF) en een pagina met drie proeven, 24 december 2026, nog niet nagekeken door een leerkracht. Bij chemie hoort een dossier over de actualiteit, met bron en datum.

- **Eén tekening voor papier en scherm:** `teken.js` (onderdelen: veer, veerunster, katrol, bekerglas …) en `tonelen.js` (opstellingen) geven SVG bij de maten die je meegeeft. `figuren.js` maakt er de figuren voor de PDF van, en op de pagina bewegen dezelfde tekeningen.
- **Vaste stappen op het scherm** (`proef.js`): voorspellen, de proef doen, vergelijken, toepassen. De proef gaat pas open na een voorspelling, en het oordeel komt pas na de waarneming.
- Bouwen: `CHROME=... python Studiemateriaal/proeven/maak-proeven.py`. Nakijken: `CHROME=... node Studiemateriaal/proeven/test-proeven.js`.
- De stijlregels en de uitleg bij elk onderdeel van `teken.js` staan in [Ontwerp/tekenstijl](../Ontwerp/tekenstijl/README.md).

## Online oefenen

Na een eerste fout krijgt de leerling uitleg (uit `fouten` in de bank, als die er is) en een nieuwe poging, na een tweede fout het antwoord. De vraag komt achteraan in de reeks één keer terug. De voortgang blijft in de browser; er gaat niets naar een server. Alleen Functies, hoofdstuk 2 heeft al veel uitleg bij typische fouten. Vragen met een figuur staan er nog niet in.
