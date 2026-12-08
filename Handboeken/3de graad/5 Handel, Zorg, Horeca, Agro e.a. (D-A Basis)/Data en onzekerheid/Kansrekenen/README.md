# Kansrekenen: handboek

Cursus voor pakket 5 (D/A Basis, leerplan III-Wis-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De voorkant komt uit `Ontwerp/voorkanten/`, met hetzelfde motief als in pakket 1-4: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Kansrekenen/](<../../../cursussen/Kansrekenen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: hoofdstuk 1 is de cursus *Kans* van pakket 1-4 met eigen D/A-delen, hoofdstuk 2 (`02-boomdiagrammen.tex`) is alleen voor D/A. De voorwaardelijke kans, toevalsvariabelen en de binomiale verdeling vallen buiten het leerplan D/A. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Kansrekenen/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Kans | `hoofdstukken/01-kans.tex` | LPD 10 | eerste versie, nog na te lezen |
| 2. Boomdiagrammen | `hoofdstukken/02-boomdiagrammen.tex` | LPD 10 | eerste versie, nog na te lezen |

Kansen komen uit even waarschijnlijke uitkomsten (Laplace, met een rooster of een tabel), uit relatieve frequenties (met de wet van de grote aantallen en een simulatie op een rekenblad of in GeoGebra) en uit een boomdiagram (productregel, somregel voor paden, rekenen met aantallen, *minstens één*, in serie en parallel). De rekenregels staan in woorden, zonder bewijs; geen combinaties, geen formele voorwaardelijke kans. Pakket 5 krijgt de Extra over tellen zonder herhaling en kruistabellen (sectie 2.3 in pakket 6 en 8) niet.

**Eigen opdrachten van dit pakket:** ziekenhuisinfecties, strafschoppen, een rad met kortingen (hoofdstuk 1); een screening met aantallen, overboeking in een restaurant, een wondinfectie na een operatie (hoofdstuk 2). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** een zaaiplan voor een kwekerij (laatste opdracht van hoofdstuk 2): de kiemkracht uit een kiemproef, hoeveel potten met één of twee zaadjes per pot, wat dat kost, een simulatie van het aantal plantjes op een rekenblad en een kort advies.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "5/Data en onzekerheid/Kansrekenen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "5/Data en onzekerheid/Kansrekenen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "5/Data en onzekerheid/Kansrekenen" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (71 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
