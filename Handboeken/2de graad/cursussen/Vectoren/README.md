# Vectoren: bron

Bron van het handboek Meetkunde/Vectoren van de 2de graad, voor de vijf pakketten van de doorstroom (LPD 13-14) en pakket 7 van de dubbele finaliteit (LPD 12, zie *Dubbele finaliteit*; pakket 6 heeft geen vectoren), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan de leerplannen van 2024 (24 november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Vectoren tekenen | `hoofdstukken/01-som-en-veelvoud.tex` | 1-5, 7 |
| 2. Rekenen met vectoren | `hoofdstukken/02-componenten.tex` | 4-5 |
| 2. Vectoren ontbinden | `hoofdstukken/02-componenten.tex` | 7 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`:

- `\vect{v}` en `\vect{AB}`: een vector, altijd met dezelfde pijl erboven (`\overrightarrow`); `\nulvec` voor de nulvector; `\norm{\vect{v}}` voor de norm; `\vc{4}{-3}` voor de componenten $(4, -3)$ (de accolades houden een minteken bij het getal, en de komma is geen decimale komma), en `\vcd{1{,}5}{2}` met een puntkomma, $(1{,}5;\ 2)$, zodra er een decimaal getal in staat.
- TikZ-stijlen voor pijlen: `vector` (gegeven vector, kleur van het hoofdstuk), `vectorb` (tweede gegeven vector, donker), `som` (de uitkomst, dik), `hulpvector` (verschoven kopie, grijs gestreept) en `hulplijn`. Zo verschillen ze ook in zwart-wit.
- `\ruitjes` (rooster zonder assen, 5 mm-hokjes bij `scale=.5`), `\rooster` en `\roosterleeg` met `\xgetallen` en `\ygetallen` (rooster met assen, uit Functies), `\punt`, `\rechtehoek`, `\hoekboog`, `\hoeklabel` (zonder de bibliotheek `quotes`, die botst met de aanhalingstekens van babel), en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Driehoeksmeting.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 142 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst die aansluit bij Vectoren (D/A) van de 3de graad (`vector`, `gelijke vectoren`, `tegengestelde`, `som en verschil`, `chasles`, `veelvoud`, `collineair`, `tekenen`, `vereenvoudigen`, `verschuiving`, `parallellogram`, `schaal`, `resultante`, `evenwicht`, `snelheid`, `kracht`, `componenten`, `coördinaten`, `norm`, `afstand`, `midden`, `zwaartepunt`, `evenwijdig`, `ontbinden`, `hoek`, `helling`, `stelsel`, `vergelijking`, `parameter`, `vierkant`, `pythagoras`, `goniometrie`, `ict`, `praktijkopdracht`), met `context`, `bewijs`, `fout zoeken`, `waar of niet waar`, `denkopgave` en `voorkennis`; 54 hebben `sectie` (hoofdstuk 2 niet: de nummering van de secties verschilt per pakket). 284 van de 497 deelvragen met een antwoord hebben `nakijken`: 60 voorgesteld door een script uit het antwoord van het boek en nagelezen (53 ongewijzigd, 6 met de hand overschreven, vooral de tolerantie van een hoek, 1 geschrapt: een controle met Pythagoras waarvan de uitkomst al in de opgave staat), 225 nieuw met de hand (componenten en coördinaten als `getallen` in een vaste volgorde, nooit met `volgorde: vrij`; normen, afstanden, resultanten en hoeken met `eenheid` en de afronding van het boek als `tol`; factoren als `getal`, ja of nee als `waar`), alle herrekend in Python, de factoren en vectoren uit een figuur uit de punten van de figuur. Zonder `nakijken` blijven tekeningen, beschrijvingen als *3 naar rechts en 2 omhoog*, namen van vectoren en antwoorden met tekst. Het boek verandert er niet door.

## Opbouw

**Hoofdstuk 1** (probleem: waar komt een kajak aan die een stromende rivier oversteekt?) werkt alles met pijlen op een rooster of op schaal, zonder componenten: een pijl beschrijven we in woorden (*3 hokjes naar rechts en 1 omhoog*). Vector als verschuiving, richting, zin en grootte, gelijke vectoren en het parallellogram, tegengestelde vector en nulvector, de kop-staartregel, de betrekking van Chasles, de parallellogramregel, de som is commutatief, het verschil (ook vanuit één punt: $\vect{OB} - \vect{OA} = \vect{AB}$), het veelvoud, evenwijdige vectoren en het midden, haakjes uitwerken en vereenvoudigen (alleen pakket 4-5), en toepassingen: krachten samenstellen (resultante, evenwicht, met het aangrijpingspunt en de notatie in de fysica) en snelheden samenstellen (rolpad, kajak).

**Hoofdstuk 2** (probleem: welk deel van de trekkracht op een slee trekt ze vooruit?) maakt er getallen van: componenten in een assenstelsel, de vector tussen twee punten (*eindpunt min beginpunt*), som, veelvoud en vergelijkingen met componenten, het midden van een lijnstuk, het zwaartepunt van een driehoek (pakket 5), de norm en de afstand tussen twee punten (de formule komt uit Driehoeksmeting; hier is ze de norm van $\vect{AB}$), ontbinden volgens twee richtingen (grafisch en met een stelsel) en volgens de assen (met cosinus en sinus van een scherpe hoek), krachten ontbinden (slee, helling) en de resultante berekenen met componenten. Het legt de basis voor Analytische meetkunde in pakket 5, zonder het inproduct.

## Leerplan

KOV, 2de graad D-finaliteit: II-Wis-d (pakket 1, versie oktober 2024), II-Wis'-d (pakket 2, oktober 2024), II-WisS'-d (pakket 3, juni 2024), II-WisS-d (pakket 4, oktober 2024) en II-WisS''-d (pakket 5, oktober 2024), met voor pakket 5 ook het servicedocument voor 5 uur wiskunde. Rubriek 4.3.4 "Vectoren" heeft in alle vijf LPD 13 (de som en het veelvoud tekenen), met dezelfde wenken: de nulvector en de tegengestelde vector, en het vectormodel voor kracht, verplaatsing en snelheid (geen aparte studie van de fysica; andere vakken noteren soms anders, soms telt het aangrijpingspunt). Alleen pakket 4 en 5 hebben LPD 14 (rekenen met vectoren in het vlak: optelling en scalaire vermenigvuldiging, de norm, ontbinden in componenten), met de wenk coördinaten in een orthonormaal assenstelsel. Meetkundige objecten beschrijven met vectoren (het midden van een lijnstuk, het zwaartepunt van een driehoek) is in pakket 4 een extra en in pakket 5 een wenk. Het overzicht in rubriek 3.4.2 noemt "rekenen met vectoren" uitdrukkelijk als iets wat B+S meer heeft dan B+S'. Het servicedocument voor 5 uur maakt de nulvector, de tegengestelde vector en de coördinaten in een orthonormaal assenstelsel verplicht. Het inproduct en de vergelijkingen van rechten (B2-B5) horen bij Analytische meetkunde, de bewijzen bij B1.

| Hoofdstuk | 1 Basis | 2 B+ | 3 B+S' | 4 B+S | 5 B+S'' |
|---|---|---|---|---|---|
| 1. Vectoren tekenen | LPD 13 | LPD 13 | LPD 13 | LPD 13; haakjes en bewijzen: LPD 14 (en 4) | LPD 13; haakjes en bewijzen: LPD 14 (en B1) |
| 2. Rekenen met vectoren | | | | LPD 14 | LPD 14 (en voorbereiding op B3-B4) |

Overal ook LPD 1-4 (fenomenen beschrijven, vraagstukken, ICT, redeneren). De resultante sluit aan bij de natuurwetenschappen (samenhang in het leerplan).

## Verschillen per pakket

De verschillen staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Hoofdstuk 1: vectoren tekenen, som, verschil (ook vanuit één punt), Chasles, veelvoud, krachten (met aangrijpingspunt) en snelheden | x | x | x | x | x |
| Hoofdstuk 1: haakjes uitwerken en vereenvoudigen (kader, voorbeeld, korte oefening `h1-haakjes`, opdracht `h1-o6`, testvraag 6) | | | | x | x |
| Hoofdstuk 1: testvraag 6 over snelheden (een zwemster in een rivier), met hetzelfde id `h1-t6` | x | x | x | | |
| Hoofdstuk 1: een eigenschap bewijzen met vectoren (de middenparallel) en twee bewijsopdrachten (de middens van een vierhoek, de diagonalen van een parallellogram) | | | | x | x |
| Hoofdstuk 2: componenten, rekenen, midden, norm, afstand, ontbinden (LPD 14) | | | | x | x |
| Hoofdstuk 2: het zwaartepunt van een driehoek (subsectie met bewijs, voorbeeld, korte oefening `h2-zwaartepunt`) | | | | | x |
| Hoofdstuk 2: evenwijdige vectoren en collineaire punten met componenten (subsectie, korte oefening, twee opdrachten, testvraag 8) | | | | | x |

Pakket 4 krijgt in hoofdstuk 2 een andere testvraag 8 (het vierde hoekpunt van een parallellogram) met hetzelfde id, en pakket 1-3 in hoofdstuk 1 een andere testvraag 6. Het schema Fout? Herhaal kiest telkens het juiste voorbeeld met `\alleenvoor`.

## Aantallen

| | Korte oefeningen (deelvragen) | Opdrachten | Test (deelvragen) |
|---|---|---|---|
| Hoofdstuk 1, pakket 1-3 | 13 (49) | 21 | 7 (17) |
| Hoofdstuk 1, pakket 4-5 | 14 (53) | 24 | 7 (17) |
| Hoofdstuk 2, pakket 4 | 9 (39) | 22 | 8 |
| Hoofdstuk 2, pakket 5 | 11 (46) | 24 | 8 |

Daarbij per hoofdstuk een Opwarmer en een Verken. Hoofdstuk 1 heeft iets meer korte oefeningen dan de richtwaarde 7-10, omdat elk nieuw begrip (gelijk, tegengesteld, kop-staart, Chasles, parallellogram, verschil, veelvoud, krachten, snelheden) er een kreeg.

## Toetsing aan het leerplan (24 november 2026)

Wat het leerplan besliste en wat er veranderde:

- **Afbakening.** LPD 13 (alle pakketten) vraagt tekenen; componenten, de norm en ontbinden staan in LPD 14, dat alleen pakket 4-5 hebben. Pakket 1-3 krijgen dus terecht alleen hoofdstuk 1, en het ontbinden van krachten blijft in pakket 4-5. Geen verandering in `handboek.tex`.
- **Rekenen met vectoren in pakket 1-3.** Haakjes uitwerken ($k(\vect{u} + \vect{v}) = k\vect{u} + k\vect{v}$) en uitdrukkingen vereenvoudigen zijn rekenen met vectoren (LPD 14; rubriek 3.4.2 noemt het als verschil tussen B+S en B+S'). Ze staan nu alleen in pakket 4-5: het kader, het voorbeeld `vb:h1-vereenvoudig`, een nieuwe korte oefening `h1-haakjes` (de twee vereenvoudig-deelvragen die in `h1-combi` stonden, en twee nieuwe), opdracht `h1-o6` en testvraag `h1-t6`. Pakket 1-3 krijgen een andere testvraag 6 over snelheden (wenk bij LPD 13), met het schema naar het voorbeeld van de kajak. Het tekenen van $2\vect{u} - \vect{v}$ blijft voor iedereen (LPD 13).
- **Chasles en het verschil vanuit één punt** blijven in alle pakketten: het zijn de kop-staartregel en het verschil (wenk bij LPD 13) met letters, zonder te rekenen.
- **Aangrijpingspunt en notatie** (wenk bij LPD 13). Nieuwe alinea in "Krachten en snelheden": een kracht teken je vanuit haar aangrijpingspunt, en de fysica noteert soms anders ($\mathbf{F}$, en $F$ voor de grootte). Er komt geen aparte studie van de fysica bij.
- **LPD per hoofdstuk.** Hoofdstuk 2 is LPD 14: de bewerkingen met componenten horen bij LPD 14 zelf, niet bij LPD 13. De zin "de verdeling is na te kijken" is weg. In hoofdstuk 1 zegt de leerkrachtenversie van pakket 4-5 dat haakjes uitwerken en de bewijzen bij LPD 14 horen (met LPD 4, en B1 in pakket 5), en in pakket 1-3 dat rekenen met vectoren er niet in staat.
- **Orthonormaal assenstelsel** (wenk bij LPD 14, verplicht in het servicedocument). Hoofdstuk 2 zegt nu dat we altijd in een orthonormaal assenstelsel werken, en waarom (Pythagoras voor de norm).
- **Midden en zwaartepunt.** Het midden van een lijnstuk blijft in pakket 4-5 (extra in pakket 4, kort en gebruikt in de opdrachten; wenk in pakket 5). Het zwaartepunt van een driehoek is nieuw in pakket 5 (wenk bij LPD 14; B3 vraagt later de vergelijking van een zwaartelijn): kader, een kort bewijs met componenten dat het gemiddelde van de hoekpunten op elke zwaartelijn op twee derde ligt, een voorbeeld en een korte oefening. In pakket 4 is het een extra die we weglaten.
- **Afstand tussen twee punten.** De formule staat nu in Driehoeksmeting voor alle pakketten (wenk bij LPD 10). Hoofdstuk 2 leidt ze niet opnieuw af: de tekst zegt dat ze uit Driehoeksmeting komt, en dat de verschillen onder het wortelteken de componenten van $\vect{AB}$ zijn. Het kader blijft, als de norm van $\vect{AB}$.
- **Ontbinden.** Het leerplan zegt "ontbinding van een vector in zijn componenten", zonder de richtingen te beperken. Ontbinden volgens de assen (met cosinus en sinus) en volgens twee richtingen (grafisch en met een stelsel; de helling heeft het nodig) blijven in pakket 4-5.
- **Evenwijdige vectoren en collineaire punten** (pakket 5): LPD 14 vraagt ze niet uitdrukkelijk, maar B4 gebruikt richtingsvectoren voor evenwijdige rechten. Ze blijven als voorbereiding op Analytische meetkunde.
- **Inproduct.** Hoort bij B2 (Analytische meetkunde, pakket 5), zoals het al was.
- **Het bewijs van de middenparallel en de bewijsopdrachten** blijven in pakket 4-5: rekenen met vectoren (LPD 14) en redeneren (LPD 4), in pakket 5 ook B1.

Wat open blijft (het leerplan beslist het niet):

- **Bewust opgenomen:** de betrekking van Chasles met naam, het verschil vanuit één punt, ontbinden met een stelsel (voorkennis Stelsels), een kracht op een helling, de resultante berekenen met componenten, en als opdrachten de eenheidsvector en een vector een kwartslag draaien (een vierkant construeren).
- **Weggelaten:** de notatie met eenheidsvectoren $\vect{e}_x$, $\vect{e}_y$, kolomvectoren, en hoeken groter dan $90^\circ$: Driehoeksmeting kent alleen sinus en cosinus van een scherpe hoek, dus wijst een vector naar links of naar beneden, dan nemen we de scherpe hoek met de horizontale en het teken uit de figuur. Pakket 4-5 zien de goniometrische cirkel in Goniometrie (LPD 15); wie die eerst doet, kan $v_x = \norm{\vect{v}}\cos\alpha$ voor elke hoek gebruiken. Dat hangt af van de volgorde van de school.
- **Notatie.** Een pijl erboven voor elke vector, ook bij één letter (`\overrightarrow`, zoals `\vect{AB}`). De nulvector is $\vect{0}$, zoals in Ruimtemeetkunde van de 3de graad; sommige Vlaamse boeken schrijven $\vec{o}$ (aan te passen in `\nulvec`). Componenten als rij $(v_x, v_y)$. Het woord *componenten* staat zowel voor de getallen $v_x$ en $v_y$ als voor de twee vectoren bij het ontbinden; hoofdstuk 2 legt het verband uit.
- **Fysica.** De contexten (resultante, evenwicht, helling met $F_{\parallel}$ en $F_{\perp}$, kabelkrachten, wind op een zeil, snelheden op een rivier) zijn vereenvoudigd: geen wrijving, geen stroming die verandert. Na te kijken of de notatie aansluit bij de fysicalessen van de school.
- **Volgorde.** Hoofdstuk 2 veronderstelt de afstandsformule en sinus, cosinus en tangens (Driehoeksmeting) en stelsels (Stelsels); het zwaartepunt (pakket 5) de zwaartelijnen uit de 1ste graad.
- Tekenopgaven hebben als kort antwoord de beschrijving in hokjes (*4 rechts, 2 omlaag*); de uitgewerkte oplossingen tonen voor de meeste ook een kleine figuur.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 4 en 5 bekeken (pakket 2 en 3 zijn gelijk aan pakket 1), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Beide hoofdstukken.** De noot voor de leerkracht van hoofdstuk 1 noemde LPD 14, LPD 4 en B1 nog met de hand in de tekst: ze staan nu in `\doelen` (pakket 4: 13, 14 en 4; pakket 5: ook B1), zodat de GO!-versie ze ook koppelt (BV2_06.20, OP2_WI.01). Secties 1.4, 2.1 en 2.2 beginnen met een vraag. Koppels met een decimaal getal stonden als $(1{,}5, 2)$: nu met een puntkomma via `\vcd` (35 plaatsen, vooral in hoofdstuk 2).
- **Hoofdstuk 1.** Dubbele opgaven vervangen onder hetzelfde id: opdracht `h1-o3` b ($\vect{PR} + \vect{RP}$, zoals korte oefening `h1-chasles` d) en d ($\vect{AB} - \vect{CB}$, letterlijk `h1-verschil` e), `h1-o7` f ($\vect{AB} - \vect{AD}$, het voorbeeld `vb:h1-verschil2`), testvraag `h1-t1` a (de omkering van de Nu jij) en `h1-t4` a en b ($\vect{AB} + \vect{AD}$ uit `h1-o7` a en $\vect{AD} - \vect{AB}$ uit `h1-verschil` c). In de figuur van voorbeeld `vb:h1-kracht60` stond het label $60^\circ$ op de resultante. Opmaak (pakket 4-5): subsectie 1.3.3 stond met kop en inleiding onderaan een halflege pagina en het voorbeeld van de middenparallel alleen op de volgende; nu staat de figuur bij *Haakjes uitwerken* in het kader (ze toont de eigenschap zelf) en zijn inleiding en voorbeeld korter, zodat alles op één pagina past. *Fout? Herhaal* stond in alle pakketten alleen op de laatste pagina: nu met de laatste testvraag erbij (`\needspace`).
- **Hoofdstuk 2.** Testvragen die een voorbeeld of de Verken herhaalden, kregen eigen getallen: `h2-t1` (dezelfde punten als Verken d), `h2-t3` (de vector $(6, 8)$ stond al in twee voorbeelden; nu $\sqrt{61}$, exact en afgerond), `h2-t7` (de vector $(-5, 12)$ van `vb:h2-norm`; nu $(-20, 21)$) en `h2-t8` in pakket 5 (dezelfde vectoren als `vb:h2-collineair`; nu drie punten die niet op één rechte liggen). Opdrachten van niveau 2 herschikt: `h2-o14`, `h2-o15` en `h2-o16` (krachten ontbinden) en `h2-o12` en `h2-o13` (ontbinden) stonden naast elkaar. Het zeil in de figuur van `h2-o22` maakt nu precies $30^\circ$ met de vaarrichting (was $29{,}9^\circ$).
- **Nagerekend:** 488 controles met Python en SymPy (scratchpad, niet in de repo): elk antwoord en elke uitwerking met een getal of een vector, de getallen in voorbeelden, theorie en Nu jij, de vereenvoudigingen (symbolisch), de stap in het bewijs van het zwaartepunt, de uitdrukkingen met letters (Chasles, verschil, parallellogram, zeshoek) met willekeurige punten, en de coördinaten in de figuren op een rooster (elke pijl tegen het antwoord in hokjes, de zeshoek, de helling, de rivier, de kabels, het zeil). Alle antwoorden klopten; in de figuren alleen het label en het zeil hierboven. Daarnaast de dubbele opgaven hierboven. Logs zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt. Pagina's (handboek): pakket 1-3: 26, pakket 4: 46, pakket 5: 48 (vóór de tweede versie: 26, 47 en 50).

## Na te kijken

- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nummers:** de opdrachten van niveau 2 in hoofdstuk 2 zijn herschikt; de ids blijven. De vervangen deelvragen en testvragen (hierboven) hebben een nieuwe opgave onder hetzelfde id.
- **Witruimte die blijft,** telkens omdat de volgende sectie of de Opdrachten op een nieuwe pagina beginnen: het einde van sectie 1.1, de korte oefeningen na 1.2 (`h1-verschil`) en na 1.4 (`h1-snelheid`), elk alleen bovenaan een pagina, en in hoofdstuk 2 de laatste korte oefening van 2.2 (`h2-midden` in pakket 4, `h2-evenwijdig` in pakket 5) en het einde van 2.3. Wegwerken kan alleen door leerstof te schrappen.
- De open punten van de toetsing hierboven (Chasles en de extra's, hoeken alleen scherp, notatie, fysica, volgorde).

## Dubbele finaliteit (pakket 7)

Status: eerste versie (15 dec 2026), nog na te lezen door een leerkracht. Alleen pakket 7 (II-WisS-da, oktober 2024) heeft vectoren, in LPD 12; pakket 6 (II-Wis-da) niet. Hoofdstuk 1 deelt de leerstof met de doorstroom, met eigen voorbeelden en opdrachten; hoofdstuk 2 is voor pakket 7 een eigen hoofdstuk, *Vectoren ontbinden*, in hetzelfde bestand (`\alleenvoor{7}` naast `\alleenvoor{1,2,3,4,5}` rond het hele hoofdstuk). **De krachten en maten zijn verzonnen**, met een gewone grootte voor de sector; wat een vakleerkracht moet nakijken, staat onder *Na te kijken in D/A*. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Vectoren tekenen | LPD 12 | een vector als verschuiving, richting, zin en grootte, gelijke en tegengestelde vectoren, de nulvector, de kop-staartregel, de parallellogramregel, de som is commutatief, het verschil, het veelvoud, som en veelvoud samen, krachten (met aangrijpingspunt) en snelheden samenstellen | eigen probleem (een paal met een tui voor een bovenleiding: twee kabels van 3,0 en 2,0 kN onder $120^\circ$); voorbeelden met een verreiker op een werfplan op schaal, een werkbank, stroppen aan een kraanhaak, een kabelhaspel, een transportband; het veelvoud als verplaatsing per seconde (3D-printer, korte oefening `h1-tijd`); *Controleren met GeoGebra* | 2, 12, 17, 7 |
| 2. Vectoren ontbinden | LPD 12 | uit de doorstroom alleen het idee van ontbinden volgens de assen en volgens twee richtingen, met de helling; de tekst en de oefeningen zijn nieuw | eigen probleem (een prefab trap van 27 kN aan twee stroppen met een werklast van 20 kN: mag het onder $60^\circ$, en onder $40^\circ$?); ontbinden op een rooster, verplaatsingen optellen in een rekenblad, de componenten met sinus en cosinus (met een rekenblad of GeoGebra), grootte en hoek uit de componenten (Pythagoras en tangens), krachten langs een helling, volgens twee schuine richtingen (grafisch en symmetrisch met sinus) | 2, 6, 15, 6 + praktijkopdracht |

Handboek 39 pagina's, leerkrachtenversie 43 (GO! 44), zelfstudie 43, uitgewerkte oplossingen 13, numerieke oplossingen 4.

### Keuzes

- **LPD 12 en zijn wenken.** Het doel vraagt de som en het veelvoud tekenen en een vector ontbinden, met vectoren als model voor verplaatsing, kracht en snelheid, zonder een aparte studie van de fysica. Er is geen coördinatenmeetkunde met vectoren (LPD 14 van de doorstroom): geen componenten als koppel $(v_x, v_y)$, geen rekenen met componenten, geen midden of afstand. Een component is hier een vector (horizontaal of verticaal) met een grootte; naar links of omlaag zeggen we in woorden, alleen in het rekenblad en in GeoGebra krijgt hij een minteken.
- **Geen statica.** Evenwicht komt alleen voor als *de resultante is de nulvector* (een tegengestelde kracht, de tui); we rekenen zonder wrijving, momenten of vervorming. Twee schuine richtingen ontbinden we grafisch op schaal of, als de figuur symmetrisch is, met sinus; een stelsel is niet nodig.
- **Hoeken.** Alleen scherpe hoeken met de horizontale (Driehoeksmeting); het teken komt uit de figuur.
- **Niet opgenomen in H1:** de betrekking van Chasles, het verschil vanuit één punt, de eigenschap *vector en parallellogram*, haakjes uitwerken en vereenvoudigen, en bewijzen. Ook de opgaven die ze gebruiken niet (`h1-chasles`, de factoren `h1-factor`, de opdrachten met letters).
- **ICT.** GeoGebra in H1 (vectoren intikken en kop aan staart tekenen, voorbeeld `vb:h1-combi`) en in H2 (een vector met lengte en hoek en `x(v)`, `y(v)`); een rekenblad in H2 (verplaatsingen optellen, de componenten met `COS` en `SIN` en `RADIALEN`), in korte oefening `h2-pad`, opdracht `h2-o34` en de praktijkopdracht. De macro `\rekenblad` (alleen voor pakket 7, in `notatie.tex`) tekent een rekenblad met kolomletters en rijnummers.
- **Varianten met hetzelfde id** (`pakketten: [7]` naast de doorstroom): `h1-verken`, `h1-verschil`, `h1-drie`, `h1-snelheid`, `h1-t3`, `h1-t4`, `h1-t6`; `h2-start-1`, `h2-verken`, `h2-t1` tot `h2-t6`. Zonder veld `pakketten:` en dus gedeeld met de doorstroom: `h1-start-1`, `h1-pijl`, `h1-gelijk`, `h1-tegen`, `h1-kopstaart`, `h1-parallel`, `h1-veelvoud`, `h1-combi`, `h1-kracht`, `h1-o2`, `h1-o5`, `h1-o9`, `h1-o12`, `h1-o18`, `h1-o20`, `h1-o21`, `h1-t1`, `h1-t2`, `h1-t5`, `h1-t7`.
- **Nieuw voor pakket 7:** `h1-tijd`, `h1-o30` tot `h1-o39`; de korte oefeningen `h2-xy`, `h2-pad`, `h2-cossin`, `h2-pyth`, `h2-langs`, `h2-twee`, de opdrachten `h2-o30` tot `h2-o44` en de praktijkopdracht `h2-praktijk` (een montageplaat snijden met een cnc-plasmasnijder, met een rekenblad).
- **Contexten** uit de vier sectoren: elektro (de paal met de tui, inbouwspots, een kabelrol, een kabelhaspel, een schijnwerper), bouw (stroppen, een verreiker, een werfbord, een trilplaat, een dakspant, een steiger met een reclamedoek, een betonnen kolom), hout (een werkbank, een keper) en mechanica (een lasersnijder, een snijplotter, een cnc-frees, een plasmasnijder, een 3D-printer, een transportband, een rollenbaan, een lakstraat, een sjorband).

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: is hoofdstuk 2 niet te zwaar (sinus en cosinus komen uit Driehoeksmeting, die het voorgestelde jaar ook in het 4de jaar zet; de volgorde moet dus Driehoeksmeting eerst zijn)?
- **Gegevens uit de praktijk,** door een vakleerkracht; uit het hoofd en verzonnen. Hijsen: de werklast per strop (20 kN voor de trap, 12 kN voor de kolom) en de regel dat een platte strop zwaarder belast wordt; op de werf staat dat in een tabel met een hoekfactor, die het boek niet gebruikt (de leerkrachtenversie zegt het). De paal: kabels van 3,0 en 2,0 kN en een tui onder $60^\circ$. Verder: een dakspant met 6 kN op de nok en kepers onder $40^\circ$, een keper die met 4,0 kN onder $35^\circ$ duwt, een trilplaat van 1,8 kN op een oprijplaat van $14^\circ$, een sjorband van 4,0 kN, wind van 2,0 kN op een reclamedoek, een kettingtakel van 2,4 kN, snijsnelheden van 2000 mm/min (plasma) en 600 mm/min (frees), een 3D-printer met 48 en 20 mm/s, een transportband van 0,6 m/s.
- **ICT.** De stappen in GeoGebra (`u=(2,1)`, `Vector(P,P+2u)`, `v=(2.4;20°)`, `x(v)`) en de formules in het rekenblad (`=B2*COS(RADIALEN(C2))`) zijn niet getest in GeoGebra of in een rekenblad zelf; de uitkomsten zijn wel nagerekend. `RADIALEN` is de Nederlandse naam in Excel en LibreOffice; in Google Sheets met Engelse functienamen is het `RADIANS`.
- **Gedeelde oefeningen.** De gedeelde opdrachten zonder context (`h1-o2`, `h1-o5`, ...) staan ook in pakket 7; een aanpassing in de doorstroom verandert ze dus mee.
- **Witruimte.** Elke sectie en de opdrachten beginnen op een nieuwe pagina, dus sommige pagina's zijn half leeg.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`; oefenbundel; feedback van axiomath.be.

### Controle van D/A

Een eigen Python-script rekent elk getal van pakket 7 na in de problemen, voorbeelden, korte oefeningen, opdrachten, testen en de praktijkopdracht (resultanten, componenten met sinus en cosinus, grootte en hoek met Pythagoras en tangens, de stroppen en de werklast, de helling, de rekenbladen, de omtrek en de snijtijd van de montageplaat), en de coördinaten in de figuren (pijlen op een rooster tegen het antwoord in hokjes, figuren op schaal tegen hun gegevens, zoals de hoekpaal, de armatuur, de stroppen, de rollenbaan en het dakspant): 155 controles, geen fout. Een tweede script rekent de gelijkheden in de uitwerkingen na: 270 gelijkheden en 4 vergelijkingen, alle kloppen. Pakket 1-5: wat LaTeX leest (`gen/`), is vóór en na gelijk. De logs van handboek, leerkrachtenversie (KOV en GO!) en zelfstudie hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). Bekeken op de pagina: alle pagina's van het handboek (de laatste versie van p. 34-39 opnieuw), een deel van de leerkrachtenversie (onder meer p. 37-40), de laatste pagina's van de zelfstudie met de antwoorden, en een deel van de uitgewerkte oplossingen. Niet bekeken: de leerkrachtenversie GO! en de numerieke oplossingen.

## Controle

De uitkomsten zijn nagerekend: de afgeronde getallen (sinus, cosinus, tangens, normen, resultanten) met Python, de rest met de hand; de nieuwe getallen van de toetsing (de zwaartepunten, de zwemster met $\sqrt{1{,}69} = 1{,}3$) met SymPy. De figuren op een rooster zijn nageteld tegen de antwoorden. Bewijzen en uitlegvragen zijn niet nagerekend. Alle vijf pakketten bouwen zonder fouten (geen `undefined`, geen Overfull groter dan 2pt), en de PDF's bevatten geen "??". Voor de tweede versie is alles opnieuw nagerekend (488 controles, zie hierboven). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
