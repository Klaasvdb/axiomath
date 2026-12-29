# Kernvaardigheden 6de jaar: bron

Bron van de bundel kernvaardigheden voor het 6de jaar van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel "Kernvaardigheden"). Eén bron voor de vier handboeken van de doorstroom (pakket 1-4) en de vier van de dubbele finaliteit (pakket 5-8, zie *Dubbele finaliteit*). Wat per pakket verschilt, staat erin met `\alleenvoor` in de hoofdstukken en `pakketten:` in de oefeningen (zie "Eén bron per cursus" in `Opmaak/README.md`). Alle opgaven, teksten en figuren zijn eigen werk. Status: eerste versie, nog na te lezen.

Een bundel kernvaardigheden is vooral drill: per hoofdstuk één pagina *Wat je moet kennen* (theoriekader, klassieke fouten, twee of drie korte voorbeelden), daarna grote *Oefenbundels* (eerst per soort, dan gemengd, klassieke fouten en denkopgaven) en *Test jezelf* met *Fout? Herhaal*.

## Welke handboeken in het 6de jaar

De verdeling is dezelfde als voor de bundel van het [5de jaar](<../Kernvaardigheden 5de jaar/README.md>): in pakket 4 ligt het leerjaar vast (`HANDBOEKEN_LIJST` in `Ontwerp/voorkanten/maak-voorkanten.py`), pakket 1-3 volgen het voorstel van de site (`JAAR_VOORSTEL`, dezelfde verdeling). Analyse en Algebra in het 5de jaar, de rest in het 6de. De uitbreidende handboeken van pakket 4 (KOV Complementair, `UITBREIDEND` in hetzelfde script, op de site bij Extra) horen niet bij de bundel.

| Pakket | Handboeken in het 6de jaar | Niet in de bundel |
|---|---|---|
| 1 Basis | Rijen, Kansrekenen, Statistiek | – |
| 2 B+S | Integralen, Rijen, Kansrekenen, Statistiek, Telproblemen (alleen GO!) | Onderzoekscompetentie |
| 3 B+S' | idem | Onderzoekscompetentie |
| 4 B+S'' | Integralen, Rijen, Telproblemen, Kansrekenen, Statistiek, Groepen, Ruimtemeetkunde, Logica en bewijzen | Groepen, Ruimtemeetkunde, Logica en bewijzen (zie de afwijkingen), Kegelsneden (uitbreiding: GO! en KOV Complementair), Onderzoekscompetentie, en de uitbreidende handboeken (Differentiaalvergelijkingen, Reeksen, Numerieke methodes, Integratiemethodes, Groepentheorie, Getaltheorie, Lineair programmeren, Vectorruimten, Eigenwaarden, Financiële algebra, Krommen, Oppervlakken, Affiene en projectieve meetkunde, Iteraties en fractalen, Predicatenlogica, Kansverdelingen, Lineaire regressie, Multivariate statistiek) |

Daarbij komt wat de bundel van het 5de jaar uitdrukkelijk aan het 6de jaar overliet: de **goniometrische vergelijkingen** (hoofdstuk 3 of 4 van Goniometrische functies, in elk pakket) en de **limieten** (hoofdstuk 1 van Limieten en afgeleiden, alleen pakket 4: in pakket 1-3 valt het hoofdstuk Limieten van Afgeleiden weg, een intuïtief limietbegrip volstaat).

## Hoofdstukindeling

| Hoofdstuk | Bestand | Herhaalt | Pakketten |
|---|---|---|---|
| 1. Goniometrische vergelijkingen | `hoofdstukken/01-goniometrische-vergelijkingen.tex` | Goniometrische functies (5de jaar) | 1-4 |
| 2. Rijen | `hoofdstukken/02-rijen.tex` | Rijen, hoofdstuk 1-3 | 1-4 |
| 3. Kansen berekenen | `hoofdstukken/03-kansen.tex` | Kansrekenen | 1-4; in 5-8 hoofdstuk 2 |
| 4. Kengetallen en normale verdeling | `hoofdstukken/04-normale-verdeling.tex` | Statistiek, en de kengetallen uit de 2de graad | 1-4; in 5-8 hoofdstuk 3 |
| 5. Primitieven en integralen | `hoofdstukken/05-integralen.tex` | Integralen | 2-4 |
| 6. Telproblemen en combinaties | `hoofdstukken/06-telproblemen.tex` | Telproblemen | 2-4 (in 2-3 voor GO!) |
| 7. Limieten | `hoofdstukken/07-limieten.tex` | Limieten en afgeleiden, hoofdstuk 1; Rijen, hoofdstuk 4 | 4 |
| 8. De sinusfunctie | `hoofdstukken/08-sinusfunctie.tex` | Goniometrische functies (D/A) | 5-8, als hoofdstuk 1 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de macro's in `notatie.tex` (die van het 5de jaar, met wat de bundel gebruikt uit Goniometrische functies, Kansrekenen, Statistiek, Integralen, Telproblemen en Limieten en afgeleiden). Let op: `\Var` is de variantie, zoals in Kansrekenen; de variaties van Telproblemen heten hier `\Vari`.

**Afwijkingen van het voorstel in de TODO.**

- **Limieten** alleen in pakket 4, als laatste hoofdstuk: pakket 1-3 zien geen limieten als eigen leerstof. De afgeleide met de definitie (een limiet van de vorm $\frac00$) staat al in de bundel van het 5de jaar.
- **Primitieven en integralen** in pakket 2-4, zoals het voorstel zegt (*waar het pakket ze heeft*): Basis heeft geen Integralen.
- **Telproblemen en combinaties** in pakket 2-4. Pakket 4 heeft Telproblemen (KOV LPD 47); in pakket 2 en 3 hoort het handboek bij het pakket, maar alleen voor GO! (en KOV Statistiek bij Humane wetenschappen): de lkr zegt dat een KOV-school het hoofdstuk overslaat. Basis heeft geen Telproblemen.
- **Kansen berekenen** volgt Kansrekenen per pakket: zonder combinaties in 1-3, met combinaties, toevalsvariabelen en de binomiale verdeling in 4.
- **Statistische kengetallen** heet *Kengetallen en normale verdeling*: Statistiek van de 3de graad gaat over de normale verdeling, steekproeven en toetsen, niet over nieuwe kengetallen. Het hoofdstuk herhaalt het gemiddelde en de standaardafwijking uit de 2de graad (deling door $n$, zoals daar) en drilt $z$-scores, de vuistregels, `normalcdf` en `invNorm`, $\sigma(\hat{p})$ en $\sigma(\overline{X})$, p-waarden, de foutenmarge en de gestratificeerde steekproef.
- **Rijen** is erbij gekomen: het handboek staat in elk pakket in het 6de jaar, en termen en sommen zijn echte rekenvaardigheden. Het voorstel noemde het niet.
- **Niet opgenomen** voor pakket 4: Ruimtemeetkunde (vectoren, vergelijkingen van rechten en vlakken), Groepen en Logica en bewijzen. Ze zijn verplicht, maar het voorstel noemt ze niet, en Groepen en Logica zijn geen drill. Een hoofdstuk *Vectoren en vergelijkingen in de ruimte* voor pakket 4 kan later achteraan (hoofdstuk 8), zonder hernummering.
- **De volgorde.** Wat elk pakket ziet, staat vooraan (1-4); Integralen en Telproblemen (2-4) en Limieten (4) achteraan. Zo krijgt pakket 1 hoofdstuk 1-4, pakket 2 en 3 hoofdstuk 1-6, met dezelfde nummers en kleuren. Telproblemen staat daardoor na Kansen; in pakket 4 steunt Laplace met combinaties op hoofdstuk 6 (zie de lkr).
- **Titels.** *Kengetallen en normale verdeling* en *Telproblemen en combinaties* passen net op de hoofdstukband.

## Per pakket

Een bundel drilt alleen wat het pakket in zijn handboeken ziet. Afgetoetst aan `handboek.tex` (welke hoofdstukken) en aan `\alleenvoor` en `pakketten:` in de bronnen van Goniometrische functies, Rijen, Kansrekenen, Statistiek, Integralen, Telproblemen en Limieten en afgeleiden. Verschilt een bundel, dan staat er in de bank een **variant met hetzelfde id** (bv. `h1-o1` met de boogsinus voor 1-2, met boogsinus en boogcosinus voor 3, met alle drie voor 4), zodat de voorbeelden en *Fout? Herhaal* in elk pakket naar een bestaande oefening wijzen. Een bundel die een pakket niet ziet, heeft `pakketten:` en valt daar weg.

| Hoofdstuk | 1 Basis | 2 B+S | 3 B+S' | 4 B+S'' |
|---|---|---|---|---|
| 1. Goniometrische vergelijkingen | boogsinus, $\sin(bx + c) = a$, nulwaarden van een sinusfunctie (keuzedoel K2) | als 1 | ook boogcosinus, $\cos x = a$, substitutie, ontbinden, $\sin A = \sin B$ | ook boogtangens, $\tan x = a$, samenvoegen |
| 2. Rijen | termen, voorschriften, rekenkundige en meetkundige rijen, sommen, intrest; een meetkundige rij niet uit twee termen | ook de meetkundige rij uit twee termen en het somteken | idem | ook recursief uit expliciet, rekenkundig en meetkundig midden, de som als rij |
| 3. Kansen berekenen | Laplace, rekenregels, kruistabel, boomdiagram, onafhankelijk, totale kans en Bayes als werkwijze | idem | idem | ook Laplace met combinaties, toevalsvariabelen, binomiale verdeling |
| 4. Kengetallen en normale verdeling | alles; toets voor een proportie met de normale benadering | idem | idem | toets voor een proportie exact met $B(n, p_0)$ |
| 5. Primitieven en integralen | – | veeltermen, $(ax + b)^n$, oppervlakte, toepassingen | ook de basisprimitieven, splitsen, substitutie, partiële integratie | ook de volle tabel ($\tan$, $\cot$, $\bgtan$, $\bgsin$) en oneigenlijke integralen |
| 6. Telproblemen en combinaties | – | tellen, variaties, combinaties, permutaties met herhaling, Pascal, binomium (GO!) | idem | ook vergelijkingen met faculteiten en de term zonder $x$ |
| 7. Limieten | – | – | – | invullen, $\frac00$, toegevoegde, eenzijdig, in oneindig, asymptoten, continuïteit, rijen, meetkundige reeks |
| **Opgaven** (deelvragen) | 483 | 718 | 794 | 967 |
| **Oefeningen**, waarvan test | 86, 24 | 127, 37 | 140, 41 | 174, 53 |
| **Pagina's** handboek | 25 | 37 | 39 | 48 |

Een opgave zonder deelvragen telt als één. Per hoofdstuk: pakket 1 113, 128, 122, 120; pakket 2 113, 137, 122, 120, 111, 115; pakket 3 145, 137, 122, 120, 155, 115; pakket 4 159, 150, 151, 120, 162, 122, 103. Pakket 1 zit onder de richtwaarde van 800-1000: vier handboeken in het 6de jaar (geen Integralen en geen Telproblemen), en 4 uur per week. Pakket 2 zit er ook onder, zoals in het 5de jaar (784): zonder de basisprimitieven en met Telproblemen alleen voor GO!.

### Waarom, per hoofdstuk

1. **Goniometrische vergelijkingen.** Goniometrische functies heeft in elk pakket een hoofdstuk Goniometrische vergelijkingen (in pakket 1-2 hoofdstuk 3, in 3-4 hoofdstuk 4); in Basis is het algebraïsch oplossen keuzedoel K2 (zie de lkr). Pakket 1-2 hebben alleen de boogsinus en de sinus (varianten van `h1-o1`, `h1-o2`, `h1-o6` tot `h1-o9`, `h1-o16`, `h1-o19` tot `h1-o22`, `h1-t1`, `h1-t2`, `h1-t4`), met de nulwaarden van een sinusfunctie (`h1-o10`, `h1-t5`). De boogcosinus en $\cos x = a$ (`h1-o4`), substitutie, ontbinden en $\sin A = \sin B$ (`h1-o12` tot `h1-o14`, `h1-t7`, `h1-t8`) zijn voor 3-4; de boogtangens, $\tan x = a$ en samenvoegen (`h1-o5`, `h1-o15`, `h1-t9`) alleen voor 4.
2. **Rijen.** Hoofdstuk 1-3 van Rijen in elk pakket. Basis vindt een meetkundige rij niet uit twee termen (variant van `h2-o5`) en heeft geen somteken (`h2-o10`, `h2-t6`: 2-4). Het omzetten van expliciet naar recursief, het rekenkundig en meetkundig midden en de som als rij (`h2-o11`, `h2-o12`, `h2-t7`) zijn alleen voor 4 (`\alleenvoor{4}` in Rijen). De limiet van een rij (hoofdstuk 4, alleen pakket 4) staat in hoofdstuk 7.
3. **Kansen berekenen.** Kansrekenen hoofdstuk 1-2 in pakket 1-3, 1-4 in pakket 4. Volgens de wenken van pakket 1-3 geen combinaties of variaties, en de totale kans en Bayes als werkwijze in het boomdiagram, zonder formule. Laplace met combinaties, toevalsvariabelen en de binomiale verdeling (`h3-o9` tot `h3-o12`, variant van `h3-t6`, `h3-t7`) alleen voor 4.
4. **Kengetallen en normale verdeling.** Statistiek heeft in elk pakket dezelfde vier hoofdstukken. De toets voor een proportie rekent in pakket 1-3 met de normale benadering van $\hat{p}$, in pakket 4 exact met de binomiale verdeling (varianten van `h4-o10`), zoals in Statistiek. Hypothesetoetsen zijn in Basis keuzedoel K5; betrouwbaarheidsintervallen (`h4-o11`, `h4-t7`) zijn in pakket 4 keuzedoel K1 en in pakket 1-3 een uitbreiding: de lkr zegt welke bundels je dan overslaat.
5. **Primitieven en integralen.** Integralen staat niet in pakket 1. B+S rekent met veeltermen en machten van $ax + b$ (`h5-o1` tot `h5-o4`, `h5-o10` tot `h5-o13`, `h5-o17` tot `h5-o19`), zonder hoofdstuk 3 (integratiemethoden). De basisprimitieven, splitsen, substitutie en partiële integratie (`h5-o5` tot `h5-o9`, `h5-t6`, `h5-t7`) zijn voor 3-4; partiële integratie is in B+S' een extra. De volle tabel (variant van `h5-o5`) en oneigenlijke integralen (`h5-o14`, `h5-t8`) zijn alleen voor 4. De waar-of-fout-bundel `h5-o15` heeft een variant voor 2 zonder $\frac1x$ en $\e^x$.
6. **Telproblemen en combinaties.** Dezelfde kern in pakket 2-4 (de drie hoofdstukken van Telproblemen); vergelijkingen met faculteiten en de term zonder $x$ met negatieve exponenten (`h6-o11`, `h6-t8`) alleen voor 4, zoals in Telproblemen. In pakket 2 en 3 alleen voor GO! (zie boven).
7. **Limieten.** Alleen pakket 4: hoofdstuk 1 van Limieten en afgeleiden (zonder $\varepsilon$ en $\delta$) en hoofdstuk 4 van Rijen (limiet van een rij, meetkundige reeks).

## Dubbele finaliteit (pakket 5-8)

De bundels van pakket 5-8 gebruiken deze bron, met drie hoofdstukken: `\hoofdstuk{1}{08-sinusfunctie}`, `\hoofdstuk{2}{03-kansen}`, `\hoofdstuk{3}{04-normale-verdeling}`. Volgens de README van de graad liggen in het 6de jaar Goniometrische functies (5 als keuzedoel K1-K2, 6-8 LPD 11-12), Kansrekenen en Statistiek; D/A heeft geen Integralen, Rijen, Telproblemen of Limieten. De goniometrie van D/A valt in het 6de jaar, en de bundel van het 5de jaar laat ze aan deze bundel over. Afgetoetst aan de D/A-bronnen van Goniometrische functies, Kansrekenen en Statistiek (`\alleenvoor{5,...}` en `handboek.tex` per pakket).

- **Hernummerd.** In hoofdstuk 3 en 4 staan titel en lkr in `\begin{alleenvoor}{1,2,3,4}` en een eigen versie in `\begin{alleenvoor}{5,6,7,8}` met `\mychapter{2}` en `\mychapter{3}` (het nummer is ook de kleur). Hoofdstuk 8 heeft `\alleenvoor{5,6,7,8}{\mychapter{1}{De sinusfunctie}}`. Zo blijft `gen/` van pakket 1-4 byte voor byte gelijk.
- **Een eigen D/A-versie** van het theoriekader, de klassieke fouten, de voorbeelden, de lijst oefenbundels, het herhaalschema en de samenvatting in hoofdstuk 3 en 4; wat D/A niet ziet, heeft `pakketten: [1, 2, 3, 4]`. Gedeeld met 1-4 zijn `h3-o1`, `h3-o2`, `h3-o5`, `h3-o8`, `h3-o16`, `h3-t1`, `h3-t4`, `h3-t6` en `h4-o1` tot `h4-o4`, `h4-t1` tot `h4-t3`.
- **Uit de praktijk** heeft een variant per pakket met contexten uit de richtingen (`h8-o13`, `h3-o17`, `h4-o13`): hotel, restaurant, thuisverpleging, stal, grootkeuken, kapper (5); frees, netspanning, server, werf, gipsplaten, beton, zekeringen (6); draaitafel, toon, webicoon, drukkerij, kroon, opticien, brillenglazen, papier (7); centrifuge, CO₂ in een labo, schudplaat, proefbuizen, pipetteerrobot, kruising, pipet, tabletten, buffer, balans (8).

| Hoofdstuk | 5 D/A Basis | 6 D/A B+S | 7 D/A B+S' | 8 D/A B+S'' |
|---|---|---|---|---|
| 1. De sinusfunctie | radialen, booglengte, toerental, eenheidscirkel en verwante hoeken, $a \sin\bigl(b(x - c)\bigr) + d$, $f = \frac1T$, grafisch oplossen met ICT (keuzedoel K1-K2) | idem, en de Extra $\sin(ax + b) = c$ met $\sin^{-1}$ | als 6 | als 6 |
| 2. Kansen berekenen | Laplace, relatieve frequentie en verwacht aantal, complementregel, somregel, boomdiagram, onafhankelijk, minstens één, in serie en parallel, *welk deel van* met aantallen | ook de Extra tellen zonder herhaling en kruistabellen | als 5 | als 6 |
| 3. Kengetallen en normale verdeling | $\bar{x}$ en $s$ met ICT, vuistregels, kansen en verwachte aantallen met ICT, door te proberen (geen `invNorm`), steekproef en samenhang, $z$-score als Extra | ook $r$, de trendlijn, interpoleren en extrapoleren (Extra) | als 5 | als 6, de trendlijn als leerstof |
| **Opgaven** (deelvragen) | 305 | 342 | 312 | 342 |
| **Oefeningen**, waarvan test | 57, 20 | 66, 24 | 59, 21 | 66, 24 |
| **Pagina's** handboek | 22 | 25 | 22 | 25 |

Per hoofdstuk: pakket 5 112, 102, 91; pakket 6 en 8 119, 121, 102; pakket 7 119, 102, 91. De bundels zitten ver onder de richtwaarde van 800-1000: D/A heeft maar drie handboeken in het 6de jaar, met minder rekenwerk en meer contexten.

1. **De sinusfunctie** (nieuw, `h8-`): Goniometrische functies D/A, hoofdstuk 1 (eenheidscirkel, radialen, booglengte en toerental), 3 (grafieken: amplitude, periode, evenwichtslijn, beginpunt, frequentie) en 4 (werken met sinusmodellen, grafisch met ICT). Geen algebraïsch oplossen, geen formules en geen tangens; de Extra $\sin(ax + b) = c$ met $\sin^{-1}$ alleen in 6-8 (`h8-o12`, `h8-t8`), zoals in het handboek.
2. **Kansen berekenen:** Kansrekenen D/A, zonder $P(A \mid B)$ en zonder de formule van Bayes: *welk deel van* reken je met aantallen (`vb:h3-aantallen`, `h3-o24`, `h3-t5`). Tellen zonder herhaling en kruistabellen (`h3-o22`, `h3-o23`, `h3-t3`, `h3-t9`) zijn in pakket 6 en 8 een Extra van het handboek, in 5 en 7 niet.
3. **Kengetallen en normale verdeling:** Statistiek D/A, hoofdstuk 1 en 2, en in 6 en 8 hoofdstuk 3 (spreidingsdiagrammen; in 6 een Extra): `h4-o20`, `h4-o21`, `h4-t6`. Geen toetsen, geen betrouwbaarheidsintervallen en geen `invNorm`. De $z$-score (`h4-o2`) is een Extra.

## Na te kijken

- **De verdeling over de jaren** voor pakket 1-3 is een voorstel (zie boven), net als voor het 5de jaar.
- **De verdeling per pakket** volgt de bronnen van de handboeken, niet rechtstreeks het leerplan. Nog niet met een leerkracht besproken.
- **Telproblemen in pakket 2-3** (alleen GO!): een KOV-school slaat hoofdstuk 6 over. Te beslissen of het hoofdstuk in die pakketten blijft.
- **Ruimtemeetkunde in pakket 4** heeft geen hoofdstuk (zie de afwijkingen).
- **Keuzedoelen en uitbreidingen:** goniometrische vergelijkingen (K2 in Basis), hypothesetoetsen (K5 in Basis), betrouwbaarheidsintervallen (K1 in pakket 4, uitbreiding in 1-3), partiële integratie (extra in pakket 3). De lkr zegt wat een school overslaat.
- **Notatie.** Oplossingen van goniometrische vergelijkingen als "$x = \frac{\pi}{6} + k \cdot 2\pi$ of $x = \frac{5\pi}{6} + k \cdot 2\pi$", in een interval als "$x = \ldots$ of $\ldots$" of "$x \in \{\ldots\}$"; benaderingen op vier decimalen (hoeken in radialen), kansen exact als breuk of op drie of vier decimalen (zoals Kansrekenen en Statistiek), bedragen op een cent. De standaardafwijking van gegevens deelt door $n$ (zoals in de 2de graad).
- **Contexten met eigen gekozen getallen:** reuzenrad, getij, serre (1); bevolking, theater, botsende bal, intrest (2); vervoer naar school, honden en katten, medische test, machines, vaccinatie, rookmelders (3); vulmachine, bouten, lampen, lift, peiling (4); auto, rollende bal, vat (5); menu, pincodes, nummerplaten, jury (6).
- **Dubbele finaliteit.** De bundels van pakket 5-8 volgen de D/A-bronnen van de handboeken, niet rechtstreeks de leerplannen; nog niet met een leerkracht uit D/A besproken. Te bekijken: of de sinusfunctie in pakket 5 (keuzedoel) erin blijft, of de bundels met zo weinig opgaven volstaan, of de contexten per richting kloppen (bv. de netspanning in 6 en de CO₂ in 8), en of de getallen voor deze leerlingen niet te zwaar zijn (vier decimalen bij serie en parallel).
- **Contexten in D/A met eigen gekozen getallen:** koelcel, getij, veer, kantoor (sinusfunctie); bakkerij, kwekerij, sneltest, camera, printplaten, garage, broedmachine (kansen); appels, vulmachines, biggen, kassa, weerstanden, ledlampen, hartslag, tomaten (normale verdeling); en de contexten per richting hierboven.
- **Uitwerkingen.** Elke deelvraag heeft een antwoord, maar alleen een uitwerking waar een stap niet vanzelf spreekt.
- **Voorkant.** Eigen motief `kernvaardigheden-6` bij Degas, *De dansklas*, 1874 (de reeks Kernvaardigheden heeft per jaar een ander werk van Degas), met de kleuren van de 3de graad: $\operatorname{bgsin}\frac12 = \frac{\pi}{6}$, $1 + 2 + \cdots + 100 = 5050$ en $P(\overline{A}) = 1 - P(A)$, leerstof die elk pakket in het 6de jaar ziet.

## Controle

Alle antwoorden zijn met SymPy berekend en nagerekend, met een script per hoofdstuk (niet in de repo). Een antwoord dat als LaTeX in de bank komt, wordt opnieuw ingelezen (`parse_latex`) en vergeleken met de berekende waarde. Goniometrische vergelijkingen: de families van oplossingen worden vergeleken met alle oplossingen die een numerieke zoektocht (tekenwissels en minima, verfijnd met mpmath) in een venster van ongeveer $[-4\pi, 4\pi]$ of in het gevraagde interval vindt, en elk punt wordt exact ingevuld. Rijen: termen door de recursie te doorlopen, sommen door de termen echt op te tellen, en daarna met de somformules. Kansen en telproblemen: waar het kan door alle uitkomsten op te sommen (itertools), en daarnaast met de formules. Normale verdeling: met mpmath en met `sympy.stats` (erf, erfinv), binomiale p-waarden exact met breuken. Integralen: elke primitieve door af te leiden, elke oppervlakte ook numeriek. Limieten: met `sympy.limit` en numeriek dicht bij het punt. Afgeronde waarden zijn de rekenmachinewaarden (half naar boven afgerond). Het script vond onder meer een fout in een handgeschreven antwoord (`h2-o11`, rekenkundig midden), een verkeerd aantal permutaties (ROTTERDAM, `h6-o7`) en een tijdsinterval dat omgekeerd was (`h1-o18`); die zijn verbeterd. Met de hand nagekeken: de waar-of-fout-bundels en de uitlegvragen in de denkopgaven. Alle vier handboeken bouwen zonder fouten en zonder `??`; elk schema *Fout? Herhaal* wijst naar oefeningen en voorbeelden van dat pakket, en elke testvraag van een pakket staat erin (nagerekend met een script). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` (205, ook elke variant per pakket) heeft `tags`, met de labels van de oefenbundels van de cursussen waar de leerstof vandaan komt (bv. `goniometrische vergelijking`, `limiet`, `normale verdeling`), en `fout zoeken`, `waar of niet waar` en `denkopgave` bij de bundels met die naam. Elke oefening heeft `sectie: 1`: elk hoofdstuk heeft maar één sectie (*Wat je moet kennen*), de oefenbundels en *Test jezelf* hangen eronder. 728 van de 1157 deelvragen met een antwoord hebben `nakijken`: 610 voorgesteld door een script uit het antwoord van het boek en nagelezen, 118 met de hand (114 nieuwe: 47 keer *fout* bij *Waar of fout*, de eerste termen van een rij en een rij van de driehoek van Pascal als `getallen` in volgorde, sommen, bedragen, tijden en percentages met een eenheid, kansen met de normale verdeling, primitieven als uitdrukking; 4 verbeterd: een tolerantie die ontbrak of te ruim of te krap was), alle herrekend in Python (SymPy, `statistics.NormalDist`, opsommen bij de kansen en telproblemen). Oplossingen in een interval krijgen `volgorde: vrij`, en een benaderde oplossing de tolerantie van haar afronding. 6 voorstellen geschrapt: vier families met $k \in \mathbb{Z}$, die het script als uitdrukking in $k$ las, en twee repeterende decimalen die als breuk gevraagd zijn (het decimale getal staat in de opgave). Zonder `nakijken` blijven de algemene oplossingen met $k$, intervallen en tekenschema's, antwoorden met meer waarden of een besluit erbij, convergent of divergent in woorden en de uitleg bij de klassieke fouten. Het boek verandert er niet door: `gen/` van pakket 1 tot 4 is na het bouwen byte voor byte gelijk. De D/A-bundels (23 dec 2026): 60 nieuwe oefeningen (ook elke variant per pakket) met 289 deelvragen, alle met `tags` en `sectie: 1`; 249 deelvragen hebben `nakijken`, de andere zijn uitlegvragen (steekproef en samenhang, waar of fout met een verbetering), schetsen of antwoorden met een besluit. Ze zijn nagerekend met mpmath (30 cijfers; nulpunten van sinusmodellen met tekenwissels en `findroot`), breuken voor de kansen en de regressie, en door te proberen in hele eenheden voor de gemiddelden. Na de D/A-versie is `gen/` van pakket 1-4 byte voor byte gelijk, net als de tekst van de handboek-, leerkrachten- en zelfstudieversie en de oplossingen.
