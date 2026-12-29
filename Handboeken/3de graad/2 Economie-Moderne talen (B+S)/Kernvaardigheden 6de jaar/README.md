# Kernvaardigheden 6de jaar: handboek

Bundel kernvaardigheden voor het 6de jaar van pakket 2 (B+S) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 6de jaar/](<../../cursussen/Kernvaardigheden 6de jaar/>), één bron voor pakket 1-4. Zes hoofdstukken. Zoals pakket 1, maar met het somteken en de meetkundige rij uit twee termen, en met primitieven en integralen van veeltermen en telproblemen. Telproblemen hoort in dit pakket alleen bij GO! (en KOV Statistiek bij Humane wetenschappen): een KOV-school slaat hoofdstuk 6 over. Goniometrische vergelijkingen alleen met de sinus, zoals in Goniometrische functies van dit pakket. Welke handboeken in het 6de jaar vallen, wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 718 opgaven (deelvragen) in 127 oefeningen, waarvan 37 testvragen; het handboek telt 37 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Goniometrische vergelijkingen | Goniometrische functies (5de jaar) | eerste versie, nog na te lezen |
| 2. Rijen | Rijen | eerste versie, nog na te lezen |
| 3. Kansen berekenen | Kansrekenen | eerste versie, nog na te lezen |
| 4. Kengetallen en normale verdeling | Statistiek | eerste versie, nog na te lezen |
| 5. Primitieven en integralen | Integralen | eerste versie, nog na te lezen |
| 6. Telproblemen en combinaties | Telproblemen | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2/Kernvaardigheden 6de jaar"                  alles
python -P Opmaak/maak-pdf.py "2/Kernvaardigheden 6de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
