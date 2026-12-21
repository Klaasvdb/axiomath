# Kansrekenen: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Kansrekenen, voor pakket 1 tot 4 (doorstroom) en 5 tot 8 (dubbele finaliteit, D/A) van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026) voor pakket 1-4 en eerste versie (8 december 2026) voor pakket 5-8, nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1, 2, 3 | Pakket 4 | Pakket 5-8 (D/A) |
|---|---|---|---|---|
| Kans | `hoofdstukken/01-kans.tex` | hoofdstuk 1, zonder combinaties, met een simulatie op een rekenblad (LPD 17, 29, 35); pakket 3 met het bewijs van de algemene somregel | hoofdstuk 1 (LPD 48) | hoofdstuk 1, met eigen D/A-delen (LPD 10, 19, 13, 19) |
| Voorwaardelijke kans | `hoofdstukken/02-voorwaardelijke-kans.tex` | hoofdstuk 2, zonder de kanswetten als theorie | hoofdstuk 2 (LPD 48) | niet |
| Boomdiagrammen | `hoofdstukken/02-boomdiagrammen.tex` | niet | niet | hoofdstuk 2 (alleen D/A) |
| Toevalsvariabelen | `hoofdstukken/03-toevalsvariabelen.tex` | niet | hoofdstuk 3 (wenken bij LPD 49) | niet |
| De binomiale verdeling | `hoofdstukken/04-binomiale-verdeling.tex` | niet | hoofdstuk 4 (LPD 49) | niet |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 1 (Basis)](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Data en onzekerheid/Kansrekenen/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Data en onzekerheid/Kansrekenen/README.md>) en [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Data en onzekerheid/Kansrekenen/README.md>), die pakket 1 volgen;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Data en onzekerheid/Kansrekenen/README.md>), met de afbakening per hoofdstuk;
- [pakket 5 (D/A Basis)](<../../5 Handel, Zorg, Horeca, Agro e.a. (D-A Basis)/Data en onzekerheid/Kansrekenen/README.md>), [6 (D/A B+S)](<../../6 Bouw, Elektro, Auto, ICT e.a. (D-A B+S)/Data en onzekerheid/Kansrekenen/README.md>), [7 (D/A B+S')](<../../7 Crossmedia, Dentaal, Grafimedia, Optiek e.a. (D-A B+S')/Data en onzekerheid/Kansrekenen/README.md>) en [8 (D/A B+S'')](<../../8 Biotechnologische en chemische technieken (D-A B+S'')/Data en onzekerheid/Kansrekenen/README.md>): de keuzes voor D/A staan hieronder, in *Dubbele finaliteit*.

Eigen macro's in `notatie.tex`: `\compl`, `\gegeven`, `\E`, `\Var`, `\R`, `\N`, `\Comb`, `\km`, `\staaf`; de TikZ-stijlen `tak`, `blad`, `kanslabel` en `verz`; en uit Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed` en `stappenvrij`. Geen prenten.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 3 en 4 bekeken (pakket 2 is op tekst gelijk aan pakket 1, op de voorkant na; pakket 3 verschilt op vier pagina's), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Het voorbeeld met het complement (vijf worpen, 1 dec 2026) is behouden. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Hoofdstuk 3 stond nog als `Leerplan \pakketnaam: de wenken bij LPD ...`: nu `\doelen{49}` (in pakket 1-3 `17`, `29`, `35`), zodat de GO!-versie ook WD3_06.08.35 toont. In hoofdstuk 1 (pakket 4) stond `\doelen[B+S'']{48}`, alsof het een ander leerplan was: nu `\doelen{48}`.
- **Vraag vooraan.** Negen secties of onderdelen beginnen nu met een vraag: *Even waarschijnlijke uitkomsten*, *Een kans schatten* en *Rekenregels* (H1), *De productregel* en *Onafhankelijke gebeurtenissen* (H2), *Toevalsvariabelen* en *De cumulatieve verdelingsfunctie* (H3), *Een rekenregel voor $\binom{n}{k}$* en *Vorm van de verdeling* (H4). *De formules* (H4) begon met een kader: nu eerst een zin over wat de kapiteinsregel oplevert.
- **Inhoud.** In voorbeeld 4 van H4 stond $0{,}980 - 0{,}526 = 0{,}455$ (met die afgeronde waarden is het $0{,}454$): nu $0{,}9803 - 0{,}5256 \approx 0{,}455$. De noot bij de Koppel van H3 zei dat `h3-koppel-2` een meetkundige reeks gebruikt; de oefening is een recursieve redenering. Deelvraag d van de Opwarmer van H3 (een formule met puntjes, die in twee kolommen over drie regels brak) staat nu in woorden.
- **Figuren.** De mintekens bij de spelen A en B (H3) waren koppeltekens. In de uitgewerkte oplossingen van `h3-verdeling-2` b en `h3-o21` c stond de figuur boven de letter van de deelvraag: nu eerst een zin. Alle staafhoogtes en krommen nagerekend (de binomiale verdelingen $B(5;\,0{,}3)$, $B(15;\,0{,}3)$, $B(40;\,0{,}3)$, $B(10;\,0{,}25)$, $B(10;\,0{,}5)$, $B(6;\,p)$, de normale krommen, de trappen van $F$, de simulatie, de punten bij de Méré en de stippen bij de sneltest).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): alle 526 antwoorden van de oefeningenbank nagelopen. 187 kansen exact met breuken, waar het kan door alle uitkomsten op te sommen (twee en drie dobbelstenen, kaarten, trekkingen zonder teruglegging, rangschikkingen, enveloppen) en twee met een simulatie (de drie deuren, wachten op een zes); 161 binomiale kansen en staafhoogtes met een eigen berekening, ook de getallen in de leerstof (het risico van 11~\% en 0,1~\% bij de standen van H3); 866 gelijkheden in ketens ($a = b = c$ en $\approx$ met de afronding) automatisch met een LaTeX-naar-SymPy-lezer. Geen fout antwoord; de enige fout zat in de leerstof (zie Inhoud).
- **Bladspiegel.** Pagina 7 bevatte alleen de korte oefening `h1-gebeurtenis` (in alle pakketten; sectie 1.1 past nu op twee pagina's: voorbeeld 2 compacter, twee opgaven korter); in pakket 4 stond *Fout? Herhaal* van H1 alleen op een pagina (de Koppel begint niet meer verplicht op een nieuwe pagina) en `h3-cumulatief-2` staat niet alleen op een pagina (voorbeeld 9 van H3 compacter). Pakket 1-3 tellen nu 37 pagina's (was 38), pakket 4 69 (was 71). In de werkwijze van H4 breken de formules niet meer over twee regels. Logs zonder `!`, ongedefinieerde verwijzingen of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Oefenbundel

Eerste versie (16 dec 2026), nog na te lezen door een leerkracht. 314 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in `02-boomdiagrammen`: daar verschilt de nummering van de secties per pakket); 723 van de 1234 deelvragen hebben `nakijken` (een kans of een aantal, ook afgerond met een tolerantie, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen; bij een berekening als $400 \cdot 0{,}35 \cdot 0{,}4 = 56$ rekent het script elke stap na. Zonder `nakijken` blijven de kansverdelingen en tabellen, de verzamelingen van uitkomsten, de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | 1, 2 en 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|
| `01-kans.yaml` | 210 | 211 | 202 | 201 | 201 | 198 |
| `02-voorwaardelijke-kans.yaml` | 184 | 212 | niet | niet | niet | niet |
| `02-boomdiagrammen.yaml` | niet | niet | 163 | 174 | 162 | 178 |
| `03-toevalsvariabelen.yaml` | niet | 174 | niet | niet | niet | niet |
| `04-binomiale-verdeling.yaml` | niet | 166 | niet | niet | niet | niet |
| `gemengd.yaml` | 82 | 105 | 81 | 81 | 81 | 81 |
| **Totaal** | **476** | **868** | **446** | **456** | **444** | **457** |
| Niveau 1/2/3 | 220/219/37 | 400/394/74 | 200/210/36 | 211/209/36 | 200/209/35 | 211/209/37 |

De getallen zijn deelvragen, na de keuze per pakket. Elk pakket krijgt alleen de hoofdstukken uit zijn `handboek.tex`; Gemengd combineert alleen hoofdstukken die het pakket ziet (`hoofdstukken:`). Per hoofdstuk 12 tot 16 thema's, in Gemengd 9 (pakket 1-3) of 11.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`). Pakket 1-3: geen combinaties en geen kanswetten als theorie; wel kruistabellen, de productregel, boomdiagrammen, onafhankelijkheid, de totale kans en Bayes met een boom of een tabel met aantallen, en een simulatie op een rekenblad. Pakket 4: ook de definitie van voorwaardelijke kans, onafhankelijk tegenover onverenigbaar, bewijzen, en de hoofdstukken toevalsvariabelen (verwachtingswaarde, standaardafwijking, eerlijke spelen, de cumulatieve verdelingsfunctie, met een figuur van $F$) en de binomiale verdeling (de formule, cumulatief met het rekentoestel, grenzen, *Is een uitkomst verrassend?*); geen simulatie op een rekenblad, net als in het handboek.
- **D/A (5-8): rekenen en toepassen, geen theorie.** Geen notatie $P(A \gegeven B)$ en geen formule van Bayes: "welk deel van ...", met aantallen of een boom. Boomdiagrammen met het pad en meerdere paden, een boom aanvullen, minstens één, in serie en parallel (met een schema), simulaties met `ASELECT` op een rekenblad. *Tellen zonder herhaling* en *Kansen uit een kruistabel* alleen in pakket 6 en 8, zoals in het handboek. Per pakket een thema *Uit de praktijk*: 5 een hotel dat overboekt, een frituur, kiemende sla, een bloedafname, voor- en nagerechten, stekjes, zelfscannen in de supermarkt, antibiotica in melk, een klantenkaart; 6 kabelrollen, regen- en vorstdagen op een werf, een wagen die start in de winter, gespiegelde schijven, tegels op een werf, een reserveverbinding in een netwerk; 7 een tandarts en vergeten afspraken, een nieuwsbrief, een kroon die past, kleur- en snijfouten bij een drukker, kleurzwakte bij een opticien, kisten in een game, krasjes op brillenglazen; 8 contaminatie en kalibratie in een labo, een kruising van planten, fouten bij een titratie, besmette celkweken, gepoolde stalen, zuiveren van een batch.
- **Doorstroom: ook inzicht.** Naast de drill: *Even waarschijnlijk?*, *Zoek de fout*, *Waar of niet waar*, *Welke voorwaarde?*, contexten en denkopgaven op niveau 3 (de paradox van Simpson, de urne van Pólya, de munten van Bertrand, Newton–Pepys, een toetsgrens, keuren met een steekproef).
- **Niveau.** Per pakket 45-46 % niveau 1, 45-47 % niveau 2 en 8-9 % niveau 3.
- **Antwoorden** kort: de kans als breuk en, waar het helpt, afgerond op drie decimalen; bij de binomiale verdeling ook de opdracht op het rekentoestel.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels: nagekeken met een script op de tekst van elke opgave en deelvraag. Vervangen of herschreven: twee kinderen (zoals `h2-o10`, nu drie dobbelstenen), kansverdelingen uit `h3-o12`, $B(12;\,0{,}5)$ uit `h4-o21`, een labosneltest die te dicht bij `hb-o32` lag, en enkele korte algemene zinnen.

**Nagerekend** met eigen scripts (fractions, SymPy en simulaties, niet in de repo): 1067 van de 1234 verschillende deelvragen automatisch. Elke kans exact met breuken, waar het kan door alle uitkomsten op te sommen (dobbelstenen, munten, kaarten, trekkingen zonder teruglegging) of met een eigen boom; kruistabellen (rij- en kolomtotalen, elke voorwaardelijke kans), totale kans en Bayes, kansverdelingen (som 1, elke $P(X = k)$), verwachtingswaarde en standaardafwijking, $F$ en de sprongen, binomiale kansen ook cumulatief, en elke formule zonder letters in een antwoord binnen de afronding. Vier simulaties (200\,000 keer) bevestigen de antwoorden bij de rekenbladopgaven. De controles vonden onder meer een foute productregel ($\tfrac{14}{45}$ in plaats van $\tfrac{7}{45}$), drie foute kansen bij de bibliotheek en een verkeerd teken bij een spel; alles verbeterd. De 167 andere deelvragen (waar of niet waar, uitleg, bewijzen, schetsen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen) ving 3119 van de 3129 mutaties (99,7 %); de gemiste zitten in uitleg (coördinaten van een koppel, een ongelijkheid die na de mutatie nog waar is, $\sigma(X + 10)$).

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de gegevens uit de praktijk (alle verzonnen): of ze passen bij de richtingen van pakket 5-8;
- de lengte van Gemengd in pakket 4 (105 deelvragen, iets boven 100: daar komen vier hoofdstukken samen);
- de bladspiegel: de figuren (boomdiagram, schema in serie en parallel, de grafiek van $F$) staan naast de opgave; de antwoorden staan dicht op elkaar in twee kolommen. De logs van de bundels van de acht pakketten zijn schoon (geen `Overfull`, ook geen `\vbox`).

## Na te kijken

- **Nalezen door een leerkracht**, en de open feedback op axiomath.be (niet opgehaald bij deze versie): bekijk die eerst met de skill `feedback-verwerken`.
- **Terug naar het probleem in H2** staat aan het begin van sectie 2.4 en voert daar de methode met de tabel van 10\,000 personen in; de wet van de totale kans en Bayes rekenen daarna verder met de getallen van de sneltest. Het probleem is daar volledig opgelost, dus het verkapt niets, maar de theorie ontstaat zo uit het probleem en niet uit een eigen klein voorbeeld.
- **Eén voorbeeld, één opgave:** enkele voorbeelden stellen twee of drie vragen bij dezelfde situatie (som 7 en som minstens 10, voorbeeld *frequentie*, het kiemen van zaadjes in H4). Splitsen kost telkens een halve pagina.
- **Halve pagina's die blijven:** het einde van een hoofdstuk (de laatste testvragen met *Fout? Herhaal*: H1 in pakket 1-3, H2 in pakket 4) en ruimte boven een voorbeeld dat niet breekt (bv. H2, *Onafhankelijke gebeurtenissen*).
- De punten onder "Na te kijken" in de README's van de pakketten blijven open.

## Dubbele finaliteit (pakket 5-8)

Status: eerste versie (8 dec 2026), nog na te lezen door een leerkracht. Leerplan: LPD 10 in pakket 5 (III-Wis-da), LPD 19 in pakket 6 en 8 (III-WisS-da, III-WisS''-da) en LPD 13 in pakket 7 (III-WisS'-da). Pakket 1-4 veranderden daarbij niet: na het werk geven ze dezelfde `gen/`-bestanden als ervoor.

| Hoofdstuk | Secties | Voorbeelden | Oefeningen per pakket (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Kans | uitkomsten en gebeurtenissen; de wet van Laplace (rooster, tabel); relatieve frequentie (een kans schatten, verwacht aantal, de wet van de grote aantallen, simuleren met een rekenblad of GeoGebra, terug naar het probleem); rekenregels (grenzen, somregel voor onverenigbare gebeurtenissen, complementregel) | 11 | 2, 13, 21, 7 (pakket 8: 20 opdrachten) |
| 2. Boomdiagrammen | kansen in een boomdiagram (de kans op een pad, meerdere paden, rekenen met aantallen); herhalen en betrouwbaarheid (onafhankelijke stappen, minstens één met een simulatie, in serie en parallel, terug naar het probleem); in pakket 6 en 8 de Extra tellen zonder herhaling en kruistabellen | 7 (pakket 5 en 7), 9 (6 en 8) | 2, 7, 14, 5 (pakket 5 en 7) of 2, 9, 16, 7 (6 en 8), met de praktijkopdracht |

Elk hoofdstuk heeft een eigen D/A-probleem met één keer *Terug naar het probleem*: een bakker die bij een dubbel met twee dobbelstenen een koffiekoek geeft (H1), alarmen in de koelcel van een ziekenhuisapotheek (H2). Daarbij een Start, korte oefeningen, Opdrachten, Test jezelf met herhaalschema (alleen D/A-labels) en, in de zelfstudieversie, een opdracht voor een eigen samenvatting. Geen Koppel. De leerkrachtenversie heeft per hoofdstuk de doelen (`\doelen` met `\alleenvoor` per pakket) en een noot over de link met de praktijkvakken en differentiatie. Handboek: 33 (pakket 5 en 7) of 35 pagina's (6 en 8); leerkrachtenversie 38 of 41.

### Keuzes

- **Hoofdstuk 1 uit de bron van pakket 1-4, hoofdstuk 2 apart.** D/A neemt uit `01-kans.tex` over wat zonder bewijzen al in pakket 1 staat: gebeurtenissen, Laplace met een rooster, relatieve frequentie, de wet van de grote aantallen, de simulatie op een rekenblad, de grenzen, de somregel voor onverenigbare gebeurtenissen en de complementregel. Daarvoor werd `\alleenvoor{1,2,3}` op die plaatsen uitgebreid met 5-8, en `pakketten:` in de YAML ook. Wat D/A niet krijgt, staat nu in `\begin{alleenvoor}{1,2,3,4}`: het probleem van de Méré, de punaise, de bewijzen, de algemene somregel, de Koppel en enkele opgaven. `02-voorwaardelijke-kans.tex` vraagt de formele voorwaardelijke kans, de totale kans en Bayes; die vallen buiten het leerplan D/A. Daarom is er een eigen `02-boomdiagrammen.tex` (labels met `hb-`), die alleen in `handboek.tex` van 5-8 staat.
- **Eigen D/A-stukken in hoofdstuk 1** (in `\begin{alleenvoor}{5,6,7,8}`): het probleem van de bakker met een rooster, een voorbeeld met een tabel (bloembollen), de kiemkracht met het verwachte aantal, een werkwijze voor de simulatie met `AANTAL.ALS` en in GeoGebra (`Sequence`, `RandomBetween`, `CountIf`), het complement met een voorbeeld uit een controle (zakjes chips), de regels eerst in woorden, en een eigen samenvatting voor zelfstudie. Varianten met hetzelfde `id` (`h1-start-1`, `h1-minstens`) staan als aparte items met andere `pakketten:`.
- **Hoofdstuk 2:** de productregel langs een pad, de somregel voor paden, rekenen met aantallen (*welk deel van de alarmen is terecht?* zonder formule), onafhankelijke stappen, *minstens één* met het complement en een simulatie, in serie en parallel. Geen combinaties, geen formele voorwaardelijke kans, geen totale kans, geen Bayes, geen toevalsvariabelen.
- **Extra voor GO!** (sectie 2.3, `\begin{alleenvoor}{6,8}`): tellen zonder herhaling ($n \cdot (n-1) \cdots$, $n!$) en kansen uit een kruistabel, met `hb-tellen`, `hb-kruistabel`, de opdrachten `hb-o26` en `hb-o27` en de testvragen `hb-t6` en `hb-t7`. Het KOV-leerplan vraagt het niet, GO! wel (doel A bij WD3_06.03, voor de STEM-richtingen van pakket 6 en voor Biotechnologische en chemische technieken in pakket 8; zie `Ontwerp/koepels.md`). De noot voor de leerkracht zegt wat je overslaat als je het niet kiest.
- **Contexten:** gemengd uit de richtingen van alle D/A-pakketten, met echte eenheden. Eigen opdrachten per pakket (`pakketten:` in de YAML): 5 ziekenhuisinfecties, strafschoppen, een rad met kortingen, een screening, overboeking in een restaurant, een wondinfectie; 6 zekeringen, een alarmcode, foutcodes in een logbestand, een productielijn met drie machines, beton storten op een werf, de uitval van een server; 7 een A/B-test, een lootbox, brillenglazen, een legendarisch item, van vertoning naar aankoop, een fout in een lens; 8 een kruising met een roosterdiagram, petrischalen, een sneltest, contaminatie bij het pipetteren, twee nakomelingen van een kruising.
- **Praktijkopdracht:** één per handboek, `hb-praktijk` als laatste `\opdrachtsectie` van hoofdstuk 2 (vier items met elk één pakket). Pakket 5: een zaaiplan voor een kwekerij. Pakket 6: hoe betrouwbaar is de webshop? (serie, parallel en kosten). Pakket 7: een A/B-test voor een advertentie. Pakket 8: een kruising in het labo met een testkruising. Elk met een simulatie op een rekenblad.
- **Pakket 1-4 ongewijzigd:** lege regels en commentaar staan binnen de `alleenvoor`-blokken, zodat `gen/` van pakket 1-4 byte voor byte gelijk blijft.

### Na te kijken

- **Tekst en niveau:** eerste versie, door een leerkracht D/A na te lezen, vooral of hoofdstuk 1 (dat veel van pakket 1 overneemt, met venndiagrammen en verzamelingen) niet te zwaar is voor pakket 5, en het tempo van sectie 2.2.
- **ICT-instructies:** de formules voor Excel/LibreOffice (`ASELECT`, `ASELECTTUSSEN`, `AANTAL.ALS`) en GeoGebra zijn niet in de software getest.
- **Gegevens uit de praktijk, door een vakleerkracht na te kijken:** de alarmen in een koelcel (96 %, grens 1 op 10 000), de screening en de sneltest (`hb-o20`, `hb-o32`), de kiemkracht en de prijzen van de kwekerij (praktijkopdracht 5), de storingskansen van de webshop (praktijkopdracht 6), de klik- en aankoopkansen (praktijkopdracht 7, `hb-o29`).
- **Gelijkaardige contexten:** in pakket 7 komt de lootbox in H1 (`h1-o47`) en H2 (`hb-o28`) terug, en de A/B-test in `h1-o46` en de praktijkopdracht; in pakket 8 de kruising $Aa \times Aa$ in `h1-o49`, `hb-o34` en de praktijkopdracht. Dat is bewust een lijn door het boek, maar het kan eentonig zijn.
- **Leerkrachtenversie met GO!:** ook gebouwd voor pakket 5 en 6.
- **Bladspiegel:** halve pagina's aan het einde van een sectie (een sectie begint op een nieuwe pagina) en voor een voorbeeld dat niet breekt. Eén Overfull van 0,6 pt op de titelpagina. In de zelfstudieversie staat de samenvatting van H1 alleen op een pagina.
- **Het rooster bij voorbeeld 4 van H1** (gedeeld met pakket 1-4): `grid` tekent de lijnen met een stap van 1 cm, terwijl de vakjes 0,48 cm zijn, dus de rasterlijnen vallen niet op de randen van de vakjes. Niet aangepast, omdat pakket 1-4 niet mochten veranderen; het rooster van de bakker (alleen D/A) tekent de lijnen wel per vakje.
- **Niet gedaan:** feedback van axiomath.be is niet opgehaald; de afdruk en het gebruik in de klas zijn niet getest. Geen oefenbundel.

### Controle

Elk getal in de nieuwe tekst, opgaven, antwoorden en uitwerkingen is nagerekend met een eigen Python-script met exacte breuken (`fractions`), en de schommelingen bij de simulaties (de koffiekoeken van de bakker, de kwekerij, de storingsdagen, het verschil in kliks, de kruising) met de binomiale verdeling. Alle acht pakketten zijn gebouwd (handboek, numerieke en uitgewerkte oplossingen, leerkracht, zelfstudie, en voor pakket 5 en 6 de leerkrachtenversie met de doelen van GO!) zonder fouten, ongedefinieerde verwijzingen of Overfull boven 2 pt. `gen/` van pakket 1-4 is na het werk vergeleken met een kopie van ervoor: geen verschil. De pagina's zijn bekeken als PNG: alle pagina's van het handboek van pakket 6 en de noten in de leerkrachtenversie, steekproeven van 5, 7 en 8 (met hun eigen opdrachten en praktijkopdracht), de zelfstudie en de antwoorden.
