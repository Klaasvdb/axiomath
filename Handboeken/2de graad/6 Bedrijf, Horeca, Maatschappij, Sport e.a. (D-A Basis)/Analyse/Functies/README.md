# Functies: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoelen 14-18, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Utagawa Hiroshige (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Functies/](<../../../cursussen/Functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: de eerste drie van de doorstroom, met eigen D/A-delen (hoofdstuk 4, $\frac cx$, staat niet in het leerplan van pakket 6). De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Functies/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Wat is een functie? | `hoofdstukken/01-functies.tex` | LPD 14 | eerste versie, nog na te lezen |
| 2. Eerstegraadsfuncties | `hoofdstukken/02-eerstegraadsfuncties.tex` | LPD 15, 16 | eerste versie, nog na te lezen |
| 3. Kenmerken en grafisch oplossen | `hoofdstukken/03-kenmerken.tex` | LPD 17, 18 | eerste versie, nog na te lezen |

Wat pakket 1 ook heeft: het begrip functie, de vier voorstellingen, functiewaarden aflezen (H1); rechte evenredigheid, de rico, het voorschrift uit een grafiek, twee punten of een punt en de rico, evenwijdige rechten (H2); nulwaarde, tekenschema en grafisch oplossen (H3). Anders dan in pakket 1: geen domein en bereik, geen maximum en minimum, en geen unie van intervallen; het antwoord op een ongelijkheid is een ongelijkheid ($x > 100$), de intervalnotatie staat één keer in een tabel. Extra: ICT met een rekenblad, GeoGebra en een grafische rekenmachine (tabel en grafiek, het venster kiezen, rico en beginwaarde, nulwaarde en snijpunt), en het omslagpunt op een grafiek. Eigen problemen: soep afkoelen in een grootkeuken (H1), een gasfles op een weegschaal (H2, ook in pakket 7) en het break-evenpunt van een foodtruck (H3).

**Eigen opdrachten van dit pakket:** een risotto voor een groep, de hartslag bij een intervaltraining, groepstickets in een museum, een cirkelrok (H1); een sauna opwarmen, een infuuszak, de watertemperatuur voor deeg, hondenvoer (H2); een abonnement in een saunacentrum, een koffiemachine terugverdienen, twee busbedrijven, een loop met voorsprong, een diepvries die uitvalt (H3). De andere nieuwe contexten (een elektrische bestelwagen, visitekaartjes, het vermogen van een bakkerij, een drukkerij, zonnepanelen) delen pakket 6 en 7.

**Praktijkopdracht:** de prijzen en de uren van een fitness- en wellnesscentrum (laatste opdracht van hoofdstuk 3): een voorschrift uit twee facturen, drie formules vergelijken, een stoombad op tijd aanzetten, de winst van een groepsles, en een advies met een rekenblad.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Analyse/Functies"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Analyse/Functies" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Analyse/Functies" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (116 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met een Python-script (15 december 2026, zie de README van de bron). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
