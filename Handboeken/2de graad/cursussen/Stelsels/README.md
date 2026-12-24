# Stelsels: bron

Bron van het handboek Algebra/Stelsels van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan het leerplan (november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Grafisch oplossen | `hoofdstukken/01-grafisch.tex` | 1-7 |
| 2. Algebraïsch oplossen | `hoofdstukken/02-algebraisch.tex` | 1-7 |
| 3. Vraagstukken | `hoofdstukken/03-vraagstukken.tex` | 1-7 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`:

- stelsels: `\stelsel{2x + y &= 8}{x + 3y &= 9}` (met de gelijkheidstekens onder elkaar);
- grafieken zoals in Functies: `\rooster` (ligt een stap op het papier dichter dan 3,3 mm, dan zet het alleen de even getallen), `\roosterleeg`, `\xgetallen`, `\ygetallen`, `\xlabels`, `\ylabels`, `\oorsprong`, `\rechte` ($y = mx + q$), `\rechteabc` ($ax + by = c$), `\verticaal`, `\kromme`, `\punt`, `\openpunt`, `\aflezen`, `\trapje`, en de TikZ-stijlen `tweede` en `hulplijn`;
- de balans met twee soorten onbekenden, `\balansxy` (zakjes $x$, bollen $y$, blokjes van 1 kg), naar de balans van Eerstegraadsvergelijkingen;
- `\waardetabel`, `\R`, `\abs`, en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Integralen.

De kleine prenten (`afbeeldingen/prenten/`, twee bij hoofdstuk 3) komen uit Rijen en Matrices; bron en licentie staan in de README daar.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 196 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst (`twee onbekenden`, `grafisch oplossen`, `rechte tekenen`, `snijpunt`, `rico`, `voorschrift`, `aantal oplossingen`, `oplossing controleren`, `balans`, `substitutie`, `combinatie`, `gelijkstellen`, `methode kiezen`, `haakjes`, `breuken`, `kommagetallen`, `formule omvormen`, `vergelijking oplossen`, `parameter`, `stelsel opstellen`, `vertalen`, `vraagstuk`, `getallen`, `leeftijden`, `aantallen`, `prijzen`, `tarieven`, `mengsel`, `procenten`, `beweging`, `meetkunde`, `afronden`, `grafiek`, `rekenblad`, `ict`, `praktijkopdracht`), met `context`, `bewijs`, `fout zoeken`, `denkopgave` en `voorkennis`; geen `sectie` (de nummering van de secties verschilt per pakket in alle drie de hoofdstukken). 315 van de 553 deelvragen met een antwoord hebben `nakijken`: 172 voorgesteld door een script uit het antwoord van het boek en nagelezen (156 ongewijzigd, bij 2 zonder `vorm`; 4 verbeterd: een getal in plaats van een uitdrukking, een overbodige `tol` weg; 12 geschrapt: de naam van een rechte uit de figuur, *een vergelijking* die in elke vorm goed is, een paar dat al in de opgave staat, *werk uit* in de opwarmer en een vertaling naar een vergelijking), 155 nieuw met de hand (de oplossing $(x, y)$ als `getallen` in de volgorde $x$, $y$ of in de volgorde van de onbekenden in de vraag; in een vraagstuk in de volgorde van de vraag; de balansen; enkele getallen als `getal`, ja of nee als `waar`), alle herrekend in Python: elk stelsel in de opgaven met sympy, de balansen uit hun tekening. Zonder `nakijken` blijven *geen oplossing* en *oneindig veel oplossingen*, het aantal oplossingen, tijdstippen, ongelijkheden, antwoorden met tekst of een keuze en vraagstukken waarvan de volgorde niet vastligt. Het boek verandert er niet door.

## Inhoud

1. **Grafisch oplossen.** Probleem: twee balansen met zakjes en bollen (hoeveel weegt elk, en is er maar één mogelijkheid?). Een eerstegraadsvergelijking met twee onbekenden $ax + by = c$ en haar oplossingen (koppels); de oplossingen vormen een rechte, de vergelijking van een rechte; tekenen door $y$ vrij te maken of met de snijpunten met de assen; horizontale en verticale rechten; stelsel en oplossing van een stelsel; het snijpunt van twee rechten (met het motief van de voorkant, snijpunt $(2, 3)$); Terug naar het probleem; een snijpunt dat niet op het rooster ligt (grafisch is een benadering, ook met ICT); evenwijdige rechten (strijdig stelsel), samenvallende rechten (onbepaald stelsel), het aantal oplossingen met de rico's; in pakket 5 een stelsel met een parameter $k$ (niet $m$, want $m$ is de rico).
2. **Algebraïsch oplossen.** Probleem: twee kaarsen die op verschillende snelheid opbranden (wanneer zijn ze even lang, tot op de minuut?). Substitutie: eerst twee keer $y = \ldots$ (de gelijkstellingsmethode, als bijzonder geval van substitutie), dan een onbekende vrijmaken, met "gelijkwaardige stelsels" en de eigenschap Substitutie; combinatie: vergelijkingen optellen (met balansen), grafisch: de rechten veranderen maar het snijpunt blijft, eerst vermenigvuldigen; welke methode kies je; strijdige en onbepaalde stelsels algebraïsch ($0 = 9$ en $0 = 0$); eerst herleiden (haakjes, breuken).
3. **Vraagstukken.** Probleem: een kajakker met en tegen de stroom. Van vraagstuk naar stelsel (twee onbekenden, twee voorwaarden), één onbekende of twee (aansluiting bij Eerstegraadsvergelijkingen); prijzen en aantallen, mengsels, procenten; beweging (met en tegen de stroom, naar elkaar toe); meetkunde (omtrek, hoeken) en twee tarieven met de betekenis van het snijpunt.

## Aantallen

Opdrachten (deelvragen) / korte oefeningen / testvragen, per hoofdstuk.

| Hoofdstuk | Pakket 1 | Pakket 2-4 | Pakket 5 |
|---|---|---|---|
| 1 | 21 (76) / 9 / 7 | 22 (79) / 9 / 7 | 24 (85) / 10 / 8 |
| 2 | 22 (77) / 8 / 7 | 23 (79) / 8 / 7 | 25 (82) / 8 / 7 |
| 3 | 23 (60) / 8 / 7 | 24 (62) / 8 / 7 | 25 (64) / 8 / 7 |

## Leerplan

Getoetst aan de geldende KOV-leerplannen van de 2de graad D (november 2026). De doelen van dit onderwerp en hun wenken zijn in de vijf leerplannen woord voor woord dezelfde; alleen de nummers verschillen (22-23 in pakket 1-3, 26-27 in pakket 4-5). Geen enkel leerplan heeft hier een extra, en het servicedocument 5u herhaalt bij stelsels de tekst van het leerplan zonder aanvulling.

| Pakket | Leerplan (versie) | H1 | H2 | H3 |
|---|---|---|---|---|
| 1 | II-Wis-d (oktober 2024) | LPD 22 | LPD 23 | LPD 23, 22 (tarieven), 2 |
| 2 | II-Wis'-d (oktober 2024) | LPD 22 | LPD 23 | LPD 23, 22 (tarieven), 2 |
| 3 | II-WisS'-d (juni 2024) | LPD 22 | LPD 23 | LPD 23, 22 (tarieven), 2 |
| 4 | II-WisS-d (oktober 2024) | LPD 26 | LPD 27 | LPD 27, 26 (tarieven), 2 |
| 5 | II-WisS''-d (oktober 2024) en het servicedocument 5u | LPD 26; LPD B1 (bewijsopdracht) | LPD 27 | LPD 27, 26 (tarieven), 2 |

LPD 2 (alle pakketten) is het algemene doel "vraagstukken en problemen oplossen"; het servicedocument 5u noemt stelsels daar uitdrukkelijk. De LPD staan per hoofdstuk en per pakket in de `\lkr`-kaders.

## Verschillen per pakket

De pakketten van de doorstroom (1-5) hebben dezelfde drie hoofdstukken en dezelfde leerstof, op het stelsel met een parameter in pakket 5 na; pakket 2, 3 en 4 zijn voor dit onderwerp gelijk. De verschillen staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 | Reden |
|---|---|---|---|---|---|---|
| H1: opdracht "kies $c$ zodat de oplossing op een as ligt" (`h1-o22`) | | x | x | x | x | didactische keuze (zwaarder) |
| H1: een stelsel met een parameter bespreken met de rico's: subsectie, voorbeeld, korte oefening `h1-parameter`, opdracht `h1-o23`, testvraag `h1-t8` | | | | | x | verdieping in pakket 5, in de lijn van de wenk over parameters bij LPD 18; geen leerplaneis |
| H1: bewijsopdracht, dezelfde rico als en slechts als $ab' - a'b = 0$ (`h1-o24`) | | | | | x | LPD B1 (bewijzen), sluit aan bij LPD B4 (onderlinge ligging van rechten) |
| H2: opdracht met breuken met een som in de teller (`h2-o19`) | | x | x | x | x | didactische keuze (zwaarder) |
| H2: opdracht met een parameter, besproken met combinatie (`h2-o24`) | | | | | x | zoals de parameter in H1 |
| H2: stelsel in $\frac1x$ en $\frac1y$ (`h2-o26`) | | | | | x | didactische keuze (meer diepgang in pakket 5); nog altijd twee onbekenden |
| H3: opdracht met de cijfers van een getal (`h3-o21`) | | x | x | x | x | didactische keuze (zwaarder) |
| H3: opdracht met kranen, het deel van een vat per minuut (`h3-o24`) | | | | | x | didactische keuze (meer diepgang in pakket 5) |

Het schema Fout? Herhaal kiest de regel van een testvraag die maar in sommige pakketten staat met `\alleenvoor`.

## Wat het leerplan besliste

- **LPD per hoofdstuk**: zie de tabel hierboven. H1 is het grafisch oplossen (LPD 22/26), H2 het algebraïsch oplossen (LPD 23/27), H3 de vraagstukken (LPD 2, met het algebraïsch oplossen en grafisch bij de tarieven). In de vroegere eerste versie stond overal "LPD 22-23" of "26-27" zonder verdeling.
- **Afbakening: twee vergelijkingen met twee onbekenden** in alle pakketten. Weggelaten: de opdrachten met drie onbekenden (vroeger `h2-o25` en `h3-o23`, pakket 4-5) en de regel van Cramer met de determinant (vroeger sectie 2.4 met `h2-cramer`, `h2-o20` en testvraag `h2-t8`, pakket 5). Stelsels met drie onbekenden (met Gauss-Jordan) en determinanten horen bij de 3de graad (III-WisS-d LPD 27; matrices en determinanten in III-WisS''-d); geen leerplan van de 2de graad noemt ze, ook het servicedocument 5u niet. Ze staan nog in de geschiedenis van git als een 3de-graadsboek ze wil gebruiken. De macro's `\stelseldrie` en `\detm` zijn weg.
- **De parameter** staat niet bij de doelen over stelsels. Pakket 4 had hem: dat leerplan noemt parameters alleen als extra bij vergelijkingen (LPD 18), dus een stelsel met een parameter gaat daar verder dan het leerplan. Hij blijft in pakket 5, waar het leerplan parameters bij vergelijkingen en ongelijkheden als wenk noemt (LPD 18-19) en meer diepgang vraagt.
- **Pakket 1 en de twee methodes**: het doel (algebraïsch oplossen) en de wenk (substitutie-, gelijkstellings- of combinatiemethode, de meest efficiënte methode) zijn in pakket 1 dezelfde als in de andere. Het leerplan legt geen methode op ("je kan"); het boek houdt beide methodes in alle pakketten.
- **Nieuw voor alle pakketten**, uit de wenken: de gelijkstellingsmethode krijgt haar naam (2.1, als bijzonder geval van substitutie); bij combinatie een figuur die toont dat de rechten veranderen maar het snijpunt blijft (2.2), met de nieuwe opdracht `h2-o27`; in 1.1 dat een verticale rechte geen grafiek van een functie is (naast de horizontale rechte als constante functie).
- **ICT** (wenk bij LPD 22/26 en LPD 3): staat in 1.2, bij het snijpunt dat niet op het rooster ligt.

## Wat open blijft

- **Strijdige en onbepaalde stelsels** noemt het leerplan van de 2de graad niet uitdrukkelijk. Ze blijven in alle pakketten: ze volgen vanzelf uit de ligging van twee rechten, en het leerplan van de 3de graad (III-WisS-d LPD 27) gaat ervan uit dat de leerlingen bepaalde, onbepaalde en strijdige stelsels kennen. In pakket 5 sluiten ze aan bij LPD B4 (onderlinge ligging van rechten).
- **De verschillen tussen pakket 1 en 2-5** (de drie zwaardere opdrachten) en de extra opdrachten van pakket 5 (parameter, $\frac1x$ en $\frac1y$, kranen, de bewijsopdracht) zijn didactische keuzes: de doelen zijn in de vijf pakketten dezelfde.
- **Volgorde met Functies en Eerstegraadsvergelijkingen.** De wenk bij LPD 22/26 gebruikt het voorschrift van de eerstegraadsfunctie; het leerplan legt de volgorde van de handboeken niet vast. Het boek herhaalt kort wat het nodig heeft (zie Voorkennis).
- **Woorden en notatie.** "Strijdig stelsel" ($V = \emptyset$) en "onbepaald stelsel" met $V = \{(x, y) \mid x + 2y = 4\}$ ("alle punten van de rechte"); sommige scholen zeggen "afhankelijk stelsel" of schrijven de oplossingen met een parameter. Verder "gelijkwaardige stelsels", "een onbekende vrijmaken", "substitueren", "elimineren", "combinatie" (het leerplan zegt "combinatiemethode", ook wel "optelmethode") en "gelijkstellingsmethode". De rico heet $m$ en een rechte $y = mx + q$, zoals in Functies. Een koppel met een kommagetal krijgt een puntkomma: $(2{,}5;\ 3)$.
- **Voorkennis.** Functies en Eerstegraadsvergelijkingen worden niet verondersteld: de grafiek van $y = mx + q$ (met $q$ en een trapje), een vergelijking oplossen, haakjes en breuken wegwerken, en "afstand = snelheid · tijd" (hoofdstuk 3) worden kort herhaald waar ze nodig zijn.
- **Contexten met zelf gekozen getallen,** geen echte tarieven: de balansen, de kaarsen, de kajakker, tickets, sap en mengsels, rente van 2 en 3 %, taxi's, een zwembad, koffieprijzen. In hoofdstuk 3 heeft `h3-o26` een open deelvraag met meerdere goede antwoorden, en in hoofdstuk 1 hebben `h1-o15` (een tweede vergelijking kiezen) en `h1-verken` c meerdere goede antwoorden.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd en elke pagina van de handboeken van pakket 1, 4 en 5 bekeken (pakket 2 en 3 zijn op de voorkant na gelijk aan pakket 4), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies.

- **Hoofdstuk 1.** Sectie 1 begint met een vraag. Het stelsel met een parameter (pakket 5, voorbeeld en werkwijze) gebruikt $k$ in plaats van $m$: $m$ is in dit boek de rico, en het voorbeeld vergelijkt net rico's ("rico $-m$"). De rechte in voorbeeld *assen* en die van balans 1 in *Terug naar het probleem* liepen buiten het rooster. De getallen op de assen liepen in elkaar bij de grafiek van $2x + y = 10$ (1.1.2), bij voorbeeld *onbepaald* en bij opdracht `h1-o8` (nu om de twee). De korte oefening `h1-grafisch` staat vóór *Terug naar het probleem*, dat de figuur met de balansen niet herhaalt (de tekst beschrijft ze volledig), en de kolommen naast de figuren zijn breder: zo verdwijnen een halflege en een bijna lege pagina in sectie 2. In de voorbeelden liep de uitleg tot in de figuur (Overfull tot 10 pt): de kolombreedtes zijn aangepast.
- **Hoofdstuk 2.** De uitleg na de stelling *Substitutie* sprak van $ax + b$ waar het kader $y = mx + q$ zegt: nu $mx + q$. Sectie 1 begint met een vraag. De bundel `h2-vrijmaken` brak over twee pagina's (nu `\needspace`). In de figuur bij *combinatie* (2.2) liepen de getallen op de $y$-as in elkaar en stond het label $x = 2$ op een rechte. Bij `h2-o8` vraagt de opgave $V$: de antwoorden geven nu ook $V$ bij een onbepaald stelsel. In `h2-o24` (pakket 5) heet de parameter $k$. In `h2-o27` ontbrak een punt.
- **Hoofdstuk 3.** Sectie 1 en 4 beginnen met een vraag. In 3.1.2 verwees de tekst naar een opdracht uit Eerstegraadsvergelijkingen (de broden): nu algemeen. Sectie 3.2 liep met twee regels door op een bijna lege pagina: voorbeeld *mengsel* en *procent* zijn compacter (een stap per regel minder), en de uitleg erbij korter. De testvragen `h3-t6` en `h3-t7` zijn korter geformuleerd, zodat in pakket 1-4 het schema *Fout? Herhaal* niet meer alleen op een pagina staat; in `h3-t6` staat "bij meer dan 20 ritten" (was "vanaf meer dan").
- **Uitgewerkte oplossingen.** `\rooster` zet bij een kleine schaal (in de oplossingen 2,8 tot 3,2 mm per eenheid) alleen de even getallen op de assen: de getallen liepen daar in elkaar.
- **Nagerekend:** 943 controles met SymPy en Python (scratchpad, niet in de repo). Automatisch (507): elk stelsel uit een opgave met zijn antwoord (koppel, strijdig, onbepaald met de vergelijking van $V$ en de voorbeeldoplossingen, aantal oplossingen, afgelezen benaderingen binnen 0,15), de punten van een rechte, en elk van de 75 figuren (rechten binnen het rooster, punten op een getekende rechte, de getekende rechten zijn die van het stelsel). Met een eigen berekening (436): de vraagstukken, de parameters (voor 13 tot 29 waarden van de parameter), de natuurlijke oplossingen, de getallen in alle voorbeelden, de tabellen, de figuren in de leerstof en het bewijs in `h1-o24`. Alle antwoorden en uitwerkingen klopten; de fouten zaten in de tekst ($ax + b$) en de figuren hierboven.
- De noten voor de leerkracht gebruikten al `\doelen{…}`. Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt.

## Dubbele finaliteit (pakket 6-7)

Status: tweede versie (23 dec 2026: nagelopen tegen de ontwerpregels, nagerekend, gebouwd met GO!, het handboek bekeken; wat veranderd is, staat in `DONE.md`), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024: LPD 19-20) en pakket 7 (II-WisS-da, oktober 2024: LPD 20-21) hebben hier dezelfde leerstof met andere nummers. Ze verschillen in de problemen, de voorbeelden, de opdrachten met een context en de praktijkopdracht. **Alle prijzen en gegevens zijn verzonnen**, met een gewone grootte voor de sector. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan (6 / 7) | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Grafisch oplossen | LPD 19 / 20 | oplossing als koppel, de rechte van $ax + by = c$, vrijmaken en de snijpunten met de assen, horizontale en verticale rechten, stelsel en snijpunt, een afgelezen benadering | eigen probleem per pakket (tafels en gasten; lampen en watt), met een goederenlift als voorbeeld door de leerstof heen; *Met ICT*: het snijpunt met GeoGebra, een grafische rekenmachine en een rekenblad; Extra: als er geen snijpunt is | 2, 9, 15, 5 |
| 2. Algebraïsch oplossen | LPD 20 / 21 | gelijkstellen en substitutie | eigen probleem (twee rekeningen van een woonzorgcentrum; van een elektricien); *Met ICT controleren*: een rekenblad met een dollarteken in de formule; Extra: combinatie | 2, 5, 11, 4 |
| 3. Vraagstukken | LPD 20 / 21 en LPD 2, met 19 / 20 | van tekst naar stelsel, mengsels, procenten, twee tarieven | eigen probleem (roomijs met 8 % vet; koelsmeermiddel van 6 %); een tabel bij twee voorraden | 2, 5, 13 (6) en 11 (7), 5 + praktijkopdracht |

Handboek 36 pagina's, leerkrachtenversie 40, zelfstudie 41, telkens voor 6 en 7.

### Keuzes

- **Eén methode: substitutie.** De wenken vragen geen twee methodes. Substitutie sluit aan bij het snijpunt ($y = \ldots$ twee keer) en bij Eerstegraadsvergelijkingen. Combinatie staat als Extra in 2.2 en in `h2-o36`; geen Test en geen vraagstuk heeft ze nodig, en de uitwerkingen van `h2-o13` en `h3-o2` gebruiken in D/A daarom substitutie.
- **Geen of oneindig veel oplossingen: alleen als Extra** (1.2.5), zonder de woorden strijdig en onbepaald. De twee leerplannen vragen het niet, maar wie met ICT werkt, kan de melding krijgen.
- **Getallen.** Geheel of met een komma, zoals op een rekening. Geen breuken of haakjes in de vergelijkingen; wel nog in enkele voorschriften ($y = \frac12 x + 4$).
- **Niet opgenomen:** de balans met twee onbekenden, welke methode kies je, herleiden, één onbekende of twee, getallenraadsels, met en tegen de stroom, hoeken. De prijzen uit twee rekeningen staan niet in hoofdstuk 3 maar zijn het probleem van hoofdstuk 2.
- **Notatie** zoals in Functies en Eerstegraadsvergelijkingen D/A: $y = mx + q$, rico, het trapje, "breng over". In GeoGebra krijgen de rechten de namen `r` en `s`, met de opdracht `Snijpunt(r,s)`.
- **Varianten met hetzelfde id** (`pakketten: [6]`, `[7]` of `[6, 7]`): `h1-verken`, `h1-aantal`; `h2-start-1`, `h2-optellen`, `h2-combinatie`, `h2-o13`; `h3-start-1`, `h3-verken`, `h3-opstellen`, `h3-mengsel`, `h3-procent`, `h3-tarief`, `h3-o2`, `h3-t3`.
- **Nieuw voor D/A:** `h1-ict`, `h1-o31` tot `h1-o35`, `h1-t9`, `h1-t10`; `h2-o30` tot `h2-o36`, `h2-t8`; `h3-tabel`, `h3-o30` tot `h3-o38`, `h3-t8`, `h3-t9` en de praktijkopdracht `h3-praktijk`. Alleen 7: `h3-o37`, `h3-o38`. Alleen 6 uit de doorstroom: `h3-o2`, `h3-o4`, `h3-o8`, `h3-o17`. De andere hebben meestal per pakket een eigen context, soms met dezelfde getallen.
- **Nieuwe macro's** in `notatie.tex`, alleen voor 6-7: `\rekenblad` (zoals in Statistiek), `\rondetafel` en `\vierkantetafel`.

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: is substitutie de beste keuze als enige methode, en zijn de twee Extra's nuttig?
- **ICT.** De stappen in GeoGebra, op de grafische rekenmachine (Y1, WINDOW, *intersect* in het menu CALC, zoals op een TI) en in een rekenblad zijn niet getest op een toestel. De uitkomsten zijn wel nagerekend.
- **Gegevens uit de praktijk,** door een vakleerkracht; uit het hoofd en afgerond. Pakket 6: het vetgehalte van melk (3,5 %), room (35 %), roomijs (8 %) en gehakt, oxidatiemiddel van 3 en 12 % mengen tot 6 of 9 %, het eiwit in graan (10 %), sojaschroot (45 %) en legvoeder (20 %), de voedingswaarde van kwark en havermout, het loon van een kelner en een jobstudent. Pakket 7: de breedte van een automaat (2 modules) en een differentieelschakelaar (4), koelsmeermiddel van 4, 6 en 9 %, messing met 60, 70 en 85 % koper, koelvloeistof van 25, 40 en 50 %, ruitensproeiervloeistof en ontvetter, twee kachels van samen 14,5 A op een kring van 16 A, de prijs van lasersnijden per meter en per insteek, de formule voor de asafstand van twee tandwielen, de snelheid van een batterijlader (in het echt niet constant) en het beton van de praktijkopdracht (1800 kg zand en grind per m³, 35 % kleiner dan 4 mm, 350 kg cement). Alle prijzen zijn verzonnen.
- **Witruimte.** Elke sectie begint op een nieuwe pagina en een voorbeeld breekt niet. In hoofdstuk 3 van het handboek is p. 29 half leeg. In de leerkrachtenversie staat op p. 8 een derde pagina, en op p. 36 bij pakket 6 één opdracht en bij pakket 7 minder dan een halve pagina.
- **Feedback:** opgehaald op 23 dec 2026, geen opmerkingen over pakket 6-7.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`. De oefenbundel kwam later (23 dec 2026, zie *Oefenbundel*).

### Controle van D/A

Met Python-scripts: 286 (6) en 275 (7) gelijkheden in antwoorden en uitwerkingen nagerekend: alles klopt. Van 124 (6) en 122 (7) vergelijkingen waarin een oplossing werd ingevuld, meldt het script er 9, telkens in de gedeelde oefening `h1-o7`: daar vult het $x = 0$ of $y = 0$ in de verkeerde stap in, en de oplossing klopt. Een eigen script lost elk stelsel op (107 in pakket 6, 110 in pakket 7) en zoekt de oplossing in het antwoord: 15 per pakket vindt het niet, en die zijn met de hand nagekeken (opgelost in een volgende deelvraag, alleen op te stellen, of een stelling met letters). De snijpunten in de figuren liggen op beide rechten. De praktijkopdrachten, de tabellen van het rekenblad en de afgeronde snijpunten zijn apart nagerekend. De logs van handboek, leerkrachtenversie (KOV en GO!) en zelfstudie hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). Alle pagina's van de twee handboeken zijn bekeken, sommige vóór de laatste kleine correcties; van de leerkrachtenversie, de zelfstudie en de oplossingen een ruime steekproef. Niet getest: ICT op een toestel, een afdruk en het gebruik in de klas.

## Oefenbundel

Eerste versie (23 dec 2026), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` met de labels van het boek en `sectie`. In hoofdstuk 1 en 2 zijn de nummers in alle pakketten dezelfde (sectie 3 en de combinatie als gewone methode alleen in 1-5; pakket 6-7 krijgt *Extra: combinatie* in sectie 2). In hoofdstuk 3 zijn sectie 1 en 2 overal dezelfde; sectie 3 is beweging in 1-5 en twee tarieven in 6-7, en sectie 4 (meetkunde en tarieven) bestaat alleen in 1-5: daarom hebben de tarieven aparte oefeningen voor 1-5 en voor 6-7. Gemengd heeft `hoofdstukken` (alle pakketten hebben de drie hoofdstukken). Wat pakket 6-7 niet ziet (strijdig en onbepaald algebraïsch, de combinatie als methode, breuken, getallenraadsels, beweging, meetkunde), heeft `pakketten: [1, 2, 3, 4, 5]`; breuken met een som in de teller en de oppervlakte van een rechthoek `[2, 3, 4, 5]`; de parameter en $\tfrac1x$, $\tfrac1y$ `[5]`; substitutie met kommagetallen, controleren door in te vullen en eigen contexten `[6]` of `[7]`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | P1 | P2 | P3 | P4 | P5 | P6 | P7 |
|---|---|---|---|---|---|---|---|
| `01-grafisch.yaml` | 64 | 64 | 64 | 64 | 67 | 65 | 65 |
| `02-algebraisch.yaml` | 76 | 78 | 78 | 78 | 80 | 60 | 60 |
| `03-vraagstukken.yaml` | 89 | 91 | 91 | 91 | 93 | 64 | 62 |
| `gemengd.yaml` | 35 | 35 | 35 | 35 | 37 | 31 | 31 |
| **Totaal** | **264** | **268** | **268** | **268** | **277** | **220** | **218** |
| Niveau 1/2/3 | 170/76/18 | 170/76/22 | 170/76/22 | 170/76/22 | 170/76/31 | 137/69/14 | 134/68/16 |
| Met `nakijken` | 199 | 202 | 202 | 202 | 206 | 169 | 168 |

De getallen zijn deelvragen, na de keuze per pakket (77 oefeningen in pakket 1, 79 in pakket 2-4, 83 in pakket 5, 65 in pakket 6-7). `nakijken` (pakket 4; pakket 6): 132 en 102 lijsten van getallen, 25 en 23 getallen, 14 en 14 uitdrukkingen (`uitdr`, een vrijgemaakte onbekende), 6 en 6 meerkeuze, 25 en 24 waar of niet waar. Een oplossing $(x, y)$ is `getallen` in de volgorde van de onbekenden, en de opgave zegt die volgorde (*Online geef je eerst $x$, dan $y$*; in een vraagstuk: *eerst het aantal …, dan …*). Een afgelezen oplossing heeft een `tol` die bij het rooster past (0,2 op een rooster van 1; in een context ongeveer een half hokje). Zonder `nakijken` blijven, zoals gevraagd, *geen oplossing* en *oneindig veel* (ook in meerkeuze: hoeveel oplossingen), het stelsel opstellen, een vergelijking uit een tekst, voorschriften van twee tarieven, besprekingen met een parameter, zelf een stelsel maken en antwoorden in woorden.

- **Volgt het handboek:** hoofdstuk 1 (koppels die voldoen, een vergelijking aanvullen, $y$ vrijmaken, de snijpunten met de assen, horizontaal of verticaal, een tabel, rechten tekenen, grafisch oplossen en controleren, aflezen; pakket 1-5 hoeveel oplossingen met de rico's, pakket 5 de parameter; oplossingen met natuurlijke getallen; pakket 6-7 een stelsel uit een context grafisch, met ICT), hoofdstuk 2 (gelijkstellen, een onbekende vrijmaken, substitutie, het snijpunt van twee rechten, kommagetallen, zoek de fout; pakket 1-5 optellen, combinatie, zelf de methode kiezen, strijdig en onbepaald, haakjes en breuken, slim oplossen; pakket 5 $u = \tfrac1x$ en de parameter; pakket 6-7 *Extra: combinatie* en controleren door in te vullen), hoofdstuk 3 (vertalen in een vergelijking, alleen het stelsel opstellen, controleren in de tekst, één onbekende of twee, twee aantallen uit twee totalen, prijzen uit twee rekeningen, mengsels en procenten, twee tarieven met en zonder grafiek; pakket 1-5 getallen, korting en prijsstijging, gemiddelden, met en tegen de stroom, naar elkaar toe, kruisen en inhalen, hoeken, omtrek en oppervlakte, twee tarieven die nooit gelijk zijn; pakket 5 een tarief met een parameter).
- **Soorten:** drill in reeksen (`meng:` `gelijk`, `subst`, `comb`, `methode`, `vertaal`), meerkeuze, waar of niet waar, zoek de fout (met de juiste oplossing als `nakijken`), grafieken in TikZ, vraagstukken (bijna altijd: stel het stelsel op, los op, en een vraag die de oplossing gebruikt), en denkopgaven op niveau 3 (slim oplossen, een derde vergelijking, twee lopers op een piste, de oppervlakte waarin $xy$ wegvalt, een klasgemiddelde, *kan het?*, een cateraar met twee voorwaarden, een machine met twee standen, twee ploegen).
- **Contexten** (eigen, prijzen verzonnen): in alle pakketten twee buskaarten. Pakket 1-5: plantjes in bakjes, een kermisattractie, een bakker, een sportclub, foto's afdrukken, muesli, azijn, zilver van een edelsmid, tomaten en paprika's, jassen in de solden, een zwemmer in een rivier, een rolpad, twee treinen, twee lopers, een kippenren, een trapezium, een fotolijst, een karting, energieleveranciers, een bowling, twee parkings, een jeugdbeweging met wafels. Pakket 1-6: vogelvoer, een melkerij, een fotograaf, een sporter. Pakket 6: T-shirts en petten voor een sportclub, ploegen op een sportdag, een strandbar, een citytrip, fietsen huren, een traiteur, trainers, een schoonheidssalon, een dierenpension, kajaks, een tornooi, chocolade, een sportdrank, meel, loopschoenen, een dj, een poetsfirma, een wasserij, een zaal, een cateraar, broodjes, een brunch. Pakket 7: kabels, montagerail, platen en latten, een installateur, een container, tegels, een kabelrol, een garage, meubels, planken voor een bekisting, lampen, dakpannen, boorgaten, verf, soldeertin, tweetaktbenzine, isolatie, een hoogwerker, een stelling, een keuring, een kraan, bouten, radiatoren, potten verf, vochtig zand, een loodgieter, twee ploegen tegelzetters.
- **Nagerekend:** elk antwoord en elke `nakijken` komt uit een script (scratchpad, niet in de repo): elk stelsel opgelost met SymPy (ook de strijdige en onbepaalde, met een assert op het soort), de rechterleden uit de gewenste oplossing, de vraagstukken met een assert op de oplossing en de volgvragen, de figuren uit dezelfde rechten. `Opmaak/controleer-bank.py Stelsels`: 0 fouten (niet vergeleken: antwoorden met meer getallen dan `nakijken`, zoals *50 g van 80 % en 250 g van 95 %*; die zijn met het script nagerekend). Een script vergeleek de formules en reeksen van zeven woorden met de hoofdstukken en oefeningen van alle cursussen van de 2de graad, ook de bundels; vervangen zijn onder meer stelsels die letterlijk in het boek staan ($\tfrac x3 + \tfrac y2$ uit `h2-t5`, `h2-o3`, `h1-t4`, `h3-start-1`) of in een andere cursus, een koffiebrander en de scherpe hoeken van een rechthoekige driehoek (voorbeelden van hoofdstuk 3), een kajak (het probleem van hoofdstuk 3), twee kaarsen (het probleem van hoofdstuk 2), melk en room (voorbeeld van pakket 6), werkuren van twee mensen (`h3-o30`), en vraagzinnen. Wat overblijft, zijn losse vergelijkingen ($x + 2y = 8$) en vaste vraagzinnen. Pakket 1-7 zijn gebouwd (`--versie oefenbundel`) zonder fouten, ongedefinieerde verwijzingen of `Overfull`; de pagina's van pakket 4 (alle), van hoofdstuk 3 en Gemengd in pakket 6 en 7 en van de antwoorden van pakket 5 zijn bekeken als PNG. De `gen/` van het handboek (pakket 4) is ongewijzigd.
- **Onzeker:** de lengte van de drill (hoofdstuk 3 heeft 89 tot 93 deelvragen in pakket 1-5); de tolerantie bij het aflezen in een context (0,25 op de $x$-as, een half hokje op de $y$-as); gegevens uit de praktijk (soldeertin, olie in tweetaktbenzine, vocht in zand, het vet in melk, vezels in meel).

## Na te kijken

- **Oefenbundel:** nalezen door een leerkracht, vooral de vraagstukken en contexten van pakket 6 en 7 en de denkopgaven.
- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nummers en ids** van oefeningen en voorbeelden zijn niet veranderd; alleen staat `h1-grafisch` nu vóór *Terug naar het probleem* (het blijft oefening 8).
- **Pagina's met witruimte die blijft:** het einde van een sectie, omdat de volgende op een nieuwe pagina begint: na 1.1 (een derde vol), na 2.2 en 3.3 (een halve pagina), en de laatste pagina van de leerstof vóór de Opdrachten. In pakket 5 staat de werkwijze en de korte oefening van het stelsel met een parameter alleen op een pagina (1.3.4 is net te lang), en staat in hoofdstuk 3 de laatste testvraag met het schema *Fout? Herhaal* op de laatste pagina.
- **Voorbeeld *Terug naar het probleem* (hoofdstuk 1)** heeft geen tekening van de balansen meer (die staat bij het probleem). Wil de leerkracht ze terug, dan komt de korte oefening `h1-benadering` alleen op een pagina.

## Controle

Alle oplossingen zijn nagerekend met SymPy: de stelsels uit de voorbeelden en oefeningen (ook de strijdige en onbepaalde), de punten op de rechten, de parameters, de vraagstukken met hun controle in de tekst, en de nieuwe opdracht `h2-o27` met de figuur in 2.2. Afgelezen snijpunten liggen op roosterpunten, of staan er met "ongeveer" bij, met de exacte waarde in de uitwerking. Alle vijf pakketten bouwen zonder fouten (geen `!`, geen `undefined`, geen Overfull groter dan 2pt), en de oplossingen-PDF's bevatten geen "??". Op 1 december 2026 opnieuw nagerekend (943 controles, zie *Tweede versie*). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
