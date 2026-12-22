# Statistiek: bron

Bron van het handboek Data en onzekerheid/Statistiek van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Alle gegevens zijn verzonnen (realistisch gekozen) en worden in de tekst ook zo voorgesteld. Status: tweede versie (1 december 2026): getoetst aan de leerplannen van 2024 (zie *Leerplan*), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Gegevens voorstellen | `hoofdstukken/01-gegevens-voorstellen.tex` | 1-7 |
| 2. Centrum- en spreidingsmaten | `hoofdstukken/02-centrum-en-spreiding.tex` | 1-7 |
| 3. Gegevens analyseren | `hoofdstukken/03-analyseren.tex` | 1-7 |

Inhoud: (1) soorten variabelen (in pakket 5 ook nominaal en ordinaal), frequentietabel met relatieve en cumulatieve frequentie, klassen, staafdiagram, cirkeldiagram, lijndiagram, histogram, stam-en-bladdiagram (pakket 2-5), mediaan, kwartielen, vijfgetallensamenvatting en boxplot; (2) gemiddelde (ook uit een frequentietabel en geschat bij klassen), mediaan en modus, gemiddelde of mediaan, variatiebreedte, interkwartielafstand, standaardafwijking (met een tabel en met het rekentoestel); (3) symmetrisch en scheef, gemiddelde tegenover mediaan, uitschieters, de juiste maat kiezen, groepen vergelijken met boxplots, aantallen of percentages, misleidende grafieken (as niet bij 0, oppervlakte en pictogrammen, ongelijke tijdas en gekozen periode, kritisch lezen).

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`: `\xbar`, `\Me`, `\Mo`, `\IKA`, `\VB`, `\abs`; voor diagrammen in TikZ `\getalas`, `\frequentieas`, `\staaf`, `\balk` (histogram), `\boxplot`, `\uitschieter`, `\stip` (stippendiagram), `\sector` (cirkeldiagram) en `\turf`; verder `\gegevens` (een kleine tabel met gegevens), en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Integralen.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 242 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst naar Statistiek van de 3de graad (`soort variabele`, `frequentietabel`, `relatieve frequentie`, `cumulatieve frequentie`, `klassen`, `staafdiagram`, `cirkeldiagram`, `lijndiagram`, `histogram`, `stam-en-bladdiagram`, `boxplot`, `diagram kiezen`, `mediaan`, `kwartielen`, `gemiddelde`, `gewogen gemiddelde`, `modus`, `variatiebreedte`, `interkwartielafstand`, `standaardafwijking`, `maat kiezen`, `vorm`, `uitschieter`, `groepen vergelijken`, `procent`, `misleidende grafiek`, `rekenblad`), met `context`, `ict`, `denkopgave`, `waar of niet waar`, `fout zoeken`, `praktijkopdracht` en `voorkennis`; 215 hebben `sectie` (de opwarmers, het verkennen en de oefeningen over meer dan één sectie niet). 331 van de 712 deelvragen met een antwoord hebben `nakijken`: 71 voorgesteld door een script uit het antwoord van het boek en nagelezen (66 ongewijzigd; 3 aangepast: geen tolerantie bij een exacte waarde, wel bij een afgerond bedrag; 2 geschrapt: een kale berekening in de opwarmer, die je zou kunnen terugtypen), 262 nieuw met de hand (gemiddelde, mediaan, kwartielen, variatiebreedte, interkwartielafstand en standaardafwijking als `getal` of `getallen`, afgerond zoals in het boek met als tolerantie de helft van de laatste decimaal; frequenties en tabellen als `getallen`; aflezingen op een boxplot of diagram met een tolerantie die bij de schaal past; ja of nee als `waar`), alle herrekend in Python, ook de kwartielen met de afspraak hierboven en de standaardafwijking met $n$. Zonder `nakijken` blijven antwoorden in woorden (de modus als categorie, de soort variabele, een vergelijking of besluit), klassen en intervallen, tabellen met relatieve of cumulatieve frequenties naast elkaar, koppelopgaven, formules voor een rekenblad, tekeningen en voorbeelden. Het boek verandert er niet door.

## Afspraken

- **Kwartielen.** $Q_1$ en $Q_3$ zijn de mediaan van de onderste en de bovenste helft; bij een oneven aantal gegevens hoort de mediaan bij geen van beide helften. Dat is de afspraak van de TI-84 (`1-Var Stats`). De mediaan wordt gegeven als $\mathrm{Me}$, zoals op de voorkant. Het leerplan legt geen methode vast (de wenk zegt alleen dat de boxplot de mediaan en de kwartielen nodig heeft); deze is met de hand te doen en geeft dezelfde uitkomst als het rekentoestel.
- **Standaardafwijking.** $s$ deelt door $n$: de wortel uit het gemiddelde kwadraat van de afwijkingen. Zo vraagt het leerplan het: de wenk bij LPD 28/32/34/38 gaat uit van een volledige populatie, met de populatiegrootte als noemer van de variantie. Op de TI-84 is dat $\sigma x$; de tekst zegt dat $Sx$ door $n - 1$ deelt en later bij steekproeven hoort, en noemt `STDEV.P` en `STDEV.S` van een rekenblad.
- **Klassen** zijn halfopen intervallen $[a, b[$; het gemiddelde bij klassen wordt geschat met de klassenmiddens.
- **Aansluiting bij de 3de graad.** De cursus Statistiek van de 3de graad begint bij populatie en steekproef, bias, en de normale verdeling, en veronderstelt het gemiddelde, de mediaan, de standaardafwijking $s$ van data, histogrammen en boxplots. Die staan hier; populatie, steekproef, bias, de normale verdeling en betrouwbaarheidsintervallen staan hier bewust niet. De 3de graad gebruikt geen kwartielen; ze schat $\mu$ en $\sigma$ met $\xbar$ en $s$ van de data zonder te zeggen hoe $s$ deelt. Het leerplan van de 3de graad verwijst daarvoor naar de standaardafwijking van de 2de graad, dus de 3de graad volgt best deze afspraak ($s = \sigma x$, deling door $n$), en zegt dat $Sx$ bij grote $n$ bijna hetzelfde geeft (te melden aan wie de 3de graad onderhoudt).

## Verschillen per pakket

Alle pakketten hebben dezelfde drie hoofdstukken. Dit deel gaat over de doorstroom (1-5); voor 6 en 7, zie *Dubbele finaliteit*. Het statistiekdeel (rubriek Beschrijvende statistiek) is in de vijf leerplannen hetzelfde, op de nummers en één extra na; de verschillen zijn daarom klein en staan in `\alleenvoor` en `pakketten:`.

| Onderdeel | 1 | 2 | 3 | 4 | 5 | Reden |
|---|---|---|---|---|---|---|
| Stam-en-bladdiagram (subsectie, h1-stamblad, h1-o9, h1-o18, rug-aan-rug h3-o12); pakket 1 krijgt een eigen h1-o18 zonder, en voorbeeld vb:h1-boxplot geeft er de scores gerangschikt | | x | x | x | x | niet in de lijst van LPD 27/31/33/37; pakket 2-5 hebben een extra of wenk voor andere voorstellingswijzen, Basis niet |
| Nominaal en ordinaal (theorie, voorbeeld, korte oefening h1-ordinaal) | | | | | x | servicedocument 5 uur, bij LPD 37 |
| Histogram met ongelijke klassenbreedtes (opdracht h1-o22; pakket 1-4 krijgt in de plaats een opdracht over gegevens met dezelfde boxplot) | | | | | x | niet gevraagd; meer diepgang in B+S'' |
| Regel van $1,5 \cdot \mathrm{IKA}$ voor uitschieters en de aangepaste boxplot (theorie, voorbeeld, varianten van h3-uitschieter, h3-o7, h3-o21, h3-t3; pakket 1-4 herkent uitschieters op het zicht) | | | | | x | de wenk vraagt alleen aandacht voor uitschieters; meer diepgang in B+S'' |
| Alle gegevens verschuiven en vermenigvuldigen ($a x + b$): effect op de maten, met een kort bewijs (subsectie, korte oefening, opdracht h2-o21) | | | | | x | meer diepgang in B+S'', LPD B1 (bewijzen) |

De standaardafwijking met een tabel (voorbeeld, h2-sd, h2-o9, h2-t5) staat sinds de toetsing in alle pakketten: de wenk bij LPD 28 van Basis vraagt, net als bij de andere pakketten, de maten eerst zonder ICT met weinig gegevens. De varianten met alleen het rekentoestel voor pakket 1 zijn weg.

Het schema Fout? Herhaal kiest bij h3-t3 het juiste voorbeeld met `\alleenvoor`.

## Leerplan

Getoetst aan de leerplannen van 2024: II-Wis-d (pakket 1, oktober 2024), II-Wis'-d (pakket 2, oktober 2024), II-WisS'-d (pakket 3, juni 2024), II-WisS-d (pakket 4, oktober 2024), II-WisS''-d (pakket 5, oktober 2024) en het servicedocument voor 5 uur.

| Hoofdstuk | Doel | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 1. Gegevens voorstellen | voorstellingswijzen; de mediaan en de kwartielen voor de boxplot uit het tweede doel | 27 (28) | 31 (32) | 33 (34) | 37 (38) | 37 (38) |
| 2. Centrum- en spreidingsmaten | centrum- en spreidingsmaten | 28 | 32 | 34 | 38 | 38 |
| 3. Gegevens analyseren | analyseren, misleidingen | 29 | 33 | 35 | 39 | 39 |

Spreidingsdiagrammen (LPD 34, 36, 40 in pakket 2-5) staan in een eigen handboek; Basis heeft ze niet. Geen keuzedoelen of B-doelen over statistiek. Het extra over de cumulatieve frequentietabel en het ogief staat bij pakket 2-4 als extra, bij pakket 5 als wenk, bij pakket 1 niet.

## Tweede versie (1 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 2 en 5 bekeken (pakket 3 en 4 zijn op de voorkant na gelijk aan pakket 2), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De afspraken bleven: $s$ deelt door $n$ ($\sigma x$), de kwartielen zijn de mediaan van elke helft.

- **Het probleem niet meer verkappen.** Hoofdstuk 1 groepeerde en tekende de schermtijden van het probleem al in 1.1.3 en 1.2.4, met een half antwoord (*de meeste leerlingen zitten tussen 100 en 200 minuten*). Die voorbeelden gebruiken nu de hartslag in rust van 40 leerlingen (vijf klassen van 10); *Terug naar het probleem* maakt zelf de klassen, het histogram en de boxplot (samen boven één as, met de lijn bij 3 uur). Het besluit klopte niet (*de meeste leerlingen zitten tussen twee en drie uur*: dat zijn er 12 van de 40); nu: een typische leerling zit eerder twee tot drie uur dan één uur op de smartphone, en 4 op de 10 meer dan drie uur. Hoofdstuk 2 rekende alle maten van Lotte's routes al tussendoor uit (gemiddelde, evenwichtspunt, variatiebreedte, interkwartielafstand, standaardafwijking met een tabel): die voorbeelden gebruiken nu de punten van twee basketbalspeelsters (Jana en Lies, allebei gemiddeld 15). *Terug naar het probleem* berekent alle maten van beide routes met het rekentoestel, in een tabel, met de boxplots en de grens van 27 minuten. Mee aangepast: het gemiddelde bij klassen (hartslag, $73{,}75$ tegenover echt $73{,}3$), opdracht `h1-o15` (hartslag) en `h2-o17` (hartslag; deel c zegt nu juist dat smalle klassen bij gehele getallen hoogstens een halve eenheid afwijken).
- **Hoofdstuk 1.** Sectie 1 en 2 en de onderdelen klassen en histogram beginnen met een vraag; de mediaan begint met een concreet voorbeeld (2de graad: eerst een voorbeeld, dan de definitie). De noot voor de leerkracht zet de mediaan en de kwartielen ook in `\doelen{…}` (het tweede doel), zodat GO! ze koppelt. Lijndiagram: de grootste dalingen zijn december en vanaf mei (niet *december en mei*). Kopjes die alleen onderaan een pagina stonden (1.2.2, 1.3.3, 1.3.4), staan nu bij hun tekst.
- **Hoofdstuk 2.** De noot zet B1 in pakket 5 in `\doelen{38 en B1}`. Opdracht `h2-o10` en `h2-o11` gewisseld (twee vergelijkingen van spreiding stonden naast elkaar). Testvraag `h2-t7`: *vier leerlingen hebben een onvoldoende* was fout (8, 9 en 7: drie). De laatste testvraag blijft bij *Fout? Herhaal* (stond alleen op een pagina), 2.1.3 begint niet meer onderaan een pagina.
- **Hoofdstuk 3.** Sectie 1 en 3 beginnen met een vraag. *De juiste maat kiezen* staat nu op het einde van 3.1 (bij vorm en uitschieters, waar het bij hoort) in plaats van in 3.2: geen pagina meer met alleen `h3-maat`. Voorbeeld *De juiste maat kiezen* zei *de helft reageert sneller dan 0,31 s* (7 van de 12 reageren in hoogstens 0,31 s): nu *de mediane reactietijd is 0,31 s*. Testvraag `h3-t4`: *meer dan 75 %* is nu *ongeveer drie kwart*. `h3-vorm` brak los van zijn figuur; 3.3.3 begint niet meer onderaan een pagina; de figuur bij de regel van $1{,}5 \cdot \IKA$ (pakket 5) staat naast de tekst.
- **Nagerekend:** 753 controles met Python (scratchpad, niet in de repo): elk gemiddelde, elke mediaan en elk kwartiel (afspraak van het boek), elke standaardafwijking (deling door $n$, ook de afgeronde), alle frequenties, klassen, cumulatieve en relatieve frequenties, hoeken van de cirkeldiagrammen (ook de sectoren in TikZ), procenten, de getallen in de voorbeelden en de theorie, de stam-en-bladdiagrammen en het rug-aan-rugdiagram tegen de lijsten, en de figuren (boxplots, histogrammen en stippendiagrammen tegen de gegevens; de boxplots bij `h1-o16` tegen de kwartielen van de histogrammen). Fouten: `h2-t7` en de redeneringen hierboven (probleem van hoofdstuk 1, reactietijden, `h3-t4`). Uitleg- en redeneervragen zijn met de hand nagelezen.
- De noten gebruikten al `\doelen{…}`; GO! koppelt alle doelen. Logs zonder `!`, `undefined` of `??`; geen `Overfull \hbox` boven 2 pt.

## Dubbele finaliteit (pakket 6-7)

Status: eerste versie (15 dec 2026), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024: LPD 22-24) en pakket 7 (II-WisS-da, oktober 2024: LPD 24-26) hebben hier dezelfde leerplandoelen met andere nummers, en dus dezelfde leerstof. Ze verschillen in de problemen, de voorbeelden, veel opdrachten en de praktijkopdracht. **Alle gegevens zijn verzonnen**, met een gewone grootte voor de sector; merken en bedrijven bestaan niet. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan (6 / 7) | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Gegevens voorstellen | LPD 22 / 24 (mediaan en kwartielen: 23 / 25) | soorten gegevens, frequentietabel, klassen, staaf-, cirkel- en lijndiagram, histogram, mediaan, kwartielen, boxplot | eigen probleem per pakket (wachttijden in een broodjeszaak; asjes van 20 mm); tellen met `AANTAL.ALS` en `AANTALLEN.ALS`; *Welk diagram kies je?*; een diagram, de mediaan en de kwartielen met een rekenblad | 2, 14, 20, 8 |
| 2. Centrum- en spreidingsmaten | LPD 23 / 25 | gemiddelde (ook uit een frequentietabel), gemiddelde of mediaan, variatiebreedte, interkwartielafstand | eigen probleem (burgers met de hand of met een portioneertang; twee merken accu's); alle maten met een rekenblad in plaats van het rekentoestel; Extra: de standaardafwijking met `STDEV.P` | 2, 6, 15, 6 |
| 3. Gegevens analyseren | LPD 24 / 26 | symmetrisch en scheef, uitschieters, de juiste maat, boxplots vergelijken, aantallen of percentages, misleidende grafieken | eigen probleem (reclame van een bezorgdienst; van een betonboor), pas op het einde opgelost; een histogram en een boxplot op dezelfde as; werkwijze voor een eerlijk staafdiagram in een rekenblad | 2, 10, 22, 8 + praktijkopdracht |

Handboek 58 pagina's (6) en 59 (7), leerkrachtenversie 64 en 65, zelfstudie 64 en 65.

### Keuzes

- **Kwartielen.** Dezelfde afspraak als de doorstroom: de mediaan van elke helft, zonder de mediaan bij een oneven aantal. Het leerplan legt geen methode vast. In het rekenblad sorteren de leerlingen en nemen ze `MEDIAAN` van elke helft. `KWARTIEL.EXC` geeft bij een oneven aantal hetzelfde als het boek en bij een even aantal een iets ander getal; `KWARTIEL.INC` (en het oude `KWARTIEL`) geeft meestal een ander getal. Dat staat in 1.3.3 met een voorbeeld ($n = 12$). Alle antwoorden volgen de afspraak van het boek.
- **Standaardafwijking: alleen als Extra** op het einde van hoofdstuk 2. De twee D/A-leerplannen van de 2de graad vragen ze niet, maar de 3de graad D/A vertrekt ervan. Het boek deelt door $n$ (`STDEV.P`) en zegt dat `STDEV.S` iets groter is. Niets anders in het boek steunt erop.
- **Niet opgenomen,** want niet gevraagd: cumulatieve frequentie, stam-en-bladdiagram, gemiddelde en mediaan bij klassen, de regel van $1,5 \cdot \mathrm{IKA}$, de paradox van Simpson. De modus staat in één zin. Geen spreidingsdiagram of trendlijn (dat komt in de 3de graad).
- **Geen rekentoestel,** wel een rekenblad (Nederlandse functienamen, dezelfde als in de 3de graad D/A).
- **Varianten met hetzelfde id** (`pakketten: [6]`, `[7]` of `[6, 7]`): in hoofdstuk 1 bijna alle korte oefeningen, `h1-verken`, `h1-o1`, `h1-t1`, `h1-t2`; `h2-start-1`, `h2-verken`, `h2-gemiddelde`, `h2-o1`, `h2-o7`, `h2-o10`, `h2-o12`, `h2-o14`, `h2-t1`, `h2-t7`; `h3-maat`, `h3-boxplots`, `h3-pictogram`, `h3-o4`, `h3-o21`.
- **Nieuw voor D/A:** `h1-tellen`, `h1-kies`, `h1-rekenkw`, `h1-o23` tot `h1-o35`, `h1-t8`; `h2-rekenblad`, `h2-stdev`, `h2-o24` tot `h2-o30`, `h2-t8`; `h3-o23` tot `h3-o29`, `h3-t8` en de praktijkopdracht `h3-praktijk`. Alleen 6: `h1-o23`, `h1-o25`, `h1-o29`, `h1-o31`, `h1-o34`, `h2-o24`. Alleen 7: `h1-o24`, `h1-o26`, `h1-o30`, `h1-o32`, `h1-o35`, `h2-o25`. De andere hebben per pakket een eigen context, soms met dezelfde getallen.
- **Nieuwe macro** in `notatie.tex`, alleen voor 6-7: `\rekenblad` (een stukje rekenblad met kolomletters en rijnummers).

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: is het verhaal over `KWARTIEL.INC` en `KWARTIEL.EXC` nuttig of te veel, en hoort de standaardafwijking erbij?
- **Het rekenblad.** De functienamen en de menu's (*Gegevens, Sorteren*; *Invoegen, Grafiek*; de as bij 0 laten beginnen; *Box-and-whisker*) zijn niet getest in een echt rekenblad en verschillen tussen Excel, Google Spreadsheets en LibreOffice. De waarden van de functies zijn wel nagerekend volgens hun definitie.
- **Gegevens uit de praktijk,** door een vakleerkracht; uit het hoofd en afgerond, en alle prijzen en omzetten zijn verzonnen. Pakket 6: het gewicht van een burger (goed tussen 140 en 160 g), een koffie van 140 tot 160 ml, de groei van een pup. Pakket 7: de tolerantie van ±0,05 mm en het bijstellen van de draaibank, de levensduur van AA-batterijen en accu's, de laadcurve van een heftruck, beton (op 2400 kg: 1200 grind, 700 zand, 340 cement, 160 water), banden met minder dan 3 mm profiel, koelwater van 90 °C, een laklaag van 100 µm, de kracht op een lijmverbinding in kN, de levensduur van een betonboor en van banden, het verbruik van bestelwagens en van motoren, pennen van 50 mm ±0,2 mm, het gasverbruik in MWh, en in de praktijkopdracht de tolerantie van ±0,5 mm, het bijzagen van te lange latten en de prijzen van een lat en het onderhoud. Samen: de koelkastgrens van 5 °C (een restaurantkeuken in 6, een labo in 7).
- **Witruimte.** Elke sectie begint op een nieuwe pagina en een voorbeeld breekt niet: in hoofdstuk 3 blijven enkele pagina's half leeg (snelversie: p. 10, 12 en 21).
- **Gedeelde figuur.** In de uitwerking van `h3-o8` staan twee bijschriften van het cirkeldiagram tegen elkaar. Niet aangepast, omdat pakket 1-5 dezelfde figuur heeft.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`; oefenbundel; feedback van axiomath.be.

### Controle van D/A

Met Python-scripts: 487 (6) en 486 (7) gelijkheden in de tekst, antwoorden en uitwerkingen nagerekend, en per pakket een vergelijking: alles klopt. Een eigen script leest de reeksen uit de opgaven en voorbeelden en vergelijkt daarmee de kengetallen en de boxplots (44 per pakket): alles klopt. Boxplots zonder eigen reeks zijn in de opgave gegeven, of horen bij een reeks elders in het boek; die zijn apart nagekeken. De klassen, staven, sectorhoeken en histogrammen zijn met de gegevens vergeleken. De logs van handboek, leerkrachtenversie en zelfstudie hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). De pagina's van de drie hoofdstukken zijn voor beide pakketten bekeken, sommige vóór de laatste kleine correcties; van de leerkrachtenversie, de zelfstudie (7) en de uitgewerkte oplossingen een steekproef. Niet getest: een echt rekenblad, een afdruk en het gebruik in de klas.

## Na te kijken

- **Nalezen door een leerkracht:** de tekst en de opgaven, de nieuwe voorbeelden (hartslag, Jana en Lies) en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is bij deze tweede versie niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nummers** zijn veranderd: in hoofdstuk 2 wisselden de opdrachten `h2-o10` en `h2-o11`, in hoofdstuk 3 schoven de voorbeelden vanaf *De juiste maat kiezen* op. De ids bleven.
- **Pagina's die half leeg blijven.** Elke sectie begint op een nieuwe pagina (ontwerpregel) en een voorbeeld breekt niet. Zo blijft na 1.1 (pakket 1-4: alleen `h1-klassen`; pakket 5 halverwege 1.1.3), na 2.1 (de alinea over uitschieters en `h2-gemofmed`) en voor de Opdrachten van hoofdstuk 1 (`h1-lezen`) een pagina grotendeels leeg.

Beslist door het leerplan:

- **Afbakening.** De lijst van voorstellingswijzen en maten is in alle pakketten dezelfde. De standaardafwijking hoort ook in pakket 1, en met de hand: aangepast. De regel van $1,5 \cdot \mathrm{IKA}$ vraagt geen enkel leerplan; hij staat nu alleen in pakket 5 (was 4-5), net als het histogram met ongelijke klassen. Het lijndiagram wordt gevraagd. Het stam-en-bladdiagram wordt niet genoemd: weg in pakket 1, extra in 2-5. De modale klasse en het gemiddelde bij klassen worden niet genoemd, maar horen bij het histogram en de modus; ze blijven.
- **LPD per hoofdstuk.** Het eerste doel hoort bij hoofdstuk 1, het tweede bij hoofdstuk 2 (de mediaan en de kwartielen al in hoofdstuk 1, volgens de wenk over de boxplot), het derde bij hoofdstuk 3. De leerkrachtenversie zegt het nu per hoofdstuk.
- **Standaardafwijking met $n$ of $n - 1$.** De wenk zegt: een volledige populatie, met de populatiegrootte als noemer. Dit boek deelt dus terecht door $n$ ($\sigma x$).
- **Wenk over de klassenbreedte.** Opdracht h1-o8 heeft er een deel d bij: hetzelfde histogram met bredere klassen, en wat je dan niet meer ziet.

Open (het leerplan beslist het niet):

- **Kwartielen.** Het leerplan legt geen methode vast. Rekentoestellen en programma's gebruiken verschillende afspraken: de TI-84 rekent zoals dit boek, Excel (`KWARTIEL`/`QUARTILE.INC`), GeoGebra en sommige Casio's kunnen bij weinig gegevens een iets ander $Q_1$ en $Q_3$ geven. Kies de afspraak van de vakgroep en zeg het aan de leerlingen.
- **Rekentoestel.** De uitleg gaat uit van de TI-84 (`STAT`, `CALC`, `1-Var Stats`). Werkt de school met een ander toestel, dan moet de subsectie "Met het rekentoestel" aangepast worden.
- **Cumulatieve frequentie in pakket 1.** Niet in het leerplan Basis (wel als extra in 2-5), maar gebruikt om de mediaan in een frequentietabel te vinden; ze blijft. Wie ze weglaat, moet ook de werkwijze in 2.1.4 en enkele oplossingen aanpassen.
- **Ogief.** Een extra (pakket 2-4) of wenk (pakket 5); niet opgenomen.
- **Zelf gegevens verzamelen** (wenk bij LPD 27): geen aparte opdracht; een enquête in de klas kan elke opdracht met verzonnen gegevens vervangen.
- **Bewust opgenomen, niet in het leerplan:** procent en procentpunt, de paradox van Simpson (opdracht niveau 3) en de gemiddelde snelheid (opdracht niveau 3). Ze passen bij de misleidingen en het kiezen van een maat.
- **Voorbeeld met de tandpasta** in hoofdstuk 3 raakt aan steekproefgrootte en vraagstelling; die komen in de 3de graad uitgebreid terug. Hier blijft het bij "weinig gegevens" en "wat was de vraag".
- **Getallen in contexten** (lonen, huizenprijzen, temperaturen, batterijduur, bezoekersaantallen) zijn verzonnen en niet aan echte bronnen getoetst.

## Controle

Alle centrum- en spreidingsmaten, kwartielen, frequenties, hoeken en percentages zijn nagerekend met een Python-script (mediaan en kwartielen volgens de afspraak hierboven, standaardafwijking met deling door $n$), opnieuw op 1 december 2026 met 753 controles, ook de figuren (zie *Tweede versie*). Uitleg- en redeneervragen zijn met de hand nagelezen. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
