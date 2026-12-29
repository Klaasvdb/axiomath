# Kernvaardigheden 5de jaar: handboek

Bundel kernvaardigheden voor het 5de jaar van pakket 5 (D/A Basis, dubbele finaliteit) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill, met contexten uit de richtingen. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 5de jaar/](<../../cursussen/Kernvaardigheden 5de jaar/>), één bron voor pakket 1-8. Voor de dubbele finaliteit heeft elk hoofdstuk een eigen versie, met alleen wat het pakket in zijn D/A-handboeken van het 5de jaar ziet. Drie hoofdstukken: Rekenen met functievoorschriften, Machten en logaritmen en Gemiddelde verandering, uit Functies en verandering en Exponentiële en logaritmische functies. Wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 261 opgaven (deelvragen) in 45 oefeningen, waarvan 14 testvragen; het handboek telt 18 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Rekenen met functievoorschriften | Functies en verandering (hoofdstuk 1) | eerste versie, nog na te lezen |
| 2. Machten en logaritmen | Exponentiële en logaritmische functies | eerste versie, nog na te lezen |
| 3. Gemiddelde verandering | Functies en verandering (hoofdstuk 2) | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "5/Kernvaardigheden 5de jaar"                  alles
python -P Opmaak/maak-pdf.py "5/Kernvaardigheden 5de jaar" --hoofdstuk 2    snel: alleen hoofdstuk 2
```

De PDF's staan niet in git.
