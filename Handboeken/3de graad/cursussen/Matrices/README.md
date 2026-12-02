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

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Nieuwe context in hoofdstuk 1** (fruit voor twee scholen in de Verken en twee voorbeelden): na te lezen of de getallen en de context goed werken in de les.
- De punten "Na te kijken" in de README's van de pakketten blijven open.
