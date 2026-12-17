# Functies en verandering: handboek

Cursus voor pakket 6 (D/A B+S, leerplan III-WisS-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Monet (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor pakket 5 tot 8 in [cursussen/Functies en verandering/](<../../../cursussen/Functies en verandering/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Functies en verandering/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Grafieken lezen in een situatie | `hoofdstukken/01-grafieken-lezen.tex` | LPD 6 | eerste versie, nog na te lezen |
| 2. Gemiddelde verandering | `hoofdstukken/02-gemiddelde-verandering.tex` | LPD 16 | eerste versie, nog na te lezen |
| 3. De afgeleide | `hoofdstukken/03-de-afgeleide.tex` | LPD 17 en 18 | eerste versie, nog na te lezen |

**Eigen opdrachten van dit pakket:** condensator, koelvloeistof, energiemeter (kW), helling van een oprit, elektrische bestelwagen, downloadsnelheid, diepvriescel. De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** een snellader voor bedrijfswagens (laatste opdracht van hoofdstuk 3): laadcurve, gemiddelde laadsnelheid, laadvermogen als afgeleide, de grens van de aansluiting.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "6/Analyse/Functies en verandering"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "6/Analyse/Functies en verandering" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "6/Analyse/Functies en verandering" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (85 in het handboek van dit pakket, met de Start en de Test jezelf) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
