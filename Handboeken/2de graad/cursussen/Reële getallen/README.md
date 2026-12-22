# Reële getallen: bron

Bron van het handboek Algebra/Reële getallen van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan het leerplan (november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Van rationale naar reële getallen | `hoofdstukken/01-reele-getallen.tex` | 1-7 |
| 2. Machten met gehele exponenten | `hoofdstukken/02-machten.tex` | 1-7 |
| 3. Vierkantswortels (pakket 1-4, 6-7), Vierkants- en derdemachtswortels (pakket 5) | `hoofdstukken/03-vierkantswortels.tex` | 1-7 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`: `\getallenas`, `\getallenasleeg`, `\aspunt` voor getallenassen in TikZ, `\abs` en `\Abs` voor de absolute waarde (zodat een minteken na de streep geen aftrekking wordt), `\N`, `\Z`, `\Q`, `\R`, en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Integralen.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 194 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst (`decimale vorm`, `breuken`, `irrationaal`, `getallenas`, `ordenen`, `absolute waarde`, `getallenverzamelingen`, `afronden`, `tolerantie`, `machten`, `rekenregels`, `wetenschappelijke notatie`, `grootteorde`, `eenheden`, `vierkantswortel`, `vereenvoudigen`, `noemer wortelvrij`, `derdemachtswortel`, `vergelijking`, `schatten`, `formule gebruiken`, `rekentoestel`, `exact`, `rekenblad`, `praktijkopdracht` en een paar andere), met `context`, `bewijs`, `fout zoeken`, `waar of niet waar`, `denkopgave` en `voorkennis`; 109 hebben `sectie` (hoofdstuk 3 niet: de nummering van de secties verschilt per pakket). 254 van de 695 deelvragen met een antwoord hebben `nakijken`: 257 voorgesteld door een script uit het antwoord van het boek en nagelezen (47 ongewijzigd; 29 verbeterd: een repeterend decimaal getal met 7 decimalen en `tol` 0.000001, zodat alleen de breuk of een lange decimale vorm goed is; een `tol` bij een heel klein getal; de afronding van het boek als `tol`; 181 geschrapt: *bereken*, *vereenvoudig*, *schrijf als één macht*, *maak de noemer wortelvrij*, *schrijf in wetenschappelijke notatie* en dergelijke, want het getalveld rekent de opgave zelf uit en zou ze teruggetypt goedkeuren), 178 nieuw met de hand (repeterende decimalen als breuk, getallen in woorden zoals *een miljard*, omzettingen met een voorvoegsel met `eenheid`, afrondingen zonder `tol`, formules in een context met de afronding als `tol`, ja of nee en juist of fout als `waar`), alle herrekend in Python. Zonder `nakijken` blijven *rationaal of irrationaal*, *behoort tot* $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ of $\mathbb{R}$, ordenen met $<$ en $>$, intervallen, voorbeelden, de praktijkopdrachten en de oefeningen waar de opgave terugtypen goed zou zijn. Het boek verandert er niet door.

## Leerplan

Getoetst aan de geldende KOV-leerplannen van de 2de graad D (november 2026). Alle vijf nummeren de doelen van dit onderwerp gelijk:

| Pakket | Leerplan (versie) | H1 | H2 | H3 |
|---|---|---|---|---|
| 1 | II-Wis-d (oktober 2024) | LPD 5, 6; LPD 4 (bewijs) | LPD 7 | LPD 7 |
| 2 | II-Wis'-d (oktober 2024) | LPD 5, 6; LPD 4 (bewijs) | LPD 7 | LPD 7 |
| 3 | II-WisS'-d (juni 2024) | LPD 5, 6; LPD 4 (bewijs) | LPD 7 | LPD 7 |
| 4 | II-WisS-d (oktober 2024) | LPD 5, 6; LPD 4 (bewijs) | LPD 7 | LPD 7 |
| 5 | II-WisS''-d (oktober 2024) en het servicedocument 5u | LPD 5, 6; LPD B1 (bewijs) | LPD 7 | LPD 7 (derdemachtswortels: extra) |

Het onderwerp dekt dus LPD 5-7 in elk pakket. De doelen zijn in de vijf leerplannen dezelfde; de wenken verschillen alleen bij het wortelvrij maken van de noemer (zie hieronder), en pakket 5 heeft een extra (derdemachtswortels) en LPD B1 (bewijzen). De LPD staan per hoofdstuk en per pakket in de `\lkr`-kaders.

## Verschillen per pakket

Alle pakketten krijgen: gemengd repeterende getallen omzetten naar een breuk, het bewijs uit het ongerijmde dat $\sqrt2$ irrationaal is met de opdracht voor $\sqrt3$, een vierkantswortel schatten zonder ICT en benaderen met ICT, en de noemer wortelvrij maken als die uit één term bestaat. De verschillen staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 | Reden |
|---|---|---|---|---|---|---|
| Derdemachtswortels (sectie 3.4: definitie, schatten, benaderen; drie opdrachten, testvraag 8) | | | | | x | extra bij LPD 7 in pakket 5 |
| De noemer wortelvrij maken met de toegevoegde uitdrukking (voorbeeld, werkwijze, korte oefening `h3-toegevoegd`, opdracht `h3-o25`) | | | | | x | pakket 5 beperkt het wortelvrij maken niet tot één term; 1-3 noemen twee termen uitdrukkelijk niet nodig, 4 noemt alleen één term |
| Opdracht: bewijs dat $1 + \sqrt2$ irrationaal is | | | | | x | bewijs uit het ongerijmde in een nieuwe situatie (LPD B1) |
| Zwaardere drillbundel met de rekenregels voor machten | | x | x | x | x | didactische keuze |
| Opdracht met letters in de exponent ($a^{n+2}$) | | | | | x | didactische keuze (meer diepgang in pakket 5) |
| $\sqrt{a^2} = \lvert a\rvert$ | | | | x | x | didactische keuze, het leerplan noemt het niet |
| Opdrachten met merkwaardige producten en wortels | | x | x | x | x | didactische keuze |

## Wat het leerplan besliste

- **LPD per hoofdstuk**: zie de tabel hierboven. In de vroegere eerste versie stond overal "LPD 5-7" zonder verdeling.
- **Gemengd repeterende getallen** horen in alle pakketten: LPD 5 is overal dezelfde. Pakket 1 krijgt nu ook het voorbeeld, de korte oefening, opdracht `h1-o9` en testvraag 3 (de vroegere testvraag 3 van pakket 1 over begrensd of repeterend is weg).
- **De noemer wortelvrij maken** (één term) is een wenk in alle vijf leerplannen, dus ook in pakket 1. Testvraag 6 van hoofdstuk 3 is nu overal dezelfde (de vroegere van pakket 1, wortels vergelijken, is weg; dat blijft geoefend in opdrachten).
- **De toegevoegde uitdrukking** blijft alleen in pakket 5: alleen dat leerplan beperkt het wortelvrij maken niet tot één term.
- **Derdemachtswortels** zijn een extra bij LPD 7, alleen in pakket 5. Ze staan daar als sectie 3.4, met de kubus als instap; het rekenen met wortelvormen blijft bij vierkantswortels. De andere leerplannen noemen ze niet.
- **Het bewijs dat $\sqrt2$ irrationaal is**: LPD B1 van pakket 5 noemt het uitdrukkelijk als voorbeeld van een bewijs uit het ongerijmde. In pakket 1-4 hoort het bij LPD 4 (een redenering beargumenteren, tussenstappen van een bewijs verantwoorden); het reconstrueren in een gewijzigde situatie (opdracht `h1-o21`, $\sqrt3$) is daar een extra. Het bewijs staat in alle pakketten, ook omdat de ontwerpregels het als voorbeeld van een kort, verklarend bewijs noemen; de uitleg met priemfactoren in pakket 1-4 is vervangen door het bewijs.
- **Schatten en benaderen**: de wenk bij LPD 7 (alle pakketten) vraagt de grootteorde van een vierkantswortel schatten zonder ICT en een rationale benadering met ICT. Er is een onderdeel "Een vierkantswortel schatten" bij gekomen (voorbeeld, werkwijze, korte oefening).
- **De wetenschappelijke notatie** is een wenk bij LPD 7 in alle pakketten. Een ingenieursnotatie vraagt geen enkel leerplan; ze staat er niet in.
- **Pythagoras**: de wenk bij LPD 5 noemt de oppervlakte van het ingeschreven vierkant als tweede manier om $\sqrt2$ te construeren. Het boek gebruikt die, zodat Pythagoras niet nodig is.
- **Intervallen** staan niet in de doelen van dit onderwerp; ze blijven in Eerstegraadsvergelijkingen.

## Wat open blijft

- **Niet in het leerplan, bewust opgenomen** (didactische keuzes): de absolute waarde (afstand op de getallenas; voorkennis uit de 1ste graad), de eigenschap "begrensd als de noemer alleen de priemfactoren 2 en 5 heeft", $\sqrt{a^2} = \lvert a\rvert$ in pakket 4-5, de zwaardere drill in pakket 2-5, letters in de exponent in pakket 5, en merkwaardige producten met wortels in pakket 2-5. Het leerplan beslist die niet: LPD 5-7 zijn in de vijf pakketten dezelfde, dus de verschillen tussen pakket 1 en de andere zijn hier geen leerplaneis.
- **Het bewijs van $\sqrt2$ in pakket 1-4** kan ook weg (terug naar de uitleg met priemfactoren) als een school het te zwaar vindt: het leerplan vraagt het daar niet uitdrukkelijk.
- **Grootteorde.** Gedefinieerd als de macht van 10 in de wetenschappelijke notatie ($9,99 \cdot 10^2$ heeft grootteorde $10^2$). Het leerplan gebruikt het woord voor schatten, zonder definitie. Sommige bronnen ronden af naar de dichtstbijzijnde macht van 10. Kies de afspraak van de school.
- **Volgorde met Logica.** Het bewijs uit het ongerijmde legt zichzelf uit, zodat het ook vóór het hoofdstuk Bewijzen (pakket 5) kan.
- **Getallen in contexten** zijn afgeronde waarden: een rode bloedcel van $7,5\ \mu$m en $2,5 \cdot 10^{13}$ bloedcellen, de maan op $384\,400$ km, de massa's van aarde en maan, de lichtsnelheid, de groei van een haar.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd en elke pagina van de handboeken bekeken (steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies).

- **Hoofdstuk 1.** Het probleem (de diagonaal van het eenheidsvierkant) werd in 1.2.1 al half opgelost; die subsectie vertrekt nu van een eigen voorbeeld, *een vierkant met oppervlakte 2*, en pas *Terug naar het probleem* legt de link met de diagonaal. Voorbeeld 8 zei "het vijfde cijfer na de komma verschilt" bij $\sqrt2$ en $1,\overline{41}$: het is het vierde. "Maar de deling stopt niet" (bij $\sqrt2$ is er geen deling) werd "de cijfers stoppen niet". Het eind van 1.1.3 is herschikt (samenvatting en $0,\overline{9} = 1$ vóór de korte oefeningen) en een paar zinnen zijn ingekort, zodat er geen bijna lege pagina's meer zijn (het hoofdstuk is twee pagina's korter). Absolute waarde in voorbeeld 11 met `\abs`, geen formule meer die over twee regels breekt. De noot voor de leerkracht begint met `\doelen{...}` (LPD 4, 5, 6 of 5, 6, B1), ook met de GO!-nummers gecontroleerd.
- **Hoofdstuk 2.** De uitleg bij $(-2a^3)^4$ sprak van drie factoren ($-1$, $2$, $a^3$) terwijl de berekening twee gebruikt; nu $-2$ en $a^3$. De werkwijze voor de wetenschappelijke notatie zei "positief als het getal groter is dan 10" (dan klopt 10 zelf niet, en wat met getallen tussen 1 en 10 of negatieve getallen?): nu naar de richting waarin de komma schuift. Sectie 2.2 begint met een vraag.
- **Hoofdstuk 3.** Pakket 5: na het voorbeeld met de toegevoegde staan nu een werkwijze en een korte oefening (`h3-toegevoegd`), zoals bij elk ander onderdeel. De afleiding van de productregel staat op een eigen regel (ze brak over twee regels). In de grafiek van $x^2 = a$ overlapten de labels $-3$ en $-\sqrt5$: alleen $\pm1$ en $\pm\sqrt5$ blijven.
- **Nagerekend:** 502 controles met SymPy en Python (scratchpad, niet in de repo): 265 deelvragen automatisch uit de LaTeX van opgave en antwoord (machten, wortels, breuken, repeterende decimalen), de rest met een eigen berekening per oefening (decimale vormen en perioden, begrensd of repeterend, ordenen, afronden op beduidende cijfers, grootteordes, contexten, vergelijkingen), en de getallen in de voorbeelden, de tabellen en de figuren (ook de plaats van de lengtes op de as met grootteordes). Eén fout gevonden (voorbeeld 8 hierboven); alle antwoorden in de oefeningenbank klopten.
- Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt.

## Dubbele finaliteit (pakket 6-7)

Status: eerste versie (8 dec 2026), nog na te lezen door een leerkracht. Leerplan: LPD 5, 6 en 7 in pakket 6 (II-Wis-da, januari 2024) en pakket 7 (II-WisS-da, oktober 2024), met dezelfde nummers als in de doorstroom. Pakket 1-5 veranderden daarbij niet: na het werk geven ze dezelfde `gen/`-bestanden als ervoor. Pakket 6 en 7 hebben dezelfde leerstof; ze verschillen alleen in de eigen opdrachten en de praktijkopdracht.

| Hoofdstuk | Wat D/A van pakket 1 overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Van rationale naar reële getallen | een breuk als decimaal getal (begrensd, repeterend), $\sqrt2$ met de tabel, de reële getallen, $\sqrt2$ met de passer, ordenen, de absolute waarde | eigen probleem (de schoor in een vierkant kader); het omgekeerde (begrensd of repeterend is rationaal) zonder techniek; *Breuken in de praktijk* (recept omrekenen, pas op het einde afronden); geen bewijs maar breuken die dicht bij $\sqrt2$ komen ($\tfrac75$ tot $\tfrac{99}{70}$); *Tussen twee grenzen* (tolerantie); de afwijking als absolute waarde (koelcel) | 2, 8, 20, 6 |
| 2. Machten met gehele exponenten | natuurlijke, nul en negatieve exponenten, de regels voor product, quotiënt, macht van een macht en macht van een product, wetenschappelijke notatie, grootteorde, beduidende cijfers | eigen probleem (de foto's van een camera); groei door verdubbelen (bacteriën); *Machten van 10 en voorvoegsels* (giga tot nano); de voorbeelden van de rekenregels met machten van 10 en eenheden (zelfde labels); de rekenmachine en het rekenblad (E-notatie); *Afronden in de praktijk* (naar boven of naar beneden); geen macht van een quotiënt en geen lange uitdrukkingen met letters | 2, 12, 23 (pakket 7: 24), 8 |
| 3. Vierkantswortels | de vierkantswortel, schatten, $x^2 = a$, de regels voor een product en een quotiënt, geen regel voor een som | eigen probleem (A4, A3 en 141 % op de kopieermachine); bij $x^2 = a$ alleen de positieve oplossing in een context; in plaats van sectie 3 (vereenvoudigen, optellen, vermenigvuldigen, de noemer wortelvrij) een eigen sectie 3 *Vierkantswortels in de praktijk*: formules met een wortel (straal uit oppervlakte, diagonaal $\sqrt{l^2 + b^2}$, met de rekenmachine en `=WORTEL()`) en vergroten en verkleinen (oppervlakte maal $k$, lengtes maal $\sqrt k$); de Praktijkopdracht | 2, 8, 13 + praktijkopdracht, 6 |

Elk hoofdstuk heeft een eigen D/A-probleem met één keer *Terug naar het probleem*, een Start, korte oefeningen, Opdrachten (een deel voor 6 en 7 samen en een deel per pakket), Test jezelf met een herhaalschema met alleen D/A-labels en, in de zelfstudieversie, een eigen samenvatting. Geen Koppel. De leerkrachtenversie heeft per hoofdstuk de doelen (`\doelen`) en een noot over de link met de praktijkvakken en differentiatie. Handboek 45 pagina's, leerkrachtenversie 49, zelfstudie 51 (pakket 6 en 7).

### Keuzes

- **Zelfde hoofdstukken, eigen D/A-delen.** D/A neemt over wat zonder bewijs al in pakket 1 staat. Wat D/A niet krijgt, staat in `\begin{alleenvoor}{1,2,3,4,5}` (of inline `\alleenvoor{1,2,3,4,5}{...}`), wat alleen D/A krijgt in `\alleenvoor{6,7}`. In de YAML hebben de oefeningen die D/A niet krijgt `pakketten: [1, 2, 3, 4, 5]`; die in een blok voor 1-5 staan, hoefden niet te veranderen. Varianten met hetzelfde `id` staan als aparte items met `pakketten: [6, 7]`: `h1-start-1`, `h1-verken`, `h2-product`, `h2-quotient`, `h2-machtmacht`, `h2-t2`, `h3-t2`, `h3-t7`. Ook de voorbeelden van de rekenregels in H2 hebben in D/A hetzelfde label (`vb:h2-product` enz.), zodat verwijzingen blijven werken.
- **Geen bewijs, wel aanschouwelijk.** Dat $\sqrt2$ geen breuk is, toont een tabel met breuken waarvan het kwadraat telkens 1 verschilt van wat nodig is; het bewijs van de Grieken wordt genoemd, niet gegeven. Pythagoras is in D/A nog niet gezien (Driehoeksmeting valt in het 4de jaar): de schoor volgt uit een oppervlakte, en $d = \sqrt{l^2 + b^2}$ wordt in H3 als formule gegeven.
- **Wat het D/A-leerplan niet vraagt, valt weg:** repeterend naar breuk, het kenmerk met priemfactoren, de dichtheid (een getal ertussen), de bewijzen, en in H3 het vereenvoudigen, het optellen van gelijksoortige wortels en de noemer wortelvrij maken. Het D/A-leerplan noemt bij LPD 7 de rekenregels en eigenschappen zonder de wenken over vereenvoudigen en de noemer.
- **Wat het D/A-leerplan anders of extra vraagt:** meer contexten uit de richting, afronden en schatten met de rekenmachine, de wetenschappelijke notatie als toepassing; LPD 6 ook zonder context (de kale opgaven blijven).
- **Contexten:** gedeeld voor 6 en 7 (recepten, verf, tegels, bussen, de kopieermachine, bacteriën), en eigen opdrachten per pakket. Pakket 6: temperaturen in een grootkeuken, *3 voor 2*, hoogtes op een rondreis, korting op korting, foto's afdrukken, gist en schimmel, prijzen die stijgen, een perceel omheinen, de lichaamsoppervlakte, een tafelkleed, een grotere taartvorm. Pakket 7: een tolerantie op een werktekening, duim en millimeter, de schaal van een bouwplan, de tolerantie van een weerstand, de wet van Ohm, toleranties in micrometer, printers en 3D-printers, de uitzetting van staal, een kader haaks zetten, de effectieve spanning, een remspoor, de diameter van een draad.
- **Praktijkopdracht:** één per pakket, `h3-praktijk` als laatste `\opdrachtsectie` van hoofdstuk 3 (twee items met hetzelfde `id`, `pakketten: [6]` en `[7]`), op een eigen pagina. Pakket 6: een receptie voor 150 gasten. Pakket 7: een stalen poort. Ze gebruiken de leerstof van de drie hoofdstukken.
- **Pakket 1-5 ongewijzigd:** lege regels en commentaar staan binnen de `alleenvoor`-blokken, zodat `gen/` van pakket 1-5 byte voor byte gelijk blijft. De titel van H3 kreeg `\alleenvoor{1,2,3,4,6,7}`, anders was hij leeg in D/A.

### Na te kijken

- **Tekst en niveau:** eerste versie, door een leerkracht D/A na te lezen, vooral of sectie 1.1 (decimale vormen met de resten) en de rekenregels in sectie 2.2 niet te zwaar zijn, en of D/A de leerstof van pakket 1 die bleef (de dichtheid valt weg, de getallenverzamelingen niet) echt nodig heeft.
- **Kernvaardigheden 3de jaar** drilt in pakket 6-7 nog repeterend naar breuk, vereenvoudigen, optellen van wortels en de noemer wortelvrij: dat ziet D/A in dit handboek niet meer. Af te stemmen in die bron.
- **Studiewijzers en lestijden:** de D/A-hoofdstukken hebben nog geen lestijden in `Studiewijzers/lestijden.yaml`.
- **Gegevens uit de praktijk, door een vakleerkracht na te kijken:** de massa van een gistcel ($6 \cdot 10^{-11}$ g), de norm van $10^5$ bacteriën per gram en de verdubbeltijd van 20 minuten, de formules voor de lichaamsoppervlakte en het remspoor, de uitzettingscoëfficiënt van staal, de toleranties (scharnierpennen, diagonalen van een kader).
- **ICT-instructies:** de toetsen (`EE`, `(-)`) en `=WORTEL()` verschillen per rekenmachine en rekenblad; niet getest.
- **Niet gedaan:** feedback van axiomath.be is niet opgehaald; de afdruk en het gebruik in de klas zijn niet getest. Geen oefenbundel.

### Controle

Elk nieuw getal in de tekst, de opgaven, antwoorden en uitwerkingen is nagerekend met een eigen Python-script (88 controles: recepten, de breuken bij $\sqrt2$, toleranties en afwijkingen, machten en voorvoegsels, de camera, de formules met een wortel, de A-formaten en de twee praktijkopdrachten). Pakket 1-7 zijn gebouwd (handboek, oplossingen, leerkracht, zelfstudie, voor 6 en 7 ook de leerkrachtenversie met de doelen van GO!) zonder fouten of ongedefinieerde verwijzingen; enige Overfull: 0,6 pt op de pagina *Zo werk je met dit boek* (gedeeld, ook in pakket 1). `gen/`, de oplossingen en de inhoudstafel van pakket 1-5 zijn na het werk vergeleken met een kopie van ervoor: geen verschil. De pagina's zijn bekeken als PNG: alle pagina's van de handboeken van pakket 6 en 7, de noten in de leerkrachtenversie en de uitgewerkte oplossingen.

## Na te kijken

- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Hoofdstuk 1, sectie 1.2.1:** vertrekt nu van een vierkant met oppervlakte 2 in plaats van de diagonaal (ontwerpregel *Verkap het probleem tussendoor niet*). Kijk of dat in de klas goed loopt; de figuur is dezelfde.
- **Pagina's met witruimte die blijft:** het einde van een sectie (de volgende begint op een nieuwe pagina, bv. sectie 3.1 in pakket 1-3) en het einde van de leerstof vóór de Opdrachten. In pakket 5 staat het schema *Fout? Herhaal* van hoofdstuk 3 alleen op de laatste pagina, net na de test.
- De punten onder *Wat open blijft* hierboven blijven open.

## Controle

De uitkomsten zijn twee keer nagerekend: bij de eerste versie, en op 1 december 2026 opnieuw (zie *Tweede versie*). Bewijzen en uitlegvragen zijn niet nagerekend, alleen nagelezen. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
