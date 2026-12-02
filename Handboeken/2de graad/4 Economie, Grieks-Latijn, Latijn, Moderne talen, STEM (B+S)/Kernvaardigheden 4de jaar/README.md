# Kernvaardigheden 4de jaar: handboek

Bundel kernvaardigheden voor het 4de jaar van pakket 4 (B+S) van de 2de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein); het motief zijn drie oefenkaartjes. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 4de jaar/](<../../cursussen/Kernvaardigheden 4de jaar/>), dezelfde bron als de bundel van pakket 5. Dit pakket krijgt een lichtere bundel, met alleen wat het zelf ziet. Zonder de toegevoegde bij het wortelvrij maken, zonder Horner en groeperen (Veeltermen), zonder rationale vormen (bestaansvoorwaarden, optellen met veeltermnoemers), zonder vergelijkingen met de onbekende in de noemer of van hogere graad, en zonder stelsels met drie onbekenden. Goniometrische getallen en merkwaardige producten zoals in pakket 5. Wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 991 opgaven (deelvragen) in 97 oefeningen, waarvan 32 testvragen; het handboek telt 34 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Machten en wortels | Reële getallen | eerste versie, nog na te lezen |
| 2. Merkwaardige producten | 1ste graad, kwadraat afsplitsen | eerste versie, nog na te lezen |
| 3. Ontbinden in factoren | 1ste graad, Tweedegraadsfuncties | eerste versie, nog na te lezen |
| 4. Breuken | 1ste graad | eerste versie, nog na te lezen |
| 5. Vergelijkingen | Eerstegraadsvergelijkingen, Tweedegraadsfuncties | eerste versie, nog na te lezen |
| 6. Goniometrische getallen | Driehoeksmeting, Goniometrie | eerste versie, nog na te lezen |
| 7. Stelsels | Stelsels | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/4/Kernvaardigheden 4de jaar"                  alles
python -P Opmaak/maak-pdf.py "2de graad/4/Kernvaardigheden 4de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
