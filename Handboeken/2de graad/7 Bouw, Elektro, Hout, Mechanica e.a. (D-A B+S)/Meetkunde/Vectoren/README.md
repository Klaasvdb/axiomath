# Vectoren: handboek

Handboek voor pakket 7 (D/A B+S, dubbele finaliteit) van de 2de graad, leerplan II-WisS-da (versie oktober 2024), leerplandoel 12, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen (GeoGebra en een rekenblad), geen Koppel, wel een Praktijkopdracht. Pakket 6 heeft geen vectoren. Alle opgaven, teksten en figuren zijn eigen werk en **de krachten en maten zijn verzonnen** (met een gewone grootte voor de sector); wat een vakleerkracht moet nakijken, staat in de bron bij *Na te kijken in D/A*. De omslag is van Paul Signac (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-5 en 7) in [cursussen/Vectoren/](<../../../cursussen/Vectoren/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Vectoren/README.md#dubbele-finaliteit-pakket-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Vectoren tekenen | `hoofdstukken/01-som-en-veelvoud.tex` | LPD 12 | tweede versie, nog na te lezen |
| 2. Vectoren ontbinden | `hoofdstukken/02-componenten.tex` | LPD 12 | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft (H1): een vector als verschuiving, gelijke en tegengestelde vectoren, de nulvector, de som met de kop-staartregel en de parallellogramregel, het verschil, het veelvoud, krachten en snelheden samenstellen. Anders dan in pakket 1: geen betrekking van Chasles, geen verschil vanuit één punt, geen eigenschap *vector en parallellogram*, geen bewijzen. Nieuw in H1: controleren met GeoGebra, het veelvoud als verplaatsing per seconde (een 3D-printer). Hoofdstuk 2 is anders dan in pakket 4-5: geen coördinaten, geen norm met componenten of rekenen met componenten (LPD 14 staat niet in het D/A-leerplan), wel een vector ontbinden in een horizontale en een verticale component, tekenend en met sinus en cosinus (uit Driehoeksmeting), verplaatsingen optellen in een rekenblad, en krachten ontbinden langs een helling en volgens twee schuine richtingen (stroppen en kabels). Eigen problemen: een paal met een tui voor een bovenleiding (H1), en een prefab trap die met twee stroppen gehesen wordt, binnen de werklast (H2).

**Eigen opdrachten van dit pakket:** een snijplotter, inbouwspots op een plafond, een lier, stroppen aan een kraanhaak, een werfbord in de wind, een kabelrol in een kabelgoot, een dumper op een werf, een lakstraat, een 3D-printer (H1); een hijsring, een sjorband op een aanhangwagen, wind op een reclamedoek op een steiger, een cnc-programma in een rekenblad, een trilplaat op een oprijplaat, de spatkracht in een dakspant, een verreiker, een schijnwerper aan twee kabels, een stuurlijn aan een kraanlast, een cnc-frees, een betonnen kolom aan stroppen en de tui uit hoofdstuk 1 (H2). In de leerstof: een verreiker op een werfplan, een werkbank verslepen, stroppen aan een kraanhaak, een kabelhaspel, een transportband, een lasersnijder, een kettingtakel, een keper op een muurplaat, een rollenbaan en een armatuur aan twee kabels.

**Praktijkopdracht:** een montageplaat uit plaatstaal snijden met een cnc-plasmasnijder: de schuine kant ontbinden, de verplaatsingen in een rekenblad optellen en de omtrek en de snijtijd berekenen, de snelheid langs de assen, de gaten met een vector, de terugweg, een variant met een kant onder $45^\circ$ en een kort advies (op een eigen pagina achteraan hoofdstuk 2).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Vectoren"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Vectoren" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Vectoren" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (68 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Alle getallen en de coördinaten in de figuren nagerekend in een Python-script (15 december 2026, zie de README van de bron). Niet getest: de stappen in GeoGebra en de formules in een echt rekenblad, de afdruk op de schoolkopieerder en het gebruik in de klas.
