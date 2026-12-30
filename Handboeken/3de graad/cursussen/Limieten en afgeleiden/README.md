# Limieten en afgeleiden: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Limieten en afgeleiden, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Alleen pakket 4 (B+S'') gebruikt deze bron: er staat geen `\alleenvoor` in en geen veld `pakketten:`. De afbakening, de afstemming op het leerplan en wat na te kijken is in het handboek, staan in de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Limieten en afgeleiden/README.md>).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (182 van de 227). 337 van de 672 deelvragen met een antwoord hebben `nakijken`: een getal (een limiet, een afgeleide in een punt, afgerond met een tolerantie of met een eenheid), een paar getallen, of een uitdrukking (een afgeleide, een raaklijn). 308 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 29 met de hand (27 nieuwe, zoals twee parameters of twee limieten na elkaar, en 2 verbeterde voorstellen: het script las $\cos^2 x^2$ en $\cos x^2$ als machten van $\cos x$). Zonder `nakijken` blijven de limieten $\pm\infty$ en die niet bestaan, intervallen (stijgen, dalen, hol, bol), extrema en buigpunten (een plaats en een waarde), antwoorden in woorden, de bewijzen en wat de opgave zelf zou goedkeuren (zoals $2\sin x\cos x = \sin 2x$). Het boek verandert er niet door.

## Oefenbundel

Eerste versie (15 dec 2026), nog na te lezen door een leerkracht. 204 eigen oefeningen in `oefenbundel/` (142 in de eerste versie), één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort; 699 van de 1096 deelvragen hebben `nakijken` (439 van de 825 in de eerste versie, 260 van de 271 nieuwe; een getal, een uitdrukking of waar of niet waar, bij de nieuwe ook meerkeuze en meerdere getallen; een afgerond antwoord met een tolerantie). De 439 van de eerste versie zijn met een script uit het antwoord van het boek gehaald; 297 ervan zijn daarna nog eens uit de opgave herrekend met SymPy (limieten, afgeleiden), de rest is nagelezen. Zonder `nakijken` blijven de antwoorden in woorden, met meerdere getallen of eenheden, de tekentabellen en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-limieten.yaml` (Limieten en continuïteit) | hoofdstuk 1: 275 | 129/118/28 | 19 |
| `02-afgeleide.yaml` (De afgeleide) | hoofdstuk 2: 286 | 135/120/31 | 15 |
| `03-kettingregel.yaml` (De kettingregel) | hoofdstuk 3: 232 | 86/119/27 | 15 |
| `04-toepassingen.yaml` (Toepassingen van afgeleiden) | hoofdstuk 4: 204 | 78/102/24 | 11 |
| `gemengd.yaml` | 99 | 30/60/9 | 11 |
| **Totaal** | **1096** | **458/519/119** | |

De getallen zijn deelvragen (een drill met `meng:` telt per deelvraag).

Keuzes:

- **Limieten echt oefenen.** Hoofdstuk 1 heeft de meeste drill: een reeks *Bereken.* (`meng: limieten`) met invullen, ontbinden, de toegevoegde, eenzijdige en oneindige limieten, limieten in oneindig, eerst op één noemer en lastige limieten. Daarnaast: limieten aflezen op een grafiek, rekenregels, de definitie met $\varepsilon$ en $\delta$, asymptoten en perforaties, continuïteit (ook met een parameter) en de tussenwaardestelling met de halveermethode. Limieten komen terug in hoofdstuk 3 (met $\frac{\sin x}{x}$), hoofdstuk 4 (de regel van de l'Hôpital) en Gemengd.
- **Drill door elkaar.** Oefeningen met dezelfde `meng:`-sleutel gaan in een hoofdstuk door elkaar: `limieten` (hoofdstuk 1, 3, 4 en Gemengd), `asymptoten` (hoofdstuk 1), `afleiden` (hoofdstuk 2 *Bereken de afgeleide.*, hoofdstuk 3 en Gemengd *Leid af.*), `extrema` en `holbol` (hoofdstuk 4).
- **Thema's.** Elf tot negentien per hoofdstuk, meer dan in Afgeleiden: de drill draagt de naam van de methode (*Onbepaalde vorm: ontbinden*, *Productregel*, *Meer lagen*, ...), zodat de gesorteerde versie toont welke techniek je oefent.
- **Gemengd** combineert de hoofdstukken: een limiet herkennen als een afgeleide, raaklijnen met de kettingregel, twee volledige functieonderzoeken ($\frac{\ln x}{x^2}$ en $\frac{\e^x}{x - 1}$), continu en afleidbaar met parameters, $\e^{-x}\sin x$ (een functie die uitdooft), contexten, waar of niet waar, fouten en denkopgaven. `hoofdstukken:` zegt wat elke oefening nodig heeft.
- **Contexten** met verzonnen gegevens: een lens, een appel die valt, een vijver, een energieleverancier, een thermos, een duikster, een museum, een ballon, een zonnebloem, een fietsband, een medicijn, de daglengte, jodium-131, een rimpel in het water, een ladder, een goot, een affiche, een chocolatier, een kegelvormige beker, een fietsverhuur, een kart, een ovenschotel en waterlelies.
- **Extra oefeningen (30 dec 2026).** 16, 15, 15 en 16 bij hoofdstuk 1 tot 4, samen 62 met 271 deelvragen (niveau 1/2/3: 89/133/49). Ze brengen wat ontbrak: meerkeuze, `fouten` met uitleg (475), figuren en tabellen om af te lezen, terugredeneren (van een limiet of een afgeleide naar de functie), een parameter zoeken, genoeg gegevens of niet, de foute stap aanwijzen, altijd, soms of nooit, en bewijzen. Nieuwe thema's: *Een tabel die misleidt* en *De vorm herkennen* in hoofdstuk 1, *Een parameter zoeken* in hoofdstuk 1 en 4, *Terugredeneren* en *Grafiek en afgeleide* in hoofdstuk 3. Nieuwe contexten: een keukenweegschaal, een ruimtereis dicht bij de lichtsnelheid (formule uit [Wikipedia](https://en.wikipedia.org/wiki/Time_dilation)), ijsthee in een kiosk, stoelen klaarzetten, een tunnelboormachine, een foto op een scherm, een schans voor mountainbikes, een handmixer, een karretje met een laser, een straatmuzikant, een roeimachine, een robotje met een afstandssensor, een scherm, een tuintunnel, een imker, handbagage en een zeepatelier; de andere gegevens zijn verzonnen. De antwoorden zijn nagerekend met een script en met de hand.
- **Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank van het handboek, of uit de oefenbundel en de oefeningenbank van Afgeleiden (nagekeken met een script). Contexten die te dicht bij Afgeleiden lagen (een modelraket, een kop koffie, het punt van een grafiek het dichtst bij een punt), zijn vervangen.
- **Antwoorden** kort (eindresultaat met een korte reden), afgerond zoals de vraag zegt.

De eerste versie is nagerekend met SymPy (scripts in de scratchpad, niet in de repo): 801 van de 825 deelvragen automatisch uit de LaTeX van opgave en antwoord. Dat zijn limieten (ook eenzijdig en in oneindig, met een numerieke controle), asymptoten en perforaties, afgeleiden en tweede afgeleiden, raaklijnen, extrema, tekenverloop, hol en bol, buigpunten, grootste en kleinste waarde, tussenwaarden en de halveermethode, $\delta$ bij $\varepsilon$ en de getallen in de ketens. De 24 andere (bewijzen, uitleg, een schets) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen in elk antwoord) ving 631 van de 745 mutaties. Hij vond een gat: een afgeleide vóór de tekentabel (*$f'(x) = \ldots$: stijgt op ...*) werd niet nagekeken. Dat gebeurt nu wel. De andere gemiste mutaties zitten in de uitleg bij een antwoord dat wel nagekeken is (de reden bij waar of niet waar, een tussenstap).

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- of de contexten realistisch genoeg zijn (vooral de kart, de chocolatier en de waterlelies);
- de verdeling over de niveaus: 119 van de 1096 deelvragen op niveau 3, ongeveer een op negen;
- of de regel van de l'Hôpital in de bundel mag blijven, nu hij in de KOV-versie van het handboek een extra is (de 21 limieten van hoofdstuk 4 en een deel van Gemengd);
- de bladspiegel: hoofdstuk 3 eindigt met een pagina met één oefening, en de antwoorden staan dicht op elkaar in drie kolommen.
