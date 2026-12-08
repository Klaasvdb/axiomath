# Exponentiële en logaritmische functies: bron

De bron van het handboek *Exponentiële en logaritmische functies* voor alle pakketten van de 3de graad: doorstroom (1-4) en dubbele finaliteit (D/A, 5-8). De hoofdstukken (`hoofdstukken/`), de oefeningen (`oefeningen/*.yaml`) en de eigen macro's (`notatie.tex`) staan hier één keer. Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../Opmaak/pakketten.py>)). De mappen per pakket kiezen de hoofdstukken:

| Pakket | Map | Hoofdstukken | Leerplan |
|---|---|---|---|
| 1 Basis | [1 …/Analyse/Exponentiële en logaritmische functies](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Analyse/Exponentiële en logaritmische functies/>) | 1-3 (`01`, `02`, `03`) | zie de README daar |
| 2 B+S | [2 …/Analyse/Exponentiële en logaritmische functies](<../../2 Economie-Moderne talen (B+S)/Analyse/Exponentiële en logaritmische functies/>) | 1-3 | zie de README daar |
| 3 B+S' | [3 …/Analyse/Exponentiële en logaritmische functies](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Analyse/Exponentiële en logaritmische functies/>) | 1-3 | zie de README daar |
| 4 B+S'' | [4 …/Analyse/Exponentiële en logaritmische functies](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Exponentiële en logaritmische functies/>) | 1-3 | zie de README daar |
| 5 D/A Basis | [5 …/Analyse/Exponentiële en logaritmische functies](<../../5 Handel, Zorg, Horeca, Agro e.a. (D-A Basis)/Analyse/Exponentiële en logaritmische functies/>) | 1-2 (`01`, `02`) | III-Wis-da, LPD 7-9 |
| 6 D/A B+S | [6 …/Analyse/Exponentiële en logaritmische functies](<../../6 Bouw, Elektro, Auto, ICT e.a. (D-A B+S)/Analyse/Exponentiële en logaritmische functies/>) | 1-3 (`01`, `02`, `04`) | III-WisS-da, LPD 7-10 |
| 7 D/A B+S' | [7 …/Analyse/Exponentiële en logaritmische functies](<../../7 Crossmedia, Dentaal, Grafimedia, Optiek e.a. (D-A B+S')/Analyse/Exponentiële en logaritmische functies/>) | 1-2 (`01`, `02`) | III-WisS'-da, LPD 8-10 |
| 8 D/A B+S'' | [8 …/Analyse/Exponentiële en logaritmische functies](<../../8 Biotechnologische en chemische technieken (D-A B+S'')/Analyse/Exponentiële en logaritmische functies/>) | 1-3 (`01`, `02`, `04`) | III-WisS''-da, LPD 7-10 |

De keuzes voor pakket 1-4 (wat Basis weglaat, de tweede versie, wat na te kijken is) staan in de README van elk pakket. Hieronder alleen de dubbele finaliteit.

## Dubbele finaliteit (pakket 5-8)

Status: eerste versie (8 dec 2026), nog na te lezen door een leerkracht. Pakket 1-4 veranderden daarbij niet: na het werk geven ze dezelfde `gen/`-bestanden als ervoor.

| Hoofdstuk | Secties | Voorbeelden | Oefeningen per pakket (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Exponentiële functies | machten met rationale exponenten (gebroken exponenten, ook met het rekentoestel; de rekenregels); de exponentiële functie (stijgen en dalen, de grafiek, toenemend en afnemend, de functie $b \cdot a^x$, met schuifknoppen in GeoGebra); exponentiële groei en verval (groeifactor en procent, andere tijdseenheid, verdubbelings- en halveringstijd); werken met een exponentieel model (lineair of exponentieel?, wanneer bereik je een waarde? met ICT) | 18 | 2, 17, 23, 7 (elk pakket) |
| 2. Logaritmen | wat is een logaritme? (op je rekentoestel, een ander grondtal); exponentiële vergelijkingen $b \cdot a^x = c$; rekenen met groeimodellen (een tijdstip, verdubbelings- en halveringstijd, een model uit twee metingen) | 9 | 2, 10, 9, 6; in 5 en 7 ook de praktijkopdracht |
| 3. Logaritmische schalen (6 en 8, bestand `04-logaritmische-schaal.tex`) | een logaritmische as (ook exponentiële groei op een logaritmische as); geluidsniveau in decibel (twee geluiden samen); zuurtegraad; de schaal van Richter | 7 | 2, 6, 10, 5 en de praktijkopdracht |

Elk hoofdstuk heeft een Probleem dat terugkomt in *Terug naar het probleem* (kipsalade op een warm terras, een antibioticum in het bloed, geluiden van fluisteren tot een straaljager op één as), een Start, korte oefeningen na elk stuk leerstof, Opdrachten, Test jezelf met herhaalschema en, in de zelfstudieversie, een opdracht voor een eigen samenvatting. De leerkrachtenversie heeft per hoofdstuk de doelen (`\doelen` met `\alleenvoor` per pakket) en een noot over de link met de praktijkvakken en differentiatie.

### Keuzes

- **Eén bron met pakket 1-4.** D/A neemt over wat in pakket 1 (Basis) al zonder bewijzen staat: de gebroken exponenten, de rekenregels met een getallenvoorbeeld in plaats van een bewijs, stijgen en dalen, toenemend en afnemend, groeifactor en procent, andere tijdseenheid, verdubbelings- en halveringstijd, de definitie van de logaritme en de voorbeelden $\log_2 8$, $3 \cdot 2^x = 50$ en het verdubbelen van een kapitaal. Daarvoor werd `\alleenvoor{1}` op die plaatsen `\alleenvoor{1,5,6,7,8}`, en `pakketten: [1]` in de YAML `[1, 5, 6, 7, 8]`. Wat D/A niet krijgt, staat nu in `\begin{alleenvoor}{1,2,3,4}`: de macht van een product en van een quotiënt, uitrekken en verschuiven, vergelijkingen met hetzelfde grondtal, de rekenregels voor logaritmen, $\ln$, de sectie logaritmische schalen van hoofdstuk 2 en de Koppel.
- **Eigen D/A-stukken** (in `\begin{alleenvoor}{5,6,7,8}`): een eigen Probleem in elk hoofdstuk, machten met het rekentoestel, de functie $b \cdot a^x$, de sectie *Werken met een exponentieel model* (hoofdstuk 1), de logaritme alleen met grondtal 10 op het rekentoestel en $\log_a x = \frac{\log x}{\log a}$ met de toetsen van TI-84, GeoGebra en rekenblad, de werkwijze voor $b \cdot a^x = c$ en de sectie *Rekenen met groeimodellen* (hoofdstuk 2). Varianten van een oefening met hetzelfde `id` staan als aparte items met andere `pakketten:`.
- **Leerplan:** geen logaritmische functies, geen logaritmische vergelijkingen, geen transformaties buiten $b \cdot a^x$, geen $\e$, geen bewijzen. De vergelijking $b \cdot a^x = c$ eerst met ICT (hoofdstuk 1), daarna algebraïsch met een logaritme (hoofdstuk 2). Lineair tegenover exponentieel en de grenzen van een model komen in beide hoofdstukken terug. Hoofdstuk 3 (logaritmische schaal) is LPD 10 in pakket 6 en 8 en staat in een eigen bestand, met ids `h4-…`, zodat het niet botst met `03-logaritmische-functies.tex` van pakket 1-4.
- **Contexten:** gemengd uit de richtingen van alle D/A-pakketten, met echte eenheden. Elk pakket heeft eigen opdrachten (`pakketten:` in de YAML): 5 lactaat na een inspanning, menuprijs, sparen voor een foodtruck, alcohol in het bloed (lineair); 6 condensator, wet van Moore, zelfontlading van een loodaccu, led (L70), kabeldemping, carbonatatie van beton, geluid en afstand; 7 diafragmareeks, getint brillenglas, autoclaaf, viraal filmpje; 8 PCR, fosfor-32, generaties in een kweek, reactie van de eerste orde, verdunningsreeks, absorbantie, verdunnen en pH.
- **Praktijkopdracht:** één per handboek, als laatste `\opdrachtsectie` van het laatste hoofdstuk. Pakket 5: een koelwagen voor een traiteur (afschrijven, lening en sparen; `h2-praktijk`). Pakket 7: grijsfilters bij foto en video (stops als $\log_2$; `h2-praktijk`). Beide in `\begin{alleenvoor}{5,7}` aan het einde van hoofdstuk 2. Pakket 6: geluid in een werkplaats (`h4-praktijk`). Pakket 8: de groeicurve van een bacteriecultuur (`h4-praktijk`).
- **Macro's (`notatie.tex`, in een blok `\begin{alleenvoor}{5,6,7,8}`):** `\assenstelsel`, `\xgetallen`, `\ygetallen`, `\punt`, `\aflezen` en `\waardetabel`, naar het voorbeeld van Functies en verandering, en `\logas` (een logaritmische as met de machten van 10).
- **Pakket 1-4 ongewijzigd:** commentaar en lege regels in de bron staan binnen de `alleenvoor`-blokken, zodat `gen/` van pakket 1-4 byte voor byte gelijk blijft.

### Na te kijken

- **Tekst en niveau:** eerste versie, door een leerkracht D/A na te lezen, vooral het tempo van hoofdstuk 1 (het neemt veel over uit Basis) en of de rekenregels voor machten daar mogen blijven.
- **Gegevens uit de praktijk, door een vakleerkracht na te kijken:** de blootstellingsregel in de praktijkopdracht van pakket 6 (8 uur bij 85 dB, de helft per 3 dB meer: een vereenvoudiging; de Belgische actie- en grenswaarden zijn 80, 85 en 87 dB(A)); de carbonatatie $d = 4\sqrt{t}$ mm (`h4-o41`); 0,35 dB/km voor glasvezel en 6,5 dB per 100 m voor coax (`h4-o40`); de afbraak van alcohol (0,15 promille per uur, `h2-o41`); de autoclaaf (90 % per 1,5 minuten bij 121 °C, norm $10^{-6}$, `h2-o44`); de led (0,8 % per 1000 uur, `h2-o43`); de zonnebril van categorie 3 (8-18 % licht, `h1-o45`); het afschrijven van een koelwagen met 15 % per jaar (`h2-praktijk` in 5).
- **Leerkrachtenversie met GO!:** voor LPD 10 van D/A B+S en B+S'' (logaritmische schaal) is er geen GO!-doel; de noot toont dan het KOV-doel (melding van `maak-pdf.py`).
- **Bladspiegel:** in pakket 6 en 8 staat *Fout? Herhaal* van hoofdstuk 2 alleen op een pagina (p. 37); halve pagina's aan het einde van een sectie (een sectie begint op een nieuwe pagina). Eén Overfull van 0,6 pt, in het kader van een Probleem.
- **Niet gedaan:** feedback van axiomath.be is niet opgehaald; de afdruk op de schoolkopieerder en het gebruik in de klas zijn niet getest. Geen oefenbundel.

### Controle

Elk getal in de nieuwe tekst, opgaven, antwoorden en uitwerkingen is nagerekend met eigen Python-scripts (per hoofdstuk de voorbeelden, per oefening de antwoorden en de tussenstappen van de uitwerking), en de grafieken komen uit hetzelfde voorschrift. Alle acht pakketten zijn gebouwd (handboek, numerieke en uitgewerkte oplossingen, leerkracht, zelfstudie, en voor pakket 6 en 8 de leerkrachtenversie met de doelen van GO!) zonder fouten, ongedefinieerde verwijzingen of Overfull boven 2 pt. `gen/` van pakket 1-4 is na het werk vergeleken met een kopie van ervoor: geen verschil. De pagina's zijn bekeken als PNG: alle pagina's van pakket 5 en 6, steekproeven van 7 en 8 (met hun eigen opdrachten en praktijkopdracht) en de oplossingen.
