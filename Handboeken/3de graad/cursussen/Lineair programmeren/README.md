# Lineair programmeren: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`), de afbeeldingen en `notatie.tex` van de cursus Lineair programmeren, voor pakket 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md).

| Hoofdstuk | Bestand |
|---|---|
| Stelsels van ongelijkheden | `hoofdstukken/01-stelsels-van-ongelijkheden.tex` |
| Grafisch optimaliseren | `hoofdstukken/02-grafisch-optimaliseren.tex` |
| Gevoeligheid en grotere problemen | `hoofdstukken/03-gevoeligheid-en-ict.tex` |

De afstemming op het leerplan, de inhoud en de eigen macro's staan in de README van het pakket: [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Lineair programmeren/README.md>).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (111 van de 124). 112 van de 322 deelvragen met een antwoord hebben `nakijken`: een getal (het optimum, een aantal, een speling, een schaduwprijs, een bedrag met `eenheid: euro`), een rij getallen (het optimale punt als $(x, y)$, het beste plan in de volgorde van de opgave, de waarden van $Z$ in de hoekpunten), een doelfunctie als uitdrukking, of waar of niet waar. 43 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 69 met de hand (nagerekend met exacte breuken, door alle hoekpunten te testen, en het transport met zes onbekenden door alle plannen te proberen). Vraagt een deelvraag het beste plan en de winst, dan kijkt `nakijken` het plan na. Zonder `nakijken` blijven de oplossingsgebieden en de lijsten van hoekpunten, de stelsels en modellen, een interval (optimaliteitsbereik, geldigheidsbereik, een parameter), welk hoekpunt optimaal is (in woorden of met een letter), een transportplan in woorden, ja of nee, de antwoorden in woorden en de bewijzen. Het boek verandert er niet door.

## Oefenbundel

Eerste versie (21 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en 299 van de 311 deelvragen hebben `nakijken`. Open blijven het model opstellen, de bewijzen en de uitleg. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-stelsels-van-ongelijkheden.yaml` | 92 | 48/33/11 | 13 |
| `02-grafisch-optimaliseren.yaml` | 92 | 40/44/8 | 11 |
| `03-gevoeligheid-en-ict.yaml` | 77 | 35/36/6 | 10 |
| `gemengd.yaml` | 50 | 23/21/6 | 6 |
| **Totaal** | **311** | **146/134/31** | |

- **Soorten:** een punt in een halfvlak, welke kant van de grensrechte (meerkeuze), snijpunten met de assen, een halfvlak en een veelhoek aflezen uit een figuur (meerkeuze), snijpunten en hoekpunten berekenen (ook waar of niet waar: is het punt een hoekpunt?), begrensd, onbegrensd of leeg (meerkeuze), convex of niet, het stelsel bij een figuur (ook onbegrensd), voorwaarden in woorden (*zoveel keer als*, percentages, meer dan) en in de vorm $ax + by \leqslant c$, parameters (een punt in een halfvlak, het aantal hoekpunten, de oppervlakte), de waarde van de doelfunctie, de richtingscoëfficiënt van de niveaulijnen en de richting waarin $Z$ stijgt (meerkeuze), $Z$ langs een vector en op een lijnstuk, de hoekpuntmethode (maximum en minimum) en de niveaulijnmethode, de doelfunctie uit een tekst (`uitdr`), geen optimum, een minimum of een maximum op een onbegrensd gebied (meerkeuze), meer dan één optimum en de parameter waarvoor een zijde optimaal is, gehele oplossingen (afronden of niet), bindend en speling, de stelling van de buurhoekpunten, het optimaliteitsbereik (met de buren en met richtingscoëfficiënten, ook van een verhouding $\frac cd$), wat er verandert binnen het optimaliteitsbereik (meerkeuze), schaduwprijzen en geldigheidsbereik (ook bij een minimum en voor verschillende rechterleden), een gevoeligheidsrapport lezen, een nieuw product beoordelen met schaduwprijzen, drie onbekenden (hoekpunten van een veelvlak, een oplossing controleren), een rekenblad met `SOMPRODUCT` en de oplosser (meerkeuze), contexten (een jeugdbeweging op een kerstmarkt, een bloemist, krachtvoer, glas naar recyclage, een chocolatier, een brouwerij, een schrijnwerker, een zwembad, ontbijtmanden, een meubelmaker, een bakkerij), klassieke fouten, waar of niet waar en een bewijs. Gemengd vraagt de begrippen (meerkeuze) en loopt van stelsel tot schaduwprijs in één opgave.
- **Nagerekend met een script** (scratchpad, niet in de repo), met exacte breuken: elke hoekpunt door alle snijpunten te testen en, onafhankelijk, door een veelhoek af te knippen (ook om onbegrensde gebieden te herkennen), elk optimum op beide manieren, gehele optima door alle roosterpunten te doorlopen, optimaliteitsbereiken door de coëfficiënt te laten lopen, schaduwprijzen en geldigheidsbereiken met de helling links en rechts van het rechterlid, de hoekpunten in drie onbekenden, de oppervlakten bij de parameters, en de figuren tegen hun stelsel. Daarna, apart van de antwoordtekst: elk `nakijken` tegen het antwoord met de functies van `Opmaak/controleer-bank.py` (299), de getallen van `nakijken` in de antwoordtekst (252), de letter bij elke meerkeuze (52), waar of niet waar (64), de `uitdr` (5), en 15 optima opnieuw uit de opgavetekst. `Opmaak/controleer-bank.py`: 0 fouten.
- **Overlap met het boek:** gecontroleerd met een script op grensrechten, doelfuncties en hoekpunten (hoofdstukken en `oefeningen/*.yaml`). Vervangen: de vijfhoek van de hoekpuntmethode en de parameteropgave (vier hoekpunten gelijk aan `h2-o2`), het gebied van de figuur in Gemengd (dat van `h1-o5`), een stelsel met $2x + y$ en $x + 3y$ (de konijnenbrokken van `h1-o16` en `h3-schaduw`) en een stelsel met $x + 2y$ en $3x + 2y$ (brood en kaas van `h2-min`). Wat overblijft, zijn enkele losse grensrechten als $x + y = 4$ en $y = 2x$, $Z = 2x + 3y$ op een ander gebied, en het transportprobleem als soort (eigen gegevens).
- **Onzeker:** de gegevens van de contexten zijn verzonnen. Online geeft de leerling bij een interval de ondergrens en de bovengrens, bij een punt $x$ en $y$, en bij twee optimale hoekpunten eerst dat met de grootste $x$; de opgave zegt dat telkens. Niet-afbrekende breuken (zoals $\frac{10}{3}$) staan in `nakijken` afgerond op vier cijfers, met tolerantie 0,001.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de uitleg bij *Waar of niet waar*, *Zoek de fout* en het bewijs: die tekst is niet machinaal gecontroleerd.
- **De verdeling over de niveaus:** 10 % is niveau 3.
- **Pagina's met veel wit** zijn alleen het einde van een hoofdstuk (in de gesorteerde versie het laatste blad van Gemengd, met één opgave).
