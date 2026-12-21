# Kegelsneden: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Kegelsneden van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Voorlopig gebruikt alleen pakket 4 (B+S'') de cursus, als uitbreiding: zie de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Meetkunde/Kegelsneden/README.md>) voor de leerplandoelen (KOV Complementair III-WiCo-d, LPD 4-7 en 10; GO! WD3_06.08.11) en de afbakening. Komt er een ander pakket bij, dan staan de verschillen hier in `\alleenvoor` en `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Probleem | Leerplannoot |
|---|---|---|---|
| 1. Doorsneden van een kegel | `hoofdstukken/01-doorsneden-van-een-kegel.tex` | de lichtvlek van een zaklamp: welke vormen, en ellips of ei? (twee vragen, elk een eigen *Terug naar het probleem*) | `\doelen[Complementair (III-WiCo-d)]{4}` |
| 2. De parabool | `hoofdstukken/02-parabool.tex` | waar staat de ontvanger van een schotelantenne? | `{4-7}` |
| 3. De ellips | `hoofdstukken/03-ellips.tex` | hoe plat is de aardbaan, en waar staat de zon? | `{4-7}` |
| 4. De hyperbool | `hoofdstukken/04-hyperbool.tex` | waar sloeg de bliksem in, als twee mensen de donder met 3 s verschil horen? | `{4-7}` |
| 5. Eén familie | `hoofdstukken/05-een-familie.tex` | welk getal beslist of een komeet terugkeert? | `{5, 7 en 10}` |

Aantallen in het boek (Start, korte oefeningen, opdrachten, Koppel, test): H1 2, 7, 20, 3, 6; H2 2, 8, 20, 3, 6; H3 2, 7, 23, 3, 6; H4 2, 7, 21, 3, 6; H5 2, 7, 20, 2, 6. Samen 194.

Eigen macro's in `notatie.tex`: de grafiekmacro's van Integralen (`\rooster`, `\kromme`, `\naast`, `\figuren`, `metgrafiek`, `stappenvrij` ...), en voor deze cursus `\ellips`, `\hyperbool`, `\hyperboolv`, `\parabool`, `\paraboolv`, `\brandpunt`, `\stip`, `\rechte`, `\afst`, en voor ruimtelijke figuren de stijl `kegel` met `\dubbelkegel`, `\snijvlak`, `\kegelsnede` en `\hyperboolsnede`. Vijf prenten (beker, auto, hangbrug, komeet, biljart), met de bron in `afbeeldingen/prenten/README.md`.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De nalezing van 18 nov 2026 (PR #49: korte oefeningen, testvragen, prenten) en de twee *Terug naar het probleem* van H1 (één per vraag) zijn behouden. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Alle vijf stonden met de hand ("GO!: WD3_06.08.11 ... KOV Complementair: krommen en meetkundige plaatsen") en noemden de verkeerde module van Complementair: krommen en meetkundige plaatsen is LPD 8-10, de kegelsneden zijn LPD 4-7. Nu `\doelen[Complementair (III-WiCo-d)]{...}`: H1 LPD 4, H2-H4 LPD 4-7, H5 LPD 5, 7 en 10 (de poolvergelijking komt uit LPD 10). De noten zeggen in eigen woorden wat elk hoofdstuk van die doelen doet, en noemen GO! WD3_06.08.11 met het subdoel. Geen noot meer met `Leerplan ...: LPD` met de hand.
- **De normaal (LPD 6).** Het leerplan vraagt raaklijn én normaal; de normaal ontbrak. Nieuw: onderdeel 2.3.2 *De normaal* (definitie, voorbeeld 8 met figuur, werkwijze, Nu jij en korte oefening `h2-normaal`), deelvraag d bij `h2-o18` (de normaal snijdt de as in $N(x_1 + p, 0)$ met $|FN| = |FP|$), `h3-o22` (de normaal van een ellips deelt de hoek $F_1PF_2$ middendoor, met de bissectricestelling) en `h4-o21` (bij $x^2 - y^2 = a^2$ is $|PO| = |PN|$). Bij LPD 7 ook de wenk over de middellijn: `h3-o23` (niveau 3, de middens van evenwijdige koorden). Bestaande ids ongewijzigd.
- **Bewijzen in het kader.** Drie eigenschappen hadden hun bewijs in de lopende tekst: *Raaklijnstukken aan een bol* (H1, Pythagoras ervóór), *Brandpunt van een grafiek* (H2, erna, en alleen voor $a > 0$ volledig) en *Parametervergelijking en oppervlakte* (H3, in de uitleg). Nu in `bewijs`, het tweede ook voor $a < 0$, het derde ook in de omgekeerde richting.
- **Een vraag vooraan.** H1 *De bollen van Dandelin* (en de raaklijnstukken), H3 *Namen en een slim assenstelsel*, *Twee wortels wegwerken*, *Een samengedrukte cirkel*, *Een verschoven ellips*, H4 *Weer twee wortels*, *Excentriciteit en verschuiving*, *De raaklijn*, H5 *Meten vanuit het brandpunt*. *Terug naar het probleem* in H4 begon met het voorbeeld; nu met een zin, in H1 en H5 ook. In H1 staat korte oefening 3 nu bij voorbeeld 1, vóór de eerste *Terug naar het probleem*.
- **Figuren.** Dandelin (H1): de kegel hield op boven de onderkant van de grote bol; nu loopt hij verder, en de figuur is smaller. Probleem van H1 terug (voorbeeld 7): het label *midden* stond tegen de muur. `h1-o15`: de verlichte zone was een rechthoek die de hyperbool niet volgde; nu het hele gebied boven de tak, met het label 0,5 naast de kromme. Spiegeleigenschap van de parabool: de weerkaatste straal wees naast $F$ (naar $(1{,}1;\ 0{,}15)$, niet op $PF$), en het label $l$ stond op $P'$. Voorbeeld 7 van H2: het label $F$ stond op de 2 van de as; voorbeeld 6 van H3: $F_1$ op de getallen van de $y$-as; voorbeeld 6 van H4 groter. Alle coördinaten nagerekend: de bollen van Dandelin (raken kegel en vlak, $F_1$, $F_2$, $P$, $Q_1$, $Q_2$ op 0,004), de drie lampen van het probleem (bundel van $36^\circ$), de lichtvlek (57,7 en 68,4 cm), de schotel, de spiegelfiguren ($F_2'$ en de collineariteit), de hulprechthoek, het onweer, de poolkrommen.
- **Bladspiegel.** Het kader van Dandelin stond alleen op een pagina met een derde wit ervoor (nu korter: bewijs zonder herhaalde formules, bredere tekstkolom), korte oefening 6 van H3 en korte oefening 9 van H5 stonden elk alleen op een pagina (nu bij hun voorbeeld); in voorbeeld 5 van H1 en voorbeeld 5 en 7 van H2 brak de uitleg midden in een formule; de stelling over de vergelijking van een hyperbool had haar formule los onder de tekst. Handboek 73 pagina's (was 74, met vijf oefeningen en een onderdeel erbij), leerkrachtenversie 78, zelfstudie 91. Logs zonder `!`, `undefined`, `??` of Overfull boven 2 pt (voorbeeld 8 van H2 liep eerst 9 pt uit); geen 0 in *Fout? Herhaal*.
- **Nagerekend** (script in de scratchpad, niet in de repo): 620 controles met SymPy op alle antwoorden en uitwerkingen, de voorbeelden, de getallen in de theorie en de coördinaten van de figuren: vergelijkingen van meetkundige plaatsen (gelijk op een factor na), middelpunten en stralen, brandpunten en richtlijnen, raaklijnen en normalen (met de gradiënt), $a$, $b$, $c$ en $e$, asymptoten, snijpunten, de identiteiten in de bewijzen, integralen, en de afgeronde getallen (planeetbanen, Halley, onweer, koeltoren, tunnel, satelliet, Ramanujan, cosh). Geen fout antwoord gevonden.

## Oefenbundel

Eerste versie (16 dec 2026), nog na te lezen door een leerkracht. 194 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort; 127 van de 895 deelvragen hebben `nakijken` (een getal, ook in graden, een punt als `getallen`, een raaklijn als uitdrukking in $x$, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen; een afgerond antwoord krijgt een tolerantie. Zonder `nakijken` blijven vooral de vergelijkingen van kegelsneden (het schema heeft nog geen vergelijking in $x$ en $y$), de antwoorden met meerdere punten, de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-doorsneden-van-een-kegel.yaml` | 175 | 85/75/15 | 15 |
| `02-parabool.yaml` | 170 | 85/69/16 | 18 |
| `03-ellips.yaml` | 165 | 81/69/15 | 17 |
| `04-hyperbool.yaml` | 157 | 81/62/14 | 16 |
| `05-een-familie.yaml` | 148 | 73/62/13 | 10 |
| `gemengd.yaml` | 80 | 34/37/9 | 8 |
| **Totaal** | **895** | **439/374/82** | |

De getallen zijn deelvragen (een drill met `meng:` telt per deelvraag): 49 % niveau 1, 41 % niveau 2, 9 % niveau 3.

Keuzes:

- **Alleen pakket 4**, zoals het handboek; geen `pakketten:` nodig. Gemengd combineert alle hoofdstukken (`hoofdstukken:` per oefening).
- **Notatie zoals de bron:** $p$ is de afstand van het brandpunt tot de richtlijn ($y^2 = 2px$, $x^2 = 2py$), de richtlijn heet $l$, $d(P, l)$ met `\afst`, $a$, $b$, $c$ en $e = \frac ca$; in de poolvergelijking $r = \frac{p}{1 + e\cos\theta}$. Antwoorden exact (wortels, breuken); afgerond alleen in contexten.
- **Drill met `meng:`** (elementen aflezen, vergelijkingen opstellen, verschoven kegelsneden, soort herkennen, meetkundige plaatsen, richtlijnen), zodat de versie *door elkaar* opgaven van een andere soort naast elkaar zet; Gemengd begint met vier reeksen "Door elkaar" waarin parabolen, ellipsen, hyperbolen en cirkels door elkaar staan.
- **Figuren** met de macro's van `notatie.tex` (`\parabool`, `\paraboolv`, `\ellips`, `\hyperbool`, `\hyperboolv`, `\brandpunt`, `\stip`): een vergelijking aflezen uit een grafiek met gemarkeerde punten, vier grafieken koppelen aan vier vergelijkingen (per kegelsnede, met poolvergelijkingen in H5 en met vier soorten in Gemengd), een kegelsnede met brandpunt en richtlijn.
- **Naast de drill**: raaklijnen en normalen (ook met een voorwaarde: evenwijdig, door een punt), snijpunten, binnen of buiten, spiegeleigenschappen, de term in $xy$ (alleen het teken van $B^2 - 4AC$, zoals het handboek), poolvergelijkingen, waar of niet waar, zoek de fout, contexten (een zonneoven, een hangbrug, een telescoop, een microfoon en een fietslamp, een fontein, een betonnen boog, een stenen brug, een tuinperk, een fluisterzaal, een niersteenvergruizer, een biljart, een satelliet, de banen van Mars, Pluto en de komeet van Halley, de lichtvlek van een lamp op een muur, de wet van Boyle, twee radiozenders, een theater, een komeet) en denkopgaven op niveau 3.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels (ook die nog niet gecommit zijn): nagekeken met een script op de tekst van elke deelvraag en op elke formule apart. Vervangen: onder meer het punt $(4, \frac95)$ op $\frac{x^2}{25} + \frac{y^2}{9} = 1$ (`h3-o8`), een tunnel van 10 m bij 4 m (`h3-o15`), $r = \frac{6}{2 + \cos\theta}$ (`h5-o4`) en $x^2 - 9y^2 = 0$ (`h5-o2`). Wat blijft, zijn veelgebruikte standaardvergelijkingen ($x^2 + y^2 = 25$, $\frac{x^2}{25} + \frac{y^2}{9} = 1$, $\frac{x^2}{4} - \frac{y^2}{9} = 1$, $4x^2 + 9y^2 = 36$ ...) met een andere vraag, en algemene formules ($c^2 = a^2 - b^2$, $y = ax^2 + bx + c$, $|PF| = d(P, l)$).

**Nagerekend** met eigen scripts (SymPy, niet in de repo): 665 van de 895 deelvragen automatisch uit de LaTeX van opgave en antwoord. Uit elke vergelijking (ook verschoven, ontaard of met een term in $xy$) rekent het script zelf de soort (met $B^2 - 4AC$), het middelpunt of de top, de toppen, de brandpunten, de richtlijnen, de assen, de asymptoten, $a$, $b$, $c$, $e$ en $p$, en vergelijkt met het antwoord. Kwadraatafsplitsen: de standaardvorm uit het antwoord is dezelfde vergelijking als de opgave (op een factor na). Raaklijnen: de rechte uit het antwoord raakt (precies één snijpunt, of een dubbel), ook bij raaklijnen met een voorwaarde (alle gevonden, en niet meer). Snijpunten door invullen, en hun aantal. Opgestelde vergelijkingen tegen elke eis uit de opgave (brandpunten, toppen, richtlijn, door een punt, $e$). Poolvergelijkingen numeriek bij verschillende $\theta$, en terug naar $x$ en $y$. Bij elke figuur leest het script de kegelsneden uit de TikZ-code en vergelijkt ze met de vergelijking van het antwoord (welke grafiek bij welke vergelijking, de gemarkeerde punten op de kromme, het brandpunt en de richtlijn). Daarnaast elke keten $A = B = C$ met getallen in de antwoorden. De 230 andere deelvragen (uitleg, waar of niet waar, zoek de fout, bewijzen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1694 van de 1785 mutaties (95 %; eerst 92 %, tot de punten en getallen naast een vergelijking mee gecontroleerd werden). De gemiste zitten in tussenstappen en uitleg ($c^2 = a^2 - b^2$, $r(0)$, $B^2 - 4AC$ in de tekst). Elke figuur is ook op de pagina bekeken; verbeterd: punten of labels die op de getallen van een as vielen en een hyperbooltak die te kort was.

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: de banen van Mars, Pluto en Halley gebruiken afgeronde echte waarden, de andere gegevens zijn verzonnen;
- de omvang: hoofdstuk 5 heeft 148 deelvragen, net onder de 150 (het hoofdstuk is korter dan de andere);
- de bladspiegel: de antwoorden staan dicht op elkaar in twee kolommen. De logs van de drie bundels zijn schoon (geen `Overfull`, ook geen `\vbox`).

## Na te kijken

- **Nalezen door een leerkracht**, vooral het nieuwe onderdeel over de normaal en de vier nieuwe opdrachten; open feedback op axiomath.be eerst bekijken met de skill `feedback-verwerken`.
- **GO!-koppeling.** Sinds 2 dec 2026 koppelt `Ontwerp/doelen/go.yaml` (deel `rechtstreeks`) III-WiCo-d LPD 4-7 aan WD3_06.08.11: de GO!-versie toont dat nummer; de noten noemen daarna de subdoelen.
- **Pagina's met veel wit** zijn alleen nog het einde van een sectie (handboek pagina 7, 28, 37) of een Koppel en een test die elk op een eigen pagina staan (bv. 17-18, 31-33, 46-47, 59-60, 72-73), omdat elke sectie op een nieuwe pagina begint.
- **De normaal** staat voor de ellips en de hyperbool alleen in de opdrachten; te beslissen of ze ook in de leerstof van H3 en H4 moet.
