# Kernvaardigheden 3de jaar: handboek

Bundel kernvaardigheden voor het 3de jaar van pakket 4 (B+S) van de 2de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein); het motief zijn drie oefenkaartjes van het 3de jaar. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 3de jaar/](<../../cursussen/Kernvaardigheden 3de jaar/>), één bron voor pakket 1-7. Dit pakket drilt alleen wat het in zijn handboeken van het 3de jaar of in de 1ste graad ziet. Met $\sqrt{a^2} = \lvert a\rvert$, vergelijkingen en ongelijkheden met een parameter, dubbele ongelijkheden, de letter die twee keer staat, de homothetie met een negatieve factor, en de exacte waarden voor $30^\circ$, $45^\circ$, $60^\circ$ met de complementaire hoeken; zonder de toegevoegde, derdemachtswortels en letters in de exponent. Wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 1273 opgaven (deelvragen) in 149 oefeningen, waarvan 39 testvragen; het handboek telt 48 pagina's.

| Hoofdstuk | Herhaalt | Status |
|---|---|---|
| 1. Breuken en negatieve getallen | 1ste graad, Reële getallen | eerste versie, nog na te lezen |
| 2. Machten en wetenschappelijke notatie | Reële getallen | eerste versie, nog na te lezen |
| 3. Vierkantswortels | Reële getallen | eerste versie, nog na te lezen |
| 4. Rekenen met letters | 1ste graad | eerste versie, nog na te lezen |
| 5. Vergelijkingen en formules | Eerstegraadsvergelijkingen | eerste versie, nog na te lezen |
| 6. Verhoudingen en gelijkvormigheid | 1ste graad, Gelijkvormigheid | eerste versie, nog na te lezen |
| 7. Pythagoras en driehoeksmeting | Driehoeksmeting | eerste versie, nog na te lezen |
| 8. Stelsels | Stelsels | eerste versie, nog na te lezen |

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/4/Kernvaardigheden 3de jaar"                  alles
python -P Opmaak/maak-pdf.py "2de graad/4/Kernvaardigheden 3de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
