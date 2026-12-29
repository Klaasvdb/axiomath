# Statistiek: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoelen 22 tot 24, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **alle gegevens zijn verzonnen** (met een gewone grootte voor de sector). De omslag is van Pierre-Auguste Renoir (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Statistiek/](<../../../cursussen/Statistiek/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Statistiek/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Gegevens voorstellen | `hoofdstukken/01-gegevens-voorstellen.tex` | LPD 22 (en 23 voor de mediaan en de kwartielen) | tweede versie, nog na te lezen |
| 2. Centrum- en spreidingsmaten | `hoofdstukken/02-centrum-en-spreiding.tex` | LPD 23 | tweede versie, nog na te lezen |
| 3. Gegevens analyseren | `hoofdstukken/03-analyseren.tex` | LPD 24 | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: frequentietabel, klassen, staaf-, cirkel- en lijndiagram, histogram, boxplot (H1); gemiddelde, mediaan, variatiebreedte, interkwartielafstand (H2); symmetrisch en scheef, uitschieters, groepen vergelijken, misleidende grafieken (H3). Anders dan in pakket 1: geen cumulatieve frequentie, geen gemiddelde bij klassen, de modus in één zin, en de standaardafwijking alleen als Extra met het rekenblad, zonder formule. Extra: tellen, rekenen en tekenen met een rekenblad, en kiezen welk diagram past. Eigen problemen: veertig wachttijden in een broodjeszaak (H1), burgers portioneren met de hand of met een portioneertang (H2) en de reclame van een bezorgdienst met een as die bij 24 begint (H3).

**Kwartielen:** het boek neemt de mediaan van elke helft (zonder de mediaan bij een oneven aantal), ook in het rekenblad met `MEDIAAN`. `KWARTIEL.INC` en `KWARTIEL.EXC` kunnen een ander getal geven: dat staat in 1.3.3. De standaardafwijking is `STDEV.P`.

**Eigen opdrachten van dit pakket:** de reserveringen van een restaurant, de werkdag van een zorgkundige, de bezoekers van een museum, de ijsverkoop per maand, de maten van een schoenenwinkel (H1); de drankjes in een café, twee koeriers, de kamers van een hotel, de plakken van een slager, twee soorten potgrond (H2); vier barista's, een trainingsprogramma voor 5 km, de klachten bij een cateraar, de bezoekers van een zwembad, de omzet van een tuincentrum, een tevredenheidscijfer van een sportcentrum (H3). Andere contexten delen pakket 6 en 7, en enkele opdrachten hebben in de twee pakketten dezelfde getallen met een andere context.

**Praktijkopdracht:** een kapsalon die online afspraken invoert: twintig wachttijden ervoor en twintig erna, met de tevredenheidsscores, boxplots, een rekenblad en een eerlijk diagram voor het team (laatste opdracht van hoofdstuk 3).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Data en onzekerheid/Statistiek"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Data en onzekerheid/Statistiek" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Data en onzekerheid/Statistiek" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (116 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde. Verander je een getal in een reeks gegevens, reken dan ook de kengetallen en de figuren opnieuw uit.

## Controle

Nagerekend met Python-scripts (15 december 2026, zie de README van de bron). Niet getest: de formules in een echt rekenblad, de afdruk op de schoolkopieerder en het gebruik in de klas.
