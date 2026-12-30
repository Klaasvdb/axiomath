# Eerstegraadsvergelijkingen: bron

Bron van het handboek Algebra/Eerstegraadsvergelijkingen van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan het leerplan (24 november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Vergelijkingen en vraagstukken | `hoofdstukken/01-vergelijkingen.tex` | 1-7 |
| 2. Ongelijkheden en intervallen | `hoofdstukken/02-ongelijkheden.tex` | 1-5 |
| 3. Formules omvormen | `hoofdstukken/03-formules-omvormen.tex` | 1-7 (in 6-7 hoofdstuk 2) |

De titels zijn korter dan in het voorstel ("Eerstegraadsvergelijkingen en vraagstukken" past niet op de hoofdstukband; de titel van het boek zegt al dat het over de eerste graad gaat).

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`:

- `\balans{zakjes links}{blokjes links}{zakjes rechts}{blokjes rechts}`: een balans in evenwicht, het beeld van de voorkant, voor de rekenregels in hoofdstuk 1;
- `\getallenas`, `\ivdeel`, `\haakl`, `\haakr`: een getallenas met een interval erop, met dezelfde haken als in de notatie;
- `\ivgg`, `\ivoo`, `\ivgo`, `\ivog`, `\pinf`, `\minf`: intervallen in de Vlaamse notatie ($]a, b]$ enz.), met de juiste spatiëring rond de haken en het minteken; `\R`;
- `\naast`, `\figuren`, `metgrafiek` en `stappenvrij` uit Integralen. De rest van `notatie.tex` van Integralen is weggelaten.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 177 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst (`vergelijking oplossen`, `balans`, `oplossing controleren`, `haakjes`, `breuken`, `kommagetallen`, `aantal oplossingen`, `parameter`, `vertalen`, `vraagstuk`, `procenten`, `btw`, `omslagpunt`, `afronden`, `leeftijden`, `opeenvolgende getallen`, `gemiddelde`, `beweging`, `meetkunde`, `ongelijkheid`, `interval`, `teken omkeren`, `dubbele ongelijkheid`, `stelsel`, `rekenregels`, `formule omvormen`, `letter in de noemer`, `kwadraat`, `derde macht`, `buiten haakjes`, `formule gebruiken`, `fysica`, `rekenblad`, `praktijkopdracht`), met `context`, `bewijs`, `fout zoeken`, `waar of niet waar`, `denkopgave` en `voorkennis`; 114 hebben `sectie` (hoofdstuk 3 niet: de nummering van de secties verschilt per pakket). 316 van de 536 deelvragen met een antwoord hebben `nakijken`: 150 voorgesteld door een script uit het antwoord van het boek en nagelezen (135 ongewijzigd; 12 verbeterd: een omvorming in de vorm van het boek, zoals `(s - 50)/12` in plaats van `s/12 - 25/6`, en `tol` bij een bedrag of BMI die afgerond moet worden; 3 geschrapt: *werk uit* in de opwarmer, waar de opgave zelf als antwoord aanvaard zou worden), 169 nieuw met de hand (een enige oplossing $V = \{a\}$ als `getal`, een breuk met vier decimalen en `tol: 0.001`; omgevormde formules als `uitdr`, ook in meer letters; aantallen en bedragen uit vraagstukken, afgerond in de richting die de vraag vraagt; twee of meer uitkomsten als `getallen`, met `volgorde: vrij` als de vraag de volgorde niet vastlegt; ja of nee, juist of fout als `waar`), alle herrekend in Python: de oplossingen met sympy, de omvormingen door ze in de formule in te vullen. Zonder `nakijken` blijven $V = \R$ en $V = \emptyset$, intervallen en ongelijkheden als antwoord, besprekingen met een parameter, *vorm om en bereken* met formule en getal in één antwoord, tijdstippen, formules in een rekenblad en antwoorden met tekst. Het boek verandert er niet door.

## Opbouw

- **Hoofdstuk 1.** Probleem: hoeveel kost de bus van de schoolreis (een vierde betaalt de school)? Vergelijking, oplossing en controle; de rekenregels één voor één met de balans (optellen, vermenigvuldigen met een getal verschillend van 0, en waarom niet 0); herleiden tot $ax = b$; haakjes; breuken met het kgv; strijdige en identieke vergelijkingen; vraagstukken (van tekst naar wiskundetaal, de werkwijze, rechthoek, korting, leeftijden).
- **Hoofdstuk 2.** Probleem: vanaf hoeveel bezoeken is een fitnessabonnement goedkoper? Ongelijkheid en oplossing; intervallen (begrensd en onbegrensd) met notatie en getallenas; de rekenregels één voor één (optellen, vermenigvuldigen met een positief getal, met een negatief getal: het teken keert om, met de spiegeling op de getallenas); herleiden; geen of alle oplossingen; in pakket 4-5 dubbele ongelijkheden en ongelijkheden met een parameter, in pakket 5 ook een stelsel van twee ongelijkheden; vraagstukken (minstens, hoogstens, en afronden in de goede richting).
- **Hoofdstuk 3.** Probleem: vijf temperaturen in graden Fahrenheit omzetten. Omvormen als "dezelfde stappen met letters" (getallen en letters naast elkaar); twee stappen in de omgekeerde volgorde; breuken; de letter in de noemer; een kwadraat (met de bewegingsenergie als voorbeeld uit de fysica); in pakket 5 een derde macht met de derdemachtswortel; formules gebruiken (winst, eenheden). Opdrachten met onder meer de wet van Ohm, dichtheid, druk en de stelling van Pythagoras.

## Leerplan

Getoetst op 24 november 2026 aan de geldende KOV-leerplannen 2de graad D (niet in de repo; alleen de nummers):

| Pakket | Leerplan (versie) | H1 vergelijkingen | H2 ongelijkheden | H3 formules omvormen |
|---|---|---|---|---|
| 1 Basis | II-Wis-d (oktober 2024, D/2024/13.758/063) | LPD 14 | LPD 15 | LPD 16 |
| 2 B+ | II-Wis'-d (oktober 2024, D/2024/13.758/064) | LPD 14 | LPD 15 | LPD 16 |
| 3 B+S' | II-WisS'-d (juni 2024, D/2024/13.758/066) | LPD 14 | LPD 15 | LPD 16 |
| 4 B+S | II-WisS-d (oktober 2024, D/2024/13.758/350) | LPD 18 | LPD 19 | LPD 20 |
| 5 B+S'' | II-WisS''-d (oktober 2024, D/2024/13.758/351), met het servicedocument voor 5 uur | LPD 18 | LPD 19 | LPD 20 |

Elk leerplan heeft drie doelen in de rubriek "Eerstegraadsvergelijkingen, -ongelijkheden en omvormen van formules", één per hoofdstuk. De doelen en de wenken zijn in de vijf leerplannen gelijk, op deze verschillen na:

- **Pakket 4:** bij LPD 18 en 19 een *extra* (verder dan het doel minimaal vraagt): vergelijkingen en ongelijkheden met één parameter bespreken.
- **Pakket 5:** bij LPD 18 en 19 als *wenk*: vergelijkingen en ongelijkheden met één parameter bespreken, en stelsels van eerstegraadsongelijkheden in één onbekende. Het servicedocument voor 5 uur maakt daar niets van verplicht, maar wel de derdemachtswortel (bij het rekenen met reële getallen), en vraagt vraagstukken die tot een vergelijking, ongelijkheid of stelsel leiden.
- **Samenhang met Natuurwetenschappen** bij LPD 16 / 20 (formules gebruiken bij fysische problemen), in alle pakketten.

Wenken in alle leerplannen: de balans om de rekenregels te duiden (H1); de oplossing van een ongelijkheid op de getallenas en als interval (H2); vergelijkingen en ongelijkheden eventueel samen met het grafisch oplossen bij eerstegraadsfuncties aanbrengen (didactische keuze: dit handboek werkt algebraïsch, het grafisch oplossen hoort bij Functies); bij het omvormen lineaire en zuiver kwadratische verbanden, met formules uit de 1ste en 2de graad, bv. oppervlakte, goniometrische getallen, Pythagoras (H3, behalve de goniometrische getallen: Driehoeksmeting komt later); omvormen ook later oefenen telkens als er een formule bijkomt (vermeld in de leerkrachtenversie). Geen keuzedoelen en geen B-doelen over dit onderwerp.

## Verschillen per pakket

Pakket 1, 2 en 3 hebben dezelfde inhoud.

| Onderdeel | 1 | 2 | 3 | 4 | 5 | Reden |
|---|---|---|---|---|---|---|
| H1: vergelijkingen met een parameter (subsectie, twee voorbeelden, korte oefening, opdracht, testvraag) | | | | x | x | extra bij LPD 18 (pakket 4), wenk bij LPD 18 (pakket 5) |
| H1: opdracht over het aantal oplossingen van $ax + b = cx + d$ (redeneren) | | | | | x | niveau 3 |
| H2: dubbele ongelijkheden (subsectie, twee voorbeelden, korte oefening, twee opdrachten, testvraag) | | | | x | x | pakket 5: wenk stelsels van ongelijkheden; pakket 4: uitbreiding (zie Open) |
| H2: stelsel van twee ongelijkheden (doorsnede; uitleg, voorbeeld, korte oefening, opdracht) | | | | | x | wenk bij LPD 19 |
| H2: ongelijkheden met een parameter (subsectie, voorbeeld, werkwijze, korte oefening, opdracht, testvraag) | | | | x | x | extra bij LPD 19 (pakket 4), wenk bij LPD 19 (pakket 5) |
| H2: opdracht: bewijs dat het gemiddelde van $a$ en $b$ ertussen ligt | | | | | x | niveau 3, bewijzen (B1) |
| H3: een derde macht (subsectie met de derdemachtswortel, voorbeeld, korte oefening, opdracht, testvraag) | | | | | x | de leerlijn voor 5 uur voert de derdemachtswortel in; dit is een toepassing |
| H3: de letter staat twee keer, buiten haakjes brengen (subsectie, voorbeeld, korte oefening, opdracht, testvraag) | | | | x | x | uitbreiding (zie Open) |
| H3: eenparig versnelde beweging (opdracht) | | | | x | x | uitbreiding, samenhang met de fysica |
| H3: opdracht met de lenzenformule | | | | | x | niveau 3 |

Voor alle pakketten (sinds de toetsing): in H3 het voorbeeld met de bewegingsenergie (bij "Een kwadraat"; vroeger alleen pakket 4-5), de opdracht over bewegingsenergie, en een opdracht met de stelling van Pythagoras (formule gegeven in de opgave). Reden: de samenhang met formules uit de fysica en de wenk over Pythagoras. Het schema Fout? Herhaal kiest de testvragen per pakket met `\alleenvoor`.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd en elke pagina van de handboeken van pakket 1, 4 en 5 bekeken (pakket 2 en 3 zijn op de voorkant na tekst voor tekst gelijk aan pakket 1), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies.

- **Hoofdstuk 1.** De opdrachten met "Los op" (nu 18 en 20 in pakket 1) stonden naast elkaar: `h1-o9` (zwembad) staat er nu tussen. Sectie 4 begint met een vraag. In opdracht `h1-o16` b (gelijkbenige driehoek) leken de labels $2x - 10$ onder de basis zijlengtes, terwijl het hoeken zijn: nu met boogjes en een gradenteken. Een paar zinnen zijn ingekort (onder meer in 1.1.3, 1.3.1 en voorbeeld *moestuin*) en de korte oefening `h1-aantal` staat in drie kolommen, zodat er geen bijna lege pagina's meer zijn na sectie 1 en 3 en voorbeeld *moestuin* niet meer een halve pagina openlaat.
- **Hoofdstuk 2.** De rekenregels "Vermenigvuldig of deel je beide leden ... door" werden "Vermenigvuldig je beide leden ... met ..., of deel je ze erdoor". De figuur bij het stelsel van twee ongelijkheden (pakket 5) toonde alleen de uitkomst: nu de twee oplossingen boven elkaar en hun doorsnede op de as. De opdrachten van niveau 2 staan beter door elkaar (de zes vraagstukken stonden na elkaar, twee keer "Los op" naast elkaar). Sectie 1 begint met een vraag. In `h2-o12` en `h2-o13` stond een afgeronde grens ($x \geqslant 17{,}3$, $x \geqslant 71{,}7$; nu $17{,}33\ldots$ en $71{,}66\ldots$), in de antwoorden van `h2-o14` en `h2-t7` "vanaf meer dan" (nu "bij meer dan").
- **Hoofdstuk 3.** Het theoriekader bij *omvormen* bevatte ook hoe je het doet (rekenregels, niet delen door 0): dat staat nu als uitleg onder het kader, dat alleen de definitie houdt. Op niveau 1 stonden vijf opdrachten "Vorm om naar de letter tussen haakjes" na elkaar: ze zijn samengevoegd tot twee gemengde bundels van 15 deelvragen, `h3-o1` (één of twee stappen, met de delen van `h3-o2`) en `h3-o4` (breuken, letter in de noemer, kwadraat, met de delen van `h3-o5` en `h3-o6`), met de context `h3-o3` ertussen; de ids `h3-o2`, `h3-o5` en `h3-o6` bestaan niet meer. Sectie 1 begint met een vraag. In het trapezium staat $h$ niet meer tegen de schuine zijde. Breuken in lopende tekst (`h3-o11`, `h3-o16`, `h3-o24`) met `\tfrac`: in `h3-o16` raakte de noemer de regel eronder.
- **Nagerekend:** 458 controles met SymPy en Python (scratchpad, niet in de repo): 231 deelvragen automatisch uit de LaTeX van opgave en antwoord (vergelijkingen, ongelijkheden, dubbele ongelijkheden en stelsels als interval, omgevormde formules door ze in te vullen in de opgave), de rest met een eigen berekening per oefening (vraagstukken, parameters voor 25 waarden van de parameter, afrondingen, contexten), en de getallen in de voorbeelden, de tabellen en de figuren (balansen, grafiek van de fitnesszalen en van Celsius-Fahrenheit, de hoeken van de driehoek in `h1-o16`). Alle antwoorden en uitwerkingen klopten; alleen de twee afgeronde grenzen hierboven waren onnauwkeurig. Het bewijs in `h2-o24` is nagelezen.
- De noten voor de leerkracht gebruikten al `\doelen{…}`. Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt.

## Dubbele finaliteit (pakket 6-7)

Status: tweede versie (23 dec 2026: nagelopen tegen de ontwerpregels, nagerekend, gebouwd met GO!, het handboek bekeken; wat veranderd is, staat in `DONE.md`), nog na te lezen door een leerkracht. Leerplan: LPD 12 en 13 in pakket 6 (II-Wis-da, januari 2024), LPD 13 en 14 in pakket 7 (II-WisS-da, oktober 2024). Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk. Pakket 6 en 7 hebben dezelfde leerstof; ze verschillen in het probleem van H2, de eigen opdrachten en de praktijkopdracht.

| Hoofdstuk in D/A | Wat D/A van pakket 1 overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Vergelijkingen en vraagstukken | sectie 1-3 (balans, rekenregels, haakjes, breuken, geen of oneindig veel oplossingen), het vraagstuk met de moestuin | eigen probleem (een factuur met onleesbare cijfers); eigen sectie 4: prijzen per uur en per stuk, btw en korting als factor, de prijs zonder btw, *Wanneer is het evenveel?* (omslagpunt, met een tabel in een rekenblad), *Afronden in de goede richting* (hoogstens en minstens) | 2, 11, 26, 9 |
| 2. Formules omvormen (`03-…`) | alles van pakket 1 | eigen probleem per pakket (oven in °F; stroom op één zekering), *Een formule in een rekenblad*, de Praktijkopdracht | 2, 8, 22 (pakket 7: 23) + praktijkopdracht, 8 |

Handboek 37 pagina's, leerkrachtenversie 41 (6) en 40 (7), zelfstudie 44.

### Keuzes

- **Geen hoofdstuk over ongelijkheden.** Het D/A-leerplan vraagt ongelijkheden alleen grafisch, bij de eerstegraadsfuncties. Vragen als *vanaf hoeveel is A goedkoper?* lossen we op met het omslagpunt en een controle aan beide kanten. Daardoor is `03-formules-omvormen.tex` in D/A hoofdstuk 2.
- **Varianten met hetzelfde id** (`pakketten: [6, 7]`): `h1-vertaal`, `h1-vraagstuk`, `h1-t5`, `h1-t6`, en `h3-praktijk` (een per pakket). Ook `vb:h1-vertaal`, `vb:h1-terug`, `vb:h1-korting` en `vb:h3-terug` bestaan in een D/A-variant.
- **Zuivere getallenraadsels en leeftijden vallen weg**, in de plaats komen contexten uit de richtingen. De technische opgaven (los op, vorm om) blijven.
- **Pythagoras** staat alleen als gegeven formule in een opdracht: Driehoeksmeting volgt in D/A in het 4de jaar.

### Na te kijken

- **Tekst en niveau,** door een leerkracht D/A: vooral of vergelijkingen met twee breuken en de strijdige en identieke vergelijkingen niet te zwaar zijn.
- **Gegevens uit de praktijk,** door een vakleerkracht: de mortel- en betonverhoudingen (er is gerekend alsof het volume de som van de delen is), cement 1,4 kg per liter, de grens van 10 mm voor een zinken goot, de helling voor rolstoelen (5 %), de bakkerspercentages, de factor 3,5 voor de verkoopprijs, het kookverlies, de vuistregel voor de hartslag, de standen van de draaibank. De btw-tarieven (6, 12 en 21 %) kunnen veranderen. Alle prijzen zijn verzonnen.
- **ICT:** de namen van de functies in het rekenblad (`AFRONDEN.NAAR.BOVEN`, `WORTEL`) zijn die van een Nederlandstalige versie; niet getest in elk programma.
- **Schikking:** het schema *Fout? Herhaal* van hoofdstuk 1 staat alleen op een pagina.
- **Feedback:** opgehaald op 23 dec 2026, geen opmerkingen over pakket 6-7.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`. De oefenbundel kwam later (23 dec 2026, zie *Oefenbundel*).

### Controle

Met een Python-script: per pakket 122 en 127 vergelijkingen in de uitwerkingen met de gevonden oplossing ingevuld, en ruim 200 berekeningen in de tekst, antwoorden en uitwerkingen nagerekend; alles klopt. De logs hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt op de gedeelde pagina *Zo werk je met dit boek*). De pagina's van beide handboeken zijn bekeken; van de andere versies een steekproef.

## Oefenbundel

Eerste versie (23 dec 2026), op 29 dec 2026 nagelezen en nagerekend met Claude (zie *Nagelezen*), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` met de labels van het boek, en in hoofdstuk 1 en 2 `sectie` (de nummers zijn in alle pakketten dezelfde). Hoofdstuk 3 heeft geen `sectie`, zoals de oefeningen van het boek: in pakket 6-7 is het hoofdstuk 2. Gemengd heeft `hoofdstukken`; wat `02-ongelijkheden` nodig heeft, valt in pakket 6-7 vanzelf weg. Wat pakket 6-7 niet ziet (getallenraadsels, leeftijden, opeenvolgende getallen en de andere klassieke vraagstukken), heeft `pakketten: [1, 2, 3, 4, 5]`; de parameter, dubbele ongelijkheden en de letter twee keer `[4, 5]`, het stelsel van ongelijkheden en de derde macht `[5]`; de btw, het omslagpunt, afronden in de goede richting en het rekenblad `[6, 7]`, eigen contexten `[6]` of `[7]`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | P1 | P2 | P3 | P4 | P5 | P6 | P7 |
|---|---|---|---|---|---|---|---|
| `01-vergelijkingen.yaml` | 126 | 126 | 126 | 134 | 134 | 126 | 126 |
| `02-ongelijkheden.yaml` | 117 | 117 | 117 | 131 | 134 | – | – |
| `03-formules-omvormen.yaml` | 105 | 105 | 105 | 113 | 119 | 115 | 115 |
| `gemengd.yaml` | 39 | 39 | 39 | 39 | 39 | 35 | 35 |
| **Totaal** | **387** | **387** | **387** | **417** | **426** | **276** | **276** |
| Niveau 1/2/3 | 168/179/40 | 168/179/40 | 168/179/40 | 168/196/53 | 168/202/56 | 114/137/25 | 114/137/25 |
| Met `nakijken` | 322 | 322 | 322 | 339 | 345 | 268 | 268 |

De getallen zijn deelvragen, na de keuze per pakket (106 tot 120 oefeningen in pakket 1-5, 76 in pakket 6-7). `nakijken` (pakket 4; pakket 6): 165 en 139 getallen, 76 en 75 uitdrukkingen (`uitdr`, met `letter` als er maar één letter in staat), 41 en 31 meerkeuze, 46 en 21 waar of niet waar, 11 en 2 lijsten van getallen. Een oplossing van een vergelijking is een `getal` (een breuk met 7 decimalen en `tol: 0.000001`), een omgevormde formule een `uitdr` in de schrijfwijze van een rekenmachine, een aantal uit een vraagstuk het getal na het afronden in de richting die de vraag vraagt, met een eenheid waar het antwoord er een heeft. Zonder `nakijken` blijven, zoals in het boek, intervallen en ongelijkheden als antwoord ($V = \R$, $V = \emptyset$ en een interval: alleen *hoeveel oplossingen* en *het grootste of kleinste gehele getal* zijn nagekeken), besprekingen met een parameter, zelf te bedenken vergelijkingen, formules in een rekenblad en antwoorden met tekst. Daarom heeft hoofdstuk 2 minder `nakijken` (65 tot 68 van 117 tot 134).

- **Volgt het handboek:** hoofdstuk 1 (een oplossing controleren, oplossen met de rekenregels, haakjes, breuken en kommagetallen, geen of oneindig veel oplossingen, het getal $a$ zoeken als de oplossing gegeven is; pakket 1-5 getallenraadsels, opeenvolgende getallen, leeftijden, procenten, meetkunde, een gemiddelde, beweging en twee soorten; pakket 4-5 de parameter; pakket 6-7 een vast bedrag en een prijs per stuk, de btw, het omslagpunt en afronden in de goede richting), hoofdstuk 2 (intervallen in woorden, als ongelijkheid en op de getallenas, van tekst naar ongelijkheid, oplossen met en zonder omkeren van het teken, haakjes en breuken, geen of alle oplossingen, vraagstukken met *minstens* en *hoogstens*; pakket 4-5 dubbele ongelijkheden en de parameter, pakket 5 het stelsel), hoofdstuk 3 (omvormen in één en twee stappen, breuken, de letter in de noemer, een kwadraat, invullen, omvormen en gebruiken; pakket 4-5 de letter twee keer, pakket 5 de derde macht, pakket 6-7 het rekenblad).
- **Extra oefeningen (29 dec 2026):** 15 per hoofdstuk, voor de oefeningendatabank, met figuren, grafieken en tabellen, meerkeuze, foute stappen zoeken en `fouten` met uitleg. Nieuwe contexten: hoofdstuk 1 kaders aan een muur, zeewater, een gewone en een elektrische fiets, een pad rond een vijver, mengen in delen, een jobstudent, een koelwagen, een ijssalon; hoofdstuk 2 eierklassen, kaarsen, een jobstudent, siroop, een groepstarief, een loopwedstrijd, een trap (pakket 4-5); hoofdstuk 3 een lening, stapelstoelen, een decorkader, een microgolfoven, een lamp boven een tafel, een volleybalveld, een klusjesman met een rekenblad (pakket 6-7), een menuprijs (pakket 6), een kabel naar een tuinhuis (pakket 7). Hoofdstuk 1 en 2 zijn daardoor langer dan de richtwaarde van 60 tot 100 deelvragen, hoofdstuk 3 iets langer.
- **Soorten:** drill in reeksen (`meng:` zet de reeksen met dezelfde opdracht in de versie door elkaar samen: `los`, `haakjes`, `breuken`, `omvorm`, `omvorm2`), meerkeuze (hoeveel oplossingen, welk contract, welke getallen), waar of niet waar, zoek de fout (met de juiste oplossing of formule als `nakijken`), vraagstukken, en denkopgaven op niveau 3 (zelf een vergelijking of ongelijkheid bedenken, redeneren over oplossingen en over ongelijkheden, een zak gemengd snoep, een regenton, de bespreking van $ax - 2 = x + a$, een taartenafdeling die winst wil maken, $A$ in functie van $d$, Fahrenheit uit Kelvin, het kortingspercentage uit $N = O(1 - \tfrac{p}{100})$, $a(x - b) = c(x + b)$ naar $x$, een gemiddelde ophalen met toetsen van 18).
- **Contexten** (eigen, prijzen verzonnen): in alle pakketten een zwembad dat een pomp leegmaakt, een gsm-batterij, een kast verschuiven ($W = F \cdot s$), een ruit, een vat onder een kraan, een prisma, een zonnebloem, een deelfiets. Pakket 1-5: een spaarpot met munten, een boot op een rivier, een tuin met een poort, een vierhoek, opa en zijn kleinzoon, schoenen in de solden, een gemeente die groeit, een huur die twee keer stijgt, een fietsenstalling, een kabelbaan, broodjes en een treinkaart, een gelijkbenige driehoek, een belabonnement voor Canada, drie vriendinnen die verdelen. Pakket 6-7: een glazenwasser, het recyclagepark, een tablet, een traiteur, een loodgietersfactuur met btw, energiecontracten van een schoenmaker, behang, bussen voor een schoolreis, koffie, een korting van 15 % of 20 euro, een fietskoerier, een dj, een kaas, een stofzuiger, een tuinman, T-shirts bedrukken. Pakket 6: een kapster, een hotel, een cateraar. Pakket 7: kabel voor stopcontacten en lichtpunten, stenen voor een muur.
- **Nagerekend:** elk antwoord en elke `nakijken` komt uit een script (scratchpad, niet in de repo): de oplossingen met SymPy (`solve`, en `solve_univariate_inequality` voor de intervallen), elke omvorming door ze in de formule in te vullen (SymPy), de parameters door alle gehele waarden van $-20$ tot 20 te proberen, de afrondingen met een assert per vraagstuk. `Opmaak/controleer-bank.py Eerstegraadsvergelijkingen`: 0 fouten (alle `uitdr` vergeleken; niet vergeleken: drie antwoorden met een tussenstap). Een script vergeleek de formules en reeksen van zeven woorden met de hoofdstukken en oefeningen van alle cursussen van de 2de graad; vervangen zijn onder meer een jas in de solden en een bestelwagen huren (voorbeelden van hoofdstuk 1), een herstelling met btw (`h1-t6`), een taxi met instapkosten en koffiebonen mengen (*Stelsels*), drie opeenvolgende even getallen en een loodgieter met $K = 45 + 38u$ (*Kernvaardigheden 3de jaar*), een fotograaf, een lift met dozen, een rechthoek met een gegeven omtrek, een zaal en een dj (`h2-o13`), $a^2 < b^2$ (`h2-o22`), $P = U \cdot I$ en $P = \tfrac{U^2}{R}$ (`h3-o34`), de BMI (`h3-o31`), $ax + b = cx + d$ (`h1-o26`) en $3x - 5 > 7$. Wat overblijft, zijn standaardformules ($A = \pi r^2$, $V = l \cdot b \cdot h$, $F = 1{,}8\,C + 32$) en vaste vraagzinnen (*Vorm om naar de letter tussen haakjes*). Pakket 1-7 zijn gebouwd (`--versie oefenbundel`) zonder fouten, ongedefinieerde verwijzingen of `Overfull`; de pagina's van pakket 5 en 6 zijn bekeken als PNG. De `gen/` van het handboek (pakket 4) is ongewijzigd.
- **Nagelezen (29 dec 2026):** alle oefeningen met hun antwoord, in pakket 5, 6 en 7 (samen alle oefeningen), en alle `nakijken` en `fouten` opnieuw nagerekend met een eigen script (niet in de repo). Geen antwoord was fout. Aangepast: vragen met meer dan één verdedigbaar antwoord (`b1-korting` in hele euro's, de keuze *een interval* in `b2-geenalle`, *als het bestaat* in `b1-kies`), contexten die niet klopten met de praktijk (`b1-omslag`, `b1-koerier`, `b2-tarieven`, `b3-p7-stenen`, `b3-plant`, `b3-zwembad`), en `b3-p6-catering`, die de getallen van het voorbeeld met het jeugdhuis (hoofdstuk 1) had.
- **Gegevens met een bron (december 2026):** 6 % btw op afhaalmaaltijden (de verhoging naar 12 % is [uitgesteld](https://bncx.be/kennisbank/btw-tarieven-horeca): kijk dit elk jaar na; dat het ook geldt voor een traiteur die levert zonder bediening, is niet bij de FOD Financiën nagekeken); [58](https://nbd-online.nl/download/35421-BRICKS-basics) tot [63](https://www.knb-keramiek.nl/media/35742/knb_infoblad_15_materiaalhoeveelheden_voor_baksteenmetselwerk.pdf) stenen per m$^2$ voor dikformaat, in de bundel 60; een zonnebloem groeit in de eerste weken [ongeveer 20 tot 40 cm per week](https://blogs.sas.com/content/iml/2018/10/10/fit-growth-curve-sas.html); $p = 1013 - 0{,}12h$ hPa geeft op 500 m 953 hPa, de standaardatmosfeer 955 hPa (alleen voor kleine hoogtes).
- **Onzeker:** of pakket 6-7 `b1-kies` (het getal $a$ zoeken als de oplossing gegeven is) aankan; de lengte van de drill (hoofdstuk 1 heeft 96 tot 103 deelvragen). Zonder bron: de kapster met 5 minuten opruimen, het verbruik van de schoenmaker, 5,50 euro per levering voor de fietskoerier, het vaste bedrag per beurt op het recyclagepark, de meters kabel per stopcontact.

## Na te kijken

- **Oefenbundel:** nalezen door een leerkracht, vooral de vraagstukken en contexten van pakket 6 en 7 en de denkopgaven.
- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nummers van de opdrachten** zijn veranderd (herschikt en in hoofdstuk 3 samengevoegd); de ids blijven, behalve de drie samengevoegde.
- **Pagina's met witruimte die blijft:** het einde van een sectie (de volgende begint op een nieuwe pagina), vooral na sectie 2.2 en 3.2 (in pakket 1-3 en 4 een halve pagina), en in pakket 4 staat het schema *Fout? Herhaal* van hoofdstuk 2 alleen bovenaan een pagina. In de bundel `h3-o4` liggen de rijen met breuken dicht op elkaar (drie kolommen).

Beslist door het leerplan (24 november 2026):

- **Ongelijkheden en intervallen in pakket 1:** ja, LPD 15.
- **Pakket 1 lichter dan 2 en 3?** Nee: de drie doelen en wenken zijn in Basis, B+ en B+S' gelijk.
- **Parameter in pakket 4 en 5:** ja, als extra (4) en als wenk (5), voor vergelijkingen én ongelijkheden. De ongelijkheden met een parameter ontbraken en zijn toegevoegd.
- **Stelsels van ongelijkheden in pakket 5:** wenk; toegevoegd naast de dubbele ongelijkheden.
- **Vierkantswortel bij $A = \pi r^2$:** binnen het leerplan (zuiver kwadratisch).
- **Derde macht:** de leerplannen van 2024 noemen alleen lineaire en zuiver kwadratische verbanden; alleen pakket 5 krijgt een derde macht, omdat het servicedocument voor 5 uur de derdemachtswortel invoert. Het hoofdstuk legt die kort zelf uit, zodat het niet afhangt van de volgorde van de handboeken.
- **LPD per hoofdstuk:** 14, 15, 16 (pakket 1-3) en 18, 19, 20 (pakket 4-5), één doel per hoofdstuk: de nummers die er al stonden, klopten.

Open (het leerplan beslist het niet):

- **Uitbreidingen die geen leerplan vraagt of uitsluit:** dubbele ongelijkheden in pakket 4, de letter twee keer in een formule (pakket 4-5), de eenparig versnelde beweging (4-5) en de lenzenformule (5). Didactische keuze, behouden.
- **Economische formules in pakket 3:** het leerplan zegt er niets over; didactische keuze.
- **Notatie.** Intervallen in de Vlaamse notatie, met de haken naar buiten bij een open grens ($]a, b[$), en op de getallenas met dezelfde haken. Scholen die bolletjes (vol of open) gebruiken, kunnen dat in `\haakl` en `\haakr` aanpassen. De oplossingsverzameling heet $V$, met $V = \emptyset$ en $V = \R$. Het leerplan vraagt geen systematische dubbele pijl bij het oplossen; het boek gebruikt $\iff$ alleen in de kaders met de rekenregels.
- **Woorden.** "Strijdige vergelijking" en "identieke vergelijking" (andere boeken zeggen ook "onmogelijke vergelijking" of "identiteit"); "een term overbrengen"; "gelijkwaardige vergelijkingen"; "quitte spelen".
- **Contexten met afgeronde of vereenvoudigde gegevens:** de schoenmaat $S = 1{,}5\,l + 2$ is een vuistregel; de temperatuur daalt gemiddeld ongeveer $6{,}5\,^\circ$C per km; de dichtheden van goud (19,3 g/cm$^3$) en ijzer (7,9 g/cm$^3$); alle prijzen zijn verzonnen. De formule $F = 1{,}8C + 32$ is exact.
- **Afronden in de context.** Bij de vaas (H3, opdracht met $V = \pi r^2 h$) staat "minstens", dus wordt 12,73 naar boven afgerond tot 12,8~cm. Bij de taxi (H2) staat "ongeveer 14,4 km".
- **Balans.** In de figuren staan de zakjes en blokjes op twee schaaltjes bovenop de arm (geen hangende schalen), zodat touwtjes en blokjes niet door elkaar lopen. Een strijdige vergelijking krijgt bewust geen balans: een balans in evenwicht zou daar misleiden.

## Controle

Alle vergelijkingen, ongelijkheden en omvormingen zijn twee keer nagerekend: bij de eerste versie, en op 1 december 2026 opnieuw (zie *Tweede versie*). Bewijzen, uitlegvragen en zelf te bedenken vergelijkingen zijn niet nagerekend. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
