# Stelsels: handboek

Handboek voor pakket 7 (D/A B+S, dubbele finaliteit) van de 2de graad, leerplan II-WisS-da (versie oktober 2024), leerplandoelen 20 en 21, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **alle prijzen en gegevens zijn verzonnen** (met een gewone grootte voor de sector). De omslag is van Pieter de Hooch (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Stelsels/](<../../../cursussen/Stelsels/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Stelsels/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Grafisch oplossen | `hoofdstukken/01-grafisch.tex` | LPD 20 | tweede versie, nog na te lezen |
| 2. Algebraïsch oplossen | `hoofdstukken/02-algebraisch.tex` | LPD 21 | tweede versie, nog na te lezen |
| 3. Vraagstukken | `hoofdstukken/03-vraagstukken.tex` | LPD 21 en 2, met 20 bij de tarieven | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: een vergelijking met twee onbekenden en haar rechte, het snijpunt van twee rechten, een afgelezen benadering (H1); substitutie, met gelijkstellen als eenvoudigste geval (H2); mengsels, procenten en twee tarieven (H3). Anders dan in pakket 1: combinatie en stelsels zonder oplossing of met oneindig veel oplossingen zijn een korte Extra; geen haakjes of breuken in de vergelijkingen, geen getallenraadsels, beweging of hoeken. Extra: het snijpunt met GeoGebra, een grafische rekenmachine of een rekenblad, en rekeningen controleren met een rekenblad. Eigen problemen: een elektricien met 12 lampen van 20 W en 40 W, samen 320 W (H1), de prijs van twee soorten kabel uit twee rekeningen (H2) en koelsmeermiddel van 6 % in de tank van een cnc-machine (H3).

**Eigen opdrachten van dit pakket:** een stapel platen, balken op een aanhangwagen, het werk op een plooibank, twee batterijen aan de lader, een rij in een zekeringkast (H1); schroeven en silicone, 3D-printen of spuitgieten, een tegelvloer, het onderhoud van een auto (H2); vrachtwagens met zand, twee elektrische kachels op een kring, messing, een raamkader, lasersnijden, twee tandwielen, zaagwerk in de winkel of zelf, koelvloeistof bijvullen (H3). De oefeningen zonder context delen pakket 6 en 7, en enkele opdrachten hebben in de twee pakketten dezelfde getallen met een andere context.

**Praktijkopdracht:** de betonvloer van een fietsenberging: hoeveel zand en hoeveel grind, wat kost een ton van elk, zelf maken of laten leveren, welke betoncentrale, en een rekenblad met een grafiek (laatste opdracht van hoofdstuk 3).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/7/Algebra/Stelsels"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/7/Algebra/Stelsels" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/7/Algebra/Stelsels" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (77 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met Python-scripts (15 december 2026, zie de README van de bron). Niet getest: de stappen in een echte GeoGebra, rekenmachine of rekenblad, de afdruk op de schoolkopieerder en het gebruik in de klas.
