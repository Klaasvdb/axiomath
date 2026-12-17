# Tweedegraadsfuncties: handboek

Cursus voor pakket 8 (D/A B+S'', leerplan III-WisS''-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van John Singer Sargent, *De fontein, Villa Torlonia, Frascati* (1907, publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor pakket 6 en 8 in [cursussen/Tweedegraadsfuncties/](<../../../cursussen/Tweedegraadsfuncties/>). Wat maar voor één pakket geldt, staat daar in `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Tweedegraadsfuncties/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. De parabool in topvorm | `hoofdstukken/01-parabool-topvorm.tex` | LPD 13 | eerste versie, nog na te lezen |
| 2. Kenmerken en vergelijkingen | `hoofdstukken/02-kenmerken-vergelijkingen.tex` | LPD 14 en 15, met een Extra over $ax^2 + bx + c$ en de discriminant (voor GO! leerstof) | eerste versie, nog na te lezen |

**Eigen opdrachten van dit pakket:** een labocentrifuge, een tweede-ordereactie, de valbuis, een tank die leegloopt, de pH van een enzym, de stroming in een buis. De rest van de contexten komt uit de richtingen van beide pakketten.

**Praktijkopdracht:** de beste temperatuur voor een melkzuurfermentatie in een bioreactor: een model uit metingen, grenzen voor de productie, de nauwkeurigheid van de thermostaat, extra: kwadratische regressie, en een advies (laatste opdracht van hoofdstuk 2).

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "8/Analyse/Tweedegraadsfuncties"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "8/Analyse/Tweedegraadsfuncties" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "8/Analyse/Tweedegraadsfuncties" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (65 in het handboek van dit pakket, met de Start en de Test jezelf) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
