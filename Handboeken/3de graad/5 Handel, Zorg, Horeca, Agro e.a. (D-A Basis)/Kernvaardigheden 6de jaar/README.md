# Kernvaardigheden 6de jaar: handboek

Bundel kernvaardigheden voor het 6de jaar van pakket 5 (D/A Basis) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 6de jaar/](<../../cursussen/Kernvaardigheden 6de jaar/>), één bron voor pakket 1-8. Drie hoofdstukken, volgens de D/A-handboeken van het 6de jaar: Goniometrische functies, Kansrekenen en Statistiek. De sinusfunctie is in D/A Basis een keuzedoel (K1-K2): wie Goniometrische functies niet zag, slaat hoofdstuk 1 over. Tellen zonder herhaling, kruistabellen en de trendlijn horen niet bij pakket 5. De bundel *Uit de praktijk* heeft in elk hoofdstuk contexten uit de richtingen (hotel, restaurant, thuisverpleging, stal, grootkeuken, kapper). Wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 305 opgaven (deelvragen) in 57 oefeningen, waarvan 20 testvragen; het handboek telt 22 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. De sinusfunctie | Goniometrische functies | eerste versie, nog na te lezen |
| 2. Kansen berekenen | Kansrekenen | eerste versie, nog na te lezen |
| 3. Kengetallen en normale verdeling | Statistiek | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "5/Kernvaardigheden 6de jaar"                  alles
python -P Opmaak/maak-pdf.py "5/Kernvaardigheden 6de jaar" --hoofdstuk 2    snel: alleen hoofdstuk 2
```

De PDF's staan niet in git.
