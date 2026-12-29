# Kernvaardigheden 5de jaar: bron

Bron van de bundel kernvaardigheden voor het 5de jaar van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (deel "Kernvaardigheden"). Eén bron voor de vier handboeken van de doorstroom (pakket 1-4) en de vier van de dubbele finaliteit (pakket 5-8, zie [Dubbele finaliteit](#dubbele-finaliteit-pakket-5-8)). Wat per pakket verschilt, staat erin met `\alleenvoor` in de hoofdstukken en `pakketten:` in de oefeningen (zie "Eén bron per cursus" in `Opmaak/README.md`). Alle opgaven, teksten en figuren zijn eigen werk. Status: eerste versie, nog na te lezen.

Een bundel kernvaardigheden is vooral drill: per hoofdstuk één pagina *Wat je moet kennen* (theoriekader, klassieke fouten, een of twee korte voorbeelden), daarna grote *Oefenbundels* (eerst per soort, dan gemengd, klassieke fouten en denkopgaven) en *Test jezelf* met *Fout? Herhaal*.

## Welke handboeken in het 5de jaar

Alleen in pakket 4 ligt het leerjaar vast (`HANDBOEKEN_LIJST` in `Ontwerp/voorkanten/maak-voorkanten.py`). Voor pakket 1-3 volgt de bundel het voorstel dat de site al gebruikt (`JAAR_VOORSTEL` in hetzelfde script): dezelfde verdeling als pakket 4. Analyse en Algebra in het 5de jaar, de rest in het 6de. Dat is verdedigbaar: de functies, de afgeleide en de matrices zijn de basis voor wat in het 6de jaar volgt (integralen, rijen, kansen en statistiek), en zo krijgen alle pakketten in hetzelfde jaar dezelfde soort leerstof.

| Pakket | Handboeken in het 5de jaar |
|---|---|
| 1 Basis | Algemene functies, Exponentiële en logaritmische functies, Goniometrische functies, Afgeleiden, Matrices (keuzedoel K3) |
| 2 B+S | idem, en Rationale functies |
| 3 B+S' | idem, en Complexe getallen |
| 4 B+S'' | Algemene functies, Exponentiële en logaritmische functies, Goniometrische functies, Rationale functies, Limieten en afgeleiden, Matrices, Complexe getallen |

Pakket 1 en 2 hebben in het 5de jaar 3 uur per week (en in het 6de jaar 4), pakket 3 4 uur, pakket 4 6 uur: zie de voorkant.

## Hoofdstukindeling

| Hoofdstuk | Bestand | Herhaalt | Pakketten |
|---|---|---|---|
| 1. Rekenen met functievoorschriften | `hoofdstukken/01-functievoorschriften.tex` | Algemene functies; D/A: Functies en verandering | 1-8 |
| 2. Machten en logaritmen | `hoofdstukken/02-machten-en-logaritmen.tex` | Exponentiële en logaritmische functies | 1-8 |
| 3. Tekenschema's en ongelijkheden | `hoofdstukken/03-tekenschemas.tex` | Algemene functies, Rationale functies, Afgeleiden (toepassingen); D/A: Tweedegraadsfuncties (titel *Parabolen en tekenschema's*) | 1-4, 6, 8 |
| 4. Goniometrie | `hoofdstukken/04-goniometrie.tex` | Goniometrische functies | 1-4 |
| 5. Afgeleiden | `hoofdstukken/05-afgeleiden.tex` | Afgeleiden, Limieten en afgeleiden; D/A: Functies en verandering (in 5 en 7 *Gemiddelde verandering*) | 1-8 |
| 6. Rekenen met matrices | `hoofdstukken/06-matrices.tex` | Matrices | 1-4 |
| 7. Veeltermen en rationale vormen | `hoofdstukken/07-rationale-vormen.tex` | Rationale functies | 2-4 |
| 8. Complexe getallen | `hoofdstukken/08-complexe-getallen.tex` | Complexe getallen | 3-4 |
| 9. Vectoren | `hoofdstukken/09-vectoren.tex` | Vectoren (D/A) | 6-8 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de macro's in `notatie.tex` (die van Algemene functies, met `\tekentabel`, en wat de bundel gebruikt uit Exponentiële en logaritmische functies, Goniometrische functies, Matrices en Complexe getallen, plus `\stelsel` uit Stelsels van de 2de graad; voor pakket 6-8 in een blok `\begin{alleenvoor}{6,7,8}` de vectormacro's en pijlstijlen van Vectoren).

**Afwijkingen van het voorstel in de TODO.**

- **Vectoren en coördinaten** zijn vervangen door **Rekenen met matrices**. Geen handboek van het 5de jaar van pakket 1-4 heeft vectoren (Ruimtemeetkunde is pakket 4, 6de jaar), en de vectoren uit de 2de graad zijn geen leerstof van dit jaar. Matrices staat wel in elk pakket in het 5de jaar.
- **Complexe getallen** zijn erbij gekomen voor pakket 3-4: het handboek valt in het 5de jaar. Het voorstel voor het 6de jaar in de TODO noemde ze; ze zijn daar geschrapt.
- **Goniometrische vergelijkingen** en **limieten** blijven voor de bundel van het 6de jaar, zoals de TODO voorstelt (ook al staan ze in pakket 4 in het 5de jaar: Goniometrische functies hoofdstuk 4, Limieten en afgeleiden hoofdstuk 1).
- **De volgorde.** Wat elk pakket ziet, staat vooraan; Rationale functies (2-4) en Complexe getallen (3-4) achteraan. Zo krijgt pakket 1 hoofdstuk 1-6 en pakket 2 hoofdstuk 1-7, met dezelfde nummers en kleuren, zonder hernummering. Tekenschema's van breuken staan in hoofdstuk 3, vóór de rationale vormen: ze steunen op Algemene functies, niet op hoofdstuk 7.
- **Titels.** "Goniometrie" (het hoofdstuk heeft radialen, verwante hoeken, de sinusfunctie en de formules) en "Veeltermen en rationale vormen" (delen, Horner, rest- en factorstelling horen erbij), omdat langere titels niet op de hoofdstukband passen.

## Per pakket

Een bundel drilt alleen wat het pakket in zijn handboeken van het 5de jaar ziet. Afgetoetst aan `handboek.tex` (welke hoofdstukken) en aan `\alleenvoor` en `pakketten:` in de bronnen van Algemene functies, Exponentiële en logaritmische functies, Goniometrische functies, Rationale functies, Afgeleiden, Limieten en afgeleiden, Matrices en Complexe getallen. Verschilt een bundel, dan staat er in de bank een **variant met hetzelfde id** (bv. `h2-o3` met letters voor 2-4 en met getallen voor 1), zodat de voorbeelden en *Fout? Herhaal* in elk pakket naar een bestaande oefening wijzen. Een bundel die een pakket niet ziet, heeft `pakketten:` en valt daar weg.

| Hoofdstuk | 1 Basis | 2 B+S | 3 B+S' | 4 B+S'' |
|---|---|---|---|---|
| 1. Functievoorschriften | zonder samenstellen en zonder domein met breuk en wortel samen | volledig | volledig | volledig |
| 2. Machten en logaritmen | getallen, $\log$, geen letters en geen $\ln$ | met letters, $\e$ en $\ln$ | idem | ook logaritmische vergelijkingen |
| 3. Tekenschema's | product van factoren, tweedegraads, verloop uit $f'$ | ook dubbele nulwaarden, breuken, domein met wortel | idem | ook alles naar één lid, domein met $\ln$, exponentiële en logaritmische ongelijkheden |
| 4. Goniometrie | radialen, sinus en cosinus, tegengestelde en supplementaire hoeken, sinusfunctie | als 1 | ook tangens, alle verwante hoeken, grondformule, som- en verdubbelingsformules | ook sectoroppervlakte en formules met de tangens |
| 5. Afgeleiden | differentiequotiënt, definitie, $(ax^2 + bx + c)'$, raaklijn | rekenregels, kettingregel, $\e^x$, $a^x$, $\ln x$, $\log_a x$ | ook sinus en cosinus | ook tangens |
| 6. Matrices | rekenen, product, machten | ook Gauss-Jordan | idem | ook determinant, inverse, matrixvergelijkingen |
| 7. Rationale vormen | – | delen, Horner, rest- en factorstelling, perforaties, asymptoten, breuken | idem | ook rationale vergelijkingen |
| 8. Complexe getallen | – | – | cartesisch, vergelijkingen, goniometrische vorm | ook De Moivre en wortels |
| **Opgaven** (deelvragen) | 560 | 784 | 923 | 1010 |
| **Oefeningen**, waarvan test | 83, 25 | 117, 32 | 138, 37 | 156, 42 |
| **Pagina's** handboek | 28 | 36 | 41 | 43 |

Een opgave zonder deelvragen telt als één. Per hoofdstuk: pakket 1 111, 124, 74, 103, 77, 71; pakket 2 147, 149, 109, 103, 108, 86, 82; pakket 3 147, 149, 109, 143, 117, 86, 82, 90; pakket 4 147, 158, 130, 153, 121, 108, 91, 102. Pakket 1 zit onder de richtwaarde van 800-1000: zes hoofdstukken, zonder letters in de exponenten, met alleen tweedegraadsfuncties bij de afgeleiden (zoals het handboek), en 3 uur per week.

### Waarom, per hoofdstuk

1. **Functievoorschriften.** Algemene functies staat in elk pakket. Basis heeft daar het praktische domein en de domeinen van de basisfuncties (`h1-o3`), maar geen domein met een breuk en een wortel samen (`h1-o4`, 2-4) en geen samengestelde functies: het leerplan Basis vraagt geen kettingregel (`h1-o9`, `h1-o10`, `h1-o14`, testvraag `h1-t4` heeft een variant over even en oneven). De inverse staat in Basis in het handboek als voorbereiding op keuzedoel K1 (zie de lkr). Het invullen van $x + h$ (`h1-o2`) bereidt de afgeleide met de definitie voor.
2. **Machten en logaritmen.** Exponentiële en logaritmische functies staat in elk pakket. Basis rekent er zonder letters en met $\log$ (de varianten `h2-k-product` enzovoort in de bron van het handboek): hier varianten van `h2-o2` en `h2-o3` (getallen) en `h2-o7` (gegeven $\log 2$ en $\log 3$), en testvragen `h2-t2` en `h2-t4`. Het getal $\e$ en $\ln$ (`h2-o5`, `h2-o12`) en vergelijkingen met de onbekende in twee exponenten of met substitutie (`h2-o10`) zijn voor 2-4. Logaritmische vergelijkingen (`h2-o13`, `h2-t6`) staan in hoofdstuk 3 van het handboek alleen voor pakket 4.
3. **Tekenschema's en ongelijkheden.** De tekentabel van een product van factoren en het verloop uit de tekentabel van $f'$ staan in elk pakket (Algemene functies hoofdstuk 1, Afgeleiden toepassingen). In Basis zonder groeperen en Horner (variant van `h3-o3`). Een factor met een exponent, een breuk en het domein met een wortel (`h3-o5` tot `h3-o7`, `h3-o9`, `h3-o14`) staan in Algemene functies alleen voor 2-4. Alles naar één lid bij breuken (`h3-o8`) is Rationale functies hoofdstuk 3, het domein met een logaritme en de exponentiële en logaritmische ongelijkheden (`h3-o10`, `h3-o11`) zijn Exponentiële en logaritmische functies hoofdstuk 3: alleen pakket 4.
4. **Goniometrie.** Radialen, booglengte, sinus en cosinus op de eenheidscirkel, de exacte waarden en de algemene sinusfunctie in elk pakket. Basis en B+S hebben alleen tegengestelde en supplementaire hoeken (en veelvouden van $2\pi$): variant van `h4-o8` en `h4-t4`, voorbeeld 2 over de sinusfunctie. De tangens, de grondformule en de formules (`h4-o6`, `h4-o9`, `h4-o10`, `h4-o12`, `h4-o16`, `h4-t6`) staan in Goniometrische functies alleen voor 3-4 (hoofdstuk 2 alleen in hun `handboek.tex`), de sectoroppervlakte en de formules met de tangens (`h4-o4`, `h4-o11`) alleen voor 4.
5. **Afgeleiden.** Het differentiequotiënt, de afgeleide met de definitie en de raaklijn in elk pakket. Basis berekent alleen $(ax + b)'$ en $(ax^2 + bx + c)'$ (Afgeleiden, `\alleenvoor{1}`): varianten van `h5-o3`, `h5-o4`, `h5-o11`, `h5-t2` en `h5-t5`, en twee eigen bundels (`h5-o16`, `h5-o17`). De rekenregels, de kettingregel en de exponentiële en logaritmische functies (`h5-o5` tot `h5-o7`, `h5-o10`, `h5-o14`) zijn voor 2-4, sinus en cosinus (`h5-o8`, `h5-t6`) voor 3-4, de tangens (`h5-o9`) alleen voor 4.
6. **Matrices.** Rekenen met matrices staat in elk pakket (in Basis keuzedoel K3: zie de lkr). Gauss-Jordan (`h6-o6`, `h6-o7`, `h6-t4`) is hoofdstuk 2 van Matrices, niet in pakket 1; determinant, inverse en matrixvergelijkingen (`h6-o8` tot `h6-o10`, `h6-t5`) zijn hoofdstuk 3, alleen pakket 4.
7. **Veeltermen en rationale vormen.** Rationale functies staat niet in pakket 1. Delen, Horner, de rest- en factorstelling (hoofdstuk 1), domein, perforaties en asymptoten (hoofdstuk 2) in 2-4; rationale vergelijkingen (`h7-o9`, `h7-t5`) alleen in 4 (hoofdstuk 3). Breuken optellen staat niet als eigen leerstof in Rationale functies, maar is nodig bij het differentiequotiënt in Afgeleiden ("breng op één noemer") en bij de ongelijkheden: daarom `h7-o7`.
8. **Complexe getallen.** Alleen pakket 3-4. Cartesische vorm, vergelijkingen en goniometrische vorm in beide; De Moivre en wortels (`h8-o9`, `h8-o10`, `h8-t4`) alleen in 4 (hoofdstuk 2 en 4 van Complexe getallen).

## Dubbele finaliteit (pakket 5-8)

Sinds 23 dec 2026 maakt dezelfde bron ook de bundels van de dubbele finaliteit. Volgens de README van de graad liggen in het 5de jaar: Functies en verandering (5-8), Exponentiële en logaritmische functies (5-8), Tweedegraadsfuncties (6, 8) en Vectoren (6-8). Goniometrische functies, Kansrekenen en Statistiek vallen in het 6de jaar; D/A heeft geen Matrices, Rationale functies of Complexe getallen. Afgetoetst aan `handboek.tex`, `\alleenvoor` en `pakketten:` in de bronnen van die vier handboeken.

| Pakket | Hoofdstukken (`handboek.tex`) | Opgaven | Oefeningen, waarvan test | Pagina's |
|---|---|---|---|---|
| 5 D/A Basis | 1 Rekenen met functievoorschriften, 2 Machten en logaritmen, 3 Gemiddelde verandering (`05-afgeleiden`) | 261 | 45, 14 | 18 |
| 6 D/A B+S | 1, 2, 3 Parabolen en tekenschema's (`03-tekenschemas`), 4 Afgeleiden (`05-afgeleiden`), 5 Vectoren (`09-vectoren`) | 467 | 82, 25 | 29 |
| 7 D/A B+S' | 1, 2, 3 Gemiddelde verandering, 4 Vectoren | 343 | 59, 18 | 22 |
| 8 D/A B+S'' | als 6 | 467 | 82, 25 | 29 |

Per hoofdstuk: 1 82 opgaven, 2 131 (139 in 6 en 8), Gemiddelde verandering 48, Parabolen en tekenschema's 79, Afgeleiden 85, Vectoren 82. De nummering in het boek komt uit `\alleenvoor{…}{\mychapter{…}{…}}` bovenaan elk hoofdstuk; de regel voor 1-4 blijft ongewijzigd.

**Hoe.** In hoofdstuk 1, 2, 3 en 5 staat de tekst voor 1-4 (lkr, theorie, klassieke fouten, voorbeelden, de lijsten met oefeningen en testvragen, *Fout? Herhaal*, de samenvatting) in een blok `\begin{alleenvoor}{1,2,3,4}`, met daarna een eigen blok voor D/A (`{5,6,7,8}`, in hoofdstuk 3 `{6,8}`). Zo blijft `gen/` van pakket 1-4 byte voor byte gelijk (nagegaan na het bouwen, ook `oplossingen.tex` en `uitgewerkteoplossingen.tex`). Elke oefening die D/A niet ziet, kreeg eerst `pakketten: [1, 2, 3, 4]`; de nieuwe oefeningen hebben `pakketten: [5, 6, 7, 8]` (of `[6, 8]`, `[6, 7, 8]`) en een id met `d` (`h1-d1`) of, als variant van een bestaande, hetzelfde id (`h2-o3`, `h5-o2` en de testvragen). 72 nieuwe oefeningen met 396 deelvragen, waarvan 22 testvragen.

### Wat elk pakket krijgt, en waarom

1. **Rekenen met functievoorschriften** (5-8). Herhaalt Functies en verandering hoofdstuk 1 (grafieken lezen) en het rekenen met formules uit de praktijk: functiewaarden zonder en met rekentoestel, formules uit de richtingen (beton, vermogen, dosis, BMI, btw, verdunning, dioptrie), terugrekenen, praktisch domein en bereik, aflezen op een grafiek en uit een tabel, nulwaarden, tekenschema, stijgen, dalen en extrema (`h1-d1` tot `h1-d10`). Geen domein met breuk en wortel, geen even en oneven, geen transformaties, samenstellen of inverse: die staan niet in de D/A-handboeken. Alle bundels voor 1-4 kregen `pakketten: [1, 2, 3, 4]`.
2. **Machten en logaritmen** (5-8). Zoals Exponentiële en logaritmische functies D/A: rationale exponenten met getallen (`h2-o1`, `h2-o2` van Basis, nu `[1, 5, 6, 7, 8]`), de rekenregels met hetzelfde grondtal (variant van `h2-o3`), het rekentoestel, groeifactor en procent, een andere tijdseenheid, groeimodellen $b \cdot a^t$, de logaritme met verandering van grondtal (`h2-o4`, `h2-o8`), $b \cdot a^x = c$ (`h2-o11`), verdubbelings- en halveringstijd, een model uit twee metingen. Geen rekenregels voor logaritmen, geen $\ln$, geen vergelijkingen met dezelfde grondtallen. Logaritmische schalen (dB, pH, Richter: `h2-d6`, `h2-t7`) alleen voor 6 en 8, zoals in het handboek.
3. **Parabolen en tekenschema's** (6, 8). Tweedegraadsfuncties D/A: de topvorm $a(x - p)^2 + q$, top en extremum, bereik, uitwerken, nulwaarden uit $a(x - p)^2 + q = 0$, tekenschema, voorschrift uit top en punt, contexten (`h3-d1` tot `h3-d9`). Het verloop uit de tekentabel van $f'$ (`h3-o12`, `h3-t4`, voorbeeld `vb:h3-verloop`) is gedeeld met de doorstroom: Functies en verandering hoofdstuk 3 heeft het, met $f'$ ontbonden gegeven. De vorm $ax^2 + bx + c$ met de discriminant is in het handboek een Extra en komt hier niet.
4. **Gemiddelde verandering** (5, 7) en **Afgeleiden** (6, 8). Functies en verandering hoofdstuk 2: de gemiddelde verandering uit een tabel, een grafiek en een voorschrift, met de eenheid, en vergelijken (`h5-o1`, `h5-d1` tot `h5-d3`, `h5-d7`, `h5-d9`, `h5-d10`). In 6 en 8 ook hoofdstuk 3: de afgeleide met steeds kleinere intervallen (`h5-d4`), als snelheid in een context (`h5-d6`), en het Extra $(mx + q)' = m$, $(ax^2 + bx + c)' = 2ax + b$ met $\frac{f(x + k) - f(x)}{k}$ zoals in het handboek (variant van `h5-o2`, `h5-d5`). Geen rekenregels en geen vergelijking van de raaklijn: het D/A-handboek heeft ze niet.
5. **Vectoren** (6-8, nieuw hoofdstuk `09-vectoren`). Componenten, eind- en beginpunt, rekenen per component, norm, richtingshoek van $0^\circ$ tot $360^\circ$ met een schets, ontbinden met de scherpe hoek met de horizontale, onbekenden, resultante en evenwicht, krachten op een helling, contexten (kraan, veerboot, drone, rolstoel, pallet). Andere vectoren dan de voorbeelden van het handboek.

Pakket 5 (2 uur per week) heeft drie hoofdstukken en 261 opgaven, onder de richtwaarde; de bundel volgt wat het pakket in het 5de jaar ziet.

## Na te kijken

- **De verdeling over de jaren** voor pakket 1-3 is een voorstel (zie boven). Een school die bv. Matrices in het 6de jaar geeft, slaat hoofdstuk 6 over of geeft het later.
- **De verdeling per pakket** volgt de bronnen van de handboeken, niet rechtstreeks het leerplan. Nog niet met een leerkracht besproken.
- **Pakket 1** heeft 560 opgaven in zes hoofdstukken, minder dan de richtwaarde. Uitbreiden kan met contexten (groei, matrixmodellen) zonder nieuwe leerstof.
- **Keuzedoelen in Basis:** de inverse (K1) en Matrices (K3). De lkr zegt wat een school overslaat die ze niet kiest.
- **Ongelijkheden van de 2de graad.** Hoofdstuk 3 begint met tweedegraadsongelijkheden (2de graad) voor alle pakketten, omdat de tekentabel erop steunt.
- **Breuken optellen in pakket 2-3** (`h7-o7`): geen eigen leerstof in Rationale functies, wel nodig bij het differentiequotiënt; na te kijken of het past.
- **Notatie.** Intervallen in de Vlaamse notatie, oplossingen als "$x = 2$ of $3$", onbepaalde stelsels als "$x = 2 - z$, $y = z - 1$, $z$ vrij te kiezen", de goniometrische vorm als $r(\cos\theta + i\sin\theta)$. Afgeronde waarden op drie decimalen (logaritmen, hoeken in radialen) of op $0{,}01$ (lengtes).
- **Contexten met eigen gekozen getallen:** taxi, temperatuur, kapitaal, medicijn, gemeente, pH, geluid, bacteriën (hoofdstuk 1-2); rechthoek (3); klok, fietswiel, aarde (4); vallende steen, bal, kosten (5); bakker, verhuizen tussen twee wijken (6).
- **Uitwerkingen.** Elke deelvraag heeft een antwoord, maar alleen een uitwerking waar een stap niet vanzelf spreekt.
- **D/A: de keuze per pakket** volgt de bronnen van de D/A-handboeken (zie boven), niet rechtstreeks het leerplan. Nog niet met een leerkracht uit de dubbele finaliteit besproken. Na te kijken vooral of de contexten passen bij de richtingen, en of pakket 5 (Basis) de verandering van grondtal en $b \cdot a^x = c$ in de klas ziet zoals het handboek ze geeft.
- **D/A: hoofdstuk 3 en 5 voor 6 en 8.** Het verloop uit $f'$ (`h3-o12`) en het Extra (de afgeleide uit het voorschrift) staan erin omdat Functies en verandering ze heeft; een school die het Extra niet geeft, slaat `h5-o2`, `h5-d5` en testvraag `h5-t5` over.
- **D/A: aantallen.** Pakket 5 heeft 261 opgaven, pakket 7 343: drie en vier hoofdstukken, 2 uur per week. Uitbreiden kan met contexten uit de richting, zonder nieuwe leerstof.
- **D/A: de voorkant** gebruikt hetzelfde motief als de doorstroom, met $\cos\frac{\pi}{3} = \frac12$: radialen ziet D/A pas in het 6de jaar (Goniometrische functies). Een eigen motief voor D/A is een kleine aanpassing in `Ontwerp/voorkanten/`.
- **Voorkant.** Eigen motief `kernvaardigheden-5` bij Degas, *Repetitie van een ballet op het toneel*, 1874 (de reeks Kernvaardigheden heeft per jaar een ander werk van Degas), met de kleuren van de 3de graad: $8^{\frac23} = 4$, $\log_2 32 = 5$, $\cos\frac{\pi}{3} = \frac12$, leerstof die elk pakket in het 5de jaar ziet.

## Controle

Alle antwoorden zijn met SymPy berekend of opgegeven en nagerekend, met een script per hoofdstuk (niet in de repo). De opgave wordt als LaTeX ingelezen en uitgerekend (waarde, uitwerken, afgeleide, domein met `continuous_domain`, ongelijkheid met `solve_univariate_inequality`, vergelijking met `solve`, stelsel met `linsolve`, matrices en complexe getallen exact); een antwoord dat met de hand in LaTeX staat, wordt opnieuw ingelezen en vergeleken (symbolisch, en anders numeriek in een tiental punten). Tekentabellen, perforaties, asymptoten en het verloop uit $f'$ zijn uit de functie berekend; bij logaritmische en rationale vergelijkingen zijn de valse oplossingen met de bestaansvoorwaarden bepaald. Afgeronde waarden zijn de rekenmachinewaarden (half naar boven afgerond). Het script vond één fout in een handgeschreven antwoord (`h7-o11` a), die is verbeterd. Met de hand nagekeken: de waar-of-fout-bundels en de uitlegvragen in de denkopgaven. Alle vier handboeken bouwen zonder fouten en zonder `??`; elk schema *Fout? Herhaal* wijst naar oefeningen en voorbeelden van dat pakket. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` (174, ook elke variant per pakket) heeft `tags`, met de labels van de oefenbundels van de cursussen waar de leerstof vandaan komt (bv. `macht`, `logaritme`, `tekentabel`, `afgeleide`), en `fout zoeken`, `waar of niet waar` en `denkopgave` bij de bundels met die naam. Elke oefening heeft `sectie: 1`: elk hoofdstuk heeft maar één sectie (*Wat je moet kennen*), de oefenbundels en *Test jezelf* hangen eronder. 582 van de 1117 deelvragen met een antwoord hebben `nakijken`: 494 voorgesteld door een script uit het antwoord van het boek en nagelezen (bij 16 zonder `vorm: uitgewerkt`, waar de opgave geen vorm vraagt), 88 met de hand (86 nieuwe: 62 keer *fout* bij *Waar of fout*, inversen en een exact voorschrift als uitdrukking, groeitijden, percentages en lengtes met een eenheid en de tolerantie van de afronding; 2 verbeterd: een tolerantie die ontbrak bij een afgerond antwoord, zoals $4{,}56\,\%$), alle herrekend in Python met SymPy. Oplossingen van vergelijkingen krijgen `volgorde: vrij`, en een benaderde oplossing de tolerantie van haar afronding. 26 voorstellen geschrapt: herschrijfvragen waarbij de opgave zelf goed zou zijn (een macht als wortel en omgekeerd, $\ln$ samennemen, formules voor $\cos 2x$ en $\tan(x - \frac{\pi}{3})$, rationale vormen vereenvoudigen) en twee grenzen van een ongelijkheid. Zonder `nakijken` blijven tekentabellen, intervallen en ongelijkheden, families met $k \in \mathbb{Z}$, matrices, complexe getallen in de vorm $a + bi$, antwoorden met meer waarden of een besluit erbij, en de uitleg bij de klassieke fouten. Het boek verandert er niet door: `gen/` van pakket 1 tot 4 is na het bouwen byte voor byte gelijk. De nieuwe oefeningen voor D/A (23 dec 2026) hebben allemaal `tags` en `sectie: 1`; 333 van hun 396 deelvragen hebben `nakijken` (178 getal, 82 getallen, 45 waar, 28 uitdr), berekend en nagerekend met een script in Python en SymPy (niet in de repo). `Opmaak/controleer-bank.py` geeft 0 fouten.
