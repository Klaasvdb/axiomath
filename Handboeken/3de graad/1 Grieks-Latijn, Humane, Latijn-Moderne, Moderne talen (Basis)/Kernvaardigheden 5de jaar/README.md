# Kernvaardigheden 5de jaar: handboek

Bundel kernvaardigheden voor het 5de jaar van pakket 1 (Basis) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 5de jaar/](<../../cursussen/Kernvaardigheden 5de jaar/>), één bron voor pakket 1-8 (dubbele finaliteit: 5-8). Zes hoofdstukken: wat Basis in zijn handboeken van het 5de jaar ziet. Zonder samenstellen, zonder letters in de exponenten en zonder $\ln$, bij de afgeleiden alleen eerste- en tweedegraadsfuncties, bij de goniometrie zonder tangens en formules, bij de matrices zonder Gauss-Jordan. Geen rationale vormen en geen complexe getallen (die handboeken staan niet in dit pakket). De inverse (K1) en Matrices (K3) zijn keuzedoelen. Welke handboeken in het 5de jaar vallen, wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 560 opgaven (deelvragen) in 83 oefeningen, waarvan 25 testvragen; het handboek telt 28 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Rekenen met functievoorschriften | Algemene functies | eerste versie, nog na te lezen |
| 2. Machten en logaritmen | Exponentiële en logaritmische functies | eerste versie, nog na te lezen |
| 3. Tekenschema's en ongelijkheden | Algemene functies, Afgeleiden | eerste versie, nog na te lezen |
| 4. Goniometrie | Goniometrische functies | eerste versie, nog na te lezen |
| 5. Afgeleiden | Afgeleiden | eerste versie, nog na te lezen |
| 6. Rekenen met matrices | Matrices | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "1/Kernvaardigheden 5de jaar"                  alles
python -P Opmaak/maak-pdf.py "1/Kernvaardigheden 5de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
