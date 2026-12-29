# Kernvaardigheden 3de jaar: handboek

Bundel kernvaardigheden voor het 3de jaar van pakket 1 (Basis) van de 2de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel Kernvaardigheden): beknopte theorie en vooral drill. Alle opgaven zijn eigen werk. De omslag is van Edgar Degas, *De dansles* (publiek domein); het motief zijn drie oefenkaartjes van het 3de jaar. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Kernvaardigheden 3de jaar/](<../../cursussen/Kernvaardigheden 3de jaar/>), één bron voor pakket 1-7. Dit pakket drilt alleen wat het in zijn handboeken van het 3de jaar of in de 1ste graad ziet. Zonder de toegevoegde, derdemachtswortels, letters in de exponent en $\sqrt{a^2} = \lvert a\rvert$; een lichtere bundel regels met letters, en wortels vergelijken in plaats van merkwaardige producten met wortels. Driehoeksmeting zonder de exacte waarden en zonder de bundel Pythagoras met exacte wortels; stelsels zonder breuken met een som in de teller. Wat elk pakket krijgt en waarom, en wat nog na te kijken is, staat in de README van de bron.

Samen 1207 opgaven (deelvragen) in 141 oefeningen, waarvan 38 testvragen; het handboek telt 46 pagina's.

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
python -P Opmaak/maak-pdf.py "2de graad/1/Kernvaardigheden 3de jaar"                  alles
python -P Opmaak/maak-pdf.py "2de graad/1/Kernvaardigheden 3de jaar" --hoofdstuk 3    snel: alleen hoofdstuk 3
```

De PDF's staan niet in git.
