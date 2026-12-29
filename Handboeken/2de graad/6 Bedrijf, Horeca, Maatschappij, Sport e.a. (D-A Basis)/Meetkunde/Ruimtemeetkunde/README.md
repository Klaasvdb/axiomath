# Ruimtemeetkunde: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoel 11, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen (GeoGebra 3D), geen Koppel, wel een Praktijkopdracht. Alle opgaven, teksten en figuren zijn eigen werk en **de maten zijn verzonnen** (met een gewone grootte voor de sector); standaardmaten staan in de bron bij *Na te kijken in D/A*. De omslag is van Pieter Saenredam (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Ruimtemeetkunde/](<../../../cursussen/Ruimtemeetkunde/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Ruimtemeetkunde/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Onderlinge ligging van twee rechten | `hoofdstukken/01-twee-rechten.tex` | LPD 11 | tweede versie, nog na te lezen |
| 2. Onderlinge ligging van vlakken | `hoofdstukken/02-vlakken.tex` | LPD 11 | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: een doos $ABCD.EFGH$ lezen, snijdende, evenwijdige (strikt of samenvallend) en kruisende rechten, de ligging onderzoeken, loodrechte rechten (H1); de liggingen van een rechte en een vlak en van twee vlakken, een rechte loodrecht op een vlak, evenwijdige en loodrechte vlakken, de kenmerken zonder bewijs (H2). Anders dan in pakket 1: geen bewijzen, geen snijpunten of snijlijnen tekenen, geen doorsneden, geen "een vlak bepalen" als leerstof, loodrecht alleen bij snijdende rechten. Alleen als Extra: zelf een doos tekenen in cavalièreperspectief en aanzichten. Nieuw: controleren met GeoGebra 3D, en de werkwijzen met een waterpas, een schietlood, een winkelhaak en een meetlint. Eigen problemen: vlaggenlijnen boven een plein voor een straatfeest, die op het plan elkaar snijden maar op verschillende hoogtes hangen (H1), en een glazen legplank in een etalage die waterpas lijkt in één richting (H2).

**Eigen opdrachten van dit pakket:** een rolrek voor kleding, een metroplan, een blokkentoren in de kinderopvang, een ziekenhuisbed met een verstelbare rugleuning, als Extra de aanzichten van een etalage met kubussen (H1); een basketbalpaal, een snijmachine in een slagerij, een schilderij fotograferen voor een museum, steunbeugels in de badkamer van een woonzorgcentrum (H2). In de leerstof: een winkelrek, een brug over een weg, een volleybalnet, een kledingstang, een parasol, een bruidstaart en de wand van een beursstand. De oefeningen zonder context delen pakket 6 en 7.

**Praktijkopdracht:** een podium voor een buitenconcert met een truss: de ligging van palen, truss, doek, spotbuis en kabel, de palen loodrecht controleren, een truss die in één hoek 3 cm lager hangt, de oppervlakte van het doek, als Extra het bovenaanzicht op schaal, en een controlelijst voor de opbouwploeg (op een eigen pagina achteraan hoofdstuk 2).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Meetkunde/Ruimtemeetkunde"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Meetkunde/Ruimtemeetkunde" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Meetkunde/Ruimtemeetkunde" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (50 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Alle liggingen nagerekend met coördinaten in een Python-script (15 december 2026, zie de README van de bron). Niet getest: de stappen in GeoGebra 3D, de afdruk op de schoolkopieerder en het gebruik in de klas.
