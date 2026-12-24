# Kernvaardigheden 5de jaar: handboek

Bundel kernvaardigheden voor het 5de jaar van pakket 2 (B+S) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 5de jaar/](<../../cursussen/Kernvaardigheden 5de jaar/>), één bron voor pakket 1-8 (dubbele finaliteit: 5-8). Zeven hoofdstukken. Zoals pakket 1, maar met samenstellen, letters in de exponenten en $\ln$, de rekenregels en de kettingregel bij de afgeleiden, Gauss-Jordan bij de matrices, en een hoofdstuk over veeltermen en rationale vormen. Goniometrie zonder tangens en formules, zoals in Goniometrische functies van dit pakket. Welke handboeken in het 5de jaar vallen, wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 784 opgaven (deelvragen) in 117 oefeningen, waarvan 32 testvragen; het handboek telt 36 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Rekenen met functievoorschriften | Algemene functies | eerste versie, nog na te lezen |
| 2. Machten en logaritmen | Exponentiële en logaritmische functies | eerste versie, nog na te lezen |
| 3. Tekenschema's en ongelijkheden | Algemene functies, Afgeleiden, Rationale functies | eerste versie, nog na te lezen |
| 4. Goniometrie | Goniometrische functies | eerste versie, nog na te lezen |
| 5. Afgeleiden | Afgeleiden | eerste versie, nog na te lezen |
| 6. Rekenen met matrices | Matrices | eerste versie, nog na te lezen |
| 7. Veeltermen en rationale vormen | Rationale functies | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2/Kernvaardigheden 5de jaar"                  alles
python -P Opmaak/maak-pdf.py "2/Kernvaardigheden 5de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
