# Rijen: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Rijen, voor pakket 1, 2, 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1 (LPD 16) | Pakket 2 (LPD 28) en 3 (LPD 34) | Pakket 4 (LPD 44-46) |
|---|---|---|---|---|
| Rijen: begrippen | `hoofdstukken/01-rijen-begrippen.tex` | hoofdstuk 1, zonder het omzetten van expliciet naar recursief | idem | hoofdstuk 1 |
| Rekenkundige en meetkundige rijen | `hoofdstukken/02-rekenkundige-en-meetkundige-rijen.tex` | hoofdstuk 2, zonder midden en zonder meetkundige rij uit twee termen | hoofdstuk 2, zonder midden | hoofdstuk 2 |
| Somformules | `hoofdstukken/03-somformules.tex` | hoofdstuk 3, zonder somteken | hoofdstuk 3, zonder *De som als rij* | hoofdstuk 3 |
| Limiet van een rij | `hoofdstukken/04-limiet-van-een-rij.tex` | niet | niet | hoofdstuk 4 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket: [pakket 1](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Discrete wiskunde/Rijen/README.md>), [pakket 2](<../../2 Economie-Moderne talen (B+S)/Discrete wiskunde/Rijen/README.md>), [pakket 3](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Discrete wiskunde/Rijen/README.md>) en [pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Discrete wiskunde/Rijen/README.md>).

Eigen macro's in `notatie.tex`: `\minigrafiek` (kleine grafiek van een rij), `\naast`, `\figuren`, de omgeving `metgrafiek` en `stappenvrij`.

**Velden voor online in het handboek** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, ook elke variant per pakket, en `sectie` als ze bij één sectie hoort (183 van de 264; niet in hoofdstuk 3, waar de nummering van de secties per pakket verschilt). 279 van de 497 deelvragen met een antwoord hebben `nakijken`: een getal (een term, een volgnummer, een som, een limiet, een bedrag in euro met een tolerantie van een cent), de eerste termen van een rij als `getallen` in volgorde, ook $u_1$ en $v$ of $u_1$ en $q$ in de volgorde van de vraag, oplossingen en volgnummers zonder vaste volgorde met `volgorde: vrij`, een expliciet voorschrift in $n$ (alleen als het exact is en de vorm er niet toe doet) en waar of niet waar. 168 zijn met een script uit het antwoord van het boek gehaald en nagelezen (4 verbeterd: `vorm: uitgewerkt` bij *Schrijf zo eenvoudig mogelijk*), 111 nieuw met de hand, alle herrekend in Python (termen door de recursie echt te doorlopen). 10 voorstellen zijn geschrapt: *welke term* (volgnummer of waarde?), een tegenvoorbeeld waarvoor er meer zijn, een uit te schrijven som, repeterende decimalen als breuk (het decimaal getal zelf zou goedgekeurd worden) en $\cos(n\pi)$ voor $(-1)^n$. Zonder `nakijken` blijven de recursieve voorschriften, *rekenkundig of meetkundig?* in woorden, het somteken, limieten $\pm\infty$ en *bestaat niet*, de bewijzen, en de deelvragen zonder eigen antwoord (het antwoord staat bij de hele oefening, zoals bij `h1-o5` en `h4-o14`). Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 3 en 4 bekeken; van pakket 2 de pagina's die niet woord voor woord gelijk zijn aan die van pakket 3 (vanaf de Opdrachten van hoofdstuk 1 en vanaf hoofdstuk 3), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Het probleem niet tussendoor (hoofdstuk 1).** De Verken telde dezelfde trappen als het probleem en vond al de formule voor trap $n$ (de rechthoek uit twee trappen), zodat het probleem half opgelost was vóór *Terug naar het probleem*. De Verken legt nu rechthoeken met tegels (figuur $n$ is $n$ op $n + 1$; `h1-verken`, id ongewijzigd), met dezelfde vragen: de volgende figuur uit de vorige (recursief) en figuur 100 rechtstreeks (expliciet). De teksten die naar de Verken verwijzen (1.1, 1.3, de noot bij *Expliciet of recursief?*) en *Terug naar het probleem* zijn aangepast; daar komt de rechthoek uit twee trappen nu zelf. `h1-o6` d was dezelfde rij $2, 6, 12, 20$ en is nu $3, 8, 15, 24$.
- **Eén keer *Terug naar het probleem* (hoofdstuk 4).** Er stonden twee voorbeelden *Terug naar het probleem* (het zwembad) vlak na elkaar in dezelfde sectie. Voorbeeld `vb:h4-dyn` heeft nu een eigen context (een bibliotheek die naar 7500 boeken gaat, van onder), en één *Terug naar het probleem* beantwoordt de drie vragen van het probleem. Opdracht `h1-o14` gebruikte hetzelfde zwembad met dezelfde getallen (400 g, 20 %, 50 g), zodat pakket 4 het evenwicht al in hoofdstuk 1 uitrekende: nu een bos (4000 bomen, 10 % gekapt, 300 geplant, evenwicht 3000).
- **Secties beginnen met een vraag:** 1.1, 1.2, 1.3, 1.4, 2.1, 2.3, 3.1, 3.2, 3.3 (somteken), 3.4 (sparen), 4.1, 4.3 en 4.5 (nummers van pakket 4).
- **Leerplannoten:** hoofdstuk 4 begint met `\doelen{45 en 46}` (LPD 46 stond er met de hand), hoofdstuk 3 in pakket 3 met `\doelen{34 en 4}` (LPD 4, bewijsvoering, stond met de hand), en in hoofdstuk 3 staat overal `\doelen{…}` zonder de naam van het leerplan erbij. De GO!-versie koppelt nu ook LPD 46 en LPD 4.
- **Notatie:** in `h2-o52` stond $u_n = pn + q$, met $q$ als constante in een hoofdstuk waar $q$ het quotiënt is; nu $u_n = an + b$. Een onzichtbaar teken (BOM) vóór `\mychapter` in hoofdstuk 4 is weg.
- **Formuletabel met raster:** de formules voor enkelvoudige en samengestelde intrest (hoofdstuk 2) staan in een tabel met raster, gecentreerd.
- **Volledige inductie:** `h4-o14` b vroeg een bewijs *met volledige inductie*, terwijl Logica en bewijzen in de planning na Rijen komt (`steunt_op` in `Studiewijzers/lestijden.yaml`). De vraag laat nu de stap zelf tonen en noemt de redenering daarna volledige inductie.
- **Opdrachten door elkaar:** opgaven met dezelfde vraag stonden naast elkaar en zijn van plaats gewisseld (ids ongewijzigd): `h2-o22`/`h2-o23` (pakket 4), `h3-o12`/`h3-o13` (pakket 4), `h3-o1`/`h3-o2` (fouten zoeken, pakket 1), `h3-rrsom`/`h3-mrsom` (pakket 1) en `h1-expl`/`h1-recterm` (alle pakketten).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 102 afgeronde getallen uit de hoofdstukken en de oefeningenbank met een eigen script (intrest, groei, logaritmen, de waarden in de figuren), en 245 groepen exacte antwoorden met SymPy (termen van recursieve en expliciete rijen door ze uit te rekenen, sommen door op te tellen, vergelijkingen, voorschriften, limieten, reeksen, matrices, complexe getallen, kansen). Geen fout antwoord gevonden; de bewijzen zijn met de hand nagelezen.
- **Figuren:** in de grafiek $q = -\tfrac12$ (hoofdstuk 2) bedekten de punten bij $n = 4$ en $n = 6$ de getallen op de as (de even volgnummers staan nu boven de as); in de figuur bij de definitie van de limiet stonden $L + \varepsilon$ en $L - \varepsilon$ naast de rand van de band; de figuur bij de vierkanten (`h2-koppel-5`) staat nu rechts van de opgave.
- **Bladspiegel:** *Terug naar het probleem* van hoofdstuk 3 is compacter en past nu onder de leerstof (een halflege pagina minder in elk pakket); korte oefening `h3-k7` stond in pakket 4 alleen op een pagina; *Expliciet of recursief?* stond in pakket 1-3 alleen op een pagina; de kop *De rij vinden uit twee termen* (meetkundig) stond onderaan een pagina zonder haar kader. Handboeken: pakket 1 43 pagina's (was 44), pakket 2 47 (was 48), pakket 3 48 (was 49), pakket 4 72 (was 74).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Oefenbundel

Eerste versie (16 dec 2026), nog na te lezen door een leerkracht. 199 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in hoofdstuk 3: daar verschilt de nummering van de secties per pakket); 230 van de 847 deelvragen hebben `nakijken` (een getal, een voorschrift als uitdrukking in $n$, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen; bij een berekening in het antwoord rekent het script elke stap na. Zonder `nakijken` blijven de rijen van termen, de recursieve voorschriften, de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 1 | Pakket 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|---|
| `01-rijen-begrippen.yaml` | 188 | 188 | 189 | 196 |
| `02-rekenkundige-en-meetkundige-rijen.yaml` | 165 | 174 | 177 | 186 |
| `03-somformules.yaml` | 149 | 180 | 184 | 199 |
| `04-limiet-van-een-rij.yaml` | niet | niet | niet | 171 |
| `gemengd.yaml` | 83 | 85 | 85 | 95 |
| **Totaal** | **585** | **627** | **635** | **847** |
| Niveau 1/2/3 | 289/245/51 | 300/270/57 | 300/270/65 | 378/380/89 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Hoofdstuk 1 heeft 14 of 15 thema's (pakket 4), hoofdstuk 2 13 of 14, hoofdstuk 3 10 (pakket 1) tot 14, hoofdstuk 4 11, Gemengd 5 of 6.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`, `hoofdstukken:`). Het omzetten van expliciet naar recursief, het rekenkundig en meetkundig midden, *De som als rij* en hoofdstuk 4 staan alleen in de bundel van pakket 4; de meetkundige rij uit twee termen niet in pakket 1; het somteken (en een aantal termen uit de som met twee oplossingen) vanaf pakket 2; bewijzen in pakket 3 en 4. Gemengd combineert hoofdstuk 1 tot 3, in pakket 4 ook limieten.
- **Lening op niveau 3** (`b3-lening`) staat in alle pakketten: de noot bij elk pakket noemt leningen als uitbreiding, al staat de opdracht `h3-o21` van het handboek alleen in pakket 2 en 4.
- **Index zoals de bron:** rijen beginnen bij $u_1$, behalve waar de opgave $u_0$ geeft (thema *Starten bij $u_0$*, intrest, dynamische processen); elke beginterm in een antwoord staat erbij.
- **Naast de drill**: waar of niet waar, zoek de fout, contexten (stammen, een kaartenhuis, een fabriek, verkoop, training, tegels, sit-ups, bomen, een zwembad, griep, salarissen, sparen en een lening, een medicijn, een fiets, een bos, een laan, een parking), *Kies de juiste aanpak* en denkopgaven op niveau 3.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels (ook die nog niet gecommit zijn): nagekeken met een script op de tekst van elke deelvraag en op elke formule apart. Vervangen: onder meer rijen en voorschriften die in het boek stonden ($5, 8, 13, 20$; $3, 4, 6, 9$; $u_n = n^2 - 4$; $u_n = 4u_{n-1} - 6$; $u_n = 3u_{n-1} + 2$), sommen en meetkundige rijen uit de opdrachten van hoofdstuk 2 en 3, en de opdracht bij *Convergent of divergent* (die was gelijk aan `h4-t1`). Wat blijft, zijn algemene formules: de rij van Fibonacci, $u_n = 2n + 1$, $u_n = u_{n-1} + 3$, $1, 2, 4, 8, \ldots$, $1, -1, 1, -1, \ldots$, $\varepsilon = 0{,}01$, $u_n = a\,u_{n-1} + b$.

**Nagerekend** met eigen scripts (SymPy, niet in de repo): 728 van de 847 verschillende deelvragen automatisch uit de LaTeX van opgave en antwoord: termen uit expliciete en recursieve voorschriften (door de recursie echt te doorlopen), of een expliciet en een recursief voorschrift dezelfde termen geven, rekenkundig of meetkundig, termen uit twee termen, het midden, term of geen term, de eerste term voorbij een grens, intrest, elke som door de termen één voor één op te tellen, het aantal termen, het somteken, sparen jaar per jaar, limieten (SymPy, met even en oneven $n$ apart bij een negatief grondtal, en numeriek), de insluitstelling (de ongelijkheden voor $n = 1$ tot $300$ en de limiet van beide kanten), de $N$ bij een $\varepsilon$ (exact rond de grens), evenwichten van dynamische processen (ook door 5000 keer te itereren), meetkundige reeksen en repeterende decimalen. Daarnaast algemene controles op elk antwoord: elke keten $a = b$ of $a < b$ met getallen, elke "$A$ geeft $B$" met één onbekende (B moet uit A volgen), de volgnummers ($u_K$ en $s_K$ passen bij de opgave en bij het voorschrift in het antwoord), $v$ en $q$ bij de rij uit de opgave. Die controles vonden onder meer een foute $u_6$, vier intrestwaarden, twee sommen die geen geheel aantal termen gaven, een foute ondergrens, een $N$ die door afronding één te klein was, vier foute getallen in Gemengd en een grondtal dat als $3/2$ in plaats van $(1{,}5)$ in een antwoord stond, en ook gaten in de controles zelf (een vergelijking met $\infty$, een reeks $7 + 7 + 7$ die rekenkundig leek); alles verbeterd. De 119 andere deelvragen (uitleg, waar of niet waar, bewijzen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1897 van de 2118 mutaties (90 %; eerst 69 %, tot de algemene controles erbij kwamen). De gemiste zitten vooral in uitleg met letters ($0 < q < 1$, $u_1 > 0$) en in tussenstappen die waar blijven.

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: de gegevens zijn verzonnen; het medicijn is een rekenvoorbeeld en geen medisch advies;
- de omvang: hoofdstuk 3 heeft in pakket 1 149 deelvragen (zonder somteken), net onder de 150;
- de bladspiegel: de antwoorden staan dicht op elkaar in twee kolommen. De logs van de bundels van de vier pakketten zijn schoon (geen `Overfull`, ook geen `\vbox`).

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Nieuwe contexten:** de tegelrechthoeken in de Verken van hoofdstuk 1, het bos (`h1-o14`) en de bibliotheek (voorbeeld in 4.5): na te lezen of ze werken in de les.
- **Lestijden:** zie de README's van de pakketten.
- De punten "Na te kijken" in de README's van de pakketten blijven open.
