# Algemene functies: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Algemene functies, voor pakket 1, 2, 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)).

| Hoofdstuk | Bestand |
|---|---|
| Functies en hun eigenschappen | `hoofdstukken/01-eigenschappen.tex` |
| Transformaties van grafieken | `hoofdstukken/02-transformaties.tex` |
| Samenstellen en inverse functies (pakket 1: Inverse functies) | `hoofdstukken/03-samenstellen-inverse.tex` |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 1 (Basis)](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Analyse/Algemene functies/README.md>);
- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Analyse/Algemene functies/README.md>);
- [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Analyse/Algemene functies/README.md>);
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Algemene functies/README.md>).

**Velden voor online in het handboek** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, ook elke variant per pakket, en `sectie` als ze bij één sectie hoort (34 van de 166; alleen in hoofdstuk 2: in hoofdstuk 1 en 3 verschilt de nummering van de secties per pakket). 192 van de 545 deelvragen met een antwoord hebben `nakijken`: functiewaarden (ook op een grafiek of uit een tabel) en het aantal oplossingen als getal, nulwaarden en oplossingen met `volgorde: vrij`, punten na een transformatie en meerdere getallen als `getallen` in de volgorde van de vraag, een voorschrift na een transformatie, een samengestelde functie en een inverse als uitdrukking (alleen als ze exact is en de vorm er niet toe doet; `vorm: uitgewerkt` bij *werk uit* en *vereenvoudig*), oplossingen met ICT met een tolerantie, en waar of niet waar (ook *is de functie injectief?* en *heeft ze een inverse?*). 100 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 92 met de hand (88 nieuw, 3 verbeterd: `vorm: uitgewerkt` bij $f(a + 1)$ en $f(a + 2)$, een tolerantie bij *rond af op 0,01*), alle herrekend in Python. 8 voorstellen zijn geschrapt: herschrijfvragen die de opgave zelf zouden goedkeuren (kwadraat afsplitsen, buiten haakjes brengen, een som van een even en een oneven functie), een antwoord dat in de opgave staat, en de naam van een basisfunctie uit de tabel. Zonder `nakijken` blijven domeinen, bereiken en intervallen, teken- en verlooptabellen, stijgen en dalen en even of oneven in woorden, schetsen, een functie als samenstelling schrijven (dat kan op meer manieren), een voorschrift samen met zijn domein, antwoorden met hun betekenis in een context en de bewijzen. Het boek verandert er niet door.

## Oefenbundel

Eerste versie (16 dec 2026), nog na te lezen door een leerkracht. 205 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in hoofdstuk 1 en 3: daar verschilt de nummering van de secties per pakket); 366 van de 958 deelvragen hebben `nakijken` (een functiewaarde, een punt of meerdere oplossingen als `getallen`, een voorschrift als uitdrukking, meerkeuze, of waar of niet waar). Die van de eerste versie (136) zijn met een script uit het antwoord van het boek gehaald en nagelezen. Zonder `nakijken` blijven in de eerste versie het domein en het bereik (intervallen; de extra oefeningen vragen online de grenzen), de tekentabellen, het ontbinden van een samenstelling (meerdere antwoorden zijn goed), de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderden er toen niet door.

| Bestand | Pakket 1 | Pakket 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|---|
| `01-eigenschappen.yaml` | 252 | 315 | 346 | 301 |
| `02-transformaties.yaml` | 233 | 235 | 243 | 245 |
| `03-samenstellen-inverse.yaml` | 149 | 219 | 230 | 226 |
| `gemengd.yaml` | 79 | 93 | 96 | 96 |
| **Totaal** | **713** | **862** | **915** | **868** |
| Niveau 1/2/3 | 309/333/71 | 359/424/79 | 359/441/115 | 338/407/123 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Hoofdstuk 1 heeft 14 tot 16 thema's, hoofdstuk 2 17 of 18, hoofdstuk 3 10 (pakket 1) tot 15, Gemengd 8 of 9.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`, `hoofdstukken:`). Pakket 1 krijgt in hoofdstuk 1 geen domein en tekentabel van breuken en wortels en geen bewijzen, en in hoofdstuk 3 alleen inverse functies (geen samenstellen, ook niet in Gemengd). Pakket 2 krijgt geen bewijzen en geen bereik langs algebraïsche weg. Pakket 3 en 4 krijgen de bewijzen met de definitie (stijgen, even en oneven, symmetrie na een transformatie) en de inverse van een homografische functie; pakket 4 ook $|f(x)|$ en $f(|x|)$. Toenemend en afnemend stijgen en grafisch oplossen met ICT staan in de bundels van pakket 1-3, zoals in hun handboek.
- **Antwoorden** in een vaste vorm: domein en bereik als interval, nulwaarden, extrema met "in", stijgen en dalen per interval, de stappen van een transformatie in volgorde, en bij een inverse altijd het domein. Een samenstelling of inverse die niet bestaat, staat er als "bestaat niet" of "niet te berekenen" met de reden.
- **Figuren** (gebroken lijnen, getransformeerde basisfuncties met asymptoten, de grafiek van een inverse met de rechte $y = x$, verticale en horizontale rechten) komen uit hetzelfde voorschrift als het antwoord; elk vol bolletje ligt op een roosterpunt binnen het venster.
- **Naast de drill**: waar of niet waar, zoek de fout, voorschriften ontwerpen, parameters, contexten (een tank, een kogelstoot, een kangoeroe, een webshop, een fietsroute, een brug, een kop thee, een fietsenmaker, valuta, sms'en, korting en een ballon) en denkopgaven en bewijzen op niveau 3.
- **Extra oefeningen (29 dec 2026):** 15 tot 17 per hoofdstuk en per pakket (56 in totaal), voor de oefeningendatabank; de cijfers hierboven tellen ze mee. Overal meerkeuze, omgekeerde vragen, altijd/soms/nooit, een foute stap die je zoekt en `fouten` met een uitleg (360). In hoofdstuk 1: een domein, tekentabel of eigenschap bij het juiste voorschrift of de juiste grafiek, twee functies op één figuur (nieuw thema), een ICT-venster kiezen, redeneren met onvolledige gegevens. In hoofdstuk 2: grafieken vergelijken en een tabel met functiewaarden (nieuwe thema's), twee transformaties met dezelfde grafiek, stappen in de verkeerde volgorde, een oppervlakte na herschalen. In hoofdstuk 3: $f^{-1}(a)$ tegenover $\frac{1}{f(a)}$, de inverse kiezen of aflezen op een grafiek, drie beperkingen van hetzelfde domein, werken met een inverse zonder voorschrift. Nieuwe contexten: CO₂ in een klaslokaal, zonnepanelen, een draaimolen, een zandloper, een parkeerautomaat, een drone, een waterraket, een rivier, een podcast, een skatehelling, een karaf, een oven, een open doos, regenwater, een rand rond een tekening. *Eigen werk* en *Nagerekend* hieronder gaan over de eerste versie; de extra oefeningen zijn apart nagerekend en vergeleken.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels: nagekeken met een script op de tekst van elke deelvraag en op elke formule apart, tegen de oefeningenbanken, de hoofdstukken en de bundels van alle cursussen. Vervangen: onder meer functies voor domein, tekentabel, bereik en symmetrie die al in het handboek of in een andere bundel stonden, samenstellingen en inversen die elders al voorkwamen (ook een homografische functie die haar eigen inverse is), de rechthoek met een gegeven omtrek en een paar foutzoekers. Wat blijft, zijn de basisfuncties ($x^2$, $x^3$, $\sqrt{x}$, $\frac1x$, $|x|$) en eenvoudige functies als $4 - x^2$ of $x^2 + 1$ die elders in een andere opdracht voorkomen.

**Nagerekend** met eigen scripts (SymPy, niet in de repo): 584 van de 722 verschillende deelvragen automatisch uit de LaTeX van opgave en antwoord: functiewaarden, domein, bereik (exact, en numeriek waar SymPy het niet vindt), nulwaarden, tekentabellen, even en oneven, stijgen en dalen en de extrema (ook absoluut of niet), het aantal oplossingen van $f(x) = k$, de stappen en de volgorde van een transformatie, beelden van punten, de top na kwadraatafsplitsen, het voorschrift uit een grafiek, samenstellingen en hun domein, injectiviteit, inversen met hun domein, het beperkte domein, de getallen in de contexten en elke keten $A = B$. Die controles vonden onder meer een fout snijpunt bij een ICT-vraag, twee verkeerde aantallen oplossingen, een foute $(f \circ f)(-1)$, twee waarden uit een tabel die toch te berekenen waren of niet, en een foutzoeker waarin de uitspraak juist bleek; alles verbeterd. De 138 andere deelvragen (waar of niet waar, uitleg, bewijzen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1406 van de 1542 mutaties (91 %; eerst 90 %, tot het voorschrift van een parabool, de nulwaarden na een transformatie en dubbele nulwaarden erbij kwamen). De gemiste zitten in tussenstappen van uitleg (de reden waarom iets niet bestaat, een tegenvoorbeeld).

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: de gegevens zijn verzonnen;
- de verdeling over de niveaus: in pakket 1 en 2 is 10 en 9 % niveau 3 (geen bewijzen), in pakket 3 en 4 13 en 14 %;
- de lengte: met de extra oefeningen heeft elk hoofdstuk veel meer deelvragen dan de richtlijn van 60 tot 100;
- de bladspiegel: in pakket 1 breekt de opgave met zes grafieken in hoofdstuk 2 over twee pagina's (drie en drie). De logs van de vier bundels en hun antwoorden zijn schoon (geen `!`, `undefined` of `Overfull`, ook geen `\vbox`).
