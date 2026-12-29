# Matrices: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Matrices, voor pakket 1, 2, 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1 | Pakket 2 en 3 | Pakket 4 |
|---|---|---|---|---|
| Rekenen met matrices | `hoofdstukken/01-rekenen-met-matrices.tex` | hoofdstuk 1 (K3), zonder bewijzen | hoofdstuk 1 | hoofdstuk 1 |
| Stelsels en Gauss-Jordan | `hoofdstukken/02-stelsels.tex` | niet | hoofdstuk 2, zonder parameters | hoofdstuk 2 |
| Inverse, determinant en rang | `hoofdstukken/03-inverse-determinant-rang.tex` | niet | niet | hoofdstuk 3 |
| Matrixmodellen | `hoofdstukken/04-matrixmodellen.tex` | hoofdstuk 2 (K4), evenwicht bij drie toestanden met het rekentoestel | hoofdstuk 3 | hoofdstuk 4 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 1 (Basis)](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Algebra/Matrices/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Algebra/Matrices/README.md>) en [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Algebra/Matrices/README.md>): dezelfde inhoud, alleen de leerkrachtennoten verschillen;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Matrices/README.md>).

Eigen macro's in `notatie.tex`: `\tr`, `\km` (compacte matrix), `mat`, `stappenbreed`, `stappenvrij`, `\naast`, `\figuren`, `metgrafiek`, `\rooster` en `\roosterleeg` (de getallen van `\rooster` staan sinds de tweede versie op een witte achtergrond in een voorgrondlaag), de TikZ-stijlen `knoop`, `boog`, `lus`, `kans` en `getallen`, `\markeer` en `\staaf`; voor pakket 2-4 ook `\um` (uitgebreide matrix), `\rb` (rijbewerking) en `\R`.

**Velden voor online in het handboek** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, ook elke variant per pakket, en `sectie` als ze bij één sectie hoort (140 van de 210; niet in hoofdstuk 1, waar de nummering van de secties per pakket verschilt). 186 van de 567 deelvragen met een antwoord hebben `nakijken`: een determinant, een rang, één element, een aantal of een bedrag als getal, de dimensie $m \times n$ en de oplossing van een bepaald stelsel als `getallen` in de volgorde van de onbekenden, ook meerdere aantallen in de volgorde van de vraag, twee oplossingen van een vergelijking met `volgorde: vrij`, een determinant met een letter als uitdrukking, en waar of niet waar (ook *is $B$ de inverse van $A$?*, *kan dat?* en *kan het een overgangsmatrix zijn?*). 119 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 67 met de hand (66 nieuw, 1 verbeterd: een tolerantie bij 220,5 dieren, omdat de uitwerking op 220 afrondt), alle herrekend in Python met NumPy. 2 voorstellen zijn geschrapt: *welk element* (gevraagd is $c_{24}$, niet de waarde) en de controle van een formule. Zonder `nakijken` blijven de matrices zelf (er is geen soort `nakijken` voor een matrix), de onbepaalde stelsels, *bepaald, onbepaald of strijdig* in woorden, de besprekingen met een parameter, evenwichten waarvan de vraag niet vastlegt of het een deel of een percentage is, aflezingen op een grafiek, de antwoorden in woorden en de bewijzen. Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 3 en 4 bekeken (het handboek van pakket 2 is op de voorkant na gelijk aan dat van pakket 3, nagegaan op de tekst van elke pagina), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Het probleem tussendoor (hoofdstuk 1).** De Verken en de voorbeelden *rij maal kolom* en *product in een context* rekenden met de gegevens van het vertaalbureau, zodat het probleem half opgelost werd vóór *Terug naar het probleem* (regel *Verkap het probleem tussendoor niet*). Ze gebruiken nu een eigen, kleinere context: fruit voor twee scholen (`h1-verken`, voorbeelden `vb:h1-rijkolom` en `vb:h1-context`, ids ongewijzigd). Het probleem geeft zelf de aantallen pagina's (stond: "in de Verken hieronder"), en *Terug naar het probleem* rekent ook $SP$ zelf uit. Hoofdstuk 2: de inleiding van *Rijbewerkingen* noemde de Chinese rekenmeesters van het probleem; dat staat nu alleen in de inleiding van het hoofdstuk en na *Terug naar het probleem*.
- **Secties beginnen met een vraag** (nummers van pakket 4): 1.3 (factuur als bewerking), 1.5 (machten), 2.2 (wat mag je met een stelsel doen), 2.3 (heeft elk stelsel één oplossing), 3.2 (inverteerbaar zonder te rekenen), 3.3 (hoeveel vergelijkingen brengen iets nieuws), 4.1 (rekenen met een netwerk), 4.3 (groeit of krimpt een populatie).
- **Pakket 1, evenwicht bij drie toestanden:** korte oefening `h4-evenwicht3` (de kat) staat nu ook in pakket 1, in een eigen versie met $P^{20}$ en de controle $PX = X$ (zelfde id, `pakketten: [1]`). Sectie 2.2 eindigde daar met één korte oefening op een verder lege pagina, en het evenwicht met het rekentoestel had geen oefening. In de werkwijze staat $x$ en $1 - x$ nu in de tekst in plaats van een matrix in de regel.
- **Voorwaartse verwijzing (hoofdstuk 3):** het voorbeeld bij $(AB)^{-1}$ in 3.1 rekende de inversen uit met "beide determinanten zijn 1", terwijl de determinant pas in 3.2 komt; nu met $[A \,|\, I]$ en een controle.
- **Leerplannoten pakket 1:** hoofdstuk 1 en 2 beginnen met `\doelen{K3}` en `\doelen{K4}` (keuzedoelen, zonder GO!-doel; `--koepel GO` meldt dat) in plaats van *Leerplan Basis: keuzedoel …* met de hand.
- **Titel van hoofdstuk 2:** *Stelsels en de methode van Gauss-Jordan* liep in de hoofdstukband over de rand van de pagina; nu *Stelsels en Gauss-Jordan* (sectie 2.2 heet *De methode van Gauss-Jordan*).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): alle 567 antwoorden van de oefeningenbank (210 oefeningen, met de varianten per pakket). Automatisch met SymPy: een eigen lezer van de LaTeX (matrices, producten, machten, inversen, determinanten, getransponeerden) controleerde 767 gelijkheden in antwoorden en uitwerkingen en 943 in de hoofdstukken (voorbeelden, theorie, bewijzen), samen met 173 symbolische identiteiten, opgave tegen antwoord bij elke deelvraag *Bereken* en bij elke inverse, determinant, rang en evenwicht, 23 rijherleidingen (dezelfde rijgereduceerde vorm stap na stap) en 72 stelsels (opgelost en naast het antwoord gelegd). De machten, evenwichten en groeifactoren (Markov, Leslie, $F^7$, $F^{30}$, $L^{20}$, de figuren met de deelfietsen, de refter en de uilen) met NumPy; de contexten (mengsel, munten, toernooi, verkeersnet, plaat, reactievergelijking, lunchboxen, input-output) met de hand. Geen fout antwoord gevonden. Aangevuld: het antwoord van `h2-o13` vroeg de oplossing van het bepaalde stelsel, maar gaf ze niet.
- **Figuren:** de getallen van `\rooster` staan op een witte achtergrond (in `h2-o18` liepen de rechten door de getallen, en de $-1$ op de twee assen botsten: het rooster begint nu bij $x = -1$ en is iets groter); in de figuur *aandeel warm* stond het label *start: 300 warm* bij de verkeerde kromme; bij de drie soorten stelsels liep een rechte boven de as uit.
- **Bladspiegel:** de Verken van hoofdstuk 1 brak tussen haar tabellen en haar deelvragen; de koppen *Distributiviteit*, *Een getal in een product*, *De eenheidsmatrix*, *Rekenregels voor de inverse*, *Rang en stelsels* en *Vierkante matrices* stonden onderaan een pagina zonder hun kader; bij *Terug naar het probleem* (deelfietsen na een week) staat het diagram nu naast de berekening; in het kader van de eenheidsmatrix staan $I_2$ en $I_3$ naast de definitie; de test van hoofdstuk 1 en `h1-eigenschap` schrijven de matrices in de lopende tekst compact (`\km`), zodat geen regel meer uit elkaar wordt geduwd. Handboeken: pakket 1 44 pagina's (zoals voorheen), pakket 2 en 3 71 (was 73), pakket 4 99 (was 101).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Oefenbundel

Eerste versie (15 dec 2026), nog na te lezen door een leerkracht. 179 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in hoofdstuk 1: daar verschilt de nummering van de secties per pakket); 126 van de 844 deelvragen hebben `nakijken` (een getal zoals een determinant of een element, een dimensie of een oplossing van een stelsel als `getallen`, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen. Zonder `nakijken` blijven vooral de matrices zelf (het schema heeft nog geen soort voor een matrix), de oplossingen met een parameter, de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 1 | Pakket 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|---|
| `01-rekenen-met-matrices.yaml` | 219 | 233 | 233 | 233 |
| `02-stelsels.yaml` | niet | 162 | 162 | 172 |
| `03-inverse-determinant-rang.yaml` | niet | niet | niet | 150 |
| `04-matrixmodellen.yaml` | 148 | 150 | 150 | 150 |
| `gemengd.yaml` | 86 | 88 | 88 | 101 |
| **Totaal** | **453** | **633** | **633** | **806** |
| Niveau 1/2/3 | 213/202/38 | 292/274/67 | 292/274/67 | 367/352/87 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Hoofdstuk 1 heeft 14 (pakket 1) of 15 thema's, hoofdstuk 2 13 of 14 (pakket 4), hoofdstuk 3 14, hoofdstuk 4 16, Gemengd 6 tot 8.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`, `hoofdstukken:`). Pakket 1 krijgt hoofdstuk 1 zonder bewijzen en Matrixmodellen met het evenwicht bij drie toestanden via een hoge macht op het rekentoestel (eigen versies met dezelfde id); pakket 2-4 rekenen dat evenwicht met Gauss-Jordan. Stelsels met een parameter alleen in pakket 4. `03-inverse-determinant-rang.yaml` (ook Cramer) staat alleen in de bundel van pakket 4. Gemengd combineert in elk pakket alleen hoofdstukken die het pakket ziet; pakket 1 krijgt er eigen oefeningen bij, zodat het ongeveer even lang is.
- **Notatie zoals in het handboek**: compacte matrices (`\km`) in de opgaven en antwoorden, uitgebreide matrices (`\um`) en rijbewerkingen ($R_2 - 3R_1$) alleen in pakket 2-4; de oplossing van een stelsel als "bepaald: $(1, 2, 3)$", "onbepaald: $(3 - 2t, 1 + t, t)$" of "strijdig"; bij overgangsmatrices is de kolom *van* en de rij *naar*.
- **Naast de drill** (bewerkingen, bestaat het product, rijherleiden, stelsels, inverse, determinant, rang, toestanden, evenwicht): waar of niet waar, zoek de fout, matrixvergelijkingen, grafen met een figuur, contexten (fruit en prijzen, een toernooi, een bakker, pendelaars, verhuis tussen wijken, autoverhuur, internetproviders, een opleiding, een bordspel, kleurruimte, Leslie bij vissen, konijnen en vogels, een vangstquotum) en denkopgaven en bewijzen op niveau 3 (bewijzen niet in pakket 1).

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels: nagekeken met een script op de tekst van elke deelvraag en op elke formule apart, tegen de oefeningenbanken, hoofdstukken en bundels van alle cursussen. Vervangen: onder meer een stelsel met een parameter gelijk aan `h2-o22`, matrices uit `h3-isinverse`, `h3-rangst` en `h3-o4`, een instructie van `h2-soort2`, en overgangs- en lesliematrices die al in de cursus Eigenwaarden en eigenvectoren stonden. Wat blijft, zijn gewone rekenregels als $(AB)\tr = B\tr A\tr$ of $(A + B)(A - B)$ en korte gegevens als "rang $A = 3$".

**Nagerekend** met eigen scripts (SymPy, niet in de repo): 525 van de 844 deelvragen (met de varianten per pakket) automatisch uit de LaTeX van opgave en antwoord: elke bewerking opnieuw uitgerekend (ook of een som of product bestaat en welke dimensie het heeft), rijbewerkingen stap na stap, rijgereduceerde vormen, elk stelsel opgelost en het antwoord ingevuld (bepaald, onbepaald met de parametervorm, strijdig; stelsels met een parameter per geval en met proefwaarden), inversen ($AA^{-1} = I$), determinanten, rang, Cramer, toestanden $X_1$, $X_2$ en $X_{10}$, evenwichten (exact en afgerond), groeifactoren van lesliematrices, de getallen in de contexten en elke keten $a = b = c$. Die controles en de mutatietest vonden onder meer een foute toestand na twee jaar (internetproviders, in woorden), een verkeerd evenwicht bij de autoverhuur, een foute groeifactor bij de vangst, verkeerde determinanten in een opgave met rekenregels en een determinantvergelijking met reële oplossingen waar het antwoord er geen gaf; alles verbeterd. De 319 andere deelvragen (waar of niet waar, uitleg, bewijzen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1402 van de 1470 mutaties (95 %; eerst 91 %, tot de controles ook de getallen in woorden, de vergelijking bij een evenwicht en de uitzonderingen bij een rang met parameter nakeken). De gemiste zitten in indices en exponenten ($a_{23}$, $M^{30}$), in gegevens die het antwoord herhaalt en in tussenstappen van uitleg.

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: alle gegevens zijn verzonnen (fictieve steden, populaties en bedrijven);
- de verdeling over de niveaus: in pakket 1 is 8 % niveau 3 (geen bewijzen), in pakket 2-4 10 %;
- de bladspiegel: de antwoorden staan dicht op elkaar in twee kolommen. De logs van de bundels van de vier pakketten zijn schoon (geen `Overfull`, ook geen `\vbox`).

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Nieuwe context in hoofdstuk 1** (fruit voor twee scholen in de Verken en twee voorbeelden): na te lezen of de getallen en de context goed werken in de les.
- De punten "Na te kijken" in de README's van de pakketten blijven open.
