# Driehoeksmeting: bron

Bron van het handboek Meetkunde/Driehoeksmeting van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (1 december 2026): getoetst aan de leerplannen van 2024 (24 november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. De stelling van Pythagoras | `hoofdstukken/01-pythagoras.tex` | 1-7 |
| 2. Sinus, cosinus en tangens | `hoofdstukken/02-goniometrische-getallen.tex` | 1-7 |

Hoofdstuk 1 gaat over de stelling van Pythagoras: vierkanten op de zijden (op een rooster nageteld), de stelling met het bewijs met oppervlaktes (twee schikkingen van vier driehoeken in een vierkant met zijde $a + b$), de schuine zijde en een rechthoekszijde berekenen, de omgekeerde stelling, Pythagoras in vlakke figuren (diagonaal van een rechthoek en een vierkant, hoogte van een gelijkbenige en een gelijkzijdige driehoek, afstand tussen twee punten in een assenstelsel, eerst met een rechthoekige driehoek en daarna met de formule, met bewijs) en in de ruimte (ruimtediagonaal van een balk en een kubus, de hoogte van een zijvlak en van de piramide zelf, kegel). Probleem: past een koker van 90 cm in een doos van 70 bij 50 bij 30 cm, plat op de bodem of schuin door de doos?

Hoofdstuk 2 gaat over de goniometrische getallen van een scherpe hoek in een rechthoekige driehoek: waarom een verhouding van zijden alleen van de hoek afhangt (gelijkvormigheid, kenmerk HH, kort herhaald), overstaande en aanliggende rechthoekszijde, tangens, sinus en cosinus (elk een eigen kader), SOS-CAS-TOA, een zijde en een hoek berekenen (met de uitleg dat één goniometrisch getal een scherpe hoek bepaalt), graden, minuten en seconden, een rechthoekige driehoek oplossen, de grondformule en de tangens als quotiënt (met bewijs), hoogtehoek en dieptehoek, en het hellingspercentage. Probleem: hoe hoog ligt de top van een berg die een schilder onder $9^\circ$ ziet, 5,6 km verder? (een knipoog naar de voorkant, Cézanne en de Mont Sainte-Victoire). De driehoek 3-4-5 met $\tan\alpha = \tfrac34$ van het motief komt in de voorbeelden terug.

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`, vertrokken van die van Gelijkvormigheid: `\lengte`, `\abs`, `\Abs`, `\drieh`, `\hoek` en `\gv` voor de notatie; `\ruitjes`, `\stip`, `\punt`, `\hoekboog`, `\rechtehoek` en `\balk` (stijl `schuin`) uit Gelijkvormigheid; nieuw zijn `\rechtehoekxy` (rechte hoek met coördinaten in plaats van benoemde punten), `\draadbalk` (doorzichtige balk met gestippelde verborgen ribben) en `\hoeklabel` (hoekboogje met een label zoals $\alpha$ of $35^\circ$). Verder `\naast`, `\figuren`, `metgrafiek`, `stappenbreed` en `stappenvrij`. De TikZ-bibliotheken `angles` en `quotes` worden in `notatie.tex` geladen.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 171 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst (`pythagoras`, `schuine zijde`, `rechthoekszijde`, `omgekeerde stelling`, `exact`, `wortels`, `diagonaal`, `hoogte`, `oppervlakte`, `afstand`, `ruit`, `ruimte`, `cirkel`, `hoeken in een driehoek`, `goniometrische getallen`, `rekentoestel`, `zijde berekenen`, `hoek berekenen`, `driehoek oplossen`, `graden minuten seconden`, `grondformule`, `complementaire hoeken`, `bijzondere hoeken`, `hoogtehoek`, `dieptehoek`, `hellingspercentage`, `gelijkvormigheid`, `rekenblad`, `praktijkopdracht`), met `context`, `bewijs`, `fout zoeken`, `waar of niet waar`, `denkopgave` en `voorkennis`; 157 hebben `sectie`. 400 van de 491 deelvragen met een antwoord hebben `nakijken`: 178 voorgesteld door een script uit het antwoord van het boek en nagelezen (130 ongewijzigd; 38 verbeterd, vooral de tolerantie van een hoek: `tol: 0.01` bij een hoek op 0,01°, `tol: 1` bij een hoek op 1°, geen `tol` bij een exacte hoek, en één lengte die als hoek gelezen was; 10 geschrapt: kwadraten en wortels uit de opwarmer, waar de opgave zelf als antwoord aanvaard zou worden, en een hoek in graden, minuten en seconden die het script als één getal las), 232 nieuw met de hand (lengtes, hoeken en bedragen in een zin, met `eenheid` en de afronding van het boek als `tol`, twee of drie uitkomsten als `getallen` in de volgorde van de vraag, ja of nee als `waar`), alle herrekend in Python. Zonder `nakijken` blijven *los de driehoek op* (de volgorde ligt niet vast), metingen op een figuur, *scherp, recht of stomp*, formules en antwoorden met tekst. Het boek verandert er niet door.

## Leerplan

KOV, 2de graad D-finaliteit: II-Wis-d (pakket 1, versie oktober 2024), II-Wis'-d (pakket 2, oktober 2024), II-WisS'-d (pakket 3, juni 2024), II-WisS-d (pakket 4, oktober 2024) en II-WisS''-d (pakket 5, oktober 2024), met voor pakket 5 ook het servicedocument voor 5 uur wiskunde. Rubriek 4.3.2 "De stelling van Pythagoras en driehoeksmeting in rechthoekige driehoeken" heeft in alle vijf dezelfde nummers en bijna woordelijk dezelfde wenken. De verschillen: de omgekeerde stelling is een extra in pakket 1-3 en een wenk in pakket 4-5 (in het servicedocument voor 5 uur verplicht); pakket 4 heeft een extra (de vergelijking van een cirkel met de afstandsformule), die in pakket 5 bij B3 staat; pakket 5 heeft B1 (bewijzen), met de stelling van Pythagoras, de afstandsformule en de grondformule als voorbeelden (in het servicedocument verplicht).

| Hoofdstuk | 1 Basis | 2 B+ | 3 B+S' | 4 B+S | 5 B+S'' |
|---|---|---|---|---|---|
| 1. De stelling van Pythagoras | LPD 10 | LPD 10 | LPD 10 | LPD 10 | LPD 10 (bewijzen: B1) |
| 2. Sinus, cosinus en tangens | LPD 11 | LPD 11 | LPD 11 | LPD 11 | LPD 11 (bewijzen: B1) |

Overal ook LPD 1-4 (fenomenen beschrijven, vraagstukken, ICT, redeneren). Complementaire hoeken en de exacte waarden voor $30^\circ$, $45^\circ$ en $60^\circ$ (pakket 4-5) vraagt LPD 11 niet: ze bereiden Goniometrie voor (LPD 15-16 in pakket 4-5, die ze als voorkennis gebruikt).

## Verschillen per pakket

De pakketten van de doorstroom (1-5) hebben dezelfde twee hoofdstukken. De verschillen zijn bescheiden en staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Bewijs van Pythagoras met oppervlaktes | x | x | x | x | x |
| Tweede bewijs van Pythagoras, met gelijkvormige driehoeken (hoogtelijn op de schuine zijde) | | | | | x |
| Bewijs van de omgekeerde stelling (met ZZZ) | | | | | x |
| Algemene formule $h = \tfrac{\sqrt3}{2}\,z$ voor de hoogte van een gelijkzijdige driehoek (één zin onder het voorbeeld) | | | | x | x |
| Opdracht met Pythagoras en wortels, exact zonder rekenmachine | | x | x | x | x |
| Opdracht drietallen van Pythagoras: nagaan (1-4) of bewijzen (5), hetzelfde id | x | x | x | x | x |
| Afstand tussen twee punten met de formule (kader met bewijs, voorbeeld met negatieve coördinaten, werkwijze) | x | x | x | x | x |
| Hoogte van een piramide uit de opstaande ribben (voorbeeld, korte oefening) | x | x | x | x | x |
| Opdracht: bewijzen met Pythagoras (ruit, hoogte op de schuine zijde) | | | | | x |
| Opdracht: de vergelijking van een cirkel met de afstandsformule (`h1-o27`) | | | | x | x |
| Bewijs van de grondformule en van $\tan\alpha = \tfrac{\sin\alpha}{\cos\alpha}$ | x | x | x | x | x |
| Graden, minuten en seconden (subsectie, twee voorbeelden, korte oefening `h2-dms`) | x | x | x | x | x |
| Complementaire hoeken (subsectie, voorbeeld, korte oefening, opdracht) | | | | x | x |
| Exacte waarden voor $30^\circ$, $45^\circ$ en $60^\circ$ (subsectie, voorbeeld, korte oefening, opdracht) | | | | x | x |
| Opdracht: identiteiten bewijzen met de grondformule | | | | | x |

Complementaire hoeken en de bijzondere hoeken staan in pakket 4 en 5 als voorbereiding op het handboek Goniometrie, dat alleen die pakketten hebben.

## Aantallen

| | Korte oefeningen (deelvragen) | Opdrachten (deelvragen) | Test (deelvragen) |
|---|---|---|---|
| Hoofdstuk 1, pakket 1 | 9 (27) | 24 (75) | 7 (8) |
| Hoofdstuk 1, pakket 2-3 | 9 (27) | 25 (80) | 7 (8) |
| Hoofdstuk 1, pakket 4 | 9 (27) | 26 (84) | 7 (8) |
| Hoofdstuk 1, pakket 5 | 9 (27) | 27 (86) | 7 (8) |
| Hoofdstuk 2, pakket 1-3 | 11 (30) | 23 (66) | 7 (8) |
| Hoofdstuk 2, pakket 4 | 13 (36) | 25 (73) | 7 (8) |
| Hoofdstuk 2, pakket 5 | 13 (36) | 26 (76) | 7 (8) |

Daarbij per hoofdstuk een Opwarmer en een Verken, en in de zelfstudieversie Nu jij.

## Toetsing aan het leerplan (24 november 2026)

Wat het leerplan besliste en wat er veranderde:

- **LPD per hoofdstuk.** Hoofdstuk 1 is LPD 10, hoofdstuk 2 is LPD 11, in alle vijf de leerplannen. De leerkrachtenversie zegt dat nu per hoofdstuk, met de wenken die het hoofdstuk volgt; de zin "is na te kijken" is weg.
- **Afstand tussen twee punten.** Een wenk bij LPD 10 in alle pakketten vraagt de analytische uitdrukking. Er staat nu een kader met de formule en een kort bewijs (met $\abs{x_B - x_A}$), een tweede voorbeeld met negatieve coördinaten en een werkwijze, in alle pakketten. Testvraag `h1-t5` verwijst nu naar dat voorbeeld. Voor pakket 5 noemt het servicedocument het bewijs van de afstandsformule bij B1.
- **Hoogte van een piramide.** De wenk bij LPD 10 vraagt de ruimtediagonaal van een balk of de hoogte van een piramide, waarbij leerlingen tweemaal een geschikt vlak kiezen. De ruimtediagonaal stond erin, de hoogte van een piramide niet (alleen de hoogte van een zijvlak uit de hoogte van de piramide). Nieuw: voorbeeld `vb:h1-piramide2` (grondvlak 8 bij 8, ribben 9, hoogte 7) en een deelvraag in `h1-ruimte`.
- **Irrationale lengtes construeren** ($\sqrt2$, $\sqrt5$, wenk bij LPD 10): de wortelspiraal stond erin; `h1-o13` vraagt nu ook om $\sqrt5$ en $\sqrt{10}$ rechtstreeks te tekenen.
- **De stelling in woorden** (wenk bij LPD 10: een formulering in woorden heeft de voorkeur). De tekst na het kader zegt nu uitdrukkelijk dat leerlingen de stelling in woorden onthouden, omdat $a^2 + b^2 = c^2$ alleen klopt als $c$ de schuine zijde is.
- **Omgekeerde stelling.** Extra in pakket 1-3, wenk in pakket 4-5, verplicht in het servicedocument voor 5 uur. Ze blijft in alle pakketten (kort, en ze verklaart het touw met dertien knopen); de leerkrachtenversie zegt in pakket 1-3 dat het een extra is. Het bewijs (met ZZZ) blijft in pakket 5.
- **Vergelijking van een cirkel.** Een extra bij LPD 10 in pakket 4 (bij B3 in pakket 5). Analytische meetkunde laat de cirkelvergelijking weg; hier staat ze nu als opdracht van niveau 3, `h1-o27`, in pakket 4-5.
- **Eén getal bepaalt de hoek** (wenk bij LPD 11): nieuwe alinea bij "Een hoek berekenen" (hoe groter de scherpe hoek, hoe groter sinus en tangens, hoe kleiner de cosinus). Cyclometrische functies zijn niet nodig: $\sin^{-1}$ blijft een toets van de rekenmachine, zoals het al stond.
- **Hoeken in decimale graden.** Het leerplan laat beide schrijfwijzen toe en noemt het voordeel van graden, minuten en seconden. Nieuwe subsectie "Graden, minuten en seconden" (kader, twee voorbeelden, korte oefening `h2-dms`) in alle pakketten. De rest van het boek blijft in decimale graden, afgerond op $0{,}01^\circ$; de tekst en de leerkrachtenversie zeggen dat je anders op een seconde afrondt.
- **Complementaire hoeken en exacte waarden voor $30^\circ$, $45^\circ$ en $60^\circ$.** LPD 11 vraagt ze in geen enkel pakket. Ze blijven in pakket 4-5, omdat Goniometrie (alleen pakket 4-5) ze als voorkennis gebruikt; het servicedocument voor 5 uur noemt de complementaire hoeken bij LPD 16. De leerkrachtenversie zegt dat. In pakket 1-3 staan ze niet, zoals voordien; de 3de graad (Goniometrische functies) leidt de exacte waarden zelf af.
- **Bewijzen.** Het bewijs van Pythagoras met oppervlaktes, de diagonaal van een balk, de afstandsformule, de grondformule en $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$ staan in alle pakketten (kort en verklarend, zoals de ontwerpregels voor de 2de graad vragen). Het tweede bewijs van Pythagoras, het bewijs van de omgekeerde stelling en de bewijsopdrachten blijven in pakket 5 (B1).
- **Pakket 1** heeft de omgekeerde stelling (extra, zie hoger) en Pythagoras in de ruimte (piramide en kegel) wel nodig: de ruimtelijke toepassing staat in LPD 10 zelf, met de piramide in de wenk.

Wat open blijft (het leerplan beslist het niet):

- **Nalezen door een leerkracht:** de tekst en de opgaven, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij de tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Oefenbundel:** nalezen door een leerkracht, vooral de contexten van pakket 6 en 7, de denkopgaven en de afronding van hoeken (zie *Oefenbundel*).
- **Nummers.** De ids van de oefeningen zijn niet veranderd, maar de Opdrachten van niveau 1 en 2 staan in een andere volgorde (zie *Tweede versie*): in hoofdstuk 1 is de volgorde `h1-o1`, `h1-o2`, `h1-o5`, `h1-o3`, `h1-o6`, `h1-o4`, `h1-o7`, `h1-o9`, `h1-o15`, `h1-o8`, `h1-o10`, `h1-o16`, `h1-o12`, `h1-o14`, `h1-o17`, `h1-o18`, `h1-o11`, `h1-o13`, `h1-o20`, `h1-o19`, `h1-o21`, `h1-o22`, daarna niveau 3 zoals voordien; in hoofdstuk 2 `h2-o2`, `h2-o1`, `h2-o3`, `h2-o4`, `h2-o6`, `h2-o5`, `h2-o7`, `h2-o8`, `h2-o10`, `h2-o9`, `h2-o11`, `h2-o12`, `h2-o20`, `h2-o13`, `h2-o14`, `h2-o15`, `h2-o21`, `h2-o16` tot `h2-o19`, daarna niveau 3. De nummers in het boek zijn dus anders dan in de eerste versie.
- **Pagina's met witruimte die blijft:** het einde van een sectie of van de leerstof, omdat de volgende sectie of de Opdrachten op een nieuwe pagina beginnen (hoofdstuk 1 na sectie 2 en na sectie 3, hoofdstuk 2 na sectie 1 en na sectie 4). In de leerkrachtenversie van pakket 5 staat door de langere noten in hoofdstuk 2 de korte oefening `h2-sincos` alleen op een pagina; in de zelfstudieversie van pakket 5 staat door de extra *Nu jij* de korte oefening `h1-omg` alleen op een pagina, en in alle zelfstudieversies staat *Maak je eigen samenvatting* op een eigen pagina. Die versies volgen de opmaak van het handboek; ze zijn niet apart geschikt.
- **Bewust opgenomen, buiten de wenken:** het criterium scherp/stomp met $c^2$ en $a^2 + b^2$ (uitleg en een opdracht van niveau 3), het hellingspercentage (past bij LPD 11 als meetkundig probleem, en bij de tangens en de rico in Goniometrie, LPD 15), de kegel, en de opdracht over de horizon (met de raaklijn loodrecht op de straal, gegeven in de opgave). Laat staan als de tijd het toelaat.
- **Metrische betrekkingen.** Het servicedocument voor 5 uur maakt de metrische betrekkingen in een rechthoekige driehoek verplicht, bij de gelijkvormigheid (LPD 9). Het tweede bewijs van Pythagoras (pakket 5) gebruikt $b^2 = pc$ en $a^2 = qc$; de andere betrekkingen (zoals $h^2 = pq$) horen in Gelijkvormigheid.
- **Afstandsformule in pakket 4-5:** opgelost: Vectoren leidt ze niet meer opnieuw af, maar noemt ze de norm van $\vect{AB}$ en verwijst hierheen.
- **Notatie.** $\tan$ (niet $\mathrm{tg}$), $\sin^{-1}$, $\cos^{-1}$ en $\tan^{-1}$ voor de toetsen van de rekenmachine, $\sin^2\alpha$ voor $(\sin\alpha)^2$, hoeken als $\hoek{A}$, lengte als $|AB|$, minuten en seconden als $36^\circ 52' 12''$. De namen *hoogtehoek* en *dieptehoek*, *overstaande* en *aanliggende rechthoekszijde*. Kijk of dat de afspraken van de school zijn.
- **Volgorde.** Hoofdstuk 1 veronderstelt vierkantswortels (Reële getallen); het bewijs met oppervlaktes heeft geen andere voorkennis nodig dan de oppervlakte van een driehoek. Hoofdstuk 2 herhaalt kort het kenmerk HH uit Gelijkvormigheid (in het leerplan rubriek 4.3.1, vóór deze rubriek), zodat het ook werkt als die cursus later komt. Het tweede bewijs van Pythagoras (pakket 5) gebruikt ook HH. In de afstandsformule staat de absolute waarde (1ste graad).
- **Feiten in de tekst.** Pythagoras in de 6de eeuw voor Christus; kleitabletten uit Babylonië van bijna 4000 jaar oud met drietallen van Pythagoras; Cézanne schilderde de Mont Sainte-Victoire tientallen keren. De getallen in het probleem van hoofdstuk 2 (hoek $9^\circ$, 5,6 km) zijn verzonnen, niet de echte berg.
- **Getallen in contexten** zijn afgeronde of verzonnen waarden: het voetbalveld van 105 m bij 68 m, het A4-formaat (21 cm bij 29,7 cm), de straal van de aarde (6371 km), de trap met treden van 18 cm bij 26 cm, een rolstoelhelling van hoogstens 5 %.
- **Prenten.** Er staan geen prenten bij de opdrachten.
- **Opmaak.** In pakket 4 en 5 staan de laatste testvraag van hoofdstuk 1 en het schema Fout? Herhaal samen op een pagina (`\needspace`), omdat de opdrachten en de test de pagina ervoor vullen. Ook aan het einde van hoofdstuk 2 staan in pakket 4 en 5 de laatste testvraag en het schema samen op de laatste pagina.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`. Alle vijf pakketten gebouwd; elke pagina van de handboeken van pakket 1, 4 en 5 bekeken (pakket 2 en 3 verschillen van 1 alleen door `h1-o19`), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies.

- **Hoofdstuk 1.** Sectie 2 begint met een vraag. De inleiding op de ruimtediagonaal vroeg naar "de langste stok die in een balk past": dat verkapte het probleem (de koker in de doos) vóór *Terug naar het probleem*; nu vraagt ze hoe ver twee overstaande hoekpunten van een balk uit elkaar liggen. Bij de deuropening stond "ongeveer 3~cm speling" (het is 3,5~cm). In de figuur bij `h1-o2` was de hoek in $Q$ als rechte hoek getekend, maar was hij $97^\circ$: $S$ ligt nu zo dat $|QS|^2 = |PS| \cdot |SR|$. De voorbeelden bij de omgekeerde stelling zijn compacter, zodat in pakket 5 de korte oefening niet meer alleen op een bijna lege pagina staat. De Opdrachten van niveau 1 en 2 staan door elkaar: vlakke figuren, ruimtefiguren en contexten wisselen af. Kortere testvragen; in pakket 4 en 5 blijft de laatste testvraag bij het schema.
- **Hoofdstuk 2.** Sectie 2 begint met een vraag. Bij de vuurtoren stond $d \approx 366{,}5$ en "ongeveer 367~m": $\tfrac{45}{\tan 7^\circ} = 366{,}496\ldots$, dus 366~m. Nieuwe figuur bij "Is er maar één zo'n hoek?": drie hoeken met schuine zijde 1, zodat je ziet dat de overstaande zijde groeit (grafisch vóór de redenering). De werkwijze bij hoogtehoek en dieptehoek stond na *Terug naar het probleem*, aan het einde van de hellingen: nu na het voorbeeld van de vuurtoren, waar ze hoort. Voorbeeld 13 (een driehoek oplossen), de werkwijze erna en een zin over de toets DMS zijn compacter, zodat sectie 2 niet meer eindigt met een bijna lege pagina met alleen de korte oefening `h2-oplossen`. In de Opdrachten van niveau 1 en 2 staan opgaven met dezelfde vraag niet meer naast elkaar (`h2-o2`/`h2-o3`, `h2-o4`/`h2-o5`, `h2-o8`/`h2-o9`, `h2-o20`/`h2-o21`).
- **Noten voor de leerkracht.** De noten gebruikten al `\doelen{…}`; de uitleg tussen haakjes zegt nu in eigen woorden wat het hoofdstuk doet (en niet de tekst van het doel), en pakket 5 noemt B1 ook in `\doelen` (bij GO! wordt dat OP2_WI.01).
- **Nagerekend:** 494 controles met Python en SymPy (scratchpad, niet in de repo): elk antwoord en elke uitwerking in de oefeningenbank die te berekenen is, de getallen in alle voorbeelden en in de tekst (ook de rekenmachinewaarden op vier decimalen en de omzettingen naar minuten en seconden), de identiteiten en het bewijs met drietallen symbolisch, en de coördinaten van de figuren (rooster bij de vierkanten, de wortelspiraal, de hoogtelijn bij het tweede bewijs en bij `h1-o2`, de hoeken van $40^\circ$, $52^\circ$, $58^\circ$, $48^\circ$, $30^\circ$ en $45^\circ$, de vijfhoek, de raaklijn aan de aarde). Fouten: de vuurtoren (367 in plaats van 366~m), de speling bij de deur, en de rechte hoek in de figuur van `h1-o2`; de rest klopte.
- Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt. De handboeken van pakket 1 tot 3 tellen 41 pagina's (pakket 1 had er 42), dat van pakket 4 45 (zoals voordien) en dat van pakket 5 45 (had er 46).

## Dubbele finaliteit (pakket 6-7)

Status: tweede versie (23 dec 2026: nagelopen tegen de ontwerpregels, nagerekend, gebouwd met GO!, het handboek bekeken; wat veranderd is, staat in `DONE.md`), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024) en pakket 7 (II-WisS-da, oktober 2024) hebben hier dezelfde doelen (LPD 9-10) en dezelfde leerstof. Ze verschillen in de problemen, de voorbeelden, de opdrachten met een context en de praktijkopdracht. **De maten in de opgaven zijn verzonnen**, met een gewone grootte voor de sector; normen en standaardmaten staan met hun bron onder *Bronnen bij de praktijk* (nagekeken op 24 dec 2026). Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. De stelling van Pythagoras | LPD 9 | de vierkanten op een rooster, de stelling in woorden, een zijde berekenen, diagonalen, hoogtes, de afstandsformule | eigen probleem (een kast kantelen; de kepers van een dak); de toetsen op de rekenmachine; afstanden in een rekenblad; in de ruimte één geschikt vlak (ijshoorntje; tentdak); Extra: de omgekeerde stelling met de 3-4-5-regel, de diagonaal van een balk | 2, 9, 19, 7 |
| 2. Sinus, cosinus en tangens | LPD 10 | verhoudingen die alleen van de hoek afhangen, de drie definities, een zijde en een hoek berekenen, grondformule, tangens als quotiënt, hoogtehoek, dieptehoek, helling | eigen probleem (de schaduw van een luifel; rijen zonnepanelen); *Met een rekenblad*: `SIN(RADIALEN(…))` en `GRADEN(BOOGTAN(…))` | 2, 10, 18, 7 + praktijkopdracht |

Handboek 41 (6) en 41 (7) pagina's, leerkrachtenversie 47 en 47, zelfstudie 45 en 46 (24 dec 2026).

### Keuzes

- **Geen bewijzen.** Het rooster en een korte uitleg tonen waarom de stelling, de grondformule en $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$ kloppen.
- **Extra en dus niet te kennen:** de omgekeerde stelling (de 3-4-5-regel hoort wel bij de praktijk van bouw en sport) en de diagonaal van een balk, waarvoor je twee vlakken nodig hebt. Geen Test heeft ze nodig.
- **Niet opgenomen:** wortels vereenvoudigen, de gelijkzijdige driehoek met een exacte wortel, de hoogte van een piramide, graden, minuten en seconden, "een driehoek oplossen", complementaire hoeken en bijzondere hoeken als leerstof.
- **Afronden.** Elke opgave zegt hoe nauwkeurig. In een context beslist de situatie: een balk rond je naar boven af, een maximale hoogte naar beneden.
- **Aansluiting.** Gelijke verhoudingen komen kort terug, want een school mag hoofdstuk 2 van Gelijkvormigheid D/A overslaan. In hoofdstuk 1 staat geen enkele hoekberekening, in de praktijkopdracht komen beide hoofdstukken samen.
- **De ladder** komt in pakket 7 in beide hoofdstukken terug met dezelfde maten (6 m, voet op 1,50 m): eerst de hoogte, dan de hoek.
- **Varianten met hetzelfde id** (`pakketten: [6, 7]` naast `[1, 2, 3, 4, 5]`): `h1-start-1`, `h1-schuin`, `h1-rhz`, `h1-diag`, `h1-hoogte`, `h1-afst`, `h1-ruimte`, `h1-balk`, `h1-t1`, `h1-t2`, `h1-t3`, `h1-t6`; `h2-hoek`, `h2-helling`, `h2-t3`, `h2-t6`, `h2-t7`.
- **Nieuw voor D/A:** `h1-o30` tot `h1-o38`, `h2-o30` tot `h2-o37` en `h2-rekenblad` voor beide pakketten; `h1-o40` tot `h1-o49`, `h2-o40` tot `h2-o49` en de praktijkopdracht `h2-praktijk` met per pakket een eigen context.
- **Nieuwe macro's** in `notatie.tex`, alleen voor 6-7: `\rekenblad` (zoals in Stelsels en Statistiek), `\rhdriehoek` en `\hoekdriehoek` (een rechthoekige driehoek op schaal met haar maten).

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: zijn de twee Extra's nuttig, en is de grondformule kort genoeg?
- **Gegevens uit de praktijk,** door een vakleerkracht. Alle contexten van pakket 6 en 7 zijn op 24 dec 2026 nagekeken; wat een bron heeft, staat onder *Bronnen bij de praktijk*. Nog te bekijken:
  - **Geen bron gevonden:** een rugsteun van 80 cm en doek van 9,50 euro per m².
  - **Alleen in een zoekresultaat gezien:** een balk van 6,00 m, een laadvloer van 60 cm, staalkabels aan een mast onder 40° tot 60°, bakplaten van 60 op 40 cm, multiplex van 2,44 op 1,22 m, stalen buis per 6 m, een bocht van 30° in een kabelgoot.
  - **Praktijkopdracht van pakket 6:** de verordening geldt voor gebouwen, niet voor een los podium. De leuning, de rand van 5 cm en het vlakke tussenstuk boven 50 cm hoogte vallen in de opdracht weg.
  - **Pakket 7:** de bout met sleutelwijdte 17 mm (`h2-o44`) volgt de oude norm; in de nieuwe is dat 16 mm.
  - **Gedeeld met de doorstroom, dus niet veranderd:** de ladder van `h1-t7` staat onder 67°, vlakker dan de 75° in hoofdstuk 2.
- **ICT.** De rekenbladformules en de toetsen zijn niet getest in een echt rekenblad of op een toestel; de uitkomsten zijn wel nagerekend.
- **Witruimte.** Elke sectie begint op een nieuwe pagina en een voorbeeld breekt niet. In het handboek zijn p. 14, 30 en 32 (pakket 6) en p. 14, 30, 32 en 35 (pakket 7) ongeveer half leeg. In de leerkrachtenversie en de zelfstudie zijn er enkele meer; in de zelfstudie staat op p. 22 en 43 (6) en p. 22 en 44 (7) alleen de opdracht voor een eigen samenvatting.
- **Feedback:** opgehaald op 23 dec 2026, geen opmerkingen over pakket 6-7.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`. De oefenbundel kwam later (23 dec 2026, zie *Oefenbundel*).

### Bronnen bij de praktijk

Alle bronnen zijn bekeken op 24 dec 2026. *6:* of *7:* betekent: alleen in dat pakket.

| Gegeven | Waar | Bron |
|---|---|---|
| De zon op haar hoogst: 62° op 21 juni (rond 13.45 uur), 39° op 21 september, 15° op 21 december | probleem van hoofdstuk 2 | zelf berekend: 62,6°, 39,7° en 15,7° in Brussel; 62,2°, 39,4° en 15,3° in Antwerpen |
| Papierformaten A5 tot A2 | `h1-diag`, `h1-o34` | [ISO 216](https://www.cl.cam.ac.uk/~mgk25/iso-paper.html) |
| Fietsbrug: hoogstens 6,67 % bij 3 m hoogte | `bg-dabrug` | [ECF, tabel 2, met de Vlaamse regel](https://www.ecf.com/media/resources/2023/Quality_parameters_longitudinal_gradients.pdf) |
| Ophaalbrug: open tot 82° en 84° | `bg-ophaalbrug` | [Oostende](https://www.vliz.be/imisdocs/publications/ocrd/379652.pdf), [Kallo](https://www.vliz.be/imisdocs/publications/ocrd/379650.pdf) |
| Drone: hoogstens 120 m boven de grond | `b1-dadrone`; 6: `h2-o49` | [FOD Mobiliteit](https://mobilit.belgium.be/nl/luchtvaart/vliegen-met/drones-uas/categorieen/categorie-open) |
| Glijbaan: gemiddeld hoogstens 40° | `h2-t7`; 6: `b1-glijbaan` | [EN 1176-3](https://standards.iteh.ai/catalog/standards/cen/390fbb37-0e60-47f8-ae06-489dc8164d32/en-1176-3-2017), alleen in een zoekresultaat gelezen |
| Ladder: 75°, en minstens 1 m boven het platform | `h1-o31`; 6: `h2-praktijk`; 7: `vb:h1-ladder`, `vb:h2-hoek2` | [Volta](https://volta-org.be/media/iovijooe/13_volta_werken_op_hoogte.pdf) |
| Helling voor een rolstoel: hoogstens 6,25 % bij 25 tot 50 cm hoogte, 5 % daarboven | 6: `vb:h2-rekenblad`, `h2-praktijk` | [verordening toegankelijkheid, art. 19](https://codex.vlaanderen.be/PrintDocument.ashx?id=1018282) |
| Oprijplaat voor een auto: 1 op 7 (ongeveer 8°) alleen, 1 op 5 met een helper | 6: `h2-o45` | [Guldmann, blz. 16](https://media.guldmann.com/cdn/5FPHlRj/productcatalogue-stepless-ramps-nl.pdf) |
| Podiumelementen: 40 tot 90 cm hoog, per 10 cm | 6: `h2-praktijk` | [uitleendienst van Brugge](https://www.brugge.be/sites/default/files/2024-03/podiumelement-met-verstelbare-hoogte_1.pdf) |
| Betonplex: platen van 2,50 op 1,25 m | 6: `h2-praktijk` | [Hubo](https://www.hubo.be/nl/p/betonplex-250x125-cm-18mm/979502/) |
| Driehoeksverband: 96, 96 en 136 cm | 6: `vb:h1-schuin2` | [DIN 13168, bij Recanorm](https://shop.recanorm.de/DETECT-bandage-refill-DIN-13157/0686100136.sku/en/US/EUR) |
| Ziekenhuisbed: ongeveer 2,20 op 1 m | 6: `h1-o43` | [Stiegelmeyer, 218,5 op 103,5 cm](https://www.stiegelmeyer.com/fileadmin/stiegelmeyer/media/produkte/01-krankenhaus/01-krankenhausbetten/Puro/downloads/Stiegelmeyer-Puro-Ziekenhuisbed-brochure-NL.pdf) |
| Ziekenhuisgang: 2,4 m breed om bedden te vervoeren | 6: `h1-o43` | [studie van een verpleegafdeling, blz. 2](https://aivc.org/sites/default/files/airbase_6437.pdf) |
| Gastronormbak GN 1/1: 53 op 32,5 cm | 6: `h1-o42` | [EN 631-1, op Wikipedia](https://en.wikipedia.org/wiki/Gastronorm) |
| Biaisband: onder 45° geknipt | 6: `h1-o41` | [Missouri Star](https://www.missouriquiltco.com/blogs/missouri-star-blog/how-to-make-bias-tape) |
| Beeldsensoren: 36 op 24 mm en 23,5 op 15,6 mm | 6: `h1-o44`, `h2-o48` | [Wikipedia](https://en.wikipedia.org/wiki/APS-C) |
| Honkbal: 27,43 m tussen de honken, 38,79 m van de thuisplaat tot het tweede honk | 6: `h1-o40` | [WBSC, blz. 10 en 11](https://static.wbsc.org/uploads/federations/0/cms/documents/d3d36a7c-4a8a-1cca-adc1-d4edff1efc30.pdf) |
| Voetbal: lat op 2,44 m, stip op 11 m | 6: `h2-o42` | [spelregel 1](https://www.thefa.com/football-rules-governance/lawsandrules/laws/football-11-11/law-1---the-field-of-play) |
| Basketbal: ring op 3,05 m; vrijworplijn op 5,80 m en midden van de ring op 1,575 m van de eindlijn | 6: `b2-basket` | [FIBA, ring](https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-equipment-v1-0.pdf), [veld](https://www.hks-cbf.hr/sadrzaj/uploads/2023/11/Dimenzije-igralista-izvadak-iz-Sluzbenih-kosarkaskih-pravila.pdf) |
| Padelveld: 20 op 10 m | 6: `b1-padel` | [FIP, blz. 5](https://www.padelfip.com/wp-content/uploads/2025/12/FIP_Rules-of-Padel.pdf) |
| Loopband: helling tot 15 % | 6: `vb:h2-hoek2`, `vb:h2-rekenblad2` | [Body-Solid](https://bodysolid.com/content/T150_PDS.pdf) |
| Kabelbaan: 665 m hoger over 1172 m, ongeveer 35° | 6: `h2-o41` | [Salève, op Wikipedia](https://en.wikipedia.org/wiki/T%C3%A9l%C3%A9ph%C3%A9rique_du_Sal%C3%A8ve) |
| Boten blijven 200 m van het strand | 6: `h2-o46` | [De Grote Rede, 2003](https://vliz.be/imisdocs/publications/ocrd/137309.pdf) |
| Touwen aan een boom: 45° tot 60° met de grond, lager dan twee derde van de boom | 6: `h1-o45` | [Kansas State](https://bookstore.ksre.ksu.edu/pubs/MF1120.PDF), [Purdue](https://www.extension.purdue.edu/extmedia/FNR/FNR-547-W.pdf) |
| Kabel zonder buis in een muur: alleen horizontaal en verticaal | 7: `b1-kabel` | [AREI, boek 1, 5.2.9.10](https://economie.fgov.be/sites/default/files/Files/Publications/files/AREI-Bijlage-Boek-1-installaties-op-laagspanning-en-op-zeer-lage-spanning-2026.pdf) |
| Laadbrug: hoogstens 12,5 %, ongeveer 7° | 7: `b2-laadbrug` | [EN 1398, bij Novoferm](https://www.novoferm.com/product-solutions/loading-and-logistics-systems/hydraulic-dock-levellers) |
| Transportband: hoogstens 20° voor nat zand, 15° voor graan | 7: `h2-praktijk` | [Engineering ToolBox](https://www.engineeringtoolbox.com/conveyor-slopes-d_1559.html) |
| Talud: 45° in losse of weke grond, 60° in stijve grond | 7: `h2-o48` | [DIN 4124, in BauPortal 6/2018](https://www.dguv.de/medien/fb-bauwesen/sachgebiete/tiefbau/baugruben/bauportal_06_18_sicheres-arbeiten-in-baugruben.pdf) |
| Vlakke tegelpannen: vanaf 35° bij de gewone latafstand | 7: `vb:h2-rekenblad` | [Wienerberger, blz. 17](https://www.wienerberger.be/content/dam/wienerberger/belgium/marketing/documents-magazines/technical/technical-brochures/Plaatsingsvoorschriften_NL.pdf) |
| Plat dak: afschot van minstens 2 cm per meter | 7: `b2-carport` | [Bobex](https://www.bobex.be/nl-be/dakwerken/opbouw-plat-dak/) |
| Balken van 4,80 en 5,40 m | 7: probleem van hoofdstuk 1 | [Het Anker](https://www.hetanker.tv/vuren-balk-geschaafd-44x120-mm-2) |
| Trap: twee optreden en een aantrede samen 57 tot 63 cm | 7: `h1-o48` | [verordening toegankelijkheid, art. 20](https://codex.vlaanderen.be/PrintDocument.ashx?id=1018282) |
| Steiger: windverband in één vak op vijf; buizen per 50 cm | 7: `b1-steiger` | [Heijmans, 4.1](https://www.heijmans.nl/documents/94/heijmans_steigerrichtlijn_v10.pdf), [Doka](https://direct.doka.com/_ext/downloads/itemlists/at/223461.pdf) |
| Loopplank steiler dan 1 op 4: met latten | 7: `bg-loopplank` | [ARAB, art. 457 g](https://employment.belgium.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/art433bis_468_ARAB.pdf) |
| Bochten voor een afvoer: onder meer 30° en 45° | 7: `b1-afvoer` | [Wavin, blz. 4](https://mediahub.wavin.com/m/5592e2a9afcf8d02/original/Assortimentsoverzicht-SiTech.pdf) |
| M12: spoed 1,75 mm en flankdiameter 10,863 mm; fijn 1,25 en 11,188 mm | 7: `h2-o43` | [Amesweb](https://amesweb.info/Screws/metric-thread-chart.aspx) |
| Zeskantbout M10: sleutelwijdte 17 mm (DIN 933) of 16 mm (ISO 4017) | 7: `h2-o44` | [Würth, blz. 3](https://prueflabor.wuerth-industrie.com/web/media/en/pictures/wuerthindustrie/technikportal/dinokapitel/Kapitel_03_DINO_techn_Teil.pdf) |
| Sinusliniaal: rollen 100 mm uit elkaar | 7: `h2-o47` | [Hoffmann](https://hoffmann-group.com/MY/en/hmy/p/483000-100) |

### Controle van D/A

Met Python-scripts: 295 (6) en 288 (7) gelijkheden nagerekend in voorbeelden, antwoorden en uitwerkingen. Eén per pakket klopt niet, en dat is de bedoelde fout in `h1-o33`. Alle 19 en 18 ingevulde oplossingen kloppen; één melding is de afronding van 49,5 (49,497) naar 49 mm in `h2-o40`. Een eigen script rekent de goniometrie na, met de gevraagde afronding: 162 berekeningen die het zelf in de twee boeken vindt, 110 die met de hand zijn opgegeven (problemen, rekenbladen, praktijkopdrachten) en de hoeken van 31 figuren. Alles klopt. De andere figuren zijn alleen op de pagina bekeken. De logs van handboek, leerkrachtenversie (KOV en GO!) en zelfstudie hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). Alle pagina's van de hoofdstukken zijn voor beide pakketten bekeken, sommige vóór de laatste kleine correcties; van de leerkrachtenversie, de zelfstudie en de uitgewerkte oplossingen een deel. Op 24 dec 2026 zijn 19 contexten verbeterd: hun getallen zijn nagerekend met een eigen script, beide pakketten zijn volledig gebouwd en elke veranderde pagina is bekeken.

## Oefenbundel

Eerste versie (23 dec 2026), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` met de labels van het boek, en `sectie` als ze bij één sectie hoort (de nummers zijn in alle pakketten dezelfde; 62 van 68 in hoofdstuk 1, 58 van 62 in hoofdstuk 2; zonder: klassieke fouten en bewijzen over meer secties). Gemengd heeft `hoofdstukken`. Pakket 1-5 rekent exact en op twee decimalen, met hoeken op $0{,}01^\circ$ (`pakketten: [1, 2, 3, 4, 5]`); wortels vereenvoudigen `[2, 3, 4, 5]`; $h = \tfrac{\sqrt3}{2}z$, complementaire en bijzondere hoeken `[4, 5]`; bewijzen en identiteiten `[5]`. Pakket 6-7 rondt hoeken af op $0{,}1^\circ$ en lengtes op een millimeter of centimeter, zonder wortels te vereenvoudigen, zonder de hoogte van een piramide, graden-minuten-seconden of *los de driehoek op*, met het rekenblad en met de omgekeerde stelling en de balk als *Extra* (`[6, 7]`); eigen contexten `[6]` of `[7]`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | P1 | P2 | P3 | P4 | P5 | P6 | P7 |
|---|---|---|---|---|---|---|---|
| `01-pythagoras.yaml` | 139 | 145 | 145 | 149 | 154 | 101 | 103 |
| `02-goniometrische-getallen.yaml` | 121 | 121 | 121 | 133 | 136 | 90 | 93 |
| `gemengd.yaml` | 32 | 32 | 32 | 39 | 41 | 32 | 30 |
| **Totaal** | **292** | **298** | **298** | **321** | **331** | **223** | **226** |
| Niveau 1/2/3 | 126/131/35 | 132/131/35 | 132/131/35 | 141/142/38 | 141/142/48 | 99/101/23 | 101/102/23 |
| Met `nakijken` | 268 | 274 | 274 | 291 | 292 | 215 | 217 |

De getallen zijn deelvragen, na de keuze per pakket (75 oefeningen in pakket 1, 76 in pakket 2-3, 82 in pakket 4, 86 in pakket 5, 63 en 62 in pakket 6 en 7). `nakijken` (pakket 4; pakket 6): 216 en 168 getallen, 29 en 14 lijsten van getallen, 28 en 12 waar of niet waar, 18 en 21 meerkeuze (onder meer welk goniometrisch getal). Lengtes hebben een `eenheid`, hoeken `eenheid: °`; een afgerond antwoord heeft een `tol` gelijk aan de afrondingseenheid, zoals het boek ($0{,}01$ voor $0{,}01^\circ$, $0{,}1$ voor $0{,}1^\circ$); een exacte wortel is een `getal` met `tol: 0.01`. *Los de driehoek op* is nagekeken als lijst, omdat de opgave de volgorde vastlegt. Zonder `nakijken` blijven de omzetting naar graden, minuten en seconden (de omgekeerde richting heeft het wel), waarden van de rekenmachine (het antwoord is wat je intypt), uitdrukkingen met complementaire hoeken, formules in een rekenblad, de stelling met namen, bewijzen en antwoorden met tekst.

- **Volgt het handboek:** hoofdstuk 1 (de schuine zijde herkennen, de ontbrekende zijde, de omgekeerde stelling, diagonalen, hoogtes, de afstand tussen twee punten, de ruimtediagonaal, kegels en piramides; pakket 2-5 wortels vereenvoudigen, pakket 4-5 de hoogte van een gelijkzijdige driehoek, pakket 5 een bewijs; pakket 6-7 het rekenblad), hoofdstuk 2 (sinus, cosinus en tangens uit de zijden, de rekenmachine, een hoek en een zijde berekenen, de grondformule, hellingen en het hellingspercentage, hoogtehoek en dieptehoek; pakket 1-5 graden, minuten en seconden en een driehoek oplossen, pakket 4-5 complementaire en bijzondere hoeken, pakket 5 identiteiten; pakket 6-7 welk getal je gebruikt en het rekenblad).
- **Soorten:** drill in reeksen (`meng:` zet de reeksen met dezelfde opdracht samen: `pyth` voor de schuine zijde en een rechthoekszijde, `zh` voor zijden en hoeken), meerkeuze, waar of niet waar, zoek de fout, contexten, en denkopgaven op niveau 3 (twee masten met een kabel naar hetzelfde punt, de kortste weg langs een rivier, een punt even ver van twee punten, schaduwen van twee gebouwen, de omtrek van een driehoek met een hoek van $30^\circ$, de hoogtelijn met sinus en cosinus, een schommel, een rietje in een glas, een sproeier op een vierkant veld, een weg die stijgt, een schaduw om het uur, een ophaalbrug).
- **Contexten** (eigen, getallen verzonnen of afgerond): pakket 1-5 een veerboot, een tokkelbaan, een grasveld, dorpen en een gsm-mast op een kaart, een blik met een rietje, een glazen dak, een torenspits, tuidraden van een zendmast, een waterglijbaan, een boom gezien vanuit een raam, een luchtballon, een skipiste, een trechter, een bergweg, een roltrap, een lampenkap, een zeilboot, een fietsbrug. Pakket 6-7: een schommel, een drone, een tuinhuis, een sproeier, een tekentafel, een weerballon, een tafel, een schaduwdoek, een speelplein, een ophaalbrug. Pakket 6: een padelveld, een podium met slingers, ovenplaten, een glijbaan, wimpels, een skatepark, een rugsteun, een spot, een wandelpad, een basketbalring, een kermis, een marktkraam. Pakket 7: schoren in tuinpoorten, een kabel in een muur, een steiger, een knotplaat, een afvoer, een hoogwerker, een laadbrug, een vakwerk, een anker, een carport, een loopplank.
- **Nagerekend:** elk antwoord en elke `nakijken` komt uit een script (scratchpad, niet in de repo) met SymPy: exacte wortels, goniometrie in radialen, afgerond met de gevraagde precisie, met een assert per context. `Opmaak/controleer-bank.py Driehoeksmeting`: 0 fouten (het ene niet vergeleken antwoord staat in het boek); de antwoorden in graden, minuten en seconden hebben geen `nakijken`, dus geen verkeerde lezing als getal. Een script vergeleek de formules, de reeksen van zeven woorden en de getallen van elke deelvraag met de hoofdstukken, oefeningen en oefenbundels van alle cursussen van de 2de graad; vervangen zijn onder meer een kabelbaan met een veilige hoek (`h2-praktijk`), een stoepbord (`h2-o37`), een snoer met een lamp (`h1-o49`), een luifel, een piramide van 10 bij 10 m (`h1-ruimte`, `h1-o15`), een kegel met straal 3 en hoogte 4 (`h1-o16`), een ruit met diagonalen 10 en 24 (`h1-o10`), een toren met hoogtehoek en ooghoogte (`h2-t5`), een drone boven een vijver (`h2-o49`), de driehoek $PQR$ uit `h2-o7`, een voetbalveld schuin oversteken (`h1-o12`), hellingen omrekenen (`h2-o32`), de drietallen van `h1-o3` en `h1-omg`, een deur en een poortkader (*Reële getallen*) en de getallen en drietallen van *Kernvaardigheden 3de jaar* (`h7-o1` tot `h7-o8`, `h7-o17`). Wat overblijft, zijn vaste vraagzinnen, de bekende drietallen in een andere rol en standaardhoeken. Pakket 1-7 zijn gebouwd (`--versie oefenbundel`) zonder fouten, ongedefinieerde verwijzingen of `Overfull`; pagina's van pakket 1, 5, 6 en 7 zijn bekeken als PNG. De `gen/` van het handboek (pakket 5) is ongewijzigd.
- **Extra oefeningen (29 dec 2026):** 15 per hoofdstuk, met wat ontbrak: figuren, aflezen van een rooster, meerkeuze, schatten en vergelijken zonder rekenmachine, een foute stap in een uitwerking, een tabel uit een rekenblad, bewijzen, en `fouten` voor online (20 tot 22 deelvragen per pakket). Nieuwe contexten: een stuk grond, een tafelblad, een gevouwen blad, twee kokers in een bak, een bloempot, een rit langs klanten, een servet (pakket 6), een schaarkrik (pakket 7) (hoofdstuk 1); Gent op de draaiende aarde, zon en maan bij Aristarchos, een container gezien vanaf een dak, schuine parkeervakken, een rolbaan, een mes slijpen en een beeldscherm (pakket 6), een lasnaad en een zwaluwstaart (pakket 7) (hoofdstuk 2). Nagerekend met een script. In pakket 1-5 is de bundel nu langer dan de richtwaarde van 60 tot 100 deelvragen per hoofdstuk.
- **Onzeker:** de `tol` van een afgeronde hoek is de afrondingseenheid ($0{,}01$), zoals in het boek, en niet de helft; de lengte van de drill (hoofdstuk 1 heeft 139 tot 154 deelvragen in pakket 1-5); of pakket 6 de denkopgaven met twee stappen (de ophaalbrug, de schaduw om het uur) aankan.

## Controle

De afgeronde getallen zijn nagerekend met Python (alle lengtes, hoeken en goniometrische getallen in voorbeelden, korte oefeningen, opdrachten en test), de exacte wortels met de hand; de nieuwe getallen van de toetsing (afstand $\sqrt{34}$, piramides met hoogte 7 en $\sqrt7$, de cirkel met snijpunten $1 \pm \sqrt{21}$, de omzettingen naar minuten en seconden) met SymPy. Bewijzen en uitlegvragen zijn niet nagerekend. Alle vijf pakketten bouwen zonder fouten (geen `!`, geen `undefined`, geen Overfull groter dan 2pt), en de oplossingen-PDF's bevatten geen "??". Op 1 december 2026 opnieuw nagerekend (494 controles, ook de figuren; zie *Tweede versie*). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
