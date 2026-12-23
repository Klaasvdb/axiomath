# Statistiek: handboek

Cursus voor pakket 5 (D/A Basis, leerplan III-Wis-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven, contexten en data zijn eigen werk. De voorkant komt uit `Ontwerp/voorkanten/`, met hetzelfde motief als in pakket 1-4: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Statistiek/](<../../../cursussen/Statistiek/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. Hoofdstuk 1 en 2 komen uit de bron van pakket 1-4, met eigen D/A-delen. Hypothesetoetsen en betrouwbaarheidsintervallen vallen buiten het leerplan D/A. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Statistiek/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Steekproeven en samenhang | `hoofdstukken/01-steekproeven.tex` | LPD 11 en 12 | tweede versie (23 dec 2026), nog na te lezen |
| 2. De normale verdeling | `hoofdstukken/02-normale-verdeling.tex` | LPD 13 en 14 | tweede versie (23 dec 2026), nog na te lezen |

Hoofdstuk 1: populatie en steekproef, aselect kiezen met een rekenblad, vertekende steekproeven (selectiebias, vrijwilligers, non-respons, vraagstelling), samenhang en causaliteit (verborgen variabele, omgekeerde causaliteit, toeval, experiment met een controlegroep) en reclame kritisch lezen. Hoofdstuk 2: gemiddelde en standaardafwijking met ICT, van histogram naar kromme (kans is oppervlakte), de Gausskromme met top en buigpunten, de vuistregels 68-95-99,7, kansen met een rekenblad, GeoGebra of de TI-84 en of het normale model past. Geen voorschrift, geen bewijzen, geen `invNorm`: een gemiddelde zoeken gebeurt met proberen of de vuistregels. De $z$-score is een Extra aan het einde van 2.3.

**Eigen opdrachten van dit pakket:** een QR-code op de rekening van een restaurant, een nieuw wondverband, krachtvoer voor de beste koeien (hoofdstuk 1); de melkgift van koeien, porties stoofvlees bij een traiteur, de lichaamstemperatuur (hoofdstuk 2). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** hoe groot is een portie friet? (laatste opdracht van hoofdstuk 2): een steekproef van 30 porties, het gemiddelde en de standaardafwijking met ICT, met het normale model het aandeel te kleine en te grote porties per week, wat de te grote porties per jaar kosten, en wat een portieschep met een kleinere spreiding oplevert. Met een kort advies aan de uitbater.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "5/Data en onzekerheid/Statistiek"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "5/Data en onzekerheid/Statistiek" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "5/Data en onzekerheid/Statistiek" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (81 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht; 39 pagina's) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
