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

## Oefenbundel

Eerste versie (16 dec 2026), nog na te lezen door een leerkracht. 149 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in hoofdstuk 1 en 3: daar verschilt de nummering van de secties per pakket); 136 van de 722 deelvragen hebben `nakijken` (een functiewaarde, een punt of meerdere oplossingen als `getallen`, een voorschrift als uitdrukking, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen. Zonder `nakijken` blijven het domein en het bereik (intervallen), de tekentabellen, het ontbinden van een samenstelling (meerdere antwoorden zijn goed), de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 1 | Pakket 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|---|
| `01-eigenschappen.yaml` | 188 | 247 | 274 | 237 |
| `02-transformaties.yaml` | 167 | 169 | 177 | 175 |
| `03-samenstellen-inverse.yaml` | 87 | 154 | 161 | 157 |
| `gemengd.yaml` | 79 | 93 | 96 | 96 |
| **Totaal** | **521** | **663** | **708** | **665** |
| Niveau 1/2/3 | 246/244/31 | 293/331/39 | 293/344/71 | 276/314/75 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Hoofdstuk 1 heeft 13 tot 15 thema's, hoofdstuk 2 15 of 16, hoofdstuk 3 10 (pakket 1) tot 15, Gemengd 8 of 9.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`, `hoofdstukken:`). Pakket 1 krijgt in hoofdstuk 1 geen domein en tekentabel van breuken en wortels en geen bewijzen, en in hoofdstuk 3 alleen inverse functies (geen samenstellen, ook niet in Gemengd). Pakket 2 krijgt geen bewijzen en geen bereik langs algebraïsche weg. Pakket 3 en 4 krijgen de bewijzen met de definitie (stijgen, even en oneven, symmetrie na een transformatie) en de inverse van een homografische functie; pakket 4 ook $|f(x)|$ en $f(|x|)$. Toenemend en afnemend stijgen en grafisch oplossen met ICT staan in de bundels van pakket 1-3, zoals in hun handboek.
- **Antwoorden** in een vaste vorm: domein en bereik als interval, nulwaarden, extrema met "in", stijgen en dalen per interval, de stappen van een transformatie in volgorde, en bij een inverse altijd het domein. Een samenstelling of inverse die niet bestaat, staat er als "bestaat niet" of "niet te berekenen" met de reden.
- **Figuren** (gebroken lijnen, getransformeerde basisfuncties met asymptoten, de grafiek van een inverse met de rechte $y = x$, verticale en horizontale rechten) komen uit hetzelfde voorschrift als het antwoord; elk vol bolletje ligt op een roosterpunt binnen het venster.
- **Naast de drill**: waar of niet waar, zoek de fout, voorschriften ontwerpen, parameters, contexten (een tank, een kogelstoot, een kangoeroe, een webshop, een fietsroute, een brug, een kop thee, een fietsenmaker, valuta, sms'en, korting en een ballon) en denkopgaven en bewijzen op niveau 3.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels: nagekeken met een script op de tekst van elke deelvraag en op elke formule apart, tegen de oefeningenbanken, de hoofdstukken en de bundels van alle cursussen. Vervangen: onder meer functies voor domein, tekentabel, bereik en symmetrie die al in het handboek of in een andere bundel stonden, samenstellingen en inversen die elders al voorkwamen (ook een homografische functie die haar eigen inverse is), de rechthoek met een gegeven omtrek en een paar foutzoekers. Wat blijft, zijn de basisfuncties ($x^2$, $x^3$, $\sqrt{x}$, $\frac1x$, $|x|$) en eenvoudige functies als $4 - x^2$ of $x^2 + 1$ die elders in een andere opdracht voorkomen.

**Nagerekend** met eigen scripts (SymPy, niet in de repo): 584 van de 722 verschillende deelvragen automatisch uit de LaTeX van opgave en antwoord: functiewaarden, domein, bereik (exact, en numeriek waar SymPy het niet vindt), nulwaarden, tekentabellen, even en oneven, stijgen en dalen en de extrema (ook absoluut of niet), het aantal oplossingen van $f(x) = k$, de stappen en de volgorde van een transformatie, beelden van punten, de top na kwadraatafsplitsen, het voorschrift uit een grafiek, samenstellingen en hun domein, injectiviteit, inversen met hun domein, het beperkte domein, de getallen in de contexten en elke keten $A = B$. Die controles vonden onder meer een fout snijpunt bij een ICT-vraag, twee verkeerde aantallen oplossingen, een foute $(f \circ f)(-1)$, twee waarden uit een tabel die toch te berekenen waren of niet, en een foutzoeker waarin de uitspraak juist bleek; alles verbeterd. De 138 andere deelvragen (waar of niet waar, uitleg, bewijzen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1406 van de 1542 mutaties (91 %; eerst 90 %, tot het voorschrift van een parabool, de nulwaarden na een transformatie en dubbele nulwaarden erbij kwamen). De gemiste zitten in tussenstappen van uitleg (de reden waarom iets niet bestaat, een tegenvoorbeeld).

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: de gegevens zijn verzonnen;
- de verdeling over de niveaus: in pakket 1 en 2 is 6 % niveau 3 (geen bewijzen), in pakket 3 en 4 10 en 11 %;
- de bladspiegel: in pakket 1 breekt de opgave met zes grafieken in hoofdstuk 2 over twee pagina's (drie en drie). De logs van de vier bundels en hun antwoorden zijn schoon (geen `!`, `undefined` of `Overfull`, ook geen `\vbox`).
