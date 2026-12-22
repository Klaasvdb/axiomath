# Predicatenlogica: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Predicatenlogica, voor pakket 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md).

| Hoofdstuk | Bestand |
|---|---|
| De taal van de predicatenlogica | `hoofdstukken/01-de-taal.tex` |
| Interpretaties | `hoofdstukken/02-interpretaties.tex` |
| Logisch ware uitspraken | `hoofdstukken/03-logisch-waar.tex` |

De afstemming op het leerplan, de inhoud en de eigen macro's staan in de README van het pakket: [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Discrete wiskunde/Predicatenlogica/README.md>).

## Oefenbundel

Eerste versie (22 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en alle 318 deelvragen hebben `nakijken` (126 meerkeuze, 144 waar of niet waar, 43 getallen en 5 verzamelingen). Waar de opgave ook een uitleg, een model of een formule vraagt, kijkt online alleen het oordeel na. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-de-taal.yaml` | 92 | 47/37/8 | 10 |
| `02-interpretaties.yaml` | 91 | 47/36/8 | 9 |
| `03-logisch-waar.yaml` | 90 | 44/38/8 | 9 |
| `gemengd.yaml` | 45 | 16/25/4 | 5 |
| **Totaal** | **318** | **154/136/28** | |

- **Soorten:** argumenten van een predicaat tellen, term, formule of geen van beide (meerkeuze), de laatste stap in de opbouw en het aantal knopen van de boom, een zin in formules (meerkeuze met een gedeelde lijst: alle, sommige, geen, alleen; meer kwantoren; constanten; tellen met het gelijkheidsteken), een vertaling beoordelen, vrije variabelen aanduiden en vrije plaatsen tellen, een formule voorlezen (familie), de kleinste, de opvolger en *ertussen* in $\mathbb{N}$, waar in een pijlenfiguur (vier figuren, ook: voor welke waarden van $x$), waar in een tabel (talen, hotels: voor hoeveel elementen), $\mathbb{N}$ of $\mathbb{Z}$ (meerkeuze), vrije variabelen invullen in $\mathbb{Z}$, één zin in zeven interpretaties, gebieden in het vlak (ook met een figuur), welke figuur is een model (meerkeuze), vervulbaar of niet, het kleinste model, een stamboom, twee interpretaties modulo 5 en 6, minstens of hoogstens hoeveel pijlen, logisch waar of niet, ingevulde tautologieën, logisch gelijkwaardig, geldige redeneringen in een context, de ontkenning kiezen (formule en zin), een ontkenning beoordelen, alleen $\forall$, kwantoren verwisselen (in een figuur en logisch), kwantoren verdelen over $\en$ en $\of$ (formules en zinnen), het tegenvoorbeeld kiezen, een deel zonder de variabele, alle kwantoren vooraan, en denkopgaven. Contexten: een festival, een menukaart, een kerstfeestje, een tennisclub, een busnet, de fiets en de step van een klas, een reiswebsite, een stamboom, een bibliotheek, een sociaal netwerk. Gemengd vraagt de begrippen (waar of vals), een rij korte opgaven, de bibliotheek, logisch waar, vervulbaar of niet vervulbaar, een sociaal netwerk, *waar hier en logisch waar* in één figuur, en denkopgaven.
- **Nagerekend met een script** (scratchpad, niet in de repo): een eigen model checker leest de formules uit de LaTeX, rekent ze uit in de interpretaties van de opgaven (pijlenfiguren, tabellen, eindige universums, $\mathbb{N}$ en $\mathbb{Z}$ op een venster) en zoekt over alle interpretaties met hoogstens drie (soms vier of vijf) elementen: logisch waar, vervulbaar, gelijkwaardig, gevolg, het kleinste model, en dat bij elke meerkeuze precies één optie klopt. Dat zijn 300 controles, en 25 modellen en tegenvoorbeelden uit de antwoorden. Een bewering dat iets logisch waar of gelijkwaardig is, staat er pas met een argument in het antwoord: de zoektocht in kleine universums alleen bewijst dat niet. Daarna, apart en alleen uit de YAML: elk `nakijken` met de functies van `Opmaak/controleer-bank.py` (318), de letter bij elke meerkeuze (126), waar of niet waar tegen het eerste woord van het antwoord (144), de getallen van `nakijken` in de antwoordtekst (48), en de 12 `fouten` die `nakijken` moet weigeren. De 13 opgaven over $\mathbb{R}$, $\mathbb{Q}$ en de priemgetallen (gebieden, de parabool, drie interpretaties) zijn met de hand beredeneerd en op een raster of venster nagerekend. `Opmaak/controleer-bank.py`: 0 fouten.
- **Overlap met het boek:** gecontroleerd met een script op formules en op reeksen van zeven woorden (hoofdstukken, `oefeningen/*.yaml`, en de cursussen Logica en bewijzen en Logica van de 2de graad). Vervangen: het kleinste model van $\forall x\, \exists y\, (x \neq y \wedge R(x, y)) \wedge \exists x\, \forall y\, \neg R(y, x)$, $\forall x\, (x \neq 0 \Rightarrow \exists y\, (x \cdot y = 1))$, $\forall x\, P(x) \Rightarrow P(c)$, $\exists x\, \forall y\, R(x, y) \wedge \forall x\, \neg R(x, x)$, $\exists x\, \exists y\, (x \neq y)$, $\forall x\, (P(x) \vee \neg P(x))$, de ontkenning van $\forall x\, \exists y\, (R(x, y) \wedge P(y))$, het tegenvoorbeeld bij $\forall x\, \exists y\, R(x, y) \Rightarrow \exists y\, \forall x\, R(x, y)$, $P(x) \wedge \forall x\, Q(x)$, $\forall x\, \exists y\, R(x, y)$ met alleen $\forall$, de redenering die alleen een oneindig tegenvoorbeeld heeft (een opdracht van het boek) en de zwanen (Logica en bewijzen). Wat overblijft, zijn bouwstenen ($\forall x\, \exists y\, R(x, y)$, symmetrie, transitiviteit, $\forall x\, (P(x) \Rightarrow Q(x))$) en de vaste vraagzinnen.
- **Onzeker:** bij *waar of vals* met een uitleg (Waar of niet waar, Begrippen, de ontkenning beoordelen) keurt online alleen het oordeel. Bij een meerkeuze over zinnen kan een leerling een andere lezing van de Nederlandse zin verdedigen; de afleiders zijn zo gekozen dat er in elke interpretatie maar één gelijkwaardig is, maar de zin zelf is niet machinaal gelezen.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de vertalingen van zinnen (de lezing van *alleen*, *iemand anders* en *hoogstens één overstap*), de uitleg bij *Waar of niet waar* en *Begrippen*, en de denkopgaven: die tekst is niet machinaal gecontroleerd.
- **De verdeling over de niveaus:** 48 % is niveau 1 en 9 % niveau 3; Gemengd heeft minder niveau 1 (36 %).
- **Witruimte in de bundel:** een oefening breekt nooit over twee pagina's, en een meerkeuze met formules zet elke optie op een eigen regel. Daardoor blijft onderaan sommige pagina's ruimte over (vooral in hoofdstuk 1 en 3).
