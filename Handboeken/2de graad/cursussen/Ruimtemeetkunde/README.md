# Ruimtemeetkunde (2de graad): bron

Bron van het handboek Meetkunde/Ruimtemeetkunde van de 2de graad, voor de vijf pakketten van de doorstroom (LPD 12 in elk pakket) en de twee van de dubbele finaliteit (6 en 7, LPD 11, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan de leerplannen van 2024 (24 november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

Niet te verwarren met de cursus Ruimtemeetkunde van de 3de graad (`Handboeken/3de graad/cursussen/Ruimtemeetkunde/`), die met coördinaten en vectoren werkt. Deze cursus redeneert alleen met de figuur, zonder vectoren of coördinaten in de ruimte, en levert wat de 3de graad veronderstelt: de vier liggingen van twee rechten (ook kruisend), de liggingen van rechten en vlakken, de loodrechte stand (zonder vectoren; de 3de graad legt ze daarna vast met het scalair product en de normaalvector), en tekenen in schuine projectie met een kubus $ABCD.EFGH$ (dezelfde benoeming als in de 3de graad).

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Onderlinge ligging van twee rechten | `hoofdstukken/01-twee-rechten.tex` | 1-7 |
| 2. Onderlinge ligging van vlakken | `hoofdstukken/02-vlakken.tex` | 1-7 |

Hoofdstuk 1: ruimtefiguren tekenen in cavalièreperspectief (voorvlak in ware grootte, wijkende ribben onder $45^\circ$ en half zo lang, verborgen ribben gestippeld), punten, rechten en vlakken met hun notatie, collineair en coplanair, de grondeigenschap *rechte in een vlak*, snijdende, evenwijdige (strikt of samenvallend) en kruisende rechten (kruisend = niet in één vlak), de grondeigenschap *evenwijdige door een punt*, de eigenschap *evenwijdig met een derde rechte*, de ligging onderzoeken (ook als de tekening bedriegt: $BF$ en $CD$), loodrechte rechten (loodrecht snijdend en loodrecht kruisend, met een evenwijdige die de andere rechte snijdt), in pakket 5 de hoek tussen twee rechten (ook kruisende), en een vlak bepalen (drie punten, rechte en punt, twee snijdende of twee evenwijdige rechten). Probleem: bij welke paren buizen van een klimrek in de vorm van een kubus kun je een zeil vlak spannen ($AB$ en $HG$, $BF$ en $FG$, $AB$ en $CG$)?

Hoofdstuk 2: de drie liggingen van een rechte en een vlak, het kenmerk van een rechte evenwijdig met een vlak, het snijpunt van een rechte en een vlak tekenen (in een zijvlak of een diagonaalvlak), een rechte loodrecht op een vlak (definitie, voetpunt, kenmerk met twee snijdende rechten, zonder bewijs), de grondeigenschap *snijlijn van twee vlakken*, de liggingen van twee vlakken, de snijlijn tekenen met twee gemeenschappelijke punten, het kenmerk van evenwijdige vlakken, snijlijnen met evenwijdige vlakken (met kort bewijs voor alle pakketten), loodrechte vlakken, en in pakket 5 doorsneden van een kubus en een piramide met drie regels (twee punten in een zijvlak, evenwijdige zijvlakken, verlengen), met de regelmatige zeshoek in een kaaskubus. Probleem: waarom zet de vader van Noor een winkelhaak twee keer tegen een paal om te controleren of die loodrecht op de grond staat? (één rechte volstaat niet: $BG$ staat loodrecht op $AB$ maar niet op het grondvlak; twee snijdende rechten wel).

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`, vertrokken van die van Driehoeksmeting: `\lengte`, `\abs`, `\hoek`, `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`, `\stip`, `\punt`. Nieuw: de omgeving `redenering` (stappen in woorden met cursieve uitleg), `\pnt` (benoemd punt met label), `\rhoek` (teken voor een rechte hoek, ook in cavalièreperspectief), de stijl `schuin` (cavalièreperspectief: $45^\circ$, factor $\tfrac12$) met de stijlen `ribbe`, `verborgen`, `nadruk`, `snede` (alleen de vulling van een doorsnede: de zijden teken je apart, de verborgen in stippellijn) en `vlakdeel`, `\balkpunten`, `\draadbalk` en `\draadkubus` (zetten ook de coördinaten $A$ tot $H$), `\balknamen`, `\rechte`, `\draadpiramide` met `\piramidenamen`, en `\vlakje` (een vlak als parallellogram).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 151 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een kleine eigen lijst die aansluit bij Ruimtemeetkunde van de 3de graad (`ligging`, `kruisend`, `evenwijdig`, `loodrecht`, `hoek`, `vlak bepalen`, `coplanair`, `snijpunt`, `snijlijn`, `doorsnede`, `tekenen`, `aanzichten`, `tellen`, `ict`, `praktijkopdracht`), met `context`, `bewijs`, `waar of niet waar`, `denkopgave` en `voorkennis`; geen `sectie` (de nummering van de secties verschilt per pakket in beide hoofdstukken). 184 van de 578 deelvragen met een antwoord hebben `nakijken`: 58 voorgesteld door een script uit het antwoord van het boek en nagelezen (56 ongewijzigd, 2 verbeterd: geen `tol` bij een exacte hoek), 126 nieuw met de hand (ja of nee als `waar`: ligt de rechte in het vlak, snijden de rechten elkaar, bepalen ze een vlak, staan ze loodrecht, zijn de punten coplanair; aantallen als `getal` of `getallen`; lengtes en volumes met `eenheid`), alle herrekend in Python met coördinaten in een kubus en een piramide. Zonder `nakijken` blijven de liggingen in woorden (*snijdend*, *evenwijdig*, *kruisend*), namen van punten, rechten en vlakken, voorbeelden, tekeningen, doorsneden, bewijzen en antwoorden met tekst. Het boek verandert er niet door.

## Leerplan

KOV, 2de graad D-finaliteit: II-Wis-d (pakket 1, versie oktober 2024), II-Wis'-d (pakket 2, oktober 2024), II-WisS'-d (pakket 3, juni 2024), II-WisS-d (pakket 4, oktober 2024) en II-WisS''-d (pakket 5, oktober 2024), met voor pakket 5 ook het servicedocument voor 5 uur wiskunde. Rubriek 4.3.3 "Ruimtemeetkunde" is in alle vijf LPD 12, met dezelfde drie wenken (evenwijdig: strikt of samenvallend, een rechte in een vlak is evenwijdig met dat vlak; de loodrechte stand hoort bij de onderlinge ligging, loodrechte kruisende rechten in een kubus, zonder de hoek tussen kruisende rechten te definiëren; snijpunten en snijlijnen bepalen) en een extra (een ruimtelijke situatie tweedimensionaal voorstellen, de ligging visualiseren). Alleen in B+S'' voegt de extra toe: de doorsnede van een vlak met een balk of kubus bepalen. Het servicedocument voor 5 uur maakt de loodrechte stand verplicht en vult aan: eigenschappen van de onderlinge ligging behandelen, en de hoek tussen rechten in de ruimte definiëren en berekenen. Voorkennis uit de 1ste graad: ruimtefiguren (I-Wis-a LPD 26).

| Hoofdstuk | 1 Basis | 2 B+ | 3 B+S' | 4 B+S | 5 B+S'' |
|---|---|---|---|---|---|
| 1. Onderlinge ligging van twee rechten | LPD 12 | LPD 12 | LPD 12 | LPD 12 | LPD 12 (bewijzen: B1) |
| 2. Onderlinge ligging van vlakken | LPD 12 | LPD 12 | LPD 12 | LPD 12 | LPD 12 (bewijzen: B1) |

Overal ook LPD 1-4 (fenomenen beschrijven, vraagstukken, ICT, redeneren).

## Verschillen per pakket

De pakketten van de doorstroom (1-5) hebben LPD 12 en dezelfde twee hoofdstukken. De verschillen staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Liggingen, snijpunten en snijlijnen, een vlak bepalen, tekenen in cavalièreperspectief | x | x | x | x | x |
| Loodrechte stand: loodrechte rechten (ook kruisend), een rechte loodrecht op een vlak, loodrechte vlakken | x | x | x | x | x |
| Kort bewijs van *snijlijnen met evenwijdige vlakken* | x | x | x | x | x |
| De hoek tussen twee rechten (subsectie, voorbeeld, korte oefening `h1-hoek`, opdracht `h1-o28`, deelvraag in `h1-t8`) | | | | | x |
| Paragraaf Doorsneden (drie regels, zeshoek in een kaaskubus, piramide), met de korte oefeningen, negen opdrachten en testvraag `h2-t6` | | | | | x |
| Bewijzen van de manieren om een vlak te bepalen (in de andere pakketten: een uitleg in een paar zinnen) | | | | | x |
| Kenmerk van kruisende rechten, met bewijs uit het ongerijmde (subsectie) | | | | | x |
| Bewijzen van de kenmerken van een rechte evenwijdig met een vlak en van evenwijdige vlakken (in de andere pakketten: uitleg zonder bewijs) | | | | | x |
| Opdrachten met een bewijs (h1-o22, h2-o20, h2-o23; in pakket 1-4 een uitlegvraag met hetzelfde id) | | | | | x |
| Opdracht: snijpunt met een verticaal hulpvlak (h2-o25) | | | | x | x |

## Aantallen

| | Korte oefeningen (deelvragen) | Opdrachten (deelvragen) | Test (deelvragen) |
|---|---|---|---|
| Hoofdstuk 1, pakket 1-4 | 10 (49) | 27 (121) | 8 (22) |
| Hoofdstuk 1, pakket 5 | 11 (52) | 28 (124) | 8 (22) |
| Hoofdstuk 2, pakket 1-3 | 8 (36) | 20 (84) | 7 (16) |
| Hoofdstuk 2, pakket 4 | 8 (36) | 21 (86) | 7 (16) |
| Hoofdstuk 2, pakket 5 | 11 (41) | 30 (107) | 8 (17) |

Daarbij per hoofdstuk een Opwarmer en een Verken, en in de zelfstudieversie Nu jij.

## Toetsing aan het leerplan (24 november 2026)

Wat het leerplan besliste en wat er veranderde:

- **LPD per hoofdstuk.** Beide hoofdstukken zijn LPD 12, in alle vijf de leerplannen; pakket 5 gebruikt ook B1 (bewijzen). De leerkrachtenversie zegt per hoofdstuk welke wenken het volgt.
- **Loodrechte stand** (wenk bij LPD 12 in alle pakketten, in het servicedocument voor 5 uur verplicht). Stond er niet in. Nieuw in alle pakketten: subsectie *Loodrechte rechten* in hoofdstuk 1 (loodrecht snijdend en loodrecht kruisend, gedefinieerd met een evenwijdige die de andere rechte loodrecht snijdt, zodat de hoek tussen kruisende rechten niet nodig is; voorbeeld met $AB$ en $CG$, $EG$ en $BD$, $AB$ en $CH$, korte oefening `h1-loodrecht`, opdrachten `h1-o25` tot `h1-o27`, testvraag `h1-t8`), en in hoofdstuk 2 de subsecties *Een rechte loodrecht op een vlak* (definitie, kenmerk met twee snijdende rechten zonder bewijs, voorbeeld, korte oefening `h2-loodrecht-vlak`) en *Loodrechte vlakken* (definitie, voorbeeld, korte oefening `h2-loodrechte-vlakken`), opdrachten `h2-o26` tot `h2-o30` en testvragen `h2-t8` en `h2-t9`.
- **Nieuw probleem voor hoofdstuk 2.** Het oude probleem (de kaaskubus) is een doorsnede, en die staat nu alleen in pakket 5. Het nieuwe probleem (de winkelhaak tegen een paal) gaat over het kenmerk van een rechte loodrecht op een vlak en geldt voor alle pakketten; het Terug naar het probleem staat na die subsectie. De kaaskubus is in pakket 5 een gewoon voorbeeld in de paragraaf Doorsneden (`vb:h2-zeshoek`).
- **Doorsneden.** Alleen het leerplan B+S'' noemt ze, als extra (een balk of kubus). De paragraaf Doorsneden, de korte oefeningen `h2-doorsnede1` tot `h2-doorsnede3`, de opdrachten `h2-o5`, `o10`, `o15`, `o16`, `o18`, `o19`, `o21`, `o22` en `o24` en testvraag `h2-t6` staan nu alleen in pakket 5. Testvraag `h2-t7` (doorsnede van een piramide) is weg, zodat de test niet te lang wordt; de piramide blijft in pakket 5 als voorbeeld en opdracht `h2-o15`, als uitbreiding van de extra.
- **De hoek tussen twee rechten.** Het servicedocument voor 5 uur vraagt die hoek te definiëren en te berekenen. Nieuw in pakket 5: subsectie in hoofdstuk 1 met definitie (ook voor kruisende rechten), voorbeeld (de hoek tussen $BG$ en $AC$ is $60^\circ$), werkwijze, korte oefening `h1-hoek`, opdracht `h1-o28` (in een balk, met de tangens) en een deelvraag in `h1-t8`. De andere pakketten definiëren de hoek niet, zoals de wenk zegt.
- **Tekenen in cavalièreperspectief.** Een extra bij LPD 12 in alle pakketten (een ruimtelijke situatie tweedimensionaal voorstellen). Het blijft in alle pakketten, omdat elke figuur en opdracht erop steunt; de leerkrachtenversie zegt dat het een extra is.
- **Definities van evenwijdig.** De wenk bij LPD 12 bevestigt de keuze: samenvallende rechten en vlakken zijn evenwijdig, en een rechte in een vlak is evenwijdig met dat vlak.
- **Eigenschappen en bewijzen.** Het servicedocument voor 5 uur noemt eigenschappen van de onderlinge ligging; de bewijzen in pakket 5 (B1) blijven. Het kenmerk van een rechte loodrecht op een vlak staat in alle pakketten zonder bewijs (te lang), en dat de definitie van loodrechte vlakken in beide richtingen werkt, wordt aanvaard.

Wat open blijft (het leerplan beslist het niet):

- **Een vlak bepalen staat in hoofdstuk 1**, niet in hoofdstuk 2 zoals het voorstel vermeldde. Reden: het probleem van hoofdstuk 1 (een zeil vlak spannen tussen twee buizen) is net de vraag of twee rechten een vlak bepalen, en hoofdstuk 2 gebruikt die eigenschappen meteen. De grondeigenschap *vlak door drie punten* staat er ook.
- **Grondeigenschappen zonder bewijs:** rechte in een vlak, vlak door drie punten, evenwijdige door een punt, snijlijn van twee vlakken, de eigenschap *evenwijdig met een derde rechte* (in de ruimte is het bewijs te lang voor de 2de graad), het kenmerk van een rechte loodrecht op een vlak, en dat alle evenwijdigen met $a$ die $b$ snijden dezelfde hoek met $b$ maken (alleen kort uitgelegd). Kijk of de school dezelfde keuze maakt.
- **Definitie van loodrecht kruisend.** Met een evenwijdige die de andere rechte loodrecht snijdt, zodat de hoek tussen kruisende rechten in pakket 1-4 niet nodig is. Loodrechte vlakken: het ene vlak bevat een rechte loodrecht op het andere.
- **Notatie.** $a \parallel b$, $a \perp b$, $a \cap b = \{S\}$, $\alpha \cap \beta = s$, $P \in a$, $a \subset \alpha$, vlakken met Griekse letters of met drie of vier punten ($ABFE$), lijnstuk $[AB]$, lengte $\lengte{AB}$. Kubus $ABCD.EFGH$ met grondvlak $ABCD$ en $E$ boven $A$, zoals in de 3de graad.
- **Cavalièreperspectief met $45^\circ$ en factor $\tfrac12$.** Daardoor liggen bij een kubus $A$, $D$, $F$ en $G$ in de tekening op één lijn. De voorbeelden en de figuren vermijden daarom de diagonalen $[AF]$, $[DG]$ en $[AG]$ en het vlak $ADGF$ als iets dat je moet zien (sinds de tweede versie ook in de opgaven). Een school die met $30^\circ$ tekent, kan dat in de werkwijze aanpassen.
- **Middenparallel.** Hoofdstuk 2 gebruikt dat de rechte door de middens van twee zijden van een driehoek evenwijdig is met de derde zijde (en omgekeerd) als gekend uit de 1ste graad.
- **Bewust opgenomen, buiten de wenken:** de snijlijn van twee diagonaalvlakken met hulprechten, het snijpunt van een rechte met een vlak via een diagonaalvlak (beide passen bij de wenk over snijpunten en snijlijnen), de telopdrachten (66 paren ribben, 20 vlakken door hoekpunten van een kubus), in pakket 4-5 de methode met een verticaal hulpvlak (opdracht van niveau 3), en in pakket 5 de doorsnede van een piramide.
- **Volgorde.** De hoek tussen twee rechten (pakket 5) gebruikt de tangens en Pythagoras uit Driehoeksmeting (3de jaar in het voorstel); Ruimtemeetkunde staat in het 4de jaar.
- **Prenten.** Er staan geen prenten bij de opdrachten.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd en elke pagina van de handboeken van pakket 1 en 5 bekeken (pakket 2-4 hebben dezelfde bladspiegel als pakket 1, pakket 4 gecontroleerd op het aantal pagina's en de logs), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies.

- **Hoofdstuk 1.** De leerstof gebruikte de paren van het probleem als voorbeeld en loste het zo tussendoor half op (ontwerpregel *Verkap het probleem tussendoor niet*): $AB$ en $HG$ bij evenwijdige rechten, $AB$ en $CG$ bij kruisende rechten en in de tabel, het vlak $ABGH$ in de voorbeelden *evenwijdig met een derde rechte* en *een rechte en een punt*. Nu eigen paren: $EF$ en $DC$ (het vlak $EFCD$), $EF$ en $CG$, $DE$ en $CF$, de rechte $EF$ en het punt $C$; de Verken-verwijzing noemt $AB$ en $EH$. Pas *Terug naar het probleem* behandelt $AB$, $HG$ en $CG$. Testvraag `h1-t5` vroeg naar het vlak $ADG$, en opdracht `h1-o1` naar $AD$ en $FG$: in de tekening liggen $A$, $D$, $F$ en $G$ op één lijn, dus nu het vlak $ACG$ en de rechten $BC$ en $EH$ (ook `h1-vlak-drie` b: het vlak $BCH$; `h1-transitief` c: $BE$ en $CH$; `h1-o14` f: evenwijdig met $HE$). *Fout? Herhaal* bij de piramidetest `h1-t4` verwijst nu naar voorbeeld 6 en de piramide-opdracht. Twee opdrachten met dezelfde vraag stonden naast elkaar (`h1-o4`/`h1-o5`, `h1-o15`/`h1-o16`): herschikt. In pakket 1-4 stond oefening `h1-loodrecht` alleen op een pagina: zonder kubusfiguur en met een kortere uitleg en werkwijze past ze nu onder voorbeeld 8 (het boek is een pagina korter). Breuken in de uitwerkingen van de hoeken met `\tfrac`.
- **Hoofdstuk 2.** De figuren van de doorsneden toonden de verborgen zijden vol: de stijl `snede` tekende de rand, en de stippellijn erover viel weg (zo ook in de oplossingen). Nu tekent `snede` alleen de vulling, en elke figuur de zichtbare zijden vol en de verborgen in stippellijn (17 figuren nagekeken). Voorbeeld *een rechte loodrecht op een vlak* en voorbeeld *loodrechte vlakken* hadden elk twee opgaven (*één voorbeeld, één opgave*) en lieten een halve pagina leeg: nu vier voorbeelden ($AE$ op het grondvlak, $BD$ op $ACGE$, het voorvlak op het grondvlak, de twee diagonaalvlakken), met een zin ertussen over loodrecht op elke rechte van het vlak. *Terug naar het probleem* is korter geformuleerd (nog steeds volledig) en past nu bij de leerstof. Voorbeeld 4 zei *op de helft van $\lengte{AC}$*: nu $\lengte{CS} = \tfrac12 \lengte{AC}$. Pakket 5: de vijfhoek en de zeshoek in *Doorsneden* staan met de figuur naast de redenering in plaats van eronder (vier half lege pagina's werden er twee; het boek is twee pagina's korter). Opdrachten herschikt zodat er geen twee doorsneden na elkaar staan. *Fout? Herhaal* bij `h2-t9` verwijst naar het voorbeeld met het voorvlak.
- **Nagerekend:** 348 controles met coördinaten in SymPy (exact, scratchpad, niet in de repo): alle liggingen van twee rechten, van een rechte en een vlak en van twee vlakken in de voorbeelden, korte oefeningen, opdrachten en testen (kubus, balk, huisje, piramide, prisma), de snijpunten en snijlijnen, de loodrechte standen, de hoeken (pakket 5, ook in de balk van 4 bij 3 bij 2), de doorsneden (hoekpunten van de veelhoek), de tellingen (66 paren, 24/18/24, 20 vlakken, $12 \cdot 4 + 8 = 56$) en de soorten doorsneden door drie hoekpunten. Geen rekenfout gevonden; wel de twee onduidelijke opgaven met het vlak $ADGF$ hierboven. Bewijzen en uitlegvragen zijn nagelezen, niet nagerekend.
- Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt.

## Na te kijken

- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Andere paren in de leerstof van hoofdstuk 1** ($EF$ en $DC$, $EF$ en $CG$): kijk of dat in de klas goed loopt; het klimrek van het probleem gebruikt nog altijd $AB$, $HG$ en $CG$, net als voorbeeld 8 (loodrecht kruisend).
- **Oefening `h1-loodrecht`** heeft geen kubusfiguur meer (voorbeeld 8 erboven heeft er twee). Zet ze terug als de pagina ervoor genoeg ruimte heeft.
- **Pagina's met witruimte die blijft:** het einde van een sectie, omdat de volgende op een nieuwe pagina begint (sectie 1.1 eindigt met alleen oefening 4 op een pagina; het einde van 1.3 en 2.2), en in pakket 5 sectie 2.3.3 (de vijfhoek past niet meer op de pagina met de kop). In pakket 5 staat *Fout? Herhaal* van hoofdstuk 2 alleen op de laatste pagina, net na de test.
- De punten onder *Wat open blijft* hierboven blijven open.

## Dubbele finaliteit (pakket 6-7)

Status: eerste versie (15 dec 2026), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024) en pakket 7 (II-WisS-da, oktober 2024) hebben hier hetzelfde doel (LPD 11) en dezelfde leerstof. Ze verschillen in de problemen, de voorbeelden, de opdrachten met een context en de praktijkopdracht. **De maten zijn verzonnen**, met een gewone grootte voor de sector; standaardmaten staan onder *Na te kijken*. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Onderlinge ligging van twee rechten | LPD 11 | de doos $ABCD.EFGH$ met dezelfde letters en afspraken, snijdende, evenwijdige (strikt of samenvallend) en kruisende rechten met de tabel, de ligging onderzoeken ($BF$ en $CD$), loodrechte rechten | eigen probleem (6: vlaggenlijnen boven een plein; 7: leidingen in een technische ruimte, telkens: snijden ze op het plan ook echt?); een werkwijze als stroomschema met twee vragen; *Controleren met GeoGebra 3D*; voorbeelden met een rek, een brug (6) of gasleidingen (7); Extra: zelf een doos tekenen en aanzichten | 2, 5, 12, 4 |
| 2. Onderlinge ligging van vlakken | LPD 11 | de liggingen van een rechte en een vlak en van twee vlakken, de grondeigenschap *snijlijn van twee vlakken*, de kenmerken van een rechte evenwijdig met en loodrecht op een vlak en van evenwijdige vlakken (zonder bewijs), loodrechte vlakken | eigen probleem (6: een glazen legplank in een etalage; 7: de stijl van een deurkozijn, telkens: waterpas in één richting volstaat niet); werkwijzen met een waterpas, een schietlood, een winkelhaak en een meetlint (*te lood* en *loodrecht* op een helling); een wiebelende tafel in GeoGebra 3D; Extra: de 3-4-5-methode met Pythagoras | 2, 6, 12, 6 + praktijkopdracht |

Handboek 29 (6) en 30 (7) pagina's, leerkrachtenversie 31 en 34, zelfstudie 34 en 34, uitgewerkte oplossingen 11 en 12.

### Keuzes

- **LPD 11 en zijn wenken.** Evenwijdig is strikt evenwijdig of samenvallend, en een rechte in een vlak is evenwijdig met dat vlak. De loodrechte stand hoort erbij, maar bij twee rechten alleen voor snijdende rechten: loodrecht kruisend staat niet in de leerstof (in pakket 1-5 wel). Snijpunten en snijlijnen tekenen en doorsneden horen niet bij dit doel.
- **Geen bewijzen.** De kenmerken staan zonder bewijs, met een uitleg uit het echt (een lat boven een tafel, een plank op twee latten, een winkelhaak een kwartslag verder). Ook de grondeigenschappen *rechte in een vlak* en *snijlijn van twee vlakken* worden alleen uitgelegd.
- **Niet opgenomen:** collineair en coplanair, een vlak bepalen als leerstof (wel: een tafel met drie poten wiebelt nooit, opdracht `h2-o33`), de eigenschappen *evenwijdige door een punt* en *evenwijdig met een derde rechte*, het snijpunt van een rechte en een vlak en de snijlijn van twee vlakken tekenen, doorsneden, de hoek tussen twee rechten.
- **Extra en dus niet te kennen:** zelf een doos tekenen in cavalièreperspectief en aanzichten (sectie 1.1, oefening `h1-tekenen`, opdracht `h1-o44`), de hoek in graden op een helling (`h2-o32` c), de 3-4-5-methode (`h2-o35`) en deel (f) van de praktijkopdracht (in pakket 7 ook deel (d)). Geen Test heeft ze nodig. Het leerplan stelt voor om de ruimtemeetkunde te verweven met Pythagoras en driehoeksmeting; dat gebeurt alleen in die twee Extra's.
- **Liggingen op een plan.** In beide hoofdstukken komt terug dat een plan een bovenaanzicht is: wat elkaar op het plan snijdt, kan kruisend zijn (probleem H1, `h1-o41`, `h1-t10`). Dat is de vraag die een technicus echt stelt.
- **GeoGebra 3D** met coördinaten (breedte, diepte, hoogte zoals GeoGebra ze leest): het voorbeeld met de doos van 6 bij 4 bij 3 in H1, de touwen in een speelzaal (`h1-o32`) en de wiebelende tafel (`h2-o34`). De gereedschappen staan in woorden, niet met de naam in het menu.
- **Varianten met hetzelfde id** (`pakketten: [6, 7]` naast `[1, 2, 3, 4, 5]`): `h1-start-1`, `h1-tekenen`, `h1-evenwijdig`, `h1-ligging`, `h1-loodrecht`, `h1-t2`; `h2-start-1`, `h2-ligging-rv`, `h2-evw-vlak`, `h2-loodrecht-vlak`, `h2-evw-vlakken`, `h2-loodrechte-vlakken`, `h2-t1`. Zonder veld `pakketten:` en dus gedeeld met 1-5: `h1-verken`, `h1-kruisend`, `h1-o1`, `h1-o4`, `h1-o9`, `h1-o19`, `h1-t1`; `h2-verken`, `h2-ligging-vv`, `h2-o2`, `h2-o4`, `h2-o27`, `h2-t2`.
- **Nieuw voor D/A:** `h1-o30` tot `h1-o32`, `h1-t10`, `h1-t11`, `h2-o31` tot `h2-o35` en `h2-t10` tot `h2-t13` voor beide pakketten; `h1-o40` tot `h1-o44`, `h2-o40` tot `h2-o43` en de praktijkopdracht `h2-praktijk` met per pakket een eigen context.
- **Nieuwe macro's** in `notatie.tex`, alleen voor 6-7: `\massief` (een massief blok), `\blad` (een horizontale plank of vloer), `\waterpas` (een waterpas met de bel) en `\stapel` (de stapel balken van `h1-o42`).

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: is het stroomschema in H1 duidelijk, en is loodrecht kruisend weglaten de goede keuze?
- **Gegevens uit de praktijk,** door een vakleerkracht; uit het hoofd. Pakket 6: het volleybalnet op 2,43 m (de hoogte voor heren), de basketbalring op 3,05 m, metrotunnels op 9 en 16 m diep (verzonnen), een podium met een truss van 4 m (verzonnen; een echt podium laat je keuren door een erkende firma, zoals de leerkrachtenversie zegt). Pakket 7: een afschot van 2 cm per meter in een inloopdouche, een werkbank op 850 mm, een meetklok die 0,10 en 0,20 mm aanwijst, een printplaat van 1,6 mm, plankdragers op 320 mm (verzonnen). Beide: een oprit met 10 % helling, leidingen op 60 en 80 cm diep.
- **ICT.** De stappen in GeoGebra 3D zijn niet getest in GeoGebra zelf; de uitkomsten (het snijpunt $(3, 2, 1{,}5)$, de touwen, de tafel) zijn wel nagerekend.
- **Witruimte.** Elke sectie en de opdrachten beginnen op een nieuwe pagina. In het handboek staat aan het einde van een sectie op p. 20 (pakket 6) alleen oefening 5 en op p. 25 (pakket 7) alleen oefening 8; p. 24 (pakket 6) is half leeg.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`; oefenbundel; feedback van axiomath.be.

### Controle van D/A

Een eigen Python-script rekent met coördinaten elke ligging na in de problemen, voorbeelden, korte oefeningen, opdrachten, testen en praktijkopdrachten van beide pakketten (de doos, de rekken, de leidingen, de touwen, de stapel balken, de tandwielen, de kast, de podiumpalen, de werkbank, ...), ook de loodrechte standen, de snijpunten in GeoGebra en de getallen (40 treden, 8 kubussen en de aanzichten, 15 cm³ voor de gleuf, de hoek van $5{,}71^\circ$ op de oprit, 3-4-5 = 100, 3,14 mm bij het schuine gat): 156 controles, geen fout. Een tweede script rekent de gelijkheden in de uitwerkingen na: 17 in pakket 6 en 8 in pakket 7, alle kloppen. Pakket 1-5: wat LaTeX leest (`gen/`), is vóór en na gelijk. De logs van handboek, leerkrachtenversie (KOV en GO!) en zelfstudie hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). Bekeken op de pagina: alle pagina's van het handboek van pakket 7 en van beide hoofdstukken van pakket 6 (in de snelle versie, de laatste versie van p. 13-18), en een deel van de leerkrachtenversie en de uitgewerkte oplossingen. Niet bekeken: de zelfstudieversies en de leerkrachtenversie GO!.

## Controle

Alle liggingen van rechten in de kubus, de piramide en het prisma, de coplanaire punten, de snijpunten en de doorsneden in voorbeelden, korte oefeningen, opdrachten en test zijn nagerekend met coördinaten in Python; de nieuwe loodrechte standen (rechten, rechte en vlak, twee vlakken) en de hoeken tussen rechten (pakket 5, ook in de balk van 4 bij 3 bij 2) met SymPy. Op 1 december 2026 alles opnieuw nagerekend (zie *Tweede versie*). Bewijzen en uitlegvragen zijn niet nagerekend. Alle vijf pakketten bouwen zonder fouten. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
