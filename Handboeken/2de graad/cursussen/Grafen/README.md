# Grafen: bron

Bron van het keuzehandboek Discrete wiskunde/Grafen van de 2de graad, voor pakket 4 (B+S) en pakket 5 (B+S''), keuzedoelen K2-K3, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (2 dec 2026: ontwerpregels, figuren, oefeningen nagerekend), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Een graaf als model | `hoofdstukken/01-graaf-als-model.tex` | 4-5 |
| 2. Problemen oplossen met grafen | `hoofdstukken/02-problemen-oplossen.tex` | 4-5 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`: `\knopen`, `\bogen`, `\pijlen`, `\gbogen`, `\gpijlen` en `\knoopgraad` om grafen te tekenen in TikZ (met de stijlen `knoop`, `punt`, `boog`, `pijl`, `gewicht`, `accentboog`), `\gr{A}` voor de graad, en `\naast`, `\figuren`, `metgrafiek`, `stappenvrij` uit Integralen.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 85 oefeningen in `oefeningen/*.yaml` (ook de bewijzen van pakket 5) hebben `tags`, uit een kleine eigen lijst (toen had de 2de graad nog geen oefenbundel; de oefenbundel gebruikt dezelfde labels): `graad`, `handdrukstelling`, `volledige graaf`, `gerichte graaf`, `gewogen graaf`, `schema`, `eulercircuit`, `eulerspoor`, `dijkstra`, `kortste pad`, met `model opstellen`, `context`, `bewijs` en `voorkennis` zoals in de 3de graad; 77 hebben `sectie` (zonder: de start, twee opdrachten over meerdere secties, de juist-of-fout-vragen en het examenrooster met kleuren). 94 van de 232 deelvragen met een antwoord hebben `nakijken`: 47 aantallen voorgesteld door een script uit het antwoord van het boek en nagelezen (4 geschrapt: een controle van de handdrukstelling of van de som van de graden), 47 met de hand (39 keer ja/nee, juist/fout of goed/fout als `waar`, 8 lengtes van routes en aantallen). Zonder `nakijken` blijven de tekeningen, de routes, de lijsten van graden, de keuze tussen wandeling, spoor, pad, circuit en cykel of tussen eulercircuit en eulerspoor (een `keuze` zou het boek veranderen), antwoorden met een route én een lengte, en de bewijzen. Het boek verandert er niet door.

## Inhoud

1. **Een graaf als model.** Probleem: kan in een klas van 25 leerlingen iedereen met precies drie klasgenoten bevriend zijn? Knopen, bogen en buren; een situatie modelleren; dezelfde graaf in een andere tekening; meervoudige bogen en lussen (eerst het voorbeeld met de bospaden, dan de definitie); de graad; de handdrukstelling (met bewijs); het aantal knopen met een oneven graad is even (met bewijs); de volledige graaf en zijn aantal bogen (eerst geteld voor 2 tot 5 ploegen); terug naar het probleem; gerichte grafen met ingraad en uitgraad; schema's (een volgorde van taken); gewogen grafen en de lengte van een route.
2. **Problemen oplossen met grafen.** Probleem: de bruggen van Königsberg. Wandeling, spoor, circuit, pad en cykel; samenhangend (met een werkwijze); eulerspoor, eulercircuit en eulergraaf met de stellingen van Euler (bewijs van de nodige voorwaarde, en het eulerspoor via een extra boog); een eulercircuit vinden door circuits in te lassen; het kortste pad met het algoritme van Dijkstra.

## Leerplan

Getoetst aan de geldende KOV-leerplannen (november 2026): II-WisS-d (pakket 4, versie oktober 2024) en II-WisS''-d (pakket 5, versie oktober 2024), met voor pakket 5 ook het servicedocument voor 5 uur wiskunde. Het onderwerp is in beide leerplannen het keuzedeel *Grafen* (rubriek 4.5.3) met de keuzedoelen K2 (een graaf interpreteren als model van een concrete situatie) en K3 (grafen gebruiken om problemen op te lossen). Doelen en wenken zijn in de twee leerplannen woordelijk gelijk; beide leerplannen zeggen ook zelf dat de keuzedelen over de cirkel (K1) en over grafen (K2-K3) in beide staan. Pakket 1-3 (II-Wis-d, II-Wis'-d, II-WisS'-d) hebben geen grafen. Het servicedocument 5u noemt het keuzedeel Grafen als een mogelijke keuze naast de leerlijn van het "Wiskundeplan", en voegt er niets aan toe.

Een keuzedoel is niet verplicht: de school kiest of ze het keuzedeel geeft (KOV: in pakket 4 en 5 naast De cirkel, zie `Handboeken/koepels.yaml`). Bij GO! zijn grafen een van de zeven doelen van het optiepakket Gevorderde wiskunde (zie `Ontwerp/koepels.md`); daarvoor dient de versie van pakket 5. De doeltekst van GO! is hier niet nagekeken.

| Pakket | Leerplan (versie) | H1 | H2 |
|---|---|---|---|
| 4 | II-WisS-d (oktober 2024) | LPD K2, K3 (graden); bewijzen: LPD 4 met het extra | LPD K2 (wandeling, pad, samenhangend), K3 (Euler, Dijkstra); bewijzen: LPD 4 met het extra |
| 5 | II-WisS''-d (oktober 2024) en het servicedocument 5u | idem; bewijzen: LPD B1 | idem; bewijzen: LPD B1 |

**Wat de wenken vragen, en waar het staat.** Bij K2: grafen als model van sociale netwerken, transportnetwerken, stambomen, boom- en wegendiagrammen (H1: het sociale netwerk in het probleem, het busnet in opdracht `h1-o2`, de stamboom in opdracht `h1-o24`; boom- en wegendiagrammen staan in Telproblemen); de betekenis van knopen, bogen, buren, graad en samenhangend laten uitleggen (H1 en H2 sectie 1); wandeling en pad duiden via transportnetwerken (H2, voorbeeld met een busnet); de graaf bij een situatie laten opstellen (H1 sectie 1 en veel opdrachten). Bij K3: de woorden spoor, circuit, pad en cykel (H2 sectie 1), en een beperkt aantal probleemtypes uit een lijst van zeven. Gekozen zijn er drie: problemen over (het aantal) buren en het even aantal oneven graden (H1), de wandelingen over elke boog met Königsberg (eulerspoor, eulercircuit, eulergraaf; H2 sectie 2) en het kortste pad met Dijkstra (H2 sectie 3). Kleuren staat alleen als opdracht van niveau 3 (`h2-o19`); opspannende bomen (Kruskal, Prim), hamiltonpaden en bomen of tweedelingsgrafen staan er niet in.

**Aansluiting met de 3de graad.** Matrices van de 3de graad (hoofdstuk 4, matrixmodellen; KOV III-WisS'-d noemt de matrixvoorstelling van een graaf) gebruikt grafen, gerichte grafen en *wegen van lengte $n$* zonder dit keuzedeel te veronderstellen. De gerichte grafen van H1 sluiten daarop aan.

## Verschillen per pakket

LPD K2-K3 zijn in pakket 4 en 5 dezelfde. De verschillen volgen uit de bewijzen: in pakket 5 vraagt LPD B1 bewijzen, en de wenk noemt eigenschappen van grafen als voorbeeld; in pakket 4 is het reconstrueren van zulke bewijzen een extra bij LPD 4. Ze staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 4 | 5 | Reden |
|---|---|---|---|
| Bewijs dat even graden volstaan voor een eulercircuit (circuits inlassen); in pakket 4 alleen gezegd, met de werkwijze als uitleg | | x | LPD B1 (pakket 5) |
| Opdracht `h1-o22`: in een enkelvoudige graaf hebben twee knopen dezelfde graad (bewijs) | | x | LPD B1 |
| Opdracht `h1-o23`: met lussen volstaat een even aantal oneven graden (bewijs) | | x | LPD B1 |
| Opdracht `h2-o22`: een graaf met $2k$ oneven knopen teken je in $k$ halen (bewijs) | | x | LPD B1 |
| Opdracht `h2-o23`: waarom het algoritme van Dijkstra werkt (bewijs) | | x | LPD B1 |

## Aantallen

| | Start | korte oefeningen | opdrachten (deelvragen) | testvragen |
|---|---|---|---|---|
| Hoofdstuk 1, pakket 4 | 2 | 10 | 22 (76) | 8 |
| Hoofdstuk 1, pakket 5 | 2 | 10 | 24 (78) | 8 |
| Hoofdstuk 2, pakket 4 | 2 | 8 | 22 (62) | 7 |
| Hoofdstuk 2, pakket 5 | 2 | 8 | 24 (64) | 7 |

## Wat het leerplan besliste

- **Afbakening.** K2-K3 in pakket 4 en 5, met dezelfde tekst; de afbakening uit "Inhoud per handboek" in de README van de 2de graad klopt. Het leerplan laat de keuze van de probleemtypes vrij ("je beperkt best het aantal types"); de drie gekozen types staan alle drie in de lijst van de wenk.
- **Keuze in hoofdstuk 2.** Dijkstra staat letterlijk in de lijst; Euler met Königsberg ook. Kleuren is een van de andere mogelijkheden en mag als uitdaging blijven; een derde sectie is niet nodig.
- **Woorden.** De wenk bij K3 geeft de woorden: bij *sporen* en *circuits* wordt elke boog hoogstens één keer doorlopen, bij *paden* en *cykels* elke knoop. Wat hier eerst een *pad* heette (geen boog twee keer), heet nu een *spoor*, een *kring* heet een *circuit*, en *eulerpad* en *eulerkring* werden *eulerspoor* en *eulercircuit*; *eulergraaf* is nieuw. *Pad* en *cykel* zijn toegevoegd (definitie, voorbeeld met zes gevallen, korte oefening, opdracht en testvraag met alle soorten). Het *kortste pad* blijft een pad in de zin van het leerplan: met positieve gewichten komt in een kortste route geen knoop twee keer voor (dat staat nu in de tekst). De opdracht met het park zegt nu *wandelpad*, om verwarring met het woord pad te vermijden. De labels en `id`'s bleven ongewijzigd (`h2-kring`, `h2-pad`, `vb:h2-kring`, `vb:h2-pad`).
- **Bewijzen.** In pakket 5 vraagt LPD B1 bewijzen, met eigenschappen van grafen als voorbeeld: de extra bewijzen en bewijsopdrachten horen daar. In pakket 4 noemt het extra bij LPD 4 het reconstrueren van bewijzen van eigenschappen van grafen: de korte bewijzen (handdrukstelling, oneven graden, volledige graaf, in- en uitgraden, nodige voorwaarde van Euler) mogen er blijven; ze zijn niet te veel.
- **Contexten.** De wenk bij K2 noemt stambomen: opdracht `h1-o24` (niveau 1, pakket 4 en 5) maakt van een stamboom een graaf en vraagt naar de betekenis van graad, ingraad en uitgraad.
- **LPD per hoofdstuk.** De `\lkr`-kaders zeiden "K2-K3, na te kijken"; ze noemen nu per hoofdstuk wat uit K2 en wat uit K3 komt, de rubriek (4.5.3) en het doel van de bewijzen (LPD 4 in pakket 4, LPD B1 in pakket 5).

## Tweede versie (2 dec 2026)

- **Ontwerpregels.** H1: *Meervoudige bogen en lussen* had geen voorbeeld en geen korte oefening; nu begint het met een voorbeeld (de bospaden: twee paden tussen dezelfde plaatsen en een pad rond de vijver), daarna de definitie, en korte oefening `h1-lus` (enkelvoudig of niet). *Iedereen met iedereen* telt eerst de wedstrijden bij 2, 3, 4 en 5 ploegen (vier figuren) vóór het kader, zoals de 2de graad vraagt (eerst gevallen, dan de regel). *Terug naar het probleem* staat nu aan het einde van sectie 1.2, na de volledige graaf, en noemt de groepjes van vier volledige grafen. Het bewijs dat het aantal oneven graden even is, heeft de som op een eigen regel. H2: *Samenhangend* kreeg een werkwijze (ook: bij $k$ stukken volstaan $k - 1$ bogen, wat de korte oefening en de test vragen); de uitleg waarom een eulerspoor niet in $B$ kan beginnen, steunt nu op de stelling; de alinea na Königsberg verwijst naar opdracht `h2-o9`. Opdrachten herschikt zodat geen twee opgaven met dezelfde vraag naast elkaar staan (H1: drie keer de handdrukstelling na elkaar, `h1-o9` tot `h1-o11`; H2: Dijkstra in `h2-o10`/`h2-o11` en `h2-o13`/`h2-o14`); de niveaus blijven oplopend, de id's zijn ongewijzigd.
- **Nagerekend:** 283 controles met een Python-script met networkx (alle grafen uit de hoofdstukken en de oefeningenbank: graden, aantallen bogen, de soort van elke rij knopen, samenhang, eulersporen en eulercircuits met hun begin en einde, de gegeven sporen en circuits, kortste paden met Dijkstra en met brute force over alle paden, de volgordes bij schema's en hun aantal, het kritieke pad, de cijfers van de digitale klok, de deuren van het museum, de dominostenen, de kleuring, bestaan van graden met en zonder meervoudige bogen, de bewijsopdrachten `h1-o22` en `h1-o23` met brute force voor kleine grafen). Geen rekenfout gevonden.
- **Figuren:** de figuur bij korte oefening `h2-kring` (het achtvlak) was dubbelzinnig: $F$ en $E$ lagen bijna op de bogen $CA$ en $CB$, zodat je niet zag welke bogen er waren. Nu een grote buitendriehoek met een kleine omgekeerde binnendriehoek. Kolommen van de uitleg naast figuren breder (minder afgebroken regels).
- **Pagina's:** alle pagina's van beide handboeken bekeken. Weggewerkt: een pagina met alleen de laatste korte oefening (eind van 1.3 en van 2.3), een bijna lege pagina na de meervoudige bogen (1.1), en *Fout? Herhaal* alleen op de laatste pagina (pakket 4). Daarvoor staan enkele figuren naast de opgave (voorbeelden bij de gewogen graaf, Dijkstra en het eulerspoor, korte oefeningen `h1-schema` en `h1-gewogen`) en zijn enkele figuren kleiner. Pakket 4 telt 38 pagina's (was 42), pakket 5 39.
- **Leerplannoten** stonden al met `\doelen{K2-K3}` (GO!: OP2\_WI.07); de verwijzing naar LPD 4 en B1 voor de bewijzen blijft tekst.
- **Feedback van leerkrachten** kon niet opgehaald worden (geen sleutel): nog na te gaan vóór de uitrol.

## Oefenbundel

Eerste versie (23 dec 2026), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` met de labels van het boek, en `sectie`, want de secties zijn in pakket 4 en 5 dezelfde. Gemengd heeft `hoofdstukken` en geen `sectie`. Pakket 4 en 5 krijgen dezelfde oefeningen, behalve vijf bewijzen (niveau 3) met `pakketten: [5]`, zoals in het boek (LPD B1). Een graaf mag meervoudige bogen en lussen hebben, tenzij de opgave *enkelvoudig* zegt, zoals in het boek. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | P4 | P5 |
|---|---|---|
| `01-graaf-als-model.yaml` | 100 | 102 |
| `02-problemen-oplossen.yaml` | 97 | 100 |
| `gemengd.yaml` | 37 | 37 |
| **Totaal** | **234** | **239** |
| Niveau 1/2/3 | 127/82/25 | 127/82/30 |
| Met `nakijken` | 199 | 199 |

De getallen zijn deelvragen, na de keuze per pakket. `nakijken`: 131 getallen (graden, aantallen bogen, knopen, paden, cykels en volgordes, lengtes van routes en afstanden) en 68 keer ja/nee of waar/niet waar als `waar` (bestaat er een graaf met deze graden, kun je hem in één haal tekenen, is de rij een pad). Zonder `nakijken` blijven, zoals in het boek, de tekeningen, de routes (een eulercircuit, een kortste route), de keuze tussen wandeling, spoor, circuit, pad en cykel of tussen eulercircuit en eulerspoor, de knopen met de meeste buren, en de bewijzen.

- **Volgt het handboek:** hoofdstuk 1 (een situatie als graaf, dezelfde graaf in een andere tekening, enkelvoudig, de graad, de handdrukstelling, een even aantal oneven graden, de volledige graaf, gerichte grafen met in- en uitgraad, schema's en hun volgordes, gewogen grafen en de lengte van een route), hoofdstuk 2 (wandeling, spoor, circuit, pad en cykel, samenhangend, eulercircuit en eulerspoor met de graden, een eulerroute zoeken, bogen bijtekenen, het algoritme van Dijkstra, ook in een gerichte graaf en vanuit een tabel).
- **Soorten:** drill in reeksen (`meng:` zet de reeksen met dezelfde opdracht samen: `hand`, `bestaat`, `enkel`, `volledig`, `haalgraden`), reeksen kleine grafen naast elkaar (enkelvoudig maken, samenhangend maken, in één haal, eulercircuit of eulerspoor, bogen bijtekenen; telkens even hoog getekend, zodat ze in kolommen op één lijn staan), waar of niet waar, en denkopgaven op niveau 3 (de sprongen van een paard op een bord van 3 bij 3 en 4 bij 4, 13 computers met elk 5 of 6 kabels, een geïsoleerde knoop, een planning met speling, cykels tellen, het minste aantal stukken voor een tekenrobot, een nieuwe weg en een omweg bij Dijkstra, de volledige grafen met een eulercircuit). Pakket 5: bewijzen (elke knoop graad 3 geeft een even aantal knopen; hoogstens $\tfrac{n(n-1)}{2}$ bogen; van een wandeling naar een pad; graad minstens 2 geeft een cykel; van een eulerspoor naar een eulercircuit).
- **Contexten** (eigen, gegevens verzonnen): hutten in de bergen, telefoonnummers van leiders van een jeugdbeweging, een LAN-party, prisma's en piramides, nieuwjaar, vluchten, een schaaktoernooi, een receptie, sociale netwerken, een tent opzetten, een lekke band, een tuinhuis bouwen, fietspaden, een koerier, treinkaarten, eenrichtingsstraten, een fietsnetwerk met knooppunten, veerboten, een sneeuwruimer, een stad aan twee rivieren met een eiland, een tekenrobot, een industriezone, een park, minivoetbal, een verhuis, metrolijnen, een pakjesbezorger.
- **Nagerekend:** elk antwoord en elke `nakijken` komt uit een script (scratchpad, niet in de repo) dat de graaf zelf bijhoudt en tekent: graden, bogen, stukken, alle paden en cykels, alle volgordes van een schema, en de afstanden met het algoritme van Dijkstra en ter controle met alle paden; elke kortste route in een antwoord is de enige kortste. Of een graaf in één haal kan, is echt gezocht (een route over alle bogen), en elke eulerroute in een antwoord is nagelopen. Het bestaan van een graaf met gegeven graden is gezocht (met lussen en meervoudige bogen, en enkelvoudig), het kleinste aantal stukken van de tekenrobot en het bijtekenen van bogen ook. `Opmaak/controleer-bank.py "Grafen"`: 0 fouten. Een script vergeleek de formules, reeksen van zeven woorden en de getallen per deelvraag met de hoofdstukken en oefeningen van alle cursussen van de 2de graad en met Matrices van de 3de graad; vervangen of herschreven zijn onder meer de routes $A, B, D, F$ en $A, C, B, D, E, F$ (`h1-o6`), de rij $Q, R, S, Q, P$ (`h2-wandeling`), de vragen bij de bruggen (`h2-model`, `h2-o9`), de vraag van de postbode (`h2-o18`), het aantal ploegen uit het aantal wedstrijden (`h1-volledig`), het rijtje $3, 3, 3, 1$ (`h2-o24`), de kubus (`h2-o12`), de zinnen van `h1-hand`, `h2-dijkstra` en `h2-o10`, en het eerste eulercircuit (een andere graaf dan het voorbeeld van het boek). Wat overblijft, zijn vaste vraagzinnen (*Waar of niet waar?*, *De graaf toont de reistijden in minuten*) en de vaste woorden *wandeling, spoor, circuit, pad of cykel*. Pakket 4 en 5 zijn gebouwd (`--versie oefenbundel`: door elkaar, gesorteerd en antwoorden) zonder fouten, ongedefinieerde verwijzingen of `Overfull`; de pagina's van pakket 4 en een deel van pakket 5 zijn bekeken als PNG. De `gen/` van het handboek (pakket 4) is ongewijzigd.
- **Onzeker:** hoofdstuk 1 heeft 100 tot 102 deelvragen (de richtwaarde is 60 tot 100); of de vraag naar het minste aantal stukken van de tekenrobot in pakket 4 past (in pakket 5 is het een bewijsopdracht van het boek, `h2-o22`); in de gesorteerde versie loopt een reeks kleine grafen soms over twee bladzijden.

## Wat open blijft (het leerplan beslist het niet)

- **Oefenbundel:** nalezen door een leerkracht, vooral de denkopgaven, de bewijzen van pakket 5 en de figuren (of elke graaf goed leesbaar is).
- **Notatie.** $\mathrm{gr}(A)$ voor de graad (het leerplan noemt het woord graad, geen notatie). Een graaf mag meervoudige bogen en lussen hebben, tenzij er *enkelvoudig* staat; een lus telt voor 2 in de graad. *Eulerspoor* en *eulercircuit* met een kleine letter, zoals *eulerpad* eerder; het leerplan schrijft *Eulerspoor*.
- **Gerichte grafen en schema's.** Het leerplan noemt ze niet; ze staan er als model bij K2 (en de gerichte grafen sluiten aan bij Matrices van de 3de graad). De volgorde van taken (topologisch sorteren) en de opdracht met tijden (kritiek pad, niveau 3) zijn een eigen invulling.
- **Geschiedenis.** Euler loste het probleem op in 1736, Dijkstra publiceerde zijn algoritme in 1959 (bedacht in 1956; de tekst zegt 1956). De schets van Königsberg is schematisch en eigen werk, niet op schaal.
- **Contexten.** De buurlanden van België in testvraag 2 van hoofdstuk 1 zijn echt; de reistijden, afstanden, buslijnen, de stamboom, de bospaden en het museum zijn verzonnen. De alkanen ($C_nH_{2n+2}$) gebruiken alleen enkelvoudige bindingen.
- **Lege plaatsen op de pagina's.** Waar een sectie eindigt, blijft soms een derde tot de helft van een pagina leeg, omdat een sectie op een nieuwe pagina begint en een voorbeeld niet breekt: na *Terug naar het probleem* in H1 (beide pakketten), na 2.1 en voor het voorbeeld met Dijkstra (2.3). Na te kijken of dat stoort.

## Controle

Tweede versie (2 dec 2026): alle berekenbare antwoorden, uitwerkingen, voorbeelden en figuren zijn nagerekend met een Python-script met networkx (283 controles; zie *Tweede versie*). Bewijzen en uitlegvragen zijn nagelezen, niet automatisch gecontroleerd. Beide pakketten bouwen zonder fouten (geen `undefined`, geen Overfull groter dan 2pt, geen "??" in de PDF's), ook de leerkrachtenversie voor GO!. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
