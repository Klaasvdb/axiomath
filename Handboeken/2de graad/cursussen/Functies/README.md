# Functies: bron

Bron van het handboek Analyse/Functies van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan het leerplan (24 november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Wat is een functie? | `hoofdstukken/01-functies.tex` | 1-7 |
| 2. Eerstegraadsfuncties | `hoofdstukken/02-eerstegraadsfuncties.tex` | 1-7 |
| 3. Kenmerken en grafisch oplossen | `hoofdstukken/03-kenmerken.tex` | 1-7 |
| 4. De functie $f(x) = \frac{c}{x}$ | `hoofdstukken/04-omgekeerd-evenredig.tex` | 2 (keuzehoofdstuk, K1), 3-5, 7 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`:

- grafieken: `\rooster` en `\roosterleeg` (met namen voor de assen als optie), `\xgetallen`, `\ygetallen`, `\xlabels`, `\ylabels`, `\oorsprong`, `\kromme`, `\rechte`, `\doorpunten` (vloeiend door gegeven punten), `\gebroken`, `\punt`, `\openpunt`, `\aflezen`, `\trapje` (de richtingscoëfficiënt, zoals op de voorkant), `\asdeel`, en de TikZ-stijlen `tweede` en `hulplijn`;
- tabellen: `\waardetabel`, `\tekenschema` (ook als verlooptabel met `\stijgt`, `\daalt`, `\cst` en `\extr`), en in pakket 6-7 `\tekenschemavar{t}{V(t)}…` met een andere letter dan $x$ bovenaan;
- intervallen zoals in Eerstegraadsvergelijkingen: `\ivgg`, `\ivoo`, `\ivgo`, `\ivog`, `\pinf`, `\minf`, en de getallenas met haken (`\getallenas`, `\ivdeel`, `\haakl`, `\haakr`);
- `\dom`, `\ber`, `\R`, `\abs`, en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Integralen.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 243 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit de lijst van Algemene functies (3de graad) en Tweedegraadsfuncties (`functie`, `veranderlijken`, `functiewaarde`, `tabel`, `grafiek`, `voorschrift opstellen`, `recht evenredig`, `omgekeerd evenredig`, `rico`, `eerstegraadsfunctie`, `evenwijdig`, `domein`, `bereik`, `nulwaarde`, `tekentabel`, `stijgen en dalen`, `extremum`, `toenemend en afnemend`, `grafisch oplossen`, `vergelijking`, `ongelijkheid`, `interval`, `snijpunt`, `parameter`, `hyperbool`, `symmetrie`, `transformatie`, `procent`), met `context`, `ict`, `bewijs`, `fout zoeken`, `waar of niet waar`, `denkopgave`, `praktijkopdracht` en `voorkennis`; 129 hebben `sectie` (hoofdstuk 3 niet: de nummering van de secties verschilt per pakket). 442 van de 882 deelvragen met een antwoord hebben `nakijken`: 205 voorgesteld door een script uit het antwoord van het boek en nagelezen (179 ongewijzigd; 15 aangepast: een tolerantie bij een aflezing of een breuk, de vaste volgorde bij twee vergelijkingen, of alleen de schrijfwijze van een voorschrift; 11 geschrapt: kale berekeningen in de opwarmers, die je zou kunnen terugtypen, en *controleer met een berekening* van een getal dat al gevonden is), 248 nieuw met de hand (voorschriften $y = mx + q$ en $\tfrac cx$ als `uitdr`, ook met een andere letter zoals $t$ of $n$; functiewaarden, rico's, nulwaarden en vraagstukken als `getal`; tabellen, oplossingen van $f(x) = c$ en coördinaten van één punt als `getallen`; juist of fout en ja of nee als `waar`), alle herrekend in Python met sympy, aflezingen op een grafiek uit de punten van de figuur. Aflezingen op het rooster zijn exact; tussen twee roosterlijnen of bij *ongeveer* staat er een tolerantie die bij het rooster past. Zonder `nakijken` blijven domein, bereik en andere intervallen, tekenschema's en verlooptabellen, ongelijkheden, antwoorden in woorden of met een betekenis erbij, *geen oplossing*, punten waarvan de volgorde niet vastligt, twee voorschriften in één antwoord, tijdstippen als 13.15 uur, koppelopgaven, tekeningen en voorbeelden. Het boek verandert er niet door.

## Inhoud

1. **Wat is een functie?** Probleem: het tarief van een parking (wat kost 3 uur 10 minuten, en hoe lang parkeerde wie 7 euro betaalt?). Onafhankelijke en afhankelijke veranderlijke; een verband in woorden, tabel, grafiek en voorschrift (een vallende steen), en verbanden zonder voorschrift; het begrip functie (hoogstens één $y$ bij elke $x$), de notatie $f(x)$ met het input-outputmodel, de test met verticale rechten, functiewaarden berekenen en aflezen in twee richtingen; van voorschrift naar tabel en grafiek, van verwoording naar voorschrift, losse punten of een doorlopende lijn, van grafiek naar verwoording; Terug naar het probleem met de trapgrafiek.
2. **Eerstegraadsfuncties.** Probleem: twee opritten naar een podium. Rechte evenredigheid $f(x) = mx$ met de evenredigheidsconstante (een laadplank met $m = 0{,}2$); de richtingscoëfficiënt met het trapje (6 opzij, 1 omhoog, zoals op de voorkant), $m = \frac{y_2 - y_1}{x_2 - x_1}$, stijgen, dalen en steilheid; $f(x) = mx + q$, de grafiek tekenen met $q$ en een trapje, gelijke stappen in een tabel; het voorschrift opstellen uit een grafiek, door twee punten, met een punt en de rico ($y - y_1 = m(x - x_1)$), in een context, en evenwijdige rechten (met de verticale verschuiving).
3. **Kenmerken en grafisch oplossen.** Probleem: de temperatuur op een winterdag. Korte herhaling van intervallen (zonder kader); domein en bereik; nulwaarden en tekenschema, de nulwaarde $-\frac{q}{m}$; stijgen en dalen, verlooptabel, maximum en minimum (pakket 5 ook absoluut tegenover relatief); vergelijkingen en ongelijkheden grafisch oplossen, de unie, $f(x) = g(x)$ en $f(x) < g(x)$ met twee tarieven.
4. **De functie $f(x) = \frac{c}{x}$.** Probleem: een bus van 720 euro, gedeeld door de leerlingen. Omgekeerd evenredige grootheden (het product blijft gelijk), herkennen in een tabel, een ontbrekende waarde berekenen; de hyperbool met twee takken, waarom niet $x = 0$, de invloed van $c$, puntsymmetrie om de oorsprong, het voorschrift uit één punt; kenmerken ($\mathbb{R}_0$, tekenschema, dalend op elke tak apart, toenemende en afnemende daling of stijging), $\frac{c}{x} = k$ grafisch en algebraïsch, ongelijkheden grafisch. Pakket 5: het woord asymptoot, en hyperbolen opbouwen uit $\frac1x$.

## Leerplan

KOV, 2de graad D-finaliteit: II-Wis-d (pakket 1, versie oktober 2024), II-Wis'-d (pakket 2, oktober 2024), II-WisS'-d (pakket 3, juni 2024), II-WisS-d (pakket 4, oktober 2024) en II-WisS''-d (pakket 5, oktober 2024), met voor pakket 5 ook het servicedocument voor 5 uur wiskunde (leerlijn "Wiskundeplan", aangepast aan B+S''). De doelen en wenken over functies zijn in de vijf leerplannen woordelijk gelijk; alleen de nummers verschillen. Pakket 5 krijgt bij LPD 28 twee extra's, en het servicedocument maakt enkele wenken verplicht of voegt er een toe.

| Hoofdstuk | 1 Basis | 2 B+ | 3 B+S' | 4 B+S | 5 B+S'' |
|---|---|---|---|---|---|
| 1. Wat is een functie? | LPD 17 | LPD 17 | LPD 17 | LPD 21 | LPD 21 |
| 2. Eerstegraadsfuncties | LPD 18, 19 | LPD 18, 19 | LPD 18, 19 | LPD 22, 23 | LPD 22, 23 (bewijzen: B1) |
| 3. Kenmerken en grafisch oplossen | LPD 20, 21 | LPD 20, 21 | LPD 20, 21 | LPD 24, 25 | LPD 24, 25 (bewijs: B1) |
| 4. De functie $\frac{c}{x}$ | – | K1 (keuze) | LPD 24 | LPD 28 | LPD 28 |

Overal ook LPD 1-4 (fenomenen beschrijven, vraagstukken, ICT, redeneren). Eerstegraadsvergelijkingen en -ongelijkheden algebraïsch (LPD 14-15 in pakket 1-3, 18-19 in 4-5) zijn voorkennis uit het handboek Eerstegraadsvergelijkingen; het leerplan stelt voor ze samen met het grafisch oplossen te brengen.

## Aantallen

Opdrachten (deelvragen) / korte oefeningen / testvragen, per hoofdstuk.

| Hoofdstuk | Pakket 1-4 | Pakket 5 |
|---|---|---|
| 1 | 23 (93) / 10 / 7 | 25 (99) / 10 / 7 |
| 2 | 23 (89) / 10 / 7 | 24 (92) / 10 / 7 |
| 3 | 22 (98) / 7 / 7 | 25 (106) / 8 / 7 |
| 4 (niet in 1) | 24 (99) / 9 / 7 | 27 (111) / 9 / 7 |

## Verschillen per pakket

Omdat de doelen en wenken in de vijf leerplannen gelijk zijn, zijn pakket 1-4 inhoudelijk gelijk (alleen de nummers in de leerkrachtenversie verschillen), op hoofdstuk 4 na: dat ontbreekt in pakket 1 (het leerplan Basis heeft geen $\frac{c}{x}$) en is in pakket 2 een keuzehoofdstuk (K1, vermeld in de leerkrachtenversie). Pakket 5 werkt met meer diepgang (B+S'' en het servicedocument) en heeft B1 (bewijzen).

| Onderdeel (alleen pakket 5) | Reden |
|---|---|
| H1: de pijlnotatie $f: x \mapsto 3x - 4$ (uitleg) | niet gevraagd; meer diepgang in 5 |
| H1: opdracht met letters als argument, $f(a + 1)$ (`h1-o23`), en met een functie in stukken (`h1-o25`) | niet gevraagd; meer diepgang in 5 |
| H2: bewijs bij de eigenschap "Stappen in een tabel" (in pakket 1-4 een uitleg in lopende tekst) en de bewijsopdracht $\frac{x}{a} + \frac{y}{b} = 1$ (`h2-o24`) | B1 |
| H3: relatief en absoluut extremum: kader, voorbeeld, korte oefening `h3-absoluut`, opdracht `h3-o23`, testvraag `h3-t4` met absolute extrema (pakket 1-4 een variant zonder, met hetzelfde id) | niet gevraagd; het servicedocument vraagt de extrema van een willekeurige functie, het absolute extremum is verdieping |
| H3: opdracht nulwaarde met een parameter (`h3-o24`) en het bewijs dat rechten met dezelfde rico elkaar niet snijden (`h3-o25`) | meer diepgang in 5; B1 |
| H4: het woord asymptoot in een kader (in 2-4 informeel: de grafiek komt steeds dichter bij de assen) | extra wenk bij LPD 28 (asymptoten) en "gedrag in de buurt van 0" |
| H4: opdracht symmetrie om $y = x$ en $y = -x$ (`h4-o23`) | niet gevraagd; meer diepgang in 5 |
| H4: de verschoven hyperbool $\frac{6}{x} + 2$ (`h4-o24`) en hyperbolen opbouwen uit $\frac1x$ met $k \cdot f(x)$ en $f(x - k)$ (`h4-o27`) | extra wenk bij LPD 28 |

## Toetsing aan het leerplan (24 november 2026)

Wat het leerplan besliste en wat er veranderde:

- **Puntrichtingsvorm.** Het voorschrift opstellen door een punt met gegeven rico staat in een wenk bij LPD 19 (pakket 1-3) en LPD 23 (pakket 4-5): eerst de rico uit twee punten, dan die techniek. In het servicedocument voor pakket 5 is ze verplicht. De subsectie "Met een punt en de rico" met $y - y_1 = m(x - x_1)$ (kader, voorbeeld, korte oefening `h2-puntrico`, opdracht `h2-o13`) staat nu in alle pakketten, niet meer alleen in 4-5.
- **Relatief en absoluut extremum.** Geen enkel leerplan vraagt het; pakket 4 heeft dezelfde doelen als pakket 3. Nu alleen in pakket 5 (het servicedocument vraagt daar de extrema van een willekeurige functie). Ook de pijlnotatie, $f(a + 1)$ (`h1-o23`), de opdracht met een parameter (`h3-o24`), het woord asymptoot en de symmetrieassen $y = \pm x$ (`h4-o23`) staan nu alleen in pakket 5, om dezelfde reden.
- **De functie $\frac{c}{x}$.** De wenk bij K1, LPD 24 en LPD 28 noemt als kenmerken ook de symmetrie ten opzichte van de oorsprong, het gedrag op oneindig en toenemende of afnemende stijging of daling. De puntsymmetrie (met het korte bewijs en `h4-symmetrie`) staat nu in pakket 2-5. Toenemende en afnemende daling en stijging waren er niet: nieuwe subsectie "Hoe snel stijgt of daalt de grafiek?" met kader, tabel, voorbeeld (fietstijd $\frac{720}{v}$), korte oefening `h4-verloopsnel` en opdracht `h4-o26` (hyperbool tegenover rechte), in pakket 2-5. Het gedrag op oneindig en bij 0 staat er informeel in, voor alle pakketten. Voor pakket 5 volgt de opdracht `h4-o27` de extra wenk ($k \cdot f(x)$, $f(x) + k$, $f(x - k)$ en de asymptoten).
- **LPD 17-wenken.** Het input-outputmodel en verbanden zonder voorschrift staan nu kort in hoofdstuk 1; de onafhankelijke en afhankelijke veranderlijke en de verwoording stonden er al.
- **LPD 18-wenken.** Het woord evenredigheidsconstante (naast evenredigheidsfactor) en de verticale verschuiving van $y = mx$ naar $y = mx + q$ bij de evenwijdige rechten zijn toegevoegd. De constante functie, de rico uit voorschrift, tabel, twee punten en grafiek, en gelijke stappen in een tabel stonden er al.
- **LPD per hoofdstuk.** In de leerkrachtenversie staat nu per hoofdstuk het juiste nummer (zie de tabel Leerplan), met de wenken die het hoofdstuk volgt; de zin "is na te kijken" is weg.
- **Bewust opgenomen.** Een functie met sprongen (parking, pakjes): past bij LPD 17 (verbanden zonder voorschrift). Het hellingspercentage, de constante functie, dat een verticale rechte geen rico heeft en evenwijdige rechten: wenken bij LPD 18 en (voor Stelsels) LPD 22. Contexten passen bij de aandachtspunten ("met en zonder context").

Wat open blijft (het leerplan beslist het niet):

- **Kenmerken van een willekeurige functie.** Pakket 1-4 vragen de kenmerken (domein, bereik, nulwaarde, tekenverloop, stijgen en dalen) voor eerstegraadsfuncties, en later per functietype (het extremum bij de tweedegraadsfuncties). Hoofdstuk 3 leest ze eerst af op willekeurige grafieken, met maximum en minimum, als voorbereiding. Dat is een didactische keuze; voor pakket 5 vraagt het servicedocument het wel. Zo ook de grafieken van niet-lineaire functies bij het grafisch oplossen (LPD 21/25 vraagt alleen eerstegraads); het voorbeeld met twee tarieven en de opdrachten met twee rechten dekken het doel zelf.
- **De unie van intervallen** (ook in pakket 1). Niet uitdrukkelijk gevraagd, maar nodig voor het probleem (wanneer vroor het) en aansluitend bij de bewerkingen met verzamelingen uit de 1ste graad. Laat staan.
- **Notatie.** Het leerplan schrijft $f(x) = ax + b$; dit boek $f(x) = mx + q$, zodat het past bij $m = \frac16$ op de voorkant (en bij Analytische meetkunde in pakket 5). De leerkrachtenversie zegt dat. Verder: $\operatorname{dom} f$, $\operatorname{ber} f$, $\mathbb{R}_0$, de oplossingsverzameling $V$, intervallen in de Vlaamse notatie (zoals in Eerstegraadsvergelijkingen), en een punt met een decimale coördinaat met een puntkomma, $(1,5;\ 68,75)$.
- **Definitie van functie.** "Bij elke waarde van $x$ hoort hoogstens één waarde van $y$", zonder domein (dat komt in hoofdstuk 3). Kies de definitie van de school als die "precies één" met een domein gebruikt.
- **Stijgen en dalen** staan met gesloten intervallen als de grenzen tot het domein behoren (sommige handboeken gebruiken open intervallen). Een extremum ligt in dit boek altijd waar stijgen overgaat in dalen of omgekeerd, niet in een eindpunt van het domein; alleen het absolute extremum (5) kan in een eindpunt liggen. Bij $\frac{c}{x}$: "dalend op $]-\infty, 0[$ en dalend op $]0, +\infty[$", met een streep bij 0 in het tekenschema. Toenemende en afnemende daling staan informeel, met gelijke stappen in een tabel.
- **Pakket 5: verband met de cartesische vergelijking.** Het servicedocument stelt voor het voorschrift al hier te verbinden met de cartesische vergelijking van een rechte; dat staat in Stelsels (LPD 26) en Analytische meetkunde. Hier alleen de bewijsopdracht $\frac{x}{a} + \frac{y}{b} = 1$.
- **Voorkennis uit Eerstegraadsvergelijkingen.** Dit boek veronderstelt het niet gezien. Eerstegraadsvergelijkingen oplossen wordt kort herhaald in hoofdstuk 2 en 3, de intervallen in hoofdstuk 3 (als uitleg, zonder kader), en de unie wordt in hoofdstuk 3 ingevoerd. $x^2 = 4$ in een opdracht van hoofdstuk 4 veronderstelt vierkantswortels uit Reële getallen.
- **Contexten met eigen gekozen getallen**, geen echte tarieven of regels: de parking, de vuistregel voor de remweg $\bigl(\frac{v}{10}\bigr)^2$, de oprit van "hoogstens 5 %" (als "stel dat"), taxi's, temperaturen, de bus van 720 euro, de wet van Boyle met afgeronde getallen.
- **Opmaak.** Door de regel "elke sectie op een nieuwe pagina" blijven er soms halflege pagina's over. In hoofdstuk 2 van pakket 5 breekt het kader met de eigenschap "Stappen in een tabel" tussen de eigenschap en het bewijs (zoals de opmaak toelaat).

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd en elke pagina van de handboeken van pakket 1 (hoofdstuk 1-3), 2 (hoofdstuk 4) en de pagina's die alleen in pakket 5 staan bekeken (pakket 2-4 zijn op de voorkant en hoofdstuk 4 na gelijk aan pakket 1), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Elk handboek is nu een pagina korter.

- **Hoofdstuk 1.** Sectie 1.2 begint met een vraag. In voorbeeld 11 brak de uitleg $-2 \cdot (-1) = 2$ midden in de formule. *Terug naar het probleem* (de parking): de grafiek is smaller en de uitleg over de bolletjes staat over de volle breedte, zodat de tekst niet meer in een smalle kolom naast de grafiek staat. In opdracht `h1-o20` liep de rechte $g(x) = x$ buiten het rooster.
- **Hoofdstuk 2.** De laadplank in sectie 2.1 had dezelfde helling als oprit A van het probleem ($\tfrac16$), en de tabel gaf bij $1{,}2$ m de hoogte $0{,}2$ m: het antwoord op de tweede vraag van het probleem, al vóór *Terug naar het probleem*. Nu een eigen voorbeeld: $0{,}8$ m hoog over $4$ m, $h = 0{,}2\,x$; in 2.2.1 komt de rico $\tfrac16$ van de voorkant apart. Sectie 2.1 en 2.3.1 beginnen met een vraag. In voorbeeld 3 liep de rechte boven het rooster uit; in de figuur met de rechten door de oorsprong stond het label $0$ tegen de $x$ van de as. De kop *Evenwijdige rechten* stond met één regel alleen onderaan een pagina.
- **Hoofdstuk 3.** Sectie 3.1 en 3.4 beginnen met een vraag; 3.1 is wat korter (tabel met intervallen, uitleg bij het projecteren), zodat ze op twee pagina's past: er bleef een pagina met alleen de korte oefening over. In voorbeeld 6 liep de rechte onder het rooster uit. Twee opdrachten van niveau 1 en twee van niveau 2 wisselden van plaats (`h3-o8` voor `h3-o3`, `h3-o15` voor `h3-o16`), wat twee halflege pagina's in de Opdrachten opvult. In `h3-o10` stond "vanaf meer dan 500 flyers" (nu "bij meer dan").
- **Hoofdstuk 4.** De noot voor de leerkracht begint met `\doelen{…}` (K1 in pakket 2, LPD 24 in 3, LPD 28 in 4-5; bij GO! heeft het keuzedoel K1 geen tegenhanger). Sectie 4.1 begint met een vraag. *Nu jij* (zelfstudie) staat vóór de korte oefening, zoals in de andere hoofdstukken. In de uitwerking van `h4-o7` c ($\tfrac{12}{x}$ op $\ivgg{1}{6}$) stonden een maximum en een minimum in de eindpunten, wat de definitie van het boek tegenspreekt: nu de grootste en de kleinste functiewaarde. Breuken in lopende tekst met `\tfrac` (voorbeeld 6 en 7, `h4-o27`). De testvragen `h4-t1` tot `h4-t7` kregen een thema (de leerkrachtenversie toont het onderwerp).
- **Nagerekend:** 351 controles met SymPy en Python (scratchpad, niet in de repo): elke functiewaarde, rico, voorschrift, nulwaarde, tekenschema, oplossing van een vergelijking of ongelijkheid (ook de unies van intervallen), extremum, domein en bereik in de oefeningenbank, de getallen in de voorbeelden en de tabellen, en de afgelezen waarden op gebroken lijnen en op de knooppunten van de grafieken. Een script controleerde bovendien dat elke rechte, kromme en elk punt in de figuren binnen het rooster blijft (drie figuren liepen eruit, zie hierboven). Alle antwoorden klopten; de enige inhoudelijke fout was de uitwerking van `h4-o7` c.
- Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt; geen 0 in *Fout? Herhaal*.

## Dubbele finaliteit (pakket 6-7)

Status: tweede versie (23 dec 2026: nagelopen tegen de ontwerpregels, nagerekend, gebouwd met GO!, het handboek bekeken; wat veranderd is, staat in `DONE.md`), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024) heeft hoofdstuk 1-3, pakket 7 (II-WisS-da, oktober 2024) ook hoofdstuk 4: de functie $\frac cx$ staat alleen in dat leerplan. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk. Pakket 6 en 7 hebben in hoofdstuk 1-3 dezelfde leerstof; ze verschillen in de problemen, de eigen opdrachten en de praktijkopdracht.

| Hoofdstuk | Leerplan (6 / 7) | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Wat is een functie? | LPD 14 / 15 | sectie 2 (hoogstens één antwoord, $f(x)$, verticale rechten, aflezen), van verwoording naar voorschrift, losse punten, van grafiek naar verwoording | eigen probleem per pakket (soep afkoelen; een peilstok in een mazouttank); eigen sectie 1 (een oven die opwarmt); $b(25)$ betekent iets: een e-bike; de oppervlakte van een pizza; *Met ICT* (rekenblad, GeoGebra, grafische rekenmachine) | 2, 10, 22, 7 |
| 2. Eerstegraadsfuncties | LPD 15-16 / 16-17 | alles van pakket 1, zonder bewijs | eigen probleem (een gasfles op een weegschaal); *Met ICT* (eerst het venster), het voorschrift controleren met `RICHTING` en `SNIJPUNT`, een voorschrift uit twee facturen | 2, 11, 23, 7 |
| 3. Kenmerken en grafisch oplossen | LPD 17-18 / 18-19 | een deel van de oefeningen | eigen leerstof: nulwaarde, tekenschema, stijgen en dalen van een eerstegraadsfunctie; *hoogstens, minstens, meer dan* als ongelijkheid; één grafiek en een horizontale rechte; twee grafieken en het omslagpunt; snijpunt en nulwaarde met ICT. Eigen probleem per pakket (foodtruck; twee pompen in een bouwput) | 2, 7, 15, 7; in pakket 6 + praktijkopdracht |
| 4. De functie $\frac cx$ (alleen 7) | – / LPD 22 | sectie 1 en 2, zonder symmetrie | een vat vullen in plaats van het vakantiehuis; *Met ICT*; eigen sectie 3: geen nulwaarde, tekenschema, dalen op elke tak, toenemende en afnemende daling (laadtijd en laadvermogen), $\frac cx = k$, minstens en hoogstens. Eigen probleem (het toerental van een boor) | 2, 8, 21, 7 + praktijkopdracht |

Handboek 57 (6) en 74 (7) pagina's, leerkrachtenversie 62 en 83, zelfstudie 63 en 82.

### Keuzes

- **Geen domein, bereik, extrema of unie.** Het D/A-leerplan vraagt ze niet. In de plaats vragen we welke waarden van $x$ in de situatie zin hebben ($0 \leqslant t \leqslant 6$).
- **Een oplossing is een ongelijkheid** ($x > 100$), want dat staat dicht bij *meer dan 100*. De intervalnotatie staat één keer in een tabel, naast de woorden en de getallenas, omdat de 3de graad ze gebruikt. Ongelijkheden lossen we alleen grafisch op; de grens mag met een vergelijking.
- **Het omslagpunt** komt uit Eerstegraadsvergelijkingen (6-7) en krijgt hier een grafiek.
- **Notatie.** Zoals in de doorstroom $f(x) = mx + q$; het leerplan schrijft $ax + b$ (vermeld in de leerkrachtenversie).
- **Varianten met hetzelfde id** (`pakketten: [6, 7]` of `[7]`): `h1-tekenen`; in H3 `h3-start-1`, `h3-verken`, `h3-nulgrafiek`, `h3-gelijkc`, `h3-fgisg`, `h3-o10`, `h3-o11`, `h3-o16`, `h3-t1`, `h3-t3`, `h3-t4`, `h3-t5`, `h3-t7`; in H4 `h4-kenmerken`, `h4-verloopsnel`, `h4-ongelijkheid`, `h4-o2`, `h4-o14`, `h4-o26`, `h4-t5`.
- **Nieuw voor D/A:** `h1-o26` tot `h1-o36`, `h2-ict`, `h2-o25` tot `h2-o34`, `h3-kenmerken`, `h3-noteren`, `h3-ict`, `h3-o26` tot `h3-o29` en `h3-o31` tot `h3-o40`, `h4-o28` tot `h4-o33`, en de praktijkopdrachten `h3-praktijk` (6) en `h4-praktijk` (7).
- **Niet opgenomen:** tweedegraadsfuncties en het spreidingsdiagram (niet in het leerplan D/A van de 2de graad).

### Na te kijken

- **Tekst en niveau,** door een leerkracht D/A: vooral de definitie van functie met de verticale rechten (H1), de puntrichtingsvorm (H2) en de linkertak van de hyperbool (H4) kunnen te formeel zijn.
- **Gegevens uit de praktijk,** door een vakleerkracht. Keuken en zorg: de regel 65 naar 10 °C in 2 uur en de twee afkoelcurves (berekend met een eenvoudig model, niet gemeten), de 72-regel voor het water van deeg, een diepvries die 1,5 °C per uur opwarmt, sauna- en stoombadtemperaturen, het infuus van 125 ml per uur, hondenvoer. Techniek: de tabel van de mazouttank (een zuivere cilinder, berekend), de lege fles van 12,5 kg met 10,5 kg propaan en het verbruik van de barbecue, de trapformule van 63 cm, de spoed van een M8-bout, het afschot van 1 cm per meter, 6 bar voor een spijkerpistool, de vuistregel 8000 voor het boren in staal, een wielmoer met 120 Nm, 300 en 150 ppi voor drukwerk, 9 g zout per liter, de pH van yoghurt, de laadcurve van een snellader. Alle prijzen zijn verzonnen.
- **ICT:** de namen van knoppen en functies (`RICHTING`, `SNIJPUNT`, `Nulpunten`, `Snijpunt`, CALC *intersect* en *zero*, `#DEEL/0!`) zijn die van een Nederlandstalig rekenblad en GeoGebra en van een veelgebruikt type rekenmachine; niet getest op een toestel.
- **GO!** De doelen van GO! staan in de leerkrachtenversie met `--koepel GO`, behalve bij LPD 22: daarvoor geeft het bouwscript in D/A geen GO!-doel. GO! vraagt in sommige richtingen meer dan hier staat (eerstegraadsongelijkheden, verschuivingen van een grafiek): niet toegevoegd.
- **Schikking:** door de regel *elke sectie op een nieuwe pagina* blijven halve pagina's leeg na sectie 2.1 en 4.2, en de pagina's met *Terug naar het probleem* in H3 en H4 zijn half gevuld. In H4 raken een paar breuken onder elkaar bijna (uit de doorstroom).
- **Feedback:** opgehaald op 23 dec 2026, geen openstaande opmerkingen over pakket 6-7.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`. De oefenbundel kwam later (23 dec 2026, zie *Oefenbundel*).

### Controle

Met een Python-script: per pakket 118 en 123 vergelijkingen in de uitwerkingen met de gevonden oplossing ingevuld, en ruim 500 (6) en 670 (7) gelijkheden in de tekst, antwoorden en uitwerkingen nagerekend; alles klopt, behalve wat bewust onmogelijk is ($\frac{-8}{x} = 0$). Daarnaast zijn 63 antwoorden uit de nieuwe vraagstukken apart berekend. Niet met een script: wat je op een grafiek afleest. De logs hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt op de gedeelde pagina *Zo werk je met dit boek*). De pagina's van beide handboeken zijn bekeken; van de andere versies een steekproef.

## Oefenbundel

Eerste versie (23 dec 2026), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` met de labels van het boek en `sectie`. In hoofdstuk 1, 2 en 4 zijn de nummers in alle pakketten dezelfde; in hoofdstuk 3 verschillen ze (pakket 1-5: 1 domein en bereik, 2 nulwaarden en tekenschema, 3 stijgen en dalen, 4 grafisch oplossen; pakket 6-7: 1 nulwaarde, teken en verloop, 2 grafisch oplossen), daarom heeft elke oefening daar `pakketten: [1, 2, 3, 4, 5]` of `[6, 7]` (of `[6]`, `[7]`). Gemengd heeft `hoofdstukken`: wat `04-omgekeerd-evenredig` nodig heeft, valt in pakket 1 en 6 vanzelf weg. Pakket 5 krijgt erbij: functiewaarden met letters en een functie in stukken, een bewijs, absolute extrema, de parameter, de verschoven hyperbool. Intervallen, domein en bereik en de bespreking van $\tfrac cx$ alleen in pakket 1-5 (2-5); pakket 6-7 krijgt eigen opgaven (positief of negatief, van woorden naar een ongelijkheid, het omslagpunt) en eigen contexten `[6]` of `[7]`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | P1 | P2 | P3 | P4 | P5 | P6 | P7 |
|---|---|---|---|---|---|---|---|
| `01-functies.yaml` | 94 | 94 | 94 | 94 | 101 | 92 | 91 |
| `02-eerstegraadsfuncties.yaml` | 104 | 104 | 104 | 104 | 106 | 96 | 96 |
| `03-kenmerken.yaml` | 79 | 79 | 79 | 79 | 85 | 70 | 70 |
| `04-omgekeerd-evenredig.yaml` | – | 93 | 93 | 93 | 101 | – | 90 |
| `gemengd.yaml` | 38 | 47 | 47 | 47 | 50 | 39 | 48 |
| **Totaal** | **315** | **417** | **417** | **417** | **443** | **297** | **395** |
| Niveau 1/2/3 | 152/138/25 | 214/172/31 | 214/172/31 | 214/172/31 | 214/186/43 | 157/121/19 | 217/152/26 |
| Met `nakijken` | 279 | 372 | 372 | 372 | 389 | 272 | 361 |

De getallen zijn deelvragen, na de keuze per pakket (78 oefeningen in pakket 1, 104 in pakket 2-4, 112 in pakket 5, 74 in pakket 6 en 99 in pakket 7). `nakijken` (pakket 4; pakket 6): 140 en 105 getallen, 60 en 38 lijsten van getallen, 65 en 42 uitdrukkingen (`uitdr`), 47 en 44 meerkeuze, 60 en 43 waar of niet waar. Een voorschrift $y = mx + q$ of $y = \tfrac cx$ is een `uitdr` in $x$; de rico en $q$ samen zijn `getallen` alleen als de vraag de volgorde zegt (*Online geef je eerst $m$*); een snijpunt is `getallen` in de volgorde $x$, $y$. Wat je op een grafiek afleest, heeft een `tol` die past bij het rooster (0,2 bij een rooster van 1; in een context ongeveer een half hokje: 0,25, 1 of 2); afgelezen rico's liggen op roosterpunten en hebben geen `tol`. Zonder `nakijken` blijven intervallen, tekenschema's, grafieken tekenen, besprekingen met een parameter en antwoorden in woorden; daarom heeft hoofdstuk 3 minder `nakijken` (56 tot 60 van 70 tot 85).

- **Volgt het handboek:** hoofdstuk 1 (onafhankelijke en afhankelijke veranderlijke, functiewaarden, functie of niet in tabellen, woorden en grafieken met verticale rechten, van voorschrift naar tabel en van woorden naar voorschrift, losse punten of een doorlopende lijn, bij een functiewaarde de $x$ zoeken, ligt het punt op de grafiek), hoofdstuk 2 (recht evenredig, de rico door twee punten en op een rooster, $m$ en $q$, stijgend of dalend, tabellen met gelijke en ongelijke stappen, het voorschrift uit een grafiek, door twee punten, met een punt en de rico, evenwijdig, uit de snijpunten met de assen, de helling in procent), hoofdstuk 3 (pakket 1-5: intervallen, domein en bereik, nulwaarden en tekenschema, stijgen en dalen en extrema op een grafiek, vergelijkingen en ongelijkheden grafisch, twee en drie tarieven; pakket 6-7: nulwaarde, positief of negatief, het omslagpunt, van woorden naar een ongelijkheid), hoofdstuk 4 (recht of omgekeerd evenredig, het voorschrift, een tabel aanvullen, $\tfrac cx$ berekenen, kwadranten, de grafiek tekenen, $\tfrac cx = k$, toenemende of afnemende daling; pakket 2-5 kenmerken, ongelijkheden grafisch, symmetrie, het snijpunt met een rechte, de schaal van een kaart).
- **Soorten:** drill in reeksen (`meng:` `fw`, `rico`, `mq`, `vs`, `nul`, `vgl`), meerkeuze (welke veranderlijke, stijgend of dalend, welk voorschrift, welke soort functie, welk verband), waar of niet waar, zoek de fout, grafieken (gebroken lijnen, rechten, hyperbolen, in TikZ), contexten, en denkopgaven op niveau 3 (een functie in stappen, een tabelraadsel, zelf een voorbeeld bedenken, het onbekende getal, drie tarieven, machines in een fabriek).
- **Contexten** (eigen, prijzen verzonnen): in alle pakketten een lift, de batterij van een gsm, een zweefvlieger, een springkasteel, een fietskoerier, soep in porties, verpakkingsmachines. Pakket 1-5: een moestuin tegen een muur, een blok ijs, een vliegtuig dat daalt, een deelauto, grasmaaiers, dozen, siroop, een kaart. Pakket 6: kleurcrème in een kapsalon, een squashterrein, een buffet, een zwembad in een wellnesscentrum, broodjes, een ijskar, een cadeaubon, een feestzaal. Pakket 7: grind kiepen, verf, een bouwkraan, laswerk, een stalen rail, een minigraver, een drukmachine, tape, twee hoogwerkers, stroom en weerstand, druk op een voetplaat, een houten gevel. Pakket 6-7: een lidkaart, een slotenmaker.
- **Nagerekend:** elk antwoord en elke `nakijken` komt uit een script (scratchpad, niet in de repo): functiewaarden, rico's, voorschriften, nulwaarden, snijpunten en oplossingen met SymPy, de figuren uit dezelfde gegevens als de antwoorden. `Opmaak/controleer-bank.py Functies`: 0 fouten. Een script vergeleek de formules en reeksen van zeven woorden met de hoofdstukken en oefeningen van alle cursussen van de 2de graad, ook de bundels; vervangen zijn onder meer een grafiek met $y = 2$ met dezelfde oplossingen als `h3-gelijkc`, $f(x) = g(x)$ met dezelfde oplossing als in het boek, $\tfrac 8x = -2$, $\tfrac{20}{x}$ met dezelfde oplossingen als in het boek, een reeks drillfuncties en vraagzinnen, en contexten die het boek al heeft: de spoed van een schroefdraad (`h1-o33`), een fietsenmaker (sectie 3.1 van pakket 6-7), twee koelcellen (te dicht bij het probleem van pakket 6) en een toerental maal diameter (het probleem van hoofdstuk 4). Pakket 1-7 zijn gebouwd (`--versie oefenbundel`) zonder fouten, ongedefinieerde verwijzingen of `Overfull \hbox`; in pakket 1-6 meldt het log één `Overfull \vbox` van 2,9 pt in de output-routine. De pagina's van pakket 4 (alle) en van pakket 1, 5, 6 en 7 (een deel) zijn bekeken als PNG. De `gen/` van het handboek (pakket 4) is ongewijzigd.
- **Onzeker:** de tolerantie bij het aflezen (0,2 op een rooster van 1); of pakket 6-7 de denkopgaven aankan; de lengte van de drill (hoofdstuk 2 heeft 96 tot 106 deelvragen); gegevens uit de praktijk (de rek van een rail, het verbruik van tape, de druk die een vloer verdraagt).

## Na te kijken

- **Oefenbundel:** nalezen door een leerkracht, vooral de vraagstukken en contexten van pakket 6 en 7, de toleranties bij het aflezen en de denkopgaven.
- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Het nieuwe voorbeeld van de laadplank** (sectie 2.1): eigen keuze; de rico $\tfrac16$ van de voorkant komt nu alleen in 2.2.1 en bij het probleem.
- **Nummers van de opdrachten** in hoofdstuk 3 zijn veranderd (twee keer twee opdrachten van plaats gewisseld); de ids blijven.
- **Pagina's met witruimte die blijft:** het einde van een sectie (de volgende begint op een nieuwe pagina), vooral na sectie 2.1 (twee derde van een pagina leeg) en na 1.2 en 2.3 (een halve pagina), en *Terug naar het probleem* van hoofdstuk 2 alleen op een pagina. Het schema *Fout? Herhaal* staat in elk hoofdstuk met de laatste testvragen op een eigen pagina.

## Controle

De uitkomsten zijn twee keer nagerekend met Python en SymPy: bij de eerste versie, en op 1 december 2026 opnieuw (zie *Tweede versie*). Afgelezen waarden liggen op knooppunten van de grafieken, of staan er met "ongeveer" bij. Alle vijf pakketten bouwen zonder fouten (geen `!`, geen `undefined`, geen Overfull groter dan 2pt), en de oplossingen-PDF's bevatten geen "??". Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
