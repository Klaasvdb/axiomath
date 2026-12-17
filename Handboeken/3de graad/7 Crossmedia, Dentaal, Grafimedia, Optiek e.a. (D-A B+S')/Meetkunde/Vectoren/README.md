# Vectoren: handboek

Cursus voor pakket 7 (D/A B+S', leerplan III-WisS'-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Paul Signac, *De haven van Saint-Tropez* (1901-1902, publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor pakket 6, 7 en 8 in [cursussen/Vectoren/](<../../../cursussen/Vectoren/>). Wat maar voor één pakket geldt, staat daar in `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Vectoren/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Rekenen met vectoren | `hoofdstukken/01-rekenen-met-vectoren.tex` | LPD 5 (coördinaten, som, verschil, veelvoud, resultante) | eerste versie, nog na te lezen |
| 2. Norm en componenten | `hoofdstukken/02-norm-en-componenten.tex` | LPD 5 (norm, grootte en richtingshoek, ontbinden, evenwicht) | eerste versie, nog na te lezen |

**Eigen opdrachten van dit pakket:** etiketten in step and repeat op een drukvel, de krachten van een beugel en een elastiekje op een tand, de decentratie van brillenglazen (hoofdstuk 1); een elastiekje op een hoektand, een rolstoel op een oprit, een bril op de neuspads (hoofdstuk 2). De rest van de contexten komt uit de richtingen van de drie pakketten.

**Praktijkopdracht:** de sprong van een bal in een 2D-game, beeld per beeld in een rekenblad: de beginsnelheid uit grootte en hoek, positie en snelheid met vectoren, het hoogste punt, de botsing met de vloer, de bots en een ontwerpvraag (`h2-praktijk-7`).

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "7/Meetkunde/Vectoren"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "7/Meetkunde/Vectoren" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "7/Meetkunde/Vectoren" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (63 in het handboek van dit pakket, met de Start en de Test jezelf) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
