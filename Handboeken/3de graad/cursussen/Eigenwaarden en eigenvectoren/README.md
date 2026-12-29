# Eigenwaarden en eigenvectoren: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Eigenwaarden en eigenvectoren, voor pakket 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md).

| Hoofdstuk | Bestand |
|---|---|
| Eigenwaarden en eigenvectoren | `hoofdstukken/01-eigenwaarden-en-eigenvectoren.tex` |
| Evenwicht en groei | `hoofdstukken/02-evenwicht-en-groei.tex` |
| Diagonaliseren | `hoofdstukken/03-diagonaliseren.tex` |

De afstemming op het leerplan staat in de README van het pakket: [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Eigenwaarden en eigenvectoren/README.md>).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (97 van de 124). 78 van de 333 deelvragen met een antwoord hebben `nakijken`: een getal (een determinant, een eigenwaarde, een parameter, een kans of een groeifactor, afgerond met een tolerantie), een rij getallen (de eigenwaarden met `volgorde: vrij`, een evenwicht in aandelen, een vector $A^nX_0$, termen van een recursie), een uitdrukking in $n$ of waar of niet waar. 46 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 32 met de hand (nagerekend met NumPy). Zonder `nakijken` blijven de eigenvectoren en eigenruimten (alleen op een factor na bepaald), de matrices ($P$ en $D$, $A^n$, een inverse), de complexe eigenwaarden, antwoorden met twee soorten delen (zoals een veelterm en de eigenwaarden, of ja en een eigenwaarde), ja of nee en diagonaliseerbaar of niet (een `keuze` zou het boek veranderen), de antwoorden in woorden en de bewijzen. Het boek verandert er niet door.

## Oefenbundel

Eerste versie (21 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en 481 van de 506 deelvragen hebben `nakijken`. Open blijven de bewijzen en de uitleg. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-eigenwaarden-en-eigenvectoren.yaml` | 162 | 75/70/17 | 16 |
| `02-evenwicht-en-groei.yaml` | 149 | 63/69/17 | 9 |
| `03-diagonaliseren.yaml` | 150 | 61/72/17 | 12 |
| `gemengd.yaml` | 45 | 20/21/4 | 10 |
| **Totaal** | **506** | **219/232/55** | |

- **Soorten:** eigenvector of niet (ook van orde 3), eigenwaarden van afbeeldingen zonder rekenen en de eigenruimte als rechte (meerkeuze), parameters in de matrix of de vector, eigenwaarden en eigenvectoren berekenen (door elkaar), orde 3 met een rij of kolom met nullen en met Horner, complexe eigenwaarden, het aantal reële eigenwaarden uit de discriminant (meerkeuze), spoor en determinant, driehoeksmatrices, de inverse, evenwichten in aandelen en in aantallen (ook van orde 3), $R_0$ en de stabiele populatie van een lesliematrix, machten op een eigenvector, $X_0$ als combinatie van eigenvectoren, de dominante eigenwaarde (meerkeuze), groeifactor en stabiele leeftijdsverdeling (ook met ICT), machten van een diagonaalmatrix, diagonaliseren en $PDP^{-1}$ (ook controleren met $AP = PD$), diagonaliseerbaar of niet, algebraïsche en meetkundige multipliciteit, diagonaliseren over $\mathbb C$, machten en een element van $A^n$, $\lim M^n$, recursies en de formule van Binet, contexten (een effect in een computerspel, deelfietsen, pendelaars, hagedissen, een fitnessclub, tegels in een strook, radiozenders), klassieke fouten, waar of niet waar en denkopgaven. Gemengd laat de eigenwaarden snel herkennen, vraagt inverteerbaar en diagonaliseerbaar samen (meerkeuze), en mengt evenwicht, lesliematrices en recursies met diagonaliseren.
- **Extra oefeningen (29 dec 2026):** 15 per hoofdstuk (45 in totaal, 185 deelvragen), voor de oefeningendatabank; de cijfers hierboven tellen ze mee. Overal figuren om af te lezen, meer meerkeuze, een foute stap die je zoekt en `fouten` met een uitleg (33). In hoofdstuk 1: een matrix opstellen bij gegeven eigenvectoren, de eigenwaarden van $3A$, $A - 4I$ en $A^2$, eigenruimten als rechte of vlak, complexe eigenvectoren. In hoofdstuk 2: hoe snel het evenwicht nadert, een getal zoeken bij een gegeven evenwicht, een start zonder component langs de dominante eigenvector, wegvangen, een lesliematrix zonder dominante eigenwaarde, altijd/soms/nooit. In hoofdstuk 3: spiegeling en projectie met $PDP^{-1}$, van $A^n$ terug naar $A$, diagonaliseerbaar met onvolledige gegevens, een overgangsmatrix per half uur, machten bij een dubbele eigenwaarde. Nieuwe contexten: stereogeluid, een ring tussen veren, liften, egels, een koffiebar met eigen bekers, schapen op drie weiden, waterplanten, steenbokken, een rivierkreeft, een plant die in haar derde jaar bloeit, leenlaptops, codes (alle gegevens verzonnen). *Nagerekend* en *Overlap* hieronder gaan over de eerste versie; de extra oefeningen zijn apart nagerekend en vergeleken.
- **Lengte:** met de extra oefeningen heeft elk hoofdstuk meer deelvragen (149 tot 162) dan de richtlijn van 60 tot 100.
- **Nagerekend met een script** (scratchpad, niet in de repo): elke eigenwaarde, eigenvector, eigenruimte, diagonalisatie, macht, limiet, evenwicht, $R_0$, groeifactor en term van een recursie met SymPy (exacte breuken), elk oordeel diagonaliseerbaar, inverteerbaar en waar of niet waar met een eigen controle, de juiste letter bij elke meerkeuze, alle getallen in `nakijken` tegen de getallen in de antwoordtekst, en elk `nakijken` tegen het antwoord met de functies van `Opmaak/controleer-bank.py` (1213 controles). Bij het vervangen van matrices (zie hieronder) kwam nog een foute tussenstap in een antwoordtekst boven ($\det(A - I)$ bij *Is 1 een eigenwaarde?*); verbeterd.
- **Overlap met het boek:** gecontroleerd met een script op matrices, recursies en formules (hoofdstukken en `oefeningen/*.yaml`). Vervangen: een dertigtal matrices die al in het boek stonden (onder meer de matrix van het voorbeeld in H1, twee overgangsmatrices en twee lesliematrices uit `h2`, de matrix van de recursie uit `h3` en een paar matrices voor diagonaliseren en machten). Wat overblijft, zijn de wisselmatrix met de rijen $(0, 1)$ en $(1, 0)$ (de enige $2 \times 2$-overgangsmatrix met de eigenwaarde $-1$), eenvoudige matrices van eigenvectoren als $P$, $-I$ en $\operatorname{diag}(1, 0)$, enkele kolomvectoren, en dezelfde karakteristieke vergelijking (eigenwaarden 2 en 5) bij een andere matrix.
- **Onzeker:** de gegevens van de contexten zijn verzonnen.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd.
- **De verdeling over de niveaus:** 11 % is niveau 3 (6 % in de eerste versie).
- **Pagina's met veel wit** zijn alleen het einde van een hoofdstuk (in de gesorteerde versie het laatste blad van H2, met twee opgaven).
