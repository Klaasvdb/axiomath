# Rationale functies: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Rationale functies, voor pakket 2, 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 2 en 3 | Pakket 4 |
|---|---|---|---|
| Veeltermfuncties | `hoofdstukken/01-veeltermfuncties.tex` | hoofdstuk 1, met toppen en bereik met ICT | hoofdstuk 1 |
| Rationale functies (en wortelfuncties) | `hoofdstukken/02-rationale-functies.tex` | hoofdstuk 2, met wortelfuncties en grafisch oplossen met ICT | hoofdstuk 2 |
| Vergelijkingen en ongelijkheden | `hoofdstukken/03-vergelijkingen.tex` | niet | hoofdstuk 3 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Analyse/Rationale functies/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Analyse/Rationale functies/README.md>): zoals pakket 2, met de lenzenformule (`h2-o31`) en Complexe getallen in de Koppel;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Rationale functies/README.md>).

Eigen macro's in `notatie.tex`: `\rooster` en `\roosterleeg` (assenstelsel met rooster; de getallen van `\rooster` staan sinds de tweede versie op een witte achtergrond in een voorgrondlaag, zodat een kromme ze niet doorkruist), `\kromme`, `\vol`, `\open`, `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`, `\tekentabel`, `\R`, `\dom`, `\ber`, `\inv`.

**Velden voor online in het handboek** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, ook elke variant per pakket, en `sectie` als ze bij één sectie hoort (82 van de 163; niet in hoofdstuk 2, waar de nummering van de secties per pakket verschilt). 133 van de 411 deelvragen met een antwoord hebben `nakijken`: een ontbinding (`vorm: ontbonden`), een voorschrift dat de opgave vastlegt, een rest, een parameter, oplossingen en nulwaarden met `volgorde: vrij`, functiewaarden en coëfficiënten als `getallen` in de volgorde van de vraag, de horizontale asymptoot als getal waar de opgave alleen die vraagt, een schuine asymptoot als uitdrukking, en waar of niet waar (*is het een deler?*, *kan dat?*, *is het een oplossing?*). 85 zijn met een script uit het antwoord van het boek gehaald en nagelezen (5 verbeterd: een horizontale asymptoot als getal in plaats van een constante uitdrukking, een tolerantie), 48 nieuw met de hand, alle herrekend met SymPy en Python. 5 voorstellen zijn geschrapt: een verticale of horizontale asymptoot bij *Bepaal alle asymptoten*, de verbetering van een fout, en *zet op één noemer* (de opgave zelf zou goedgekeurd worden). Zonder `nakijken` blijven domeinen, intervallen en tekentabellen, quotiënt en rest samen, lijsten van asymptoten, snijpunten (punten zonder vaste volgorde), voorbeelden waarbij veel antwoorden goed zijn en de bewijzen. Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 2, 3 en 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 3 en 4 bekeken (het handboek van pakket 2 verschilt van dat van pakket 3 alleen op de voorkant en op vijf pagina's aan het einde van hoofdstuk 2, die ook bekeken zijn), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De tekentabel vanuit een ruwe schets in hoofdstuk 1 (1 dec 2026) is behouden. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Alle noten beginnen met `\doelen{…}`. In pakket 2 en 3 stonden het keuzedoel K1 (hoofdstuk 1) en LPD 6 (hoofdstuk 2, grafisch oplossen met ICT) met de hand in de tekst: nu `\doelen{17 en K1}` / `\doelen{18 en K1}` en `\doelen{17 en 6}` / `\doelen{18 en 6}`, zodat de GO!-versie ook het doel van ICT koppelt (BV3_06.11; K1 heeft geen GO!-doel, en dat zegt de noot ook). Hoofdstuk 3: `\doelen{… en K1}` in het blok voor pakket 2 en 3 (het hoofdstuk staat daar nu niet in).
- **Opbouw en bindtekst.** *De factorstelling* begon met een kader: nu met een vraag (geeft elke nulwaarde een deler, en omgekeerd?) die teruggrijpt op de Verken. *De zeven stappen* (sectie 2.3) en *Toepassingen* (sectie 3.3) beginnen met een vraag. In *Valse oplossingen* staat de werkwijze nu na het voorbeeld en vóór de korte oefeningen (stond tussen `h3-vals` en `h3-vergelijking`).
- **Pakket 2 en 3 zonder formele limieten.** Hoofdstuk 1 en 2 zeiden dat *willekeurig klein* en *onbeperkt groot* "later precies met limieten" komen; dat geldt alleen voor pakket 4 (Limieten en afgeleiden). Pakket 2 en 3 krijgen nu: "gebruiken we hier informeel".
- **Dubbele opgaven.** `h1-o3` e was dezelfde veelterm als korte oefening `h1-schets2` (nu $x^3 - 3x^2 - 9x - 5$), `h1-o3` d dezelfde als testvraag `h1-t7` en korte oefening `h1-schets` (nu $x^3 - 4x^2 + 4x$), en `h3-o3` a dezelfde ongelijkheid als korte oefening `h3-tweebreuken` a (nu $\frac{3}{x + 2} \leqslant \frac{1}{x - 2}$). Ids ongewijzigd.
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 411 antwoorden in de oefeningenbank allemaal nagekeken, waarvan automatisch met SymPy: 119 delingen (quotiënt en rest), ontbindingen, tekentabellen en Horner-rijen, en 466 gelijkheden in de ketens van uitwerkingen, voorbeelden en bewijzen; de rest (asymptoten, domeinen, perforaties, ongelijkheden, contexten, parameters) met de hand en een script; de afgeronde getallen strikt (o.a. de toppen van de achtbaan $(4{,}39;\ 4{,}24)$ en $(7{,}86;\ -7{,}28)$, de doos, de slinger, de sirene). Geen fout antwoord gevonden. Kleine verbeteringen: de notatie van een interval in `h3-o2` b, en twee citaten in een *Waar zit de fout?* die over twee regels braken (`h2-o12` b, `h3-o19` b).
- **Figuren.** 111 krommen nagekeken tegen hun rooster: in 14 figuren liepen er krommen buiten (in de leerstof: $(x + 1)(2 - x)^3$ bij het gedrag aan de uiteinden, $2 + \frac{3}{x^2 - 1}$, $x + 2 + \frac{1}{x - 1}$, $x^2 - \frac2x$ met de gestippelde parabool, $\frac{x - 1}{x^2 - 4}$, $\frac{x(x - 1)}{x - 2}$, de grijze $\frac1x$ bij de homografische functie; in de oefeningen `h1-schets`, `h1-schets2`, `h1-o17`, `h1-o6`, `h1-t4`, `h1-t7`, `h2-o5`). De getallen op de assen staan nu op een witte achtergrond boven de kromme. Bij de tekentabel vanuit een schets (voorbeeld *Stel de tekentabel op van $(x + 2)^3(x - 1)^2(x - 3)$*) liep de kolom met uitleg 15 pt te breed en stond het label $-2$ op de kromme.
- **Bladspiegel.** Koppen onderaan een pagina zonder hun kader of voorbeeld: *Schuine asymptoot* (pakket 4), *Twee breuken vergelijken* (pakket 4), *Toppen en bereik aflezen met ICT* (pakket 2 en 3); de opgave van `h2-o11` stond los van haar deelvragen (korter geformuleerd).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*. Handboeken: pakket 2 en 3: 48 pagina's, pakket 4: 55 (zoals voorheen); leerkracht 51, 52, 62; zelfstudie 53, 53, 62.

## Oefenbundel

Eerste versie (15 dec 2026), nog na te lezen door een leerkracht. 129 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in hoofdstuk 2: daar verschilt de nummering van de secties per pakket); 105 van de 648 deelvragen hebben `nakijken` (een getal, meerdere oplossingen als `getallen` met `volgorde: vrij`, een voorschrift of een ontbinding met `vorm: ontbonden`, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen. Zonder `nakijken` blijven de oplossingen als intervallen, de asymptoten, de tekentabellen, de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|
| `01-veeltermfuncties.yaml` | 215 | 215 | 204 |
| `02-rationale-functies.yaml` | 200 | 203 | 161 |
| `03-vergelijkingen.yaml` | niet | niet | 128 |
| `gemengd.yaml` | 82 | 82 | 92 |
| **Totaal** | **497** | **500** | **585** |
| Niveau 1/2/3 | 213/246/38 | 213/249/38 | 263/272/50 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Hoofdstuk 1 heeft 15 (pakket 4) of 16 thema's, hoofdstuk 2 15 of 17, hoofdstuk 3 12, Gemengd 9 of 10.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`, `hoofdstukken:`). Pakket 2 en 3 krijgen toppen en bereik met ICT, wortelfuncties, de kenmerken van homografische functies en grafisch oplossen met ICT; pakket 3 ook de lens. `03-vergelijkingen.yaml` staat alleen in de bundel van pakket 4. Gemengd combineert in pakket 2 en 3 hoofdstuk 1 en 2 (ook het domein van een wortel uit een veelterm of breuk), in pakket 4 ook vergelijkingen en ongelijkheden die eerst Horner vragen.
- **Domein, nulwaarden, perforaties en asymptoten** in vaste sleutels in het antwoord (`dom f`, nulwaarden, perforatie, VA, HA of SA, met de ligging links en rechts waar gevraagd). De tekentabel is die van de vereenvoudigde functie, zoals in het handboek. Valse oplossingen staan in het antwoord als "(vals: …)".
- **Figuren** (veeltermen, homografische, schuine asymptoot, perforatie, wortel, twee grafieken snijden) komen uit hetzelfde voorschrift als het antwoord, met de asymptoten en open bolletjes uit dezelfde analyse.
- **Naast de drill**: waar of niet waar, zoek de fout, voorschriften ontwerpen, parameters, contexten (een doos uit karton, winst, een dijk, een brouwerij, een geneesmiddel, pekel, een fietser, printers en pompen, een trein, een dosis voor een kind) en denkopgaven en bewijzen op niveau 3.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels: nagekeken met een script op de tekst van elke deelvraag en op elke formule apart (ook teller en noemer), tegen de oefeningenbanken en bundels van alle cursussen. Vervangen: onder meer een *Zoek de fout* met Horner en een met een HA die gelijk waren aan `h1-o14` en `h2-o12`, de parameteropgave van `h1-o16`, veeltermen uit `h1-o3`, `h1-ontbinden`, `h1-factor` en `h1-schets2`, functies uit de bundels van Limieten en afgeleiden, Afgeleiden en Integratiemethodes, en twee ontbindingen en twee vergelijkingen die al in Kernvaardigheden stonden. Wat blijft, zijn gewone noemers als $x^2 - 2x + 1$ of een veelterm met gehele nulwaarden die elders in een andere opdracht voorkomt.

**Nagerekend** met eigen scripts (SymPy en mpmath, niet in de repo): 493 van de 648 verschillende deelvragen automatisch uit de LaTeX van opgave en antwoord: deling en Horner, rest, ontbinding (ook of ze volledig is en de multipliciteiten), graad, gedrag aan de uiteinden, tekentabellen, domein, nulwaarden, perforaties (punt), verticale, horizontale en schuine asymptoten en de ligging ernaast, snijpunten met de asymptoot, vergelijkingen (ook de valse oplossingen) en ongelijkheden (exact met een eigen tekentabel én numeriek in 801 punten), parameters, extrema en bereik met ICT, wortelfuncties, de getallen in de contexten en elke keten $f(x) = A = B$. Die controles vonden onder meer een constante fout in de pekelcontext, een foute oplossing bij een ICT-vergelijking, een verkeerde grens bij een ongelijkheid en een fout in de eigen controle zelf (een gemeenschappelijke factor $x$ verdween, zodat een perforatie in $0$ niet werd gezien); alles verbeterd. De 155 andere deelvragen (waar of niet waar, uitleg, bewijzen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1330 van de 1395 mutaties (95 %; eerst 94 %, tot de controles op dubbele VA's, de HA bij snijpunten en de ketens erbij kwamen). De gemiste zitten in tussenstappen van uitleg en in de tekst van contexten.

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: de gegevens zijn verzonnen; de dosis voor een kind ($\frac{a}{a + 12} \cdot 500$ mg) is een vuistregel en geen medisch advies;
- de verdeling over de niveaus: in pakket 2 en 3 is 7 % niveau 3 (pakket 4: 8 %), iets onder de 10 %;
- de bladspiegel: de antwoorden staan dicht op elkaar in twee kolommen, en een tekentabel met vier punten vult een kolom bijna. De logs van de drie bundels zijn schoon (geen `Overfull`, ook geen `\vbox`).

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Fout? Herhaal alleen op een pagina:** in het handboek van pakket 2 (hoofdstuk 2, pagina 48) en de zelfstudieversie van pakket 2, en in de leerkrachtenversie van pakket 3 en 4 (hoofdstuk 1, en in pakket 4 ook hoofdstuk 3). In pakket 3 staan de laatste vier testvragen van hoofdstuk 2 met het schema op een eigen pagina. Oplossen vraagt een kortere Koppel of test, of een schema in twee kolommen in `Opmaak/`.
- **Witruimte die blijft:** voor elke nieuwe sectie en voor de Opdrachten (onder meer na voorbeeld 4 in 1.1, na de *Terug naar het probleem* van hoofdstuk 1 en voor voorbeeld 11 in 2.3), omdat een voorbeeld niet breekt.
- De punten "Na te kijken" in de README's van de pakketten blijven open.
