# Telproblemen: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoel 21, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **alle aantallen en gegevens zijn verzonnen** (met een gewone grootte voor de sector). De omslag is van Pieter Bruegel de Oude, *De volkstelling te Bethlehem* (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Telproblemen/](<../../../cursussen/Telproblemen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Telproblemen/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Boomdiagrammen en de productregel | `hoofdstukken/01-productregel.tex` | LPD 21 | eerste versie, nog na te lezen |
| 2. Venndiagrammen en de somregel | `hoofdstukken/02-somregel.tex` | LPD 21 | eerste versie, nog na te lezen |

Wat pakket 1 ook heeft: systematisch tellen met een boomdiagram (ook een boom die niet overal even breed is), de productregel met en zonder herhaling, alle volgordes, beginnen bij de strengste voorwaarde (H1); het venndiagram, de somregel, de somregel met overlap, de complementregel, *minstens één* en *geen van beide* (H2). Anders dan in pakket 1: alles in woorden, zonder $\#A$ en zonder tekens voor doorsnede, unie en complement; geen wegendiagram, roosterdiagram, faculteit of drie verzamelingen. Extra: tellen met een rekenblad, met `AANTAL.ALS` (H1 en H2) en `AANTALLEN.ALS` (H2). Eigen problemen: de menu's van een brasserie (H1) en de klanten van een supermarkt, met of zonder klantenkaart en zelfscan (H2).

**Eigen opdrachten van dit pakket:** een jeans in maten en kleuren, taarten op bestelling, jobstudenten aan de kassa, een minivoetbaltornooi, wachtwoorden en een hacker, een rondreis door Italië, de bestelzuil van een broodjesbar, een groepsfoto bij een huwelijk (H1); een fietsverhuur aan de kust, een dierenpension, de hoofdgerechten van een restaurant, klachten in een hotel, een sportclub met voetbal en futsal, boekingscodes van een luchtvaartmaatschappij, een personeelsfeest in een rekenblad, een trouwfeest (H2). De opdracht met de lengte van een klantnummer (H1) en de badgecodes (H2) delen pakket 6 en 7.

**Praktijkopdracht:** de planning van een eetfestijn van een voetbalclub op zaterdag en zondag, in een groepje en met een rekenblad, met een kort advies (op een eigen pagina na de opdrachten van hoofdstuk 2).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Discrete wiskunde/Telproblemen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Discrete wiskunde/Telproblemen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Discrete wiskunde/Telproblemen" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (67 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Alle aantallen nagerekend met Python-scripts, met een opsomming (itertools) waar dat kan (15 december 2026, zie de README van de bron). Niet getest: de formules in een echt rekenblad, de afdruk op de schoolkopieerder en het gebruik in de klas.
