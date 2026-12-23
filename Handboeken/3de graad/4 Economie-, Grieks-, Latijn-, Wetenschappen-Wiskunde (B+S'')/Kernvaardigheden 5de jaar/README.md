# Kernvaardigheden 5de jaar: handboek

Bundel kernvaardigheden voor het 5de jaar van pakket 4 (B+S'') van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein), het werk van de reeks Kernvaardigheden; het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). Op de site staat de bundel bij Extra: ze is herhaling, geen eigen leerstof.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 5de jaar/](<../../cursussen/Kernvaardigheden 5de jaar/>), één bron voor pakket 1-8 (dubbele finaliteit: 5-8). Acht hoofdstukken, de volle bundel: ook logaritmische vergelijkingen en ongelijkheden, alles naar één lid bij breuken, de sectoroppervlakte en de formules met de tangens, de afgeleide van de tangens, determinant en inverse, rationale vergelijkingen, De Moivre en wortels van complexe getallen. Welke handboeken in het 5de jaar vallen, wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 1010 opgaven (deelvragen) in 156 oefeningen, waarvan 42 testvragen; het handboek telt 43 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Rekenen met functievoorschriften | Algemene functies | eerste versie, nog na te lezen |
| 2. Machten en logaritmen | Exponentiële en logaritmische functies | eerste versie, nog na te lezen |
| 3. Tekenschema's en ongelijkheden | Algemene functies, Limieten en afgeleiden, Rationale functies | eerste versie, nog na te lezen |
| 4. Goniometrie | Goniometrische functies | eerste versie, nog na te lezen |
| 5. Afgeleiden | Limieten en afgeleiden | eerste versie, nog na te lezen |
| 6. Rekenen met matrices | Matrices | eerste versie, nog na te lezen |
| 7. Veeltermen en rationale vormen | Rationale functies | eerste versie, nog na te lezen |
| 8. Complexe getallen | Complexe getallen | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "4/Kernvaardigheden 5de jaar"                  alles
python -P Opmaak/maak-pdf.py "4/Kernvaardigheden 5de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
