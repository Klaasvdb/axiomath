# Kernvaardigheden 6de jaar: handboek

Bundel kernvaardigheden voor het 6de jaar van pakket 1 (Basis) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 6de jaar/](<../../cursussen/Kernvaardigheden 6de jaar/>), één bron voor pakket 1-4. Vier hoofdstukken: wat Basis in zijn handboeken van het 6de jaar ziet (Rijen, Kansrekenen, Statistiek), en de goniometrische vergelijkingen die de bundel van het 5de jaar aan dit jaar overliet. Goniometrische vergelijkingen alleen met de sinus (keuzedoel K2), rijen zonder somteken, kansen zonder combinaties en zonder de formules voor totale kans en Bayes. Geen integralen en geen telproblemen (die handboeken staan niet in dit pakket), en geen limieten. Hypothesetoetsen (K5) en betrouwbaarheidsintervallen (uitbreiding) zijn keuze: de lkr zegt wat je overslaat. Welke handboeken in het 6de jaar vallen, wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 483 opgaven (deelvragen) in 86 oefeningen, waarvan 24 testvragen; het handboek telt 25 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Goniometrische vergelijkingen | Goniometrische functies (5de jaar) | eerste versie, nog na te lezen |
| 2. Rijen | Rijen | eerste versie, nog na te lezen |
| 3. Kansen berekenen | Kansrekenen | eerste versie, nog na te lezen |
| 4. Kengetallen en normale verdeling | Statistiek | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "1/Kernvaardigheden 6de jaar"                  alles
python -P Opmaak/maak-pdf.py "1/Kernvaardigheden 6de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
