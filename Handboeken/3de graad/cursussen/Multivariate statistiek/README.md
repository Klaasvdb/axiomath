# Multivariate statistiek: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Multivariate statistiek, voor pakket 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md).

| Hoofdstuk | Bestand |
|---|---|
| Covariantie en correlatie | `hoofdstukken/01-covariantie-en-correlatie.tex` |
| De covariantiematrix | `hoofdstukken/02-de-covariantiematrix.tex` |
| Afstand en hoofdassen | `hoofdstukken/03-afstand-en-hoofdassen.tex` |

De afstemming op het leerplan, de inhoud en de eigen macro's staan in de README van het pakket: [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Data en onzekerheid/Multivariate statistiek/README.md>).

## Oefenbundel

Eerste versie (21 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en 318 van de 336 deelvragen hebben `nakijken`. Open blijven de bewijzen, de uitleg en twee vragen om zelf een voorbeeld te geven. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-covariantie-en-correlatie.yaml` | 93 | 48/37/8 | 14 |
| `02-de-covariantiematrix.yaml` | 94 | 50/38/6 | 15 |
| `03-afstand-en-hoofdassen.yaml` | 100 | 50/43/7 | 17 |
| `gemengd.yaml` | 49 | 27/16/6 | 7 |
| **Totaal** | **336** | **175/134/27** | |

- **Soorten:** de covariantie met de afwijkingen en met de rekenformule (ook $\sum x_iy_i$ terug uit de covariantie), het teken van de covariantie (meerkeuze), andere eenheden en een lineaire transformatie ($s_{uv} = ac\,s_{xy}$, $r_{uv} = \pm r_{xy}$), de correlatiecoëfficiënt uit punten of uit $s_{xy}$, $s_x$ en $s_y$, aflezen uit een spreidingsdiagram, Cauchy-Schwarz met getallen, $r$ als cosinus van een hoek, $r^2$ als verklaarde variantie, perfecte correlatie (drie punten op een rechte), wat $r$ niet zegt (krommen, een beperkt bereik), de gegevensmatrix en de gemiddeldevector, de covariantiematrix van twee en drie variabelen, de correlatiematrix, een covariantiematrix aanvullen, de getransponeerde van een product, de variantie van een lineaire combinatie ($\vec a^T S\vec a$) en de covariantiematrix na $ASA^T$, andere eenheden in $S$, kan dit een covariantiematrix zijn, de ontaarde matrix, de Euclidische, de gestandaardiseerde en de afstand van Mahalanobis (diagonaal en met $S^{-1}$), eigenvector of niet, eigenwaarden met de karakteristieke vergelijking, een eigenvector bij een eigenwaarde, orthogonale matrices, $S = PDP^T$ terug uit eigenwaarden en eigenvector, spoor en determinant, de spreiding in een richting, de coördinaten langs de hoofdassen, het deel van de variantie langs de eerste hoofdas, de halve assen van een ellips, de afstand van Mahalanobis met de hoofdassen, een ellips aflezen uit een figuur, de uitvoer van `numpy.linalg.eigh` lezen, waar of niet waar, zoek de fout, en denkopgaven met een bewijs. Contexten: taxiritten, wachttijd aan de broodjesbar, fietstochten in een app, een toelatingsproef, appels, jonge boompjes en zonnebloemen, een triatlon voor scholen, een rapportcijfer, pinguïns in een opvangcentrum, broden van een bakkerij en een smartwatch. Gemengd vraagt de begrippen en formules (meerkeuze), het effect van andere eenheden op alle maten (meerkeuze), en rekent één kleine wolk door van de covariantiematrix tot de afstand van Mahalanobis.
- **Nagerekend met een script** (scratchpad, niet in de repo), met exacte breuken (`fractions`) en NumPy: elk gemiddelde, elke covariantie en covariantiematrix uit de punten, elke afstand uit $S^{-1}$, elke eigenwaarde en eigenvector met $S\vec v = \lambda\vec v$, elke $PDP^T$ en elk deel van de variantie. Daarna, apart van de antwoordtekst en alleen uit de YAML: elk `nakijken` tegen het antwoord met de functies van `Opmaak/controleer-bank.py` (318), de getallen van `nakijken` in de antwoordtekst, de letter bij elke meerkeuze (32) en waar of niet waar (61), 168 berekeningen in de antwoordtekst opnieuw uitgerekend (ook de afronding), 88 matrices uit de opgaven (symmetrisch, positief semidefiniet, de eigenwaarden en eigenvectoren in `nakijken`), de 48 `fouten` die `nakijken` moet weigeren, en voor elk getal het tegengestelde teken en de deling door $n$ in plaats van $n - 1$ (voor $n$ van 3 tot 10: 1192 varianten), die allemaal geweigerd worden. `Opmaak/controleer-bank.py`: 0 fouten.
- **Overlap met het boek:** gecontroleerd met een script op punten, matrices en tabelrijen (hoofdstukken en `oefeningen/*.yaml`). Vervangen: drie covariantiematrices die ook in het boek staan (die van `h2-t6`, en twee keer die van `h2-start-1`), een afstand met de hoofdassen die dezelfde rekening was als `h3-assen`, de parabool $y = x^2$ door $(-1, 1)$, $(0, 0)$, $(1, 1)$ van de tekst en `h1-o13`, een rij punten met drie punten van `h3-o11`, en een matrix $S - \lambda I$ die gelijk was aan die van een voorbeeld. Wat overblijft, zijn drie losse punten die toevallig ook in een andere wolk van het boek staan.
- **Onzeker:** de gegevens van de contexten zijn verzonnen. Online geeft de leerling een getal op twee decimalen (tolerantie 0,01), een correlatie of een eigenvector op drie decimalen (0,001), en een hoek of een procent op 0,1 als de opgave dat vraagt (tolerantie 0,1: dan telt ook een afronding één eenheid ernaast als goed). Een eigenvector vraagt de opgave altijd met een vaste schaal (eerste component 1, of genormeerd met een gekozen teken), omdat `nakijken` geen veelvoud aanvaardt.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de uitleg bij *Waar of niet waar*, *Zoek de fout* en de bewijzen: die tekst is niet machinaal gecontroleerd.
- **Eigenvectoren online:** de opgave legt telkens de schaal of het teken vast (eerste component 1, of positieve componenten); wie het tegengestelde of een veelvoud geeft, krijgt online *fout*. Na te gaan bij de proef online of de feedback dan duidelijk genoeg is.
- **De verdeling over de niveaus:** 8 % is niveau 3; hoofdstuk 3 heeft 100 deelvragen, iets meer dan de andere.
