# Logica en bewijzen: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Logica en bewijzen, voor pakket 4 (B+S'') van de 3de graad, LPD 4 (wiskundige redeneringen beargumenteren en uitspraken bewijzen), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Alleen pakket 4 heeft dit handboek, dus er staat geen `\alleenvoor` in en geen `pakketten:`. Alle opgaven, contexten en figuren zijn eigen werk; er zijn geen prenten. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Inhoud |
|---|---|---|
| 1. Uitspraken en kwantoren | `hoofdstukken/01-uitspraken.tex` | connectieven, De Morgan, implicatie met omgekeerde en contrapositie, nodig en voldoende, equivalentie, kwantoren en hun ontkenning |
| 2. Bewijstechnieken | `hoofdstukken/02-bewijstechnieken.tex` | bewijzen lezen met zelfuitleg, rechtstreeks, gevallen, contrapositie, uit het ongerijmde ($\sqrt2$, oneindig veel priemgetallen), tegenvoorbeeld |
| 3. Volledige inductie | `hoofdstukken/03-inductie.tex` | het principe, somformules, deelbaarheid, ongelijkheden, de toren van Hanoi |

De afstemming op het leerplan staat in de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Discrete wiskunde/Logica en bewijzen/README.md>).

Eigen macro's in `notatie.tex`: `\N`, `\Z`, `\Q`, `\R`, de connectieven `\en`, `\of`, `\niet`, `\dan`, `\asa`, `\deelt`; de TikZ-stijl `verz` (eulerdiagram); `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`.

**Waarheidswaarden:** de cursus schrijft overal W (waar) en V (vals), met de rijen in de volgorde WW, WV, VW, VV. Logica in de 2de graad schrijft W en O (onwaar); welke afspraak voor beide graden geldt, is nog open (`TODO.md`).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (128 van de 151). 101 van de 437 deelvragen met een antwoord hebben `nakijken`, zoals in de oefenbundel: waar of vals (77, alleen als het antwoord één oordeel is; bij *Verklaar* of *Zeg in woorden* kijkt online alleen het oordeel na), een rij getallen in de volgorde van de vraag (de eerste termen of waarden), een getal (een som, een aantal, een kans, het enige tegenvoorbeeld, de basisstap), een uitdrukking in $n$ of $k$ (uitwerken, ontbinden met `vorm`, een geraden formule) en de $n$ waarvoor een open zin waar is (`volgorde: vrij`). 86 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 15 met de hand (14 nieuwe, vooral rijen getallen, en `vorm: ontbonden` bij *breng buiten haakjes*, dat het script vergat), herrekend in Python. 24 voorstellen van het script zijn geschrapt: 9 antwoorden met twee of meer oordelen (de uitspraak en haar omgekeerde of contrapositie, vier waarden van $n$), waarvan het script alleen het eerste nam, 5 tegenvoorbeelden waarvoor ook andere antwoorden juist zijn (of het voorstel het getal na het gelijkheidsteken was), 9 herschrijfvragen die de opgave zelf zouden goedkeuren ($2^{k+1}$ met $2^k$) en 1 vraag naar een werkwijze. Zonder `nakijken` blijven de waarheidstabellen, de vertalingen naar symbolen en de ontkenningen, nodig of voldoende, gelijkwaardig (ja of nee: een `keuze` zou het boek veranderen), de voorbeelden en tegenvoorbeelden, de antwoorden in woorden en de bewijzen. Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, het handboek gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboekversie bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Het probleem niet tussendoor (hoofdstuk 1 en 3).** In 1.1.1 stond *ook de belofte van de fietsenwinkel is zo'n bewering*: weg. Hoofdstuk 3 begon sectie 1 met *Terug naar het probleem* (lukt de toren van Hanoi met elk aantal schijven?) en haalde het principe uit het probleem. Nu vertrekt 3.1 van de eigen Verken (het patroon van de oneven getallen doorgeven), volgt het kader met het bewijs en de dominostenen, en daarna pas *Terug naar het probleem* als toepassing, met basisstap, inductiestap en besluit.
- **Secties beginnen met een vraag:** 1.1, 1.3, 2.1.2, 2.5, 3.1, 3.2 en 3.3.
- **De werkwijze na het voorbeeld (2.1.2).** De vier vragen van de zelfuitleg stonden als werkwijze vóór het voorbeeld; nu stelt het voorbeeld de vragen zelf, en vat de werkwijze ze daarna samen.
- **Notatie:** voorbeeld 8 van hoofdstuk 1 schreef $4 \mid n$, terwijl *deelt* pas in hoofdstuk 2 gedefinieerd wordt (en in de 2de graad niet voorkomt): nu in woorden.
- **Leerplannoot:** hoofdstuk 3 begint met `\doelen[B+S'']{4}` (er stond *Leerplan B+S'': … bij LPD 4* met de hand). De GO!-versie koppelt nu ook hoofdstuk 3.
- **Opdrachten door elkaar:** opgaven met dezelfde vraag stonden naast elkaar en zijn van plaats gewisseld (ids ongewijzigd): `h2-o26`/`h2-o8` (twee keer *bewijs uit het ongerijmde*) en `h3-o28`/`h3-o7` (twee keer *deelbaar door*). In hoofdstuk 1 schoof `h1-o6` naar voren (zie bladspiegel).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 286 controles van waarheidstabellen en waarheidswaarden door alle gevallen op te sommen (elke tabel in de hoofdstukken en de oefeningenbank: rijvolgorde en elke kolom; de antwoorden W, V, …; gelijkwaardigheden, De Morgan, contrapositie, het principe van het ongerijmde; de raadsels met ridders en leugenaars; de open zinnen), en 147 controles met SymPy en Python: elke somformule voor $n$ tot 24 én symbolisch (de som met `summation` en de inductiestap), elke deelbaarheid voor $n$ tot 59 en de algebra van elke inductiestap, de ongelijkheden tot een grens (met de plaats waar ze beginnen te gelden), de getallen van hoofdstuk 2 (deelbaarheid, priemgetallen, de kring met 26 spelers, de kalender, de driehoeksgetallen), de toren van Hanoi (585 miljard jaar) en de hoeken van de dominostenen. Geen fout antwoord gevonden; de bewijzen zijn met de hand nagelezen.
- **Figuren:** de stippen bij *som van twee oneven getallen* (de stippellijn rond de twee losse stippen liep door andere stippen; nu liggen de losse stippen naast elkaar), de legende bij `h3-o11` (stond tegen de getallen van de $y$-as).
- **Bladspiegel:** *Fout? Herhaal* van hoofdstuk 1 stond alleen op een pagina; nu staat het onder de test (Koppel een pagina eerder, `h1-t6` als rijtje). Het handboek telt 50 pagina's (was 51).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de bewijzen, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **W/V of W/O:** zie hierboven; niet beslist.
- **Halflege pagina's:** omdat elke sectie op een nieuwe pagina begint, blijven p. 24, 26, 30, 41 en 43 voor de helft of meer leeg (en p. 32 vóór de Opdrachten van hoofdstuk 2).
- **3.1:** de toren van Hanoi staat nu ná het principe, als eerste toepassing: na te lezen of dat in de les werkt (de noot raadt aan het spel eerst te spelen).

## Oefenbundel

Eerste versie (19 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags`, en 397 van de 442 deelvragen hebben `nakijken` (waar of vals, meerkeuze, een getal, een rij getallen of een formule), met 334 `fouten` met een uitleg. Zonder de extra oefeningen van 30 dec 2026 zijn dat er 202 van de 236, met 5 `fouten`. Open blijven de bewijzen en de tegenvoorbeelden in woorden. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-uitspraken.yaml` | 148 | 63/67/18 | 14 |
| `02-bewijstechnieken.yaml` | 138 | 50/69/19 | 11 |
| `03-inductie.yaml` | 126 | 38/71/17 | 10 |
| `gemengd.yaml` | 30 | 12/16/2 | 5 |
| **Totaal** | **442** | **163/223/56** | |

- **Soorten:** waar of vals met een korte reden (samengestelde uitspraken, implicaties, kwantoren en hun volgorde, even en oneven), meerkeuze (de kolom van een waarheidstabel, ontkenningen, contrapositie en omgekeerde, nodig of voldoende, welke techniek, wat je aanneemt in een bewijs uit het ongerijmde, een bewijs lezen, in welke stap de fout zit), het kleinste tegenvoorbeeld, somformules en recursieve rijen raden (`nakijken: uitdr` in $n$), de grootste deler en de drempel van een ongelijkheid, bewijzen, en denkopgaven. Waarheidswaarden met W en V, zoals het boek.
- **Extra oefeningen (30 dec 2026).** 15 bij hoofdstuk 1, 16 bij hoofdstuk 2 en 15 bij hoofdstuk 3, samen 46 met 206 deelvragen (niveau 1/2/3: 64/100/42), waarvan 195 met `nakijken`. Ze brengen wat ontbrak: figuren en tabellen (getallenassen, eulerdiagrammen, een keten van implicaties, tegelpatronen, een kleuring), contexten, terugredeneren vanuit een waarheidswaarde, *alleen als*, een lege verzameling bij *alle*, een geldig tegenvoorbeeld kiezen, een bewijs aanvullen of ordenen, de stelling bij een bewijs zoeken, een stelling versterken, het ladenprincipe, een inductiestap van $k$ naar $k + 3$ of met twee basisgevallen, een stap die pas vanaf een drempel klopt, de foute stap aanwijzen, en altijd, soms of nooit. Nieuwe thema's: *Open zinnen* en *Contexten* in hoofdstuk 1, *Rationaal en irrationaal* in hoofdstuk 2, *Patronen en figuren* in hoofdstuk 3. Nieuwe contexten (alles verzonnen): kassa's, een botenverhuur, dozen met knopen, vijvers met amfibieën, een fotoarchief, een robotstofzuiger, een feest, een deken van lapjes, een computerspel met mijnen, een kasteel, bands op een festival, een speelplein met tegels, brandhout, een mozaïek en een natuurpark met hutten. De antwoorden zijn nagekeken met een script en met de hand.
- **Fouten** (eerste versie): bij de inductiestap staat in `fouten` de laatste term van $S(k)$, het typische foute antwoord voor $S(k + 1) - S(k)$.
- **Nagerekend** (eerste versie) met een script (niet in de repo): de waarheidstabellen en de gelijkwaardigheden, de kleinste tegenvoorbeelden (door te zoeken), de sommen en de geraden formules (voor $n = 1$ tot $30$), de recursieve rijen (tot $n = 25$), de grootste delers (ggd van de eerste $40$ waarden) en de drempels (tot $n = 300$). Het script vond zo een fout van de schrijver: $3n + 2$ is nooit een kwadraat (vervangen door $4n + 1$). De keuzes van een meerkeuzevraag staan vast door elkaar (het juiste antwoord is niet altijd A). `controleer-bank.py`: 0 fouten. Vier opgaven die ook in het handboek stonden ($n! \geqslant 2^{n - 1}$, $3^n \geqslant 2n + 1$, $x^3 \geqslant x$, $\sqrt{a^2 + b^2} = a + b$) zijn vervangen; wat blijft, zijn standaardformules (De Morgan, contrapositie).
- **Na te kijken:** de redenen bij *Waar of vals*, de keuzes bij *Nodig of voldoende* en *Welke techniek?* (soms kan een andere techniek ook), de kernen van de bewijzen en de denkopgaven (niet machinaal gecontroleerd). 37 % is niveau 1, 50 % niveau 2 en 13 % niveau 3 (richtwaarde: niveau 1 en 2 ongeveer evenveel, ongeveer een tiende niveau 3).
