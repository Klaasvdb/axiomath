# Iteraties en fractalen: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`), de afbeeldingen en `notatie.tex` van de cursus Iteraties en fractalen, voor pakket 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md).

| Hoofdstuk | Bestand |
|---|---|
| Iteraties en dekpunten | `hoofdstukken/01-dekpunten.tex` |
| Periodiek gedrag en chaos | `hoofdstukken/02-periodiek-gedrag.tex` |
| Meetkundige fractalen | `hoofdstukken/03-meetkundige-fractalen.tex` |
| Julia- en Mandelbrotverzamelingen | `hoofdstukken/04-julia-en-mandelbrot.tex` |

De afstemming op het leerplan, de inhoud en de eigen macro's staan in de README van het pakket: [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Discrete wiskunde/Iteraties en fractalen/README.md>).

## Oefenbundel

Eerste versie (22 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en 347 van de 352 deelvragen hebben `nakijken`. Open blijven vijf vragen met een bewijs of een uitleg. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-dekpunten.yaml` | 82 | 42/33/7 | 11 |
| `02-periodiek-gedrag.yaml` | 86 | 37/44/5 | 12 |
| `03-meetkundige-fractalen.yaml` | 73 | 38/28/7 | 12 |
| `04-julia-en-mandelbrot.yaml` | 70 | 39/28/3 | 11 |
| `gemengd.yaml` | 41 | 23/15/3 | 9 |
| **Totaal** | **352** | **179/148/25** | |

- **Soorten:** een baan berekenen (exact en met het rekentoestel), het voorschrift van $f \circ f$, dekpunten bepalen en tellen (meerkeuze), aflezen uit een spinnenwebdiagram (twee figuren), aantrekkend of afstotend en trap of spinnenweb (meerkeuze), het criterium met de afgeleide, een parameter bepalen, het aantrekkingsgebied, de periode van een startwaarde, periodiek of uiteindelijk periodiek, is dit een 2-cyclus (waar of niet waar), het product van de afgeleiden langs een cyclus (ook met $4(c + 1)$ en $4 + 2r - r^2$), de punten met periode 2, terugrekenen naar uiteindelijk periodieke startwaarden, de logistische afbeelding (dekpunt, gedrag op lange termijn, de 2-cyclus, $r$ terugzoeken), het bifurcatiediagram aflezen, chaos bij $r = 4$ met $x_n = \sin^2(2^n\theta)$ (exacte banen, de periode, het verdubbelen van een fout), de Koch-kromme, de sneeuwvlok van Koch (zijden, omtrek, oppervlakte en grenswaarde), de driehoek van Sierpiński, de Cantorverzameling (ook: ligt een breuk erin), de gelijkvormigheidsdimensie (ook uit een beschrijving en een figuur), na hoeveel stappen, de lengte van een kust, de transformaties $T_i$ en het chaosspel, kwadrateren in $\mathbb{C}$ (baan, modulus, argument), de baan van 0 onder $z^2 + c$, na hoeveel stappen ontsnapt ze, ligt $z_0$ in $K_c$ of $c$ in $M$ (meerkeuze, ook met een figuur van $M$), de schijf met periode 2, dekpunten en 2-cycli in $\mathbb{C}$, de hoofdcardioïde met $c = p - p^2$ en $c = \tfrac w2 - \tfrac{w^2}{4}$, de ontsnappingsstraal, waar of niet waar, zoek de fout, en denkopgaven. Contexten: een geneesmiddel dat zich opstapelt, een kop thee die afkoelt, vissen in een vijver, de lengte van een kust. Gemengd vraagt de begrippen en welk getal kleiner dan 1 moet zijn (meerkeuze), rekent een rij korte opgaven uit alle hoofdstukken, leest banen van de logistische afbeelding, en verbindt $x^2 - 0{,}3$ in $\mathbb{R}$ en in $\mathbb{C}$.
- **Nagerekend met een script** (scratchpad, niet in de repo), met exacte breuken, SymPy en mpmath (100 cijfers voor de chaotische banen). Daarna, apart en alleen uit de YAML: elk `nakijken` met de functies van `Opmaak/controleer-bank.py` (347), de getallen van `nakijken` in de antwoordtekst, de letter bij elke meerkeuze (71) en waar of niet waar (37), de 21 `fouten` die `nakijken` moet weigeren, en de drill-opgaven opnieuw uitgerekend uit de opgavetekst: banen, $f \circ f$, dekpunten en hun aantal, aantrekkend of afstotend, periodes, cycli en producten, de logistische afbeelding (ook het gedrag op lange termijn), Koch, Sierpiński, Cantor, dimensies, kusten, het chaosspel, en alles in $\mathbb{C}$ (ontsnappen, $K_c$, $M$, dekpunten en cycli); bij de banen met het rekentoestel ook dat afgeronde tussenresultaten nog goed zijn en dat een iteratie te veel of te weinig fout is. Samen 1352 controles, 0 fouten. `Opmaak/controleer-bank.py`: 0 fouten.
- **Overlap met het boek:** gecontroleerd met een script op voorschriften, startwaarden, $c$, $z_0$, $r$ en $(N, s)$ (hoofdstukken, `oefeningen/*.yaml` en de bundel van Numerieke methodes). Vervangen: de 2-cyclus $\{1, 3\}$ van $4 - x$ (een oefening van het boek), $x^2 + 1$ en $x^2 - 3$, $(N, s) = (4, 2)$, $r = 3{,}9$, $c = 0{,}5$ en $c = -1{,}1$, $z_0 = 1 + i$, $z_0 = 0{,}5 + 0{,}5i$ bij $c = -1$, $c = 2 - i$, de 2-cyclus $\{i, -1 - i\}$ (de baan van 0 bij $c = -i$ in het boek) en $c = 0{,}4 + 0{,}3i$ (een figuur van het boek). Wat overblijft, zijn de algemene vormen ($x^2 + c$, $r\,x(1 - x)$, $4x(1 - x)$, $c = 0$, $c = -1$) en getallen die in het boek in een andere opgave staan.
- **Onzeker:** de gegevens van de contexten zijn verzonnen. Online geeft de leerling een getal op drie decimalen (tolerantie 0,001) of exact; een kust en een aantal vissen op een eenheid (tolerantie 1), een procent op 0,1. Aflezen uit een figuur heeft tolerantie 0,1 (spinnenweb) of 0,05 (bifurcatiediagram). Een complex getal geeft de leerling als reëel en imaginair deel, in die volgorde; bij een 2-cyclus in $\mathbb{C}$ eerst het punt met het grootste reëel deel.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de uitleg bij *Waar of niet waar*, *Zoek de fout* en de denkopgaven: die tekst is niet machinaal gecontroleerd.
- **Volgorde online:** waar de opgave een volgorde vraagt (dekpunt en $f'(p)$, het reëel en het imaginair deel, eerst $x$ en dan $y$), krijgt een leerling die de getallen omwisselt online *fout*. Na te gaan bij de proef online of de feedback dan duidelijk genoeg is.
- **De verdeling over de niveaus:** 51 % is niveau 1 en 7 % niveau 3; hoofdstuk 2 heeft wat minder niveau 1 (43 %) dan de andere.
