# Kernvaardigheden 3de jaar: handboek

Bundel kernvaardigheden voor het 3de jaar van pakket 6 (D/A Basis) van de 2de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein); het motief zijn drie oefenkaartjes van het 3de jaar. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 3de jaar/](<../../cursussen/Kernvaardigheden 3de jaar/>), één bron voor pakket 1-7. Dit pakket drilt alleen wat het in zijn handboeken van het 3de jaar of in de 1ste graad ziet. Hoofdstuk 1-6: Stelsels en Driehoeksmeting vallen in D/A in het 4de jaar (zie de bundel van het 4de jaar). Zoals pakket 1, maar zonder repeterend decimaal getal naar breuk in hoofdstuk 1, in hoofdstuk 2 met getallen en eenheden in plaats van letters en zonder de macht van een quotiënt of lange combinaties van rekenregels, zonder wortels vereenvoudigen, gelijksoortige wortels optellen en de noemer wortelvrij maken in hoofdstuk 3 (Reële getallen laat ze in D/A weg), in hoofdstuk 6 alleen verhoudingen, schaal en de factor $k$ (LPD 8), zonder gelijkvormige driehoeken, en met bundels contexten uit de richting in hoofdstuk 1, 2, 5 en 6. Wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 915 opgaven (deelvragen) in 102 oefeningen, waarvan 29 testvragen; het handboek telt 34 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Breuken en negatieve getallen | 1ste graad, Reële getallen | eerste versie, nog na te lezen |
| 2. Machten en wetenschappelijke notatie | Reële getallen | eerste versie, nog na te lezen |
| 3. Vierkantswortels | Reële getallen | eerste versie, nog na te lezen |
| 4. Rekenen met letters | 1ste graad | eerste versie, nog na te lezen |
| 5. Vergelijkingen en formules | Eerstegraadsvergelijkingen | eerste versie, nog na te lezen |
| 6. Verhoudingen en gelijkvormigheid | 1ste graad, Gelijkvormigheid | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Kernvaardigheden 3de jaar"                  alles
python -P Opmaak/maak-pdf.py "2de graad/6/Kernvaardigheden 3de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
