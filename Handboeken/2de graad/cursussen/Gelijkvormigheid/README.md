# Gelijkvormigheid: bron

Bron van het handboek Meetkunde/Gelijkvormigheid van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan het leerplan (november 2026), afgestemd op GO! (1 december 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Schaal | `hoofdstukken/01-schaal.tex` | 1-7 |
| 2. Gelijkvormige driehoeken | `hoofdstukken/02-gelijkvormige-driehoeken.tex` | 1-7 |
| 3. Constructies | `hoofdstukken/03-constructies.tex` | 4-5 |

Hoofdstuk 1 gaat over rekenen met een schaal (kaarten, plannen, modellen, de maatstok), vergroten vanuit een punt (de homothetie), gelijkvormige figuren, en het effect van een vergroting met factor $k$ op lengte ($k$), oppervlakte ($k^2$) en volume ($k^3$). Probleem: hoeveel chocolade kost een paashaas die drie keer zo hoog is? Hoofdstuk 2 gaat over gelijkvormige driehoeken: overeenkomstige hoekpunten, de kenmerken HH, ZZZ en ZHZ, de evenwijdige met een zijde, de zandloper, en hoogtes en afstanden; in pakket 4 en 5 ook de stelling van Thales met de evenwijdige projectie (in pakket 4 voor GO!), en in pakket 5 middenparallel en zwaartelijnen, en de metrische betrekkingen in een rechthoekige driehoek. Probleem: hoe hoog is een kerktoren die je met een camera met een gaatje fotografeert? Hoofdstuk 3 (alleen pakket 4 en 5, voor GO!) gaat over constructies met passer en liniaal: de vier basisconstructies uit de 1ste graad met waarom ze werken; in sectie 2 de afstand van een punt tot een rechte (de loodlijn is de kortste weg, bewijs met een spiegeling), de middelloodlijn en de bissectrice als verzameling van punten op gelijke afstand (stellingen met bewijs, congruentie), de vier soorten bijzondere lijnen van een driehoek (hoogtelijn en zwaartelijn geconstrueerd, ook met het voetpunt buiten de zijde), de omgeschreven en de ingeschreven cirkel (stellingen met bewijs); een lijnstuk verdelen in gelijke delen en in een gegeven verhouding (stelling: evenwijdigen op twee halfrechten, met de evenwijdige met een zijde als bewijs), de vierde evenredige, de middelevenredige en $\sqrt{n}$ (met de hoek in een halve cirkel en de hoogtelijn in een rechthoekige driehoek, allebei met bewijs); in sectie 5 de raaklijn in een punt (loodrecht op de straal, bewijs met de afstand) en de raaklijnen uit een punt (met de hoek in een halve cirkel); een figuur vergroten met passer en liniaal, en een probleem oplossen met een homothetie (een vierkant in een driehoek). Probleem: hoe verdeelt een schrijnwerker een plank van 23 cm breed in zeven even brede latten, zonder te rekenen?

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`: `\lengte`, `\abs` en `\Abs` (met `\lvert` en `\rvert`), `\drieh`, `\hoek`, `\gv` en `\schaal` voor de notatie; `\ruitjes`, `\punt`, `\hoekboog`, `\rechtehoek`, `\maatstok`, `\blokje`, `\balk` (schuin aanzicht met de stijl `schuin`) en `\haas` voor de figuren; de stijlen `hulp`, `gegeven` en `resultaat`, `\boogdoor` (een passerboog door een punt) en `\streep` voor de constructies van hoofdstuk 3; en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Kegelsneden. De TikZ-bibliotheken `angles` en `quotes` worden in `notatie.tex` geladen.

## Leerplan

Getoetst aan de geldende KOV-leerplannen van de 2de graad D (november 2026). Alle vijf nummeren de doelen van dit onderwerp gelijk, in de rubriek 4.3.1 Gelijkvormigheid: LPD 8 (het effect van een schaalverandering op vorm, lengte, oppervlakte en volume) en LPD 9 (gelijkvormigheidskenmerken van driehoeken toepassen).

| Pakket | Leerplan (versie) | H1 | H2 | H3 |
|---|---|---|---|---|
| 1 | II-Wis-d (oktober 2024, D/2024/13.758/063) | LPD 8 | LPD 9; LPD 4 (bewijs HH) | – |
| 2 | II-Wis'-d (oktober 2024, D/2024/13.758/064) | LPD 8 | LPD 9; LPD 4 (bewijs HH) | – |
| 3 | II-WisS'-d (juni 2024, D/2024/13.758/066) | LPD 8 | LPD 9; LPD 4 (bewijs HH) | – |
| 4 | II-WisS-d (oktober 2024, D/2024/13.758/350) | LPD 8 (homothetie: extra) | LPD 9; LPD 4 (bewijs HH) | geen eigen doel (uitbreiding, voor GO!) |
| 5 | II-WisS''-d (oktober 2024, D/2024/13.758/351), met het servicedocument voor 5 uur | LPD 8 (homothetie: extra, verplicht voor 5 uur) | LPD 9; LPD B1 (bewijzen) | geen eigen doel (uitbreiding) |

De doelen zelf zijn in de vijf leerplannen dezelfde. De verschillen zitten in de wenken en extra's:

- **Alle pakketten.** LPD 8, wenk: het verband tussen gelijkvormigheid en schaal, de gelijkvormigheidsfactor bij vlakke en ruimtelijke figuren. LPD 9, wenk: kenmerken eerst laten onderzoeken, dan formuleren, dan toepassen. LPD 4 (alle pakketten, in pakket 5 zonder dit extra): de bewijzen van de gelijkvormigheidskenmerken laten reconstrueren is een extra.
- **Pakket 1-4.** LPD 9, extra: de stelling van Thales als toepassing van de gelijkvormigheidskenmerken.
- **Pakket 4 en 5.** LPD 8, extra: gelijkvormigheid beschrijven met samenstellingen van transformaties, in het bijzonder homothetieën. Pakket 1-3 noemen de homothetie niet.
- **Pakket 5.** LPD 8, extra: ook de coördinaten van een beeldpunt onder een homothetie berekenen met vectoren. LPD 9, wenken: metrische betrekkingen in een rechthoekige driehoek verklaren met de kenmerken, en de stelling van Thales. LPD B1 noemt de gelijkvormigheidskenmerken en de stelling van Thales als voorbeelden van bewijzen. Het servicedocument voor 5 uur maakt de homothetieën, de metrische betrekkingen en de stelling van Thales verplicht, en voegt toe: met de kenmerken de eigenschappen van de middenparallel en de zwaartelijnen bewijzen, de stelling van Thales inleiden met projecties, en het beeld van een evenwijdige projectie op een rechte bepalen.
- **Constructies met passer en liniaal** staan in geen enkel KOV-leerplan bij gelijkvormigheid. Pakket 4 en 5 noemen ze alleen als wenk bij het keuzedoel K1 (De cirkel), voor raaklijnen.

## Verschillen per pakket

Alle pakketten hebben LPD 8-9 en de hoofdstukken 1 en 2. Hoofdstuk 3 staat alleen in pakket 4 en 5 (in `\cursushoofdstukken` van hun `handboek.tex`). De andere verschillen staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 | Reden |
|---|---|---|---|---|---|---|
| Homothetie met een positieve factor (H1, sectie 2) | x | x | x | x | x | werkwijze voor LPD 8 en basis van het bewijs van HH; in 4-5 een extra bij LPD 8 |
| Opdracht: centrum en factor van een homothetie zoeken (`h1-o10`) | | | | x | x | over de homothetie als transformatie: extra bij LPD 8 in 4-5 |
| Homothetie met een negatieve factor (subsectie, voorbeeld, korte oefening, opdracht) en de zandloper als homothetie (één zin) | | | | x | x | extra bij LPD 8 |
| Derdemachtswortel op de rekenmachine (`h1-o19` met 0,33 en 1,5 liter, `h1-o22` c) | | | | | x | derdemachtswortels: extra bij LPD 7 en verplicht voor 5 uur; in 1-4 een variant van `h1-o19` met mooie getallen, en `h1-o22` zonder c |
| Opdracht over het A-formaat (`h1-o21`) | | x | x | x | x | didactische keuze (niveau 3) |
| Bewijzen van de kenmerken ZZZ en ZHZ (HH heeft overal een bewijs) | | | | | x | LPD B1; in 1-4 bij LPD 4 een extra |
| Opdracht: zwaartelijnen in gelijkvormige driehoeken (`h2-o21`) | | | | | x | LPD B1 |
| De stelling van Thales met de evenwijdige projectie (subsectie met bewijs, voorbeeld, korte oefening `h2-thales`, opdrachten `h2-o27`, `h2-o28`, testvraag `h2-t8`); de evenwijdige met een zijde heet dan een bijzonder geval | | | | x | x | in 4 voor GO! (WD2_06.04.02, met projectie), bij KOV meer dan het extra bij LPD 9; in 5 wenk bij LPD 9, servicedocument 5 uur (projecties) |
| Middenparallel en zwaartelijnen (twee stellingen met bewijs, twee voorbeelden, korte oefening `h2-midden`, opdracht `h2-o29`) | | | | | x | servicedocument 5 uur, LPD B1 |
| De hoogtelijn in een rechthoekige driehoek (voorbeeld, opdracht `h2-o13`) | | | | x | x | in 4 een toepassing van HH die hoofdstuk 3 nodig heeft; in 5 de wenk metrische betrekkingen |
| Metrische betrekkingen: hoogte en rechthoekszijde (twee stellingen met bewijs, voorbeeld, korte oefening `h2-metrisch`, opdrachten `h2-o30`, `h2-o31` met het bewijs van Pythagoras, testvraag `h2-t9`) | | | | | x | wenk bij LPD 9, verplicht voor 5 uur; LPD B1 |
| Hoofdstuk 3, Constructies | | | | x | x | voor GO!; bij KOV een uitbreiding zonder eigen doel |
| In H3: de stelling over de hoogtelijn met bewijs | | | | x | | in 5 staat ze al in H2 als metrische betrekking; H3 verwijst ernaar |
| In H3: de zwaartelijnen gaan door één punt, met verwijzing naar het bewijs in H2 (in 4 aanvaard zonder bewijs) | | | | | x | in 5 bewezen in H2 (servicedocument) |

## Wat GO! vraagt en waar het staat

GO! volgt pakket 4 (alle richtingen met specifieke wiskunde, zie `Ontwerp/koepels.md`), en krijgt het keuzehandboek De cirkel niet. Hoofdstuk 3 staat daarom op zichzelf: wat GO! over de cirkel en de raaklijn vraagt, staat erin, ook al behandelt De cirkel (KOV, keuzedoel K1) de omgeschreven cirkel en de raaklijnen met andere bewijzen (Pythagoras, uit het ongerijmde). Nagegaan in de GO!-leerplannen 2de graad, versie 31/01/2025.

| GO!-doel | Inhoud volgens GO! | Waar het staat (pakket 4 en 5) |
|---|---|---|
| WD2_06.04.01 homothetie (toepassen) | het beeld van een vlakke figuur | H1 sectie 2 (ook negatieve factor en het centrum zoeken), H3 sectie 6 (met passer en liniaal) |
| WD2_06.04.02 stelling van Thales (analyseren) | verhouding, projectie | H2: de evenwijdige met een zijde, en de subsectie *De stelling van Thales* met evenwijdige projectie en bewijs (`h2-thales`, `h2-o27`, `h2-o28`, `h2-t8`); toegepast in H3 sectie 3 (verdelen) |
| WD2_06.04.06 constructies met passer en liniaal (analyseren) | de cirkel | H3 sectie 2 (omgeschreven en ingeschreven cirkel), sectie 5 (raaklijnen), `h3-o29` (cirkel met gegeven straal door twee punten), `h3-o32` (cirkel die een rechte in een punt raakt) |
| | afstand | H3 sectie 2: afstand van een punt tot een rechte (stelling *Kortste afstand*), middelloodlijn en bissectrice als punten op gelijke afstand |
| | de raaklijn | H3 sectie 5: raaklijn in een punt, raaklijnen uit een punt; raaklijnstukken even lang (`h3-o35`) |
| | bijzondere lijnen in een driehoek | H3 sectie 2: middelloodlijn, bissectrice, hoogtelijn, zwaartelijn; hoogtepunt (`h3-o34`), zwaartepunt (`h3-o28`), bijzondere lijnen in een gelijkbenige driehoek (`h3-o33`), aangeschreven cirkels (`h3-o36`) |

Nieuw in hoofdstuk 3 (1 dec 2026): korte oefeningen `h3-afstand`, `h3-even`, `h3-lijnen`, `h3-omcirkel`, `h3-incirkel`, `h3-raak`, `h3-raakuit`; opdrachten `h3-o25` tot `h3-o36` (vier van niveau 1, vijf van niveau 2, drie van niveau 3, door de bestaande gemengd); testvragen `h3-t8` tot `h3-t11` met *Fout? Herhaal*. Elke constructie heeft een werkwijze in stappen, een figuur met de bogen (met berekende coördinaten), en een kort bewijs met congruentie (ZZZ, ZHZ, HZH), een spiegeling of de afstand. Pythagoras wordt niet gebruikt. Verdelen, de vierde en de middelevenredige, $\sqrt{n}$ en vergroten noemt GO! niet; ze blijven als toepassing van Thales en de homothetie, en het probleem van het hoofdstuk steunt erop.

## Homothetie en constructies

De TODO vroeg voor GO! om homothetie en constructies met passer en liniaal. De homothetie (centrische vermenigvuldiging) staat in hoofdstuk 1, in alle pakketten. Bij KOV is ze een extra in pakket 4 en 5 (in de leerlijn voor 5 uur verplicht), en noemen pakket 1-3 haar niet. Ze blijft daar toch, met alleen een positieve factor: sectie 2 is de werkwijze om een figuur te vergroten en te tonen wat er met lengtes en hoeken gebeurt (de kern van LPD 8), en het bewijs van HH in hoofdstuk 2 steunt erop. Wat over de homothetie als transformatie gaat (het centrum zoeken, de negatieve factor), staat alleen in pakket 4 en 5. De constructies met passer en liniaal staan in hoofdstuk 3, alleen in pakket 4 en 5: GO! volgt pakket 4, en pakket 5 bevat alles van pakket 4. KOV vraagt die constructies in geen enkel pakket, ook niet in pakket 4 of 5 (alleen de raaklijnen als wenk bij K1, De cirkel); het hoofdstuk past daar wel toe wat LPD 8 en 9 aanreiken (homothetie, Thales, en in pakket 5 de metrische betrekkingen). Een school van KOV kan het weglaten of er secties uit kiezen; de kaders voor de leerkracht zeggen per sectie wat voor GO! is. De middelevenredige en $\sqrt{n}$ staan in beide pakketten; schrap ze in pakket 4 met `\alleenvoor` als GO! ze niet vraagt.

## Wat het leerplan besliste

- **LPD per hoofdstuk**: hoofdstuk 1 hoort bij LPD 8 en hoofdstuk 2 bij LPD 9, in alle pakketten (dat klopte al). Het bewijs van HH hoort bij LPD 4 (pakket 1-4) of B1 (pakket 5). Hoofdstuk 3 heeft geen eigen KOV-doel. De kaders voor de leerkracht zeggen dat nu per pakket.
- **De homothetie in pakket 1-3**: niet gevraagd. Ze blijft als werkwijze met een positieve factor (zie hierboven); de opdracht om het centrum en de factor te zoeken (`h1-o10`) staat nu alleen in pakket 4 en 5. Het kader voor de leerkracht zegt dat ze buiten het leerplan van die pakketten valt.
- **De negatieve factor** past in pakket 4 en 5 (extra bij LPD 8) en blijft daar.
- **De hoogtelijn in een rechthoekige driehoek**: alleen pakket 5 vraagt metrische betrekkingen (wenk, verplicht voor 5 uur). Pakket 5 krijgt nu beide betrekkingen (hoogte en rechthoekszijde) als stelling met bewijs, met voorbeeld, korte oefening, twee opdrachten (een met het bewijs van Pythagoras, LPD B1) en een testvraag. Pakket 4 houdt het voorbeeld en de opdracht, omdat hoofdstuk 3 (de middelevenredige) erop steunt; het leerplan van pakket 4 noemt ze niet.
- **De stelling van Thales**: in pakket 1-4 een extra, als toepassing van de kenmerken; in pakket 1-3 is dat de evenwijdige met een zijde, die zo heet. Pakket 4 krijgt sinds 1 dec 2026 dezelfde subsectie als pakket 5, omdat GO! (WD2_06.04.02) de stelling met projectie vraagt; bij KOV is dat meer dan het extra, en de kaders voor de leerkracht zeggen wat een school van KOV kan overslaan. Pakket 5 krijgt de stelling in het algemeen, ingeleid met een evenwijdige projectie zoals het servicedocument vraagt, met bewijs (LPD B1 noemt haar als voorbeeld); de evenwijdige met een zijde heet daar een bijzonder geval.
- **Middenparallel en zwaartelijnen** (servicedocument 5 uur): nieuw in pakket 5, met bewijs met ZHZ en met de zandloper.
- **De bewijzen van ZZZ en ZHZ** blijven in pakket 5 (B1 noemt de kenmerken); in pakket 1-4 zijn ze een extra bij LPD 4 en staan ze er niet.
- **De derdemachtswortel**: alleen pakket 5 kent hem (extra bij LPD 7, verplicht voor 5 uur; zie Reële getallen). In pakket 1-4 komt hij alleen voor met mooie getallen, zonder rekenmachine: `h1-o19` heeft daar een variant (0,25 en 2 liter), en `h1-o22` mist deelvraag c.
- **Constructies (GO!)**: KOV vraagt ze in pakket 4 noch 5 (zie hierboven). Welke constructies GO! precies vraagt, beslist het KOV-leerplan niet.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, ook de nieuwe stukken voor GO! van dezelfde dag (Thales met projectie in hoofdstuk 2, de secties *Afstand en bijzondere lijnen* en *Raaklijnen aan een cirkel* in hoofdstuk 3). Alle vijf pakketten gebouwd; elke pagina van de handboeken van pakket 1, 4 en 5 bekeken (pakket 2 en 3 verschillen van 1 alleen door `h1-o21`; die pagina's ook), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies.

- **Hoofdstuk 1.** De inleiding op de volumes sprak van "een beeldje dat drie keer zo hoog wordt": dat verkapte het probleem (de paashaas die drie keer zo hoog is) vóór *Terug naar het probleem*; nu twee keer. In de Opdrachten stond de plattegrond (`h1-o5`) onderaan een pagina, met de deelvragen op de volgende: ze staat nu eerst (de volgorde is `h1-o5`, `h1-o2`, `h1-o1`, `h1-o3`, ...). In pakket 4 stond het schema *Fout? Herhaal* alleen op een pagina: de laatste testvraag blijft er nu bij (`\needspace`). Kortere testvragen.
- **Hoofdstuk 2.** In de figuur bij het probleem liep de lichtstraal van de top van de toren niet door het gaatje (eindpunt $-0{,}7$ in plaats van $-0{,}84$): nu wel, zoals in *Terug naar het probleem*. Opdracht `h2-o23` (niveau 2) stond tussen de opdrachten van niveau 3: nu na `h2-o18`; `h2-o3` (ZZZ) staat niet meer naast `h2-o2` (HH), die dezelfde vraag stelt. Subsectie 2.2.3 begint met een vraag. De bewijzen (Thales, middenparallel, metrische betrekkingen) zetten hun formules met `\bewijsregel`, zoals de skill vraagt. In 2.3.3 staat de werkwijze na *Terug naar het probleem*, met de slotzin in het voorbeeld: zo is de bijna lege pagina in pakket 1-3 weg (zie *Lengte*). De subsectie over de hoogtelijn (pakket 4-5) begint niet meer met de kop alleen onderaan een pagina. Kolommen en testvragen compacter, zodat in pakket 4 *Fout? Herhaal* bij de testvragen staat.
- **Hoofdstuk 3.** Het bewijs van de stelling over de hoogtelijn (pakket 4) eindigde bij de verhouding, zonder $\lengte{CD}^2 = \lengte{AD} \cdot \lengte{DB}$: nu volledig. Sectie 6 begint met een vraag. "voorbeeld 13 in hoofdstuk 2" niet meer dubbel. In `h3-basis` zei het antwoord $4{,}2$ en de uitwerking $4{,}25$~cm: nu beide $4{,}2$. Voorbeeld *afstand* en *raaklijnen uit een punt* compacter, zodat sectie 2 geen halflege pagina's meer heeft.
- **Lengte.** Door de compactere kolommen en testvragen en minder halflege pagina's zijn de handboeken korter: pakket 1 van 38 naar 35 pagina's, 2 en 3 van 39 naar 35, 4 van 74 naar 68, 5 van 77 naar 72.
- **Nagerekend:** 684 controles met Python en SymPy (scratchpad, niet in de repo): elk antwoord en elke uitwerking in de oefeningenbank die te berekenen is (ook de meetwaarden van de constructies uit de echte driehoeken: hoogtes, zwaartelijnen, stralen, raaklijnstukken, de bushalte), de getallen in alle voorbeelden en in de tekst, en de coördinaten van de figuren (homothetieën, evenwijdige projecties, snijpunten van bogen, voetpunten, middelpunten en stralen, raakpunten, het vierkant in de driehoek). De maatstokken en de plattegrond staan op ware grootte in de PDF (2 cm, 2,5 cm, 9 cm bij 6 cm). Alle antwoorden klopten; de fouten zaten in de figuur bij het probleem, het bewijs en de afronding hierboven.
- Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt. De noten voor de leerkracht van hoofdstuk 1 en 2 gebruikten al `\doelen{…}`; die van hoofdstuk 3 houdt "Leerplan \pakketnaam: geen eigen doel" met de hand, omdat er geen KOV-doel is om naar te verwijzen.

## Dubbele finaliteit (pakket 6-7)

Status: eerste versie (15 dec 2026), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024) en pakket 7 (II-WisS-da, oktober 2024) hebben hier hetzelfde leerplandoel, LPD 8, en dezelfde leerstof. Ze verschillen in de problemen, de eigen opdrachten en de praktijkopdracht. Het doel van de doorstroom over de kenmerken van gelijkvormige driehoeken (LPD 9 daar) bestaat in D/A niet. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Schaal | LPD 8 | rekenen met een schaal, de maatstok, oppervlakte ($k^2$, met $\sqrt{\ }$ terug naar de lengte), volume ($k^3$), een groot deel van de opdrachten | eigen probleem per pakket (een taart van 16 naar 32 cm; een wielkeg van schaal 1 : 4 naar ware grootte); gebruikelijke schalen, verhoudingstabel en rekenblad; eigen sectie *Dezelfde vorm* in plaats van de homothetie (factor, raster, foto in een kader); *Lengte, oppervlakte of volume?* met de vraag of de dikte meegroeit | 1, 11, 24 (6) of 25 (7), 7 |
| 2. Gelijkvormige driehoeken | LPD 8 (wenk) | `h2-o10`, `h2-o16`, `h2-t7` | eigen korte tekst: overeenkomstige zijden, een driehoek in een driehoek, hoogtes en afstanden (schaduw, meetlat). Eigen probleem per pakket (een boom vellen naast een tuinhuis; stijlen onder een hellend dak) | 1, 4, 11, 4 + praktijkopdracht |

Handboek 34 pagina's in beide pakketten, leerkrachtenversie 39 (6) en 38 (7), zelfstudie 40 en 41.

### Keuzes

- **Hoofdstuk 2 mag weg.** Het leerplan vraagt het effect van een schaalverandering; driehoeken staan alleen als mogelijkheid in de wenken. Hoofdstuk 2 is daarom kort en staat los: alleen vraag d van de praktijkopdracht steunt erop. Het helpt wel voor Driehoeksmeting in het 4de jaar.
- **Geen homothetie, geen kenmerken met naam, geen bewijzen.** Twee driehoeken met twee gelijke hoeken hebben dezelfde vorm: dat onderzoeken de leerlingen en gebruiken ze. De notaties $|AB|$ en $\sim$ staan er niet; lengtes krijgen hun maat in de figuur. Geen Pythagoras of goniometrie.
- **Van volume terug naar lengte** vraagt een derdemachtswortel, en die kent D/A niet. Het kan alleen door te proberen in een rekenblad (`h1-o28`).
- **De factor $k$ is hier altijd de factor voor de lengtes.** In Reële getallen (6-7) is $k$ bij vergroten en verkleinen de factor voor de oppervlakte: af te stemmen.
- **Varianten met hetzelfde id** (`pakketten: [6, 7]`, `[6]` of `[7]`): `h1-gelijkvormig`, `h1-vol`, `h2-start-1`, `h2-verken`, `h2-o25`, `h2-o7`.
- **Nieuw voor D/A:** `h1-tabel`, `h1-factor`, `h1-kader`, `h1-welke`, `h1-o25` tot `h1-o28`, `h1-o29` tot `h1-o35` (6), `h1-o36` tot `h1-o42` (7), `h1-t8`, `h1-t9`; `h2-zijden`, `h2-driehoekin`, `h2-meten`, `h2-o32`, `h2-o40`, `h2-o33` tot `h2-o36` en `h2-o42` (6), `h2-o37` tot `h2-o39`, `h2-o41` en `h2-o43` (7), `h2-t10` tot `h2-t12`, en de praktijkopdracht `h2-praktijk` (per pakket een eigen).
- **Nieuwe macro's** in `notatie.tex`, alleen voor 6-7: `\cilinder`, `\wielkeg`, `\fotootje`.
- **Niet opgenomen:** hoofdstuk 3 (constructies).

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: is hoofdstuk 2 nuttig voor je richting, en is de keuze tussen $k$, $k^2$ en $k^3$ duidelijk genoeg?
- **Gegevens uit de praktijk,** door een vakleerkracht. Uit het hoofd en met afgeronde getallen; alle prijzen zijn verzonnen. Pakket 6: de hoeveelheden beslag en marsepein, speculaas, gehakt (15 g bij 3 cm) en cupcake; de maten van het schort; de tennismaten (11,89 m, 6,40 m, net 0,914 m) met een rechte baan van de bal; de camera (sensor van 36 bij 24 mm, een benadering voor verre onderwerpen). Pakket 7: het gewicht van de 3D-print (volledig gevuld, ongeveer 1,24 g/cm³) en de coating; de sleutelwijdte van een M6-moer (10 mm); 150 en 300 ppi voor drukwerk; de verticale stukken en 10 % reserve bij de kabel; beton van 2400 kg/m³; een daling van 1 % voor het dimlicht; 10 m² per liter verf. Samen: de gebruikelijke schalen per soort tekening.
- **Ware grootte.** De leerlingen meten op de plattegrond, de kaarten, het patroon van het schort (6), de gevel, het asje en het elektroplan (7). Druk af zonder "aanpassen aan pagina".
- **ICT:** de formules in het rekenblad zijn niet getest in een echt rekenblad.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`; oefenbundel; feedback van axiomath.be.

### Controle van D/A

Met een Python-script: 350 (6) en 324 (7) gelijkheden in de tekst, antwoorden en uitwerkingen nagerekend, en per pakket 18 vergelijkingen met de gevonden oplossing ingevuld: alles klopt. Daarnaast 76 eigen controles, vooral van wat je op een figuur meet (met de coördinaten van de figuur) en van de contexten. De logs hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). Alle pagina's van beide handboeken zijn bekeken; van de leerkrachtenversie, de zelfstudie en de oplossingen een steekproef. Niet getest: een afdruk en het gebruik in de klas.

## Wat open blijft

- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nummers.** De ids van de oefeningen zijn niet veranderd, maar in de Opdrachten van hoofdstuk 1 en 2 is de volgorde gewijzigd (zie *Tweede versie*): in hoofdstuk 1 hebben `h1-o1` tot `h1-o5` een ander nummer, in hoofdstuk 2 wisselen `h2-o3` en `h2-o4`, en schuiven de opdrachten tussen `h2-o18` en `h2-o23` een nummer op.
- **Pagina's met witruimte die blijft:** het einde van een sectie of van de leerstof, omdat de volgende sectie of de Opdrachten op een nieuwe pagina beginnen (hoofdstuk 1 na sectie 4, hoofdstuk 2 na 2.2 in pakket 5 en na de hoogtelijn in pakket 4).

- **GO!-doelen** (nagegaan op 1 dec 2026, zie de tabel *Wat GO! vraagt*). Sinds 1 dec 2026 staat Thales met projectie ook in pakket 4, en heeft hoofdstuk 3 de constructies van WD2_06.04.06. Na te kijken: of GO! ook de constructie van een driehoek uit gegeven elementen (bijvoorbeeld twee zijden en een hoogte) of de gemeenschappelijke raaklijnen aan twee cirkels bedoelt (niet opgenomen); of het niveau *analyseren* genoeg terugkomt (nu vooral in de opdrachten van niveau 2 en 3: `h3-o29`, `h3-o31`, `h3-o32`, `h3-o34` tot `h3-o36`). De homothetie (WD2_06.04.01) noemt geen negatieve factor; die mag in pakket 4 blijven.
- **Dubbel met De cirkel.** De omgeschreven cirkel en de raaklijnen staan ook in het keuzehandboek De cirkel (KOV, pakket 4 en 5), met andere bewijzen. GO! krijgt De cirkel niet, dus hoofdstuk 3 moet ze zelf hebben. Een school van KOV met De cirkel kan sectie 5 overslaan of als herhaling gebruiken (zo staat het in het kader voor de leerkracht).
- **Omgekeerde raaklijnstelling.** Dat elke raaklijn loodrecht op de straal staat, wordt in hoofdstuk 3 alleen vermeld, niet bewezen: de constructies hebben alleen de omgekeerde richting nodig (de loodlijn op de straal is een raaklijn).
- **Zwaartepunt.** In pakket 4 aanvaardt hoofdstuk 3 dat de zwaartelijnen door één punt gaan (opdracht `h3-o28` laat het vinden); het bewijs staat alleen in pakket 5 (hoofdstuk 2). Het hoogtepunt wordt in beide pakketten bewezen in opdracht `h3-o34`.
- **Koepels.** In `Handboeken/koepels.yaml` verwijst GO! (pakket 2g4) naar dit handboek, met de noot dat de GO!-doelen homothetie, Thales met projectie en constructies in hoofdstuk 1, 2 en 3 staan (aangepast op 1 dec 2026).
- **Homothetie in pakket 1-3.** Een didactische keuze; wie haar daar niet wil, moet sectie 2 van hoofdstuk 1 en het bewijs van HH herschrijven als "vergroten vanuit een punt" zonder de naam. Het leerplan sluit haar niet uit.
- **Coördinaten van een beeldpunt met vectoren** (extra in pakket 5): niet opgenomen. Vectoren komt later (4de jaar); op een rooster met het centrum in de oorsprong vermenigvuldigen leerlingen wel al de coördinaten met $k$.
- **Didactische keuzes die het leerplan niet beslist:** de opdracht over het A-formaat in pakket 2-5 en niet in 1, het bewijs van HH in alle pakketten, de hoogtelijn in pakket 4.
- **Geodriehoek.** In de opdrachten van hoofdstuk 3 mag de geodriehoek voor een loodlijn of een evenwijdige, tenzij er "alleen met passer en liniaal" staat (zo staat het ook in de tip voor de leerkracht). Kies wat de school wil.
- **Stellingen in hoofdstuk 3.** De hoek in een halve cirkel krijgt een bewijs met gelijkbenige driehoeken; bij KOV hoort hij bij de omtrekshoeken van het keuzedoel K1 (De cirkel). De hoogtelijn in een rechthoekige driehoek, in hoofdstuk 2 een voorbeeld, is in pakket 4 in hoofdstuk 3 een stelling met bewijs; in pakket 5 verwijst hoofdstuk 3 naar de metrische betrekking uit hoofdstuk 2. De tekst zegt dat de hoek in een halve cirkel elders "stelling van Thales" heet.
- **Pythagoras** komt in hoofdstuk 3 alleen voor als controle tussen haakjes in twee uitwerkingen (een diagonaal) en in een opdracht van niveau 3 (de schuine zijde $x\sqrt2$ van een gelijkbenige rechthoekige driehoek), omdat Driehoeksmeting later kan komen. In pakket 5 bewijst opdracht `h2-o31` de stelling met de metrische betrekkingen.
- **Context van het probleem van hoofdstuk 3.** De duimstok schuin over de plank is een bekende vuistregel van schrijnwerkers, in eigen woorden en met eigen getallen.
- **Naam "stelling van Thales".** In pakket 1-3 heet de evenwijdige met een zijde zo, in pakket 4 en 5 de stelling over een evenwijdige projectie (de evenwijdige met een zijde is daar een bijzonder geval, en hoofdstuk 3 gebruikt dezelfde naam). Elders heet de stelling over de omtrekshoek op een middellijn zo. Kies de naam van de school.
- **Volgorde.** Hoofdstuk 1 gebruikt $\sqrt2$ (A4 naar A3) en veronderstelt dus Reële getallen. Hoofdstuk 2 vermeldt dat Driehoeksmeting erop verder bouwt.
- **Notatie.** Hoeken als $\widehat{A}$, gelijkvormig als $\triangle ABC \sim \triangle DEF$, lengte als $|AB|$, lijnstuk $[AB]$, halfrechte $[OA$. Kijk of dat de afspraken van de school zijn.
- **Ware grootte.** Drie figuren moeten op ware grootte gedrukt worden, omdat leerlingen erop meten: de kaart met de maatstok (voorbeeld en korte oefening in hoofdstuk 1) en de plattegrond van het appartement (opdracht). Afdrukken met "aanpassen aan pagina" verandert de lengtes, maar bij de kaarten blijft de maatstok kloppen.
- **Getallen in contexten** zijn afgeronde waarden: de Eiffeltoren (330 m), het Atomium (102 m), de diameter van de aarde (12 742 km), Brussel-Rome (1170 km), de oppervlakte van België (30 700 km²), de maan (384 000 km ver, diameter ongeveer 3475 km), een tennisbal (6,7 cm) en een basketbal (24 cm), modeltreinen H0 ($1 : 87$), en de mier die 50 keer haar gewicht draagt (een gangbare schatting).
- **Probleem van hoofdstuk 2.** De oplossing neemt aan dat het gaatje van de camera even hoog staat als de voet van de toren.
- **Bewijzen.** De eigenschappen van de homothetie zelf zijn niet bewezen: op een rooster worden ze nageteld. Het bewijs van de stelling van Thales (pakket 4 en 5) behandelt het geval met $B$ tussen $A$ en $C$; de andere gevallen gaan net zo.
- **Prenten.** Er staan geen prenten bij de opdrachten.

## Controle

De uitkomsten zijn nagerekend: de afgeronde getallen (wereldbol, ballen, flessen, A-formaat, maan, lantaarnpaal, $\sqrt{20}$, en in hoofdstuk 3 alle lengtes, verhoudingen, wortels en de vierkanten in een driehoek) met Python, de nieuwe opgaven van pakket 5 (Thales, middenparallel, zwaartelijnen, metrische betrekkingen) en de variant van `h1-o19` met SymPy, de rest met de hand. De figuren bij de stelling van Thales zijn met berekende coördinaten getekend. De figuren van hoofdstuk 3 zijn met berekende coördinaten getekend, zodat de constructies ook in de figuur kloppen. Bewijzen en uitlegvragen zijn niet nagerekend. De nieuwe constructies van hoofdstuk 3 (1 dec 2026): alle coördinaten van de figuren (snijpunten van bogen, voetpunten, middelpunten en stralen van de om- en ingeschreven cirkels, raakpunten) en alle meetwaarden in de antwoorden (hoogtes, zwaartelijnen, stralen, raaklijnstukken, de bushalte) zijn met Python nagerekend. Alle vijf pakketten bouwen zonder fouten; pakket 1 is na de wijziging woord voor woord gelijk gebleven. Op 1 december 2026 opnieuw nagerekend (684 controles, zie *Tweede versie*). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
