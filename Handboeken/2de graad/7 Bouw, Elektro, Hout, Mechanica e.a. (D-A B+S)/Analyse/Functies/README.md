# Functies: handboek

Handboek voor pakket 7 (D/A B+S, dubbele finaliteit) van de 2de graad, leerplan II-WisS-da (versie oktober 2024), leerplandoelen 15-19 en 22, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Utagawa Hiroshige (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Functies/](<../../../cursussen/Functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: de vier van de doorstroom, met eigen D/A-delen. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Functies/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Wat is een functie? | `hoofdstukken/01-functies.tex` | LPD 15 | eerste versie, nog na te lezen |
| 2. Eerstegraadsfuncties | `hoofdstukken/02-eerstegraadsfuncties.tex` | LPD 16, 17 | eerste versie, nog na te lezen |
| 3. Kenmerken en grafisch oplossen | `hoofdstukken/03-kenmerken.tex` | LPD 18, 19 | eerste versie, nog na te lezen |
| 4. De functie $\frac cx$ | `hoofdstukken/04-omgekeerd-evenredig.tex` | LPD 22 | eerste versie, nog na te lezen |

Wat pakket 1 ook heeft: het begrip functie, de vier voorstellingen, functiewaarden aflezen (H1); rechte evenredigheid, de rico, het voorschrift uit een grafiek, twee punten of een punt en de rico, evenwijdige rechten (H2); nulwaarde, tekenschema en grafisch oplossen (H3). Hoofdstuk 4 (omgekeerd evenredig, de hyperbool) staat niet in pakket 1; het volgt de bron van pakket 2-4. Anders dan in pakket 1: geen domein en bereik, geen maximum en minimum, en geen unie van intervallen; het antwoord op een ongelijkheid is een ongelijkheid ($x > 100$), de intervalnotatie staat één keer in een tabel. Extra: ICT met een rekenblad, GeoGebra en een grafische rekenmachine (tabel en grafiek, het venster kiezen, rico en beginwaarde, nulwaarde en snijpunt), en het omslagpunt op een grafiek. Eigen problemen: een peilstok in een mazouttank (H1), een gasfles op een weegschaal (H2, ook in pakket 6), twee pompen in een bouwput (H3) en het toerental van een boor (H4).

**Eigen opdrachten van dit pakket:** de spoed van een bout, het toerental bij het optrekken, optrede en aantrede van een trap, de zuurtegraad van yoghurt (H1); het afschot van een afvoerbuis, een veer in het labo, een elektrische wagen laden, een heftruck (H2); een lek in een persluchttank, een trilplaat huren of kopen, een vrachtwagen inhalen, CNC of met de hand, twee tanks (H3); tandwielen, stroom en spanning, de resolutie van een afdruk, een oplossing verdunnen, grond afvoeren, de actieradius van een elektrische wagen (H4). De andere nieuwe contexten (een elektrische bestelwagen, visitekaartjes, het vermogen van een bakkerij, een drukkerij, zonnepanelen) delen pakket 6 en 7.

**Praktijkopdracht:** een elektrische bestelwagen voor een installatiebedrijf (laatste opdracht van hoofdstuk 4): laadtijd en laadvermogen, de kleinste laadpaal die volstaat, hoe ver de wagen rijdt, een eigen laadpaal of openbaar laden, een laadcurve lezen, en een advies met een rekenblad.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/7/Analyse/Functies"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/7/Analyse/Functies" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/7/Analyse/Functies" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (154 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met een Python-script (15 december 2026, zie de README van de bron). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
