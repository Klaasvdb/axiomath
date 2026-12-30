# Groepen: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Groepen, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). De cursus bestaat alleen voor pakket 4 (B+S'', LPD 43); de afbakening, de macro's en de leerplanafstemming staan in de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Groepen/README.md>). Groepentheorie (Complementair) is een aparte module. Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand |
|---|---|
| 1. Bewerkingen | `hoofdstukken/01-bewerkingen.tex` |
| 2. Groepen | `hoofdstukken/02-groepen.tex` |
| 3. Symmetrieën en permutaties | `hoofdstukken/03-symmetrieen-en-permutaties.tex` |

`verwerkt.yaml` houdt de verwerkte feedback van leerkrachten bij (#27-#30).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (73 van de 98). 89 van de 322 deelvragen met een antwoord hebben `nakijken`, zoals in de oefeningen van Groepentheorie: een getal (een uitkomst van een bewerking, een inverse of een oplossing modulo $n$, een orde, een aantal symmetrieën of permutaties, een parameter), een rij getallen in de volgorde van de vraag (twee uitkomsten, ordes en inversen van alle elementen, machten modulo 7; bij één permutatie de onderste rij, zoals in de oefenbundel), of een verzameling met `volgorde: vrij` (de sprongen die elk uur van de klok bereiken). 47 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 42 met de hand (40 nieuwe, 2 verbeterd: twee oplossingen van twee vergelijkingen staan in de volgorde van de vraag, niet `vrij`), herrekend in Python. 5 voorstellen zijn geschrapt: 4 elementen met een naam ($r$, $y$, $t = x$, $r^2$) en de identiteit $e$, die het script als het getal $e$ las. Zonder `nakijken` blijven *is het een bewerking, een groep, associatief of commutatief* (ja of nee in woorden), bewerkings- en groepstabellen, het neutraal element en de inverse als formule in $a$, elementen met een naam ($r^2$, $s_1$, $\tau$, $e$), twee permutaties of matrices in één antwoord, dagen van de week, antwoorden met een eenheid, de fouten zoeken en de bewijzen. Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, het pakket gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel); wat in `verwerkt.yaml` staat, is niet ongedaan gemaakt.

- **Leerplannoten:** `\doelen[B+S'']{43}` (het eigen leerplan als ander leerplan geschreven) is nu `\doelen{43}`, en in hoofdstuk 1 `\doelen{43 en 4}`: LPD 4 (bewijzen en weerleggen) stond er met de hand. De GO!-versie koppelt nu ook LPD 4. De letterlijk aangehaalde zin uit het leerplan in de noot van hoofdstuk 1 is in eigen woorden gezet.
- **Een fout in de tekst (hoofdstuk 1):** bij de associativiteit stond "in de Opwarmer was $2^{(3^2)} = 512$ en $(2^3)^2 = 64$", maar de Opwarmer rekent $2^{(2^3)} = 256$ en $(2^2)^3 = 64$ (de getallen van het probleem kwamen zo tussendoor terug). Nu met de getallen van de Opwarmer.
- **Het probleem niet tussendoor (hoofdstuk 2):** in 2.2 stond "Ook het onleesbare cijfer van het ISBN is de oplossing van zo'n vergelijking": weg. Het probleem komt één keer terug, in *Terug naar het probleem*.
- **Secties en onderdelen beginnen met een vraag:** 1.1, 1.2.2, 1.3, 2.1, 2.3 (en 2.3.2) en 3.2.
- **Opdrachten door elkaar:** `h2-ogroepstabel` en `h2-o12` (allebei "is dit een groep, met een tabel") stonden naast elkaar, net als `h3-o12` en `h3-o10` (allebei het vierkant): van plaats gewisseld, ids ongewijzigd. De volgorde van hoofdstuk 2 is nu `h2-o6`, `h2-ogroepstabel`, `h2-o5`, `h2-o7`, `h2-o12`, `h2-o8`, `h2-o9`, `h2-o13`.
- **Oefeningen:** `h1-tabel` is één opgave met twee deelvragen in een reeks ($a \ast b = |a - b|$ en $a + b$); in `h3-perm` d staat de inverse als $\sigma^{-1}$ in de reeks; `h3-o15` c verwees naar "opdracht 22" zonder hoofdstuk (in hoofdstuk 3 is dat de opgave zelf); twee uitwerkingen (`h2-o15`, `h3-o14`) noemen de korte oefening over het aanvullen van een groepstabel nu met de sectie.
- **Nagerekend** (script in de scratchpad, niet in de repo): 556 controles, geen fout gevonden. Alle bewerkingstabellen in de tekst en de oefeningen zijn opnieuw uitgerekend en cel per cel vergeleken (driehoek, rechthoek, vierkant met 64 vakjes, modulo 4, 5, 6, 7, 8, $\{1, -1, i, -i\}$, steen-papier-schaar, unie), de vijf tabellen van `h2-ogroepstabel` op groep, associativiteit en latijns vierkant, alle samenstellingen en inversen van permutaties, alle ordes, de standen van de driehoek en het vierkant in de figuren en de uitwerkingen, de symmetrieën van de strook (ook de vogels in de figuur), de matrices (SymPy), de rekenvoorbeelden modulo $n$, het ISBN, de rekeningnummers modulo 97, de weekdagen (met de kalender), de bewerkingen met letters (associativiteit, neutraal element, inverse met SymPy) en de getallen in de klokfiguren. Bewijzen en uitlegvragen zijn met de hand nagelezen.
- **Bladspiegel:** het handboek telt 48 pagina's (was 50). Opdracht `h1-tabel` stond alleen op een pagina, het einde van sectie 1.1 (de figuur met $\N$ is iets lager, twee zinnen korter); de Verken van hoofdstuk 3 stond alleen bovenaan een pagina onder een derde lege pagina (Opwarmer en Verken korter); `h3-perm` stond alleen op een pagina voor sectie 3.3 (nu een reeks in twee kolommen). In voorbeeld 7 van hoofdstuk 2 brak $4' = 4$ over twee regels; de permutatie bij het pijlendiagram (3.2) staat niet meer in de lopende tekst, waar ze de regels uit elkaar duwde.
- **Logs** zonder `!`, `undefined` of `??`, één `Overfull \hbox` van 0,6 pt; geen 0 in *Fout? Herhaal*.

## Oefenbundel

Eerste versie (19 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags`, en 397 van de 409 deelvragen hebben `nakijken` (waar of niet waar, meerkeuze, een getal, de onderste rij van een permutatie). Open blijven de bewijzen. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-bewerkingen.yaml` | 124 | 54/54/16 | 11 |
| `02-groepen.yaml` | 132 | 56/57/19 | 9 |
| `03-symmetrieen-en-permutaties.yaml` | 123 | 46/61/16 | 12 |
| `gemengd.yaml` | 30 | 13/14/3 | 4 |
| **Totaal** | **409** | **169/186/54** | |

- **Soorten:** is het een bewerking of een groep (waar of niet waar, met de eis die faalt), rekenen met een bewerking op $\Z$, associatief en commutatief (meerkeuze; berekend op een bereik), neutraal en invers element (ook met breuken), een bewerkingstabel lezen en een groepstabel aanvullen, rekenen en vergelijkingen modulo $n$, welke elementen een inverse hebben, rekenregels in een groep, symmetrieën tellen, permutaties samenstellen en omkeren (met de klassieke fout $\sigma \circ \tau$ in `fouten`), ordes, dezelfde structuur, klassieke fouten en denkopgaven.
- **Extra oefeningen (29 dec 2026):** 15 per hoofdstuk (45 in totaal, 194 deelvragen), voor de oefeningendatabank; de cijfers hierboven tellen ze mee. Ze brengen figuren en tabellen om af te lezen, opgaven in stappen, een foute stap in een redenering, altijd/soms/nooit, genoeg informatie of niet, meer bewijzen en 72 `fouten` met een uitleg. Hoofdstuk 1: gesloten deelverzamelingen, een tabel bij een voorschrift, een parameter; contexten: procentuele veranderingen na elkaar, licht of donker scherm. Hoofdstuk 2: een verzameling herstellen tot het een groep is, een fout vakje in een tabel, links en rechts oplossen; contexten: landingsbanen, draaiknoppen van een radio, lampen omschakelen, snelheden optellen. Hoofdstuk 3: symmetrieën samenstellen, van symmetrie naar permutatie, de stelling van Cayley op een tabel; contexten: tegels, stroken, verhalen doorgeven, een dans, wieldoppen. Ze zijn apart nagerekend.
- **Lengte:** met de extra oefeningen heeft elk hoofdstuk meer deelvragen (123 tot 132) dan de richtlijn van 60 tot 100, en 13 % is niveau 3.
- **Nagerekend met een script** (scratchpad, niet in de repo): alle bewerkingen, eigenschappen, neutrale en inverse elementen, tabellen, rekenwerk modulo $n$, samenstellingen, inversen en ordes. De afspraak van het boek: bij $\tau \circ \sigma$ werkt eerst $\sigma$.
- **Overlap met het boek:** de eerste versie heeft toch opgaven die ook in het boek staan (gevonden op 29 dec 2026, nog te vervangen): `b1-bewerking` a, b, h, i en j, `b1-denk` a en d, `b3-symm` a, c, d, f, g, h en j, `b3-structuur` a, c, d, f en g, en `b3-fout` c. Losse permutaties van $S_3$ komen ook terug (er zijn er maar zes). De extra oefeningen zijn met het boek vergeleken.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Halflege pagina's die blijven:** *Terug naar het probleem* van hoofdstuk 1 past niet onder 1.2.2 (pagina 8 en 9 zijn elk voor een kwart à een derde leeg), het kader *Schrappen* past net niet op pagina 21, en voorbeeld 4 (permutaties samenstellen) niet op pagina 38. Inkorten kan, maar ten koste van de uitleg.
- De punten "Na te kijken" in de README van pakket 4.
