# Kernvaardigheden 6de jaar: handboek

Bundel kernvaardigheden voor het 6de jaar van pakket 4 (B+S'') van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 6de jaar/](<../../cursussen/Kernvaardigheden 6de jaar/>), één bron voor pakket 1-4. Zeven hoofdstukken, de volle bundel: ook de boogtangens en samenvoegen, recursief uit expliciet en de som als rij, Laplace met combinaties, toevalsvariabelen en de binomiale verdeling, de toets voor een proportie met de binomiale verdeling, de volle tabel van basisprimitieven en oneigenlijke integralen, vergelijkingen met faculteiten, en een hoofdstuk limieten (ook van rijen, en de meetkundige reeks). De uitbreidende handboeken (KOV Complementair) horen niet bij de bundel. Welke handboeken in het 6de jaar vallen, wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 967 opgaven (deelvragen) in 174 oefeningen, waarvan 53 testvragen; het handboek telt 48 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Goniometrische vergelijkingen | Goniometrische functies (5de jaar) | eerste versie, nog na te lezen |
| 2. Rijen | Rijen | eerste versie, nog na te lezen |
| 3. Kansen berekenen | Kansrekenen | eerste versie, nog na te lezen |
| 4. Kengetallen en normale verdeling | Statistiek | eerste versie, nog na te lezen |
| 5. Primitieven en integralen | Integralen | eerste versie, nog na te lezen |
| 6. Telproblemen en combinaties | Telproblemen | eerste versie, nog na te lezen |
| 7. Limieten | Limieten en afgeleiden (5de jaar), Rijen | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "4/Kernvaardigheden 6de jaar"                  alles
python -P Opmaak/maak-pdf.py "4/Kernvaardigheden 6de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
