# Stelsels: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoelen 19 en 20, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **alle prijzen en gegevens zijn verzonnen** (met een gewone grootte voor de sector). De omslag is van Pieter de Hooch (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Stelsels/](<../../../cursussen/Stelsels/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Stelsels/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Grafisch oplossen | `hoofdstukken/01-grafisch.tex` | LPD 19 | tweede versie, nog na te lezen |
| 2. Algebraïsch oplossen | `hoofdstukken/02-algebraisch.tex` | LPD 20 | tweede versie, nog na te lezen |
| 3. Vraagstukken | `hoofdstukken/03-vraagstukken.tex` | LPD 20 en 2, met 19 bij de tarieven | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: een vergelijking met twee onbekenden en haar rechte, het snijpunt van twee rechten, een afgelezen benadering (H1); substitutie, met gelijkstellen als eenvoudigste geval (H2); mengsels, procenten en twee tarieven (H3). Anders dan in pakket 1: combinatie en stelsels zonder oplossing of met oneindig veel oplossingen zijn een korte Extra; geen haakjes of breuken in de vergelijkingen, geen getallenraadsels, beweging of hoeken. Extra: het snijpunt met GeoGebra, een grafische rekenmachine of een rekenblad, en rekeningen controleren met een rekenblad. Eigen problemen: een restaurant dat 80 gasten verdeelt over 12 ronde en vierkante tafels (H1), de prijs van handschoenen en handgel uit twee rekeningen van een woonzorgcentrum (H2) en een mengsel voor roomijs met 8 % vet (H3).

**Eigen opdrachten van dit pakket:** een rekening in een sportbar, de kamers van een hotel, het uurrooster van een lesgever, twee stadsgidsen, de boeketten van een bloemist (H1); een wasserij, maaltijden aan huis, een sportkamp, het deeg van een bakker (H2); een grootkeuken, een frituur, een hotel met ontbijt, cashewnoten, oxidatiemiddel bij de kapper, een museum, een boekingsprogramma voor een salon, het ontbijt van een sporter, voeder voor legkippen (H3). De oefeningen zonder context delen pakket 6 en 7, en enkele opdrachten hebben in de twee pakketten dezelfde getallen met een andere context.

**Praktijkopdracht:** een frisse drank voor een receptie met 150 glazen: hoeveel sap en hoeveel limonade, wat kost een liter van elk, welke verhuurder voor de glazen, en een rekenblad voor een kleiner budget (laatste opdracht van hoofdstuk 3).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Stelsels"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Stelsels" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Stelsels" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (79 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met Python-scripts (15 december 2026, zie de README van de bron). Niet getest: de stappen in een echte GeoGebra, rekenmachine of rekenblad, de afdruk op de schoolkopieerder en het gebruik in de klas.
