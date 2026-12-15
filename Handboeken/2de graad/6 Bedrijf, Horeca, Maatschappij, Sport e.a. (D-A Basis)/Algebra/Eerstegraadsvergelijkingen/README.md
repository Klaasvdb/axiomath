# Eerstegraadsvergelijkingen: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoelen 12-13, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Pieter de Hooch (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Eerstegraadsvergelijkingen/](<../../../cursussen/Eerstegraadsvergelijkingen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: het eerste en het derde van de doorstroom, met eigen D/A-delen. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Eerstegraadsvergelijkingen/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Vergelijkingen en vraagstukken | `hoofdstukken/01-vergelijkingen.tex` | LPD 12 | eerste versie, nog na te lezen |
| 2. Formules omvormen | `hoofdstukken/03-formules-omvormen.tex` | LPD 13 | eerste versie, nog na te lezen |

Wat pakket 1 ook heeft: de balans en de rekenregels, herleiden tot $ax = b$, haakjes en breuken, strijdige en identieke vergelijkingen (H1); omvormen in één en twee stappen, met een breuk, de letter in de noemer en een kwadraat (H2). Anders dan in pakket 1: geen hoofdstuk over ongelijkheden en intervallen (het leerplan D/A lost ongelijkheden alleen grafisch op, bij Functies). Extra: prijzen met en zonder btw, het omslagpunt van twee prijzen, afronden in de goede richting, en een formule in een rekenblad. Eigen problemen: een factuur met onleesbare cijfers (H1) en de oven en een Amerikaans bakboek (H2).

**Eigen opdrachten van dit pakket:** een thuiskapster en een taxi, bakkerspercentages, twee fitnesszalen, een kraampje op de kerstmarkt (break-even), de verkoopprijs van een gerecht, een uitstap van een woonzorgcentrum (H1); geld wisselen, de BMI, de snelheid van een infuus, gewichtsverlies bij het garen (H2). De andere contexten (loon met een premie, btw, een factuur, een elektrische bestelwagen, de resolutie van een afdruk, de prijs per deelnemer, verf) delen pakket 6 en 7.

**Praktijkopdracht:** een sponsorloop voor 120 lopers (laatste opdracht van hoofdstuk 2): hoeveel rondjes voor een bedrag, twee drukkerijen voor T-shirts (omslagpunt), de hartslag bij het lopen, de opbrengst als formule omvormen, en een nota voor de directie met een rekenblad.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Eerstegraadsvergelijkingen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Eerstegraadsvergelijkingen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Eerstegraadsvergelijkingen" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (89 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met een Python-script (15 december 2026, zie de README van de bron). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
