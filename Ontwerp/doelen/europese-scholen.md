# Europese Scholen: de leerplannen wiskunde S4-S7 naast Axiomath

Werkplanpunt *Onderzoek naar LPD van europese scholen*, 22 december 2026. Aanleiding: een leerkracht wiskunde van de Nederlandstalige afdeling van een Europese School gebruikt nu Delta (Plantyn) voor S4-S7. Dat dekt niet alles, en Plantyn geeft scholen buiten België geen digitale licentie. Leerkrachten van een Europese School mogen eigen materiaal gebruiken.

Dit is een onderzoek met voorstellen. Er is niets gebouwd. De leerplantekst van de Europese Scholen is niet overgenomen: hieronder staat hij kort in eigen woorden, met de kopjes (*Topic*, *Subtopic*) als verwijzing.

## Samenvatting

- **Vijf leerplannen, alle in het Engels, Frans en Duits, niet in het Nederlands.** S4-S5 heeft een cursus van 4 en een van 6 lestijden (in werking sinds 2019-2020). S6-S7 heeft een cursus van 3 en een van 5 lestijden en *Advanced Mathematics* van 3 lestijden bovenop de cursus van 5 (in werking sinds 2021-2022, eerste Europees baccalaureaat in juni 2023). De leerdoelen zijn niet genummerd: je verwijst met *Topic* en *Subtopic*.
- **Examen.** Het schriftelijk Europees baccalaureaat (BAC) voor de cursussen van 3 en 5 lestijden heeft twee delen van 120 minuten, elk de helft van de punten: een deel zonder en een deel met hulpmiddel. *Advanced* heeft een mondeling examen.
- **Hulpmiddel.** In de klas GeoGebra en andere apps. Vanaf S5 is bij toetsen en examens een grafisch rekentoestel zonder computeralgebra (CAS) verplicht.
- **Welk pakket past.** S4-S5 met 4 lestijden past bij pakket 4 (B+S) van de 2de graad, S4-S5 met 6 lestijden bij pakket 5 (B+S''). In S6-S7 past de cursus van 3 lestijden bij pakket 2 (B+S) van de 3de graad, met twee hoofdstukken uit pakket 4. De cursus van 5 lestijden past bij pakket 4 (B+S''), en *Advanced* bij de uitbreidingen van pakket 4.
- **Dekking** (ruwe schatting per subtopic, zie [deel 2.8](#28-dekking-in-cijfers)): S4-S5 met 4 lestijden ongeveer 65 % met alleen de handboeken van de 2de graad, en ongeveer 90 % als je hoofdstukken van de 3de graad toevoegt. Met 6 lestijden is dat ongeveer 55 % en 90 %. S6-S7 met 3 lestijden haalt ongeveer 80 % met pakket 2 alleen en 95 % met de aanvullingen, met 5 lestijden ongeveer 90 % (pakket 4). Het verplichte deel van *Advanced* haalt ongeveer 80 %.
- **Het grootste verschil is de volgorde, niet de inhoud.** De Europese Scholen zien in S5 al wat bij ons in de 3de graad valt: kansrekenen, exponentiële groei, logaritmen (6 lestijden), goniometrische functies en radialen. Die hoofdstukken bestaan, maar in een handboek van de 3de graad. Echt ontbrekend zijn vooral programmeren (verplicht in S5), het vectorieel en het gemengd product en de exponentiële vorm van complexe getallen (5 lestijden). Ook ontbreken continue toevalsvariabelen met een dichtheidsfunctie en integralen, en voor *Advanced* verzamelingen en relaties.
- **Praktisch kan het.** De handboeken zijn in het Nederlands, zoals de les in de Nederlandstalige afdeling. De licentie (CC BY-NC-SA) laat gebruik door een school toe, ook buiten België. De TI-84 waarnaar de handboeken verwijzen, is een grafisch rekentoestel zonder CAS, zoals de Europese Scholen vragen.
- **Voorstellen, in volgorde:** (1) een leeswijzer per cursus van de Europese Scholen, (2) kansrekenen voor S4-S5, (3) oefenen in de stijl van het BAC, met en zonder hulpmiddel, (4) een hoofdstuk programmeren, (5) drie secties voor de cursus van 5 lestijden. Zie [deel 4](#4-hiaten-voorstellen).

## 1 De officiële leerplannen

Gevonden op de site van de Europese Scholen, onder *Syllabuses*. Alle PDF's zijn opgehaald en gelezen (de Engelse versie).

### 1.1 Overzicht

S4 komt overeen met ons 3de jaar: het secundair van de Europese Scholen begint op 11 jaar en duurt zeven jaar. S4-S5 is dus de 2de graad, S6-S7 de 3de graad.

| Cursus | Jaren | Referentie | Goedgekeurd | In werking | Talen |
|---|---|---|---|---|---|
| *Mathematics 4 Periods* | S4-S5 | 2019-01-D-48-en-4 | Joint Teaching Committee, februari 2019 (S5-deel februari 2020) | S4: 1 sept 2019, S5: 1 sept 2020 | en, fr, de |
| *Mathematics 6 Periods* | S4-S5 | 2019-01-D-49-en-4 | idem | idem | en, fr, de |
| *Mathematics 3 Periods* | S6-S7 | 2021-01-D-52-en-3 | Joint Teaching Committee, februari 2021 | S6: 1 sept 2021, S7: 1 sept 2022, BAC vanaf juni 2023 | en, fr, de |
| *Mathematics 5 Periods* | S6-S7 | 2021-01-D-53-en-3 | idem | idem | en, fr, de |
| *Advanced Mathematics (3 Periods)* | S6-S7 | 2021-01-D-54-en-3 | idem (beoordelingsblad mondeling: december 2022) | idem | en, fr, de |
| Examenregeling S5-S7 | S5-S7 | 2021-09-D-49-en-2 | Board of Inspectors, oktober 2021 | meteen | en, fr, de |
| Formularium BAC 3 lestijden | S6-S7 | 2021-10-D-22-de-en-fr-3 (versie 3, 12/2022) | | | één document, drietalig |
| Formularium BAC 5 lestijden | S6-S7 | 2021-10-D-23-de-en-fr-3 (versie 3, 12/2022) | | | één document, drietalig |

De Europese Scholen herzien een leerplan in principe om de tien jaar. Op de site staat geen nieuwere versie.

### 1.2 Opbouw

Alle vijf leerplannen hebben dezelfde opbouw: doelen, didactiek, zes **competenties** (genummerd 1-6: kennis en begrip, methodes, problemen oplossen, interpretatie, communicatie, digitale competentie) en negen **transversale begrippen**. Dan volgen per jaar tabellen per *Topic* met vier kolommen: *Subtopic*, *Content*, *Learning objectives* en voorbeelden van contexten en activiteiten. Kolom 2 en 3 zijn verplicht, kolom 4 is een suggestie. Achteraan staan de beoordeling en de niveaubeschrijvingen (schaal 0-10, A tot FX), een voorstel van weken per topic, en voor S6-S7 voorbeeldexamens met oplossingen en een matrix van de competenties. De leerkracht kiest zelf het materiaal en de volgorde.

**De leerdoelen zijn niet genummerd.** Een verwijzing gaat dus naar het jaar, het *Topic* en het *Subtopic*, zoals hieronder.

| Cursus | Topics per jaar | Weken (voorstel) |
|---|---|---|
| 4 lestijden | S4 en S5: *Algebra*, *Geometry*, *Statistics and Probability* | S4: 14 / 8 / 10, S5: 11 / 8 / 11 |
| 6 lestijden | S4 en S5: *Algebra*, *Geometry*, *Statistics and Probability* | S4: 13 / 10 / 9, S5: 11 / 11 / 8 |
| 3 lestijden | S6 en S7: *Analysis*, *Statistics and Probability* | S6: 17 / 13, S7: 13 / 15 |
| 5 lestijden | S6 en S7: *Algebra*, *Analysis*, *Geometry*, *Statistics and Probability* | S6: 4-5 / 14-15 / 3 / 8, S7: 5 / 8 / 8 / 7 |
| *Advanced* | S6: *Foundations of mathematics*, *Arithmetic*, *Linear algebra*, *Analysis*; S7: *Linear algebra*, *Analysis* en twee keuzeonderwerpen uit negen | S6: 9 / 9 / 9 / 3, S7: 5 / 9 en de keuze |

Wat opvalt:

- **De cursussen van 4 en 3 lestijden zijn toegepast.** Ze vertrekken van modellen en contexten, en minder van het waarom. Die van 6 en 5 lestijden gaan dieper en bewijzen meer. S4 met 4 en met 6 lestijden lopen nog grotendeels gelijk. Vanaf S5 verschillen ze, en wie in S6 de cursus van 5 lestijden wil volgen, neemt best in S5 de cursus van 6.
- ***Advanced* volgt naast de cursus van 5 lestijden** en steunt erop (afgeleiden in S6, integralen in S7). Bewijzen staat centraal. Het mondeling examen gaat over de verplichte delen en twee keuzeonderwerpen: algebraïsche structuren, algoritmen en programmeren, toepassingen van integralen, AI en machine learning, barycentrische en affiene meetkunde, klassieke meetkunde, betrouwbaarheidsintervallen en toetsen (ook chi-kwadraat), kegelsneden en beschrijvende meetkunde.

### 1.3 Evaluatie

Uit de examenregeling 2021-09-D-49-en-2 en hoofdstuk 5 van de leerplannen:

| Klas en cursus | Examen 1ste semester | Examen 2de semester |
|---|---|---|
| S5, 4 lestijden | 1 lestijd zonder, 1 met hulpmiddel | geharmoniseerd examen: 1 zonder, 1 met |
| S5, 6 lestijden | 2 zonder, 1 met | geharmoniseerd examen: 1 zonder, 2 met |
| S6, 3 lestijden | 2 zonder, 1 met | 1 zonder, 2 met |
| S6, 5 lestijden | 2 zonder, 2 met | 2 zonder, 2 met |
| S6, *Advanced* | B-test of examen van 2 lestijden; de leerkracht zegt vooraf of een hulpmiddel mag | idem |
| S7, 3 en 5 lestijden | pre-BAC: 2 uur zonder, 2 uur met | BAC: 2 uur zonder, 2 uur met |
| S7, *Advanced* | geen pre-BAC | mondeling BAC; per vraag met of zonder hulpmiddel, nooit gedeeltelijk |

- **BAC voor 3 lestijden:** het deel zonder hulpmiddel heeft tien vragen van 5 punten, over alle topics, met eventueel één meerkeuzevraag. Het deel met hulpmiddel heeft twee lange vragen van 25 punten in één context.
- **BAC voor 5 lestijden:** het deel zonder hulpmiddel heeft zes korte en twee langere vragen. Het deel met hulpmiddel heeft een paar lange, gestructureerde vragen in een context. Het BAC wordt centraal opgesteld, het pre-BAC is geharmoniseerd per school.
- In beide BAC's staan de **sleutelwerkwoorden in het vet**. Ze verwijzen naar de competentie die de vraag toetst. Een formularium is toegelaten. Elke competentie komt aan bod, met de gewichten van de voorbeeldexamens.
- Het eindcijfer telt ook de permanente evaluatie mee. Die mag andere vormen hebben, zoals een onderzoek of een ontwerpopdracht.

### 1.4 Technologie

- **De leerplannen zelf** vragen dat leerlingen werken met een rekenblad, CAS, dynamische meetkunde en een programmeeromgeving, *wat de school heeft*. Ze noemen geen merk. De voorbeeldoplossingen van de BAC's gebruiken GeoGebra.
- **De beslissing over het hulpmiddel** (memorandum 2026-04-M-2-en van 28 april 2026, dat 2025-06-M-2 vervangt) volgt op het document 2022-05-D-45 over een digitaal hulpmiddel voor wiskunde en fysica:
  - S1-S4: een wetenschappelijk rekentoestel (met sin, cos en tan); in de klas ook apps.
  - S5-S7: een **grafisch rekentoestel** voor toetsen, examens en klaswerk. Het moet onder meer kunnen tekenen, numeriek oplossen, numeriek afleiden en integreren, statistiek met één en twee veranderlijken doen, en de binomiale en de normale verdeling geven. **CAS is verboden.**
  - In de klas gebruiken leerlingen GeoGebra en andere apps (programmeren, rekenblad, dynamische meetkunde) op een toestel van de school, op een eigen toestel of op een smartphone. Families hoeven daarvoor niets te kopen.
  - De school zorgt voor de examenmodus of het wissen van het geheugen.

  Vóór 2024-2025 verschilde de regeling in S7 (een wetenschappelijk rekentoestel, met GeoGebra in de klas). Dat staat in het memorandum 2023-05-M-10-en-2.

### 1.5 Talen

- De leerplannen en de examenregeling bestaan in het **Engels, Frans en Duits** (de werktalen). Er is **geen Nederlandse versie**. De formularia van het BAC zijn één drietalig document.
- Wiskunde wordt in de taalafdeling gegeven, in de Nederlandstalige afdeling dus in het Nederlands; dat bevestigt de situatie van de leerkracht. In welke talen het schriftelijk BAC wiskunde verschijnt, staat niet in deze documenten (zie [deel 5](#5-wat-niet-nagegaan-is)).

### 1.6 Bronnen

Opgehaald op 22 december 2026.

- Overzicht van de leerplannen: https://www.eursc.eu/en/european-schools/studies/syllabuses/
- S4-S5: https://www.eursc.eu/en/european-schools/studies/syllabuses/secondary-2-mathematics/
  - https://www.eursc.eu/Syllabuses/2019-01-D-48-en-4.pdf (4 lestijden; ook `-fr-4` en `-de-4`)
  - https://www.eursc.eu/Syllabuses/2019-01-D-49-en-4.pdf (6 lestijden; ook `-fr-4` en `-de-4`)
- S6-S7: https://www.eursc.eu/en/european-schools/studies/syllabuses/secondary-3-mathematics/
  - https://www.eursc.eu/Syllabuses/2021-01-D-52-en-3.pdf (3 lestijden)
  - https://www.eursc.eu/Syllabuses/2021-01-D-53-en-3.pdf (5 lestijden)
  - https://www.eursc.eu/Syllabuses/2021-10-D-22-de-en-fr-3.pdf en https://www.eursc.eu/Syllabuses/2021-10-D-23-de-en-fr-3.pdf (formularia)
- *Advanced*: https://www.eursc.eu/en/european-schools/studies/syllabuses/secondary-3-advanced-mathematics/
  - https://www.eursc.eu/Syllabuses/2021-01-D-54-en-3.pdf
- Examenregeling: https://www.eursc.eu/Syllabuses/2021-09-D-49-en-2.pdf
- Studieorganisatie (keuze tussen 4 en 6 lestijden, *Advanced*): https://www.eursc.eu/en/european-schools/studies/studies-organisation/
- Memoranda 2026-04-M-2-en en 2023-05-M-10-en-2 (hulpmiddel): uitgegeven door het bureau van de secretaris-generaal. We vonden ze niet op eursc.eu, wel als kopie op de website van een Europese School. Die link staat hier niet (geen schoolnamen in de repo). Zoek op de referentie.

## 2 Naast Axiomath

### 2.1 Zo lees je de tabellen

- **Pakketten** zijn die van de doorstroom: 2de graad 1 Basis, 2 B+, 3 B+S', 4 B+S, 5 B+S''; 3de graad 1 Basis, 2 B+S, 3 B+S', 4 B+S''. "2g" is de 2de graad, "3g" de 3de graad. "H2" is hoofdstuk 2 van de bron in `Handboeken/<graad>/cursussen/<cursus>/hoofdstukken/`.
- **Dekking:** **volledig**, **deels** (wat ontbreekt, staat erbij) of **ontbreekt**. *Voorkennis* betekent: leerstof van de 1ste graad, die alleen in Kernvaardigheden terugkomt.
- De tabellen volgen de subtopics. Een subtopic met een kleine uitzondering telt als volledig, met de uitzondering erbij.

### 2.2 Welk pakket past

| Cursus Europese Scholen | Best passend | Waarom | Aanvullen met |
|---|---|---|---|
| S4-S5, 4 lestijden | 2de graad **pakket 4** (B+S) | toegepast, met *c/x*, tweedegraadsfuncties, de stelling van Thales en de goniometrische cirkel; pakket 3 (B+S') mist Thales en de goniometrische cirkel | 3g Kansrekenen H1-H2, 3g Exponentiële en logaritmische functies H1, 3g Goniometrische functies H1 en H3, 3g Statistiek H1 |
| S4-S5, 6 lestijden | 2de graad **pakket 5** (B+S'') | bewijzen, veeltermen, de discriminant, de sinus- en cosinusregel, vectoren met inproduct (Analytische meetkunde) | dezelfde hoofdstukken van de 3de graad, plus 3g Exponentiële en logaritmische functies H2 en 3g Goniometrische functies H2 en H4 |
| S6-S7, 3 lestijden | 3de graad **pakket 2** (B+S) | afgeleiden, integralen en telproblemen; pakket 1 heeft geen integralen en geen telproblemen | 3g Kansrekenen H3-H4 en Statistiek H3 uit pakket 4 (binomiaal, exacte binomiale toets), 2g Spreidingsdiagrammen |
| S6-S7, 5 lestijden | 3de graad **pakket 4** (B+S'') | limieten, complexe getallen met machtswortels, ruimtemeetkunde, regressie, de binomiale verdeling; pakket 3 heeft die niet | 2g Analytische meetkunde (pakket 5) voor de rechten in het vlak in S6 |
| *Advanced* (bovenop 5 lestijden) | de uitbreidingen van 3de graad **pakket 4** | Logica en bewijzen, Getaltheorie, Vectorruimten, Matrices H3, Reeksen, Integratiemethodes, Differentiaalvergelijkingen, Groepen, Kegelsneden, Kansverdelingen | eigen materiaal voor wat in [deel 4](#4-hiaten-voorstellen) staat |

### 2.3 S4-S5, 4 lestijden (2019-01-D-48)

| Jaar, topic, subtopic | Axiomath | Pakket | Dekking |
|---|---|---|---|
| S4 *Algebra*, *Basic calculations* | voorkennis; 2g Kernvaardigheden 3de jaar H1 | 1-7 | volledig (kgv en ggd: voorkennis) |
| S4 *Algebra*, *Square numbers, square roots and powers* | 2g Reële getallen H2-H3 | 1-5 | volledig |
| S4 *Algebra*, *Radicals and surds* | 2g Reële getallen H1 en H3 (irrationaal, rekenregels, noemer wortelvrij) | 1-5 | volledig |
| S4 *Algebra*, *Proportionality* | 2g Functies H2 (recht evenredig), H4 (*c/x*) | 2-5 | volledig |
| S4 *Algebra*, *Linear models*, *Linear graphs* | 2g Functies H1-H3 | 1-5 | volledig |
| S4 *Algebra*, *Simultaneous equations* | 2g Stelsels H1-H3 | 1-5 | volledig |
| S4 *Algebra*, *Polynomials* (optellen, ontbinden, merkwaardige producten) | 2g Kernvaardigheden 3de en 4de jaar; 2g Veeltermen H1 | 1-5; Veeltermen 5 | volledig |
| S4 *Geometry*, *Right-angled triangles* (Pythagoras, sin, cos, tan) | 2g Driehoeksmeting H1-H2 | 1-5 | volledig |
| S4 *Geometry*, *Enlargement*, *Similar triangles* (ook de stelling van Thales) | 2g Gelijkvormigheid H1-H2 | 1-5; Thales 4-5 | volledig in 4-5 |
| S4 *Statistics*, *Data collection*, *Organise data* | 2g Statistiek H1 | 1-5 | deels: de meetniveaus interval en ratio ontbreken (wel nominaal, ordinaal, discreet en continu) |
| S4 *Statistics*, *Data set characteristics* (centrum, kwartielen, spreiding) | 2g Statistiek H2 | 1-5 | volledig |
| S4 *Statistics*, *Graphical representations* (taart, staaf, histogram, cumulatieve frequentiepolygoon, boxplot) | 2g Statistiek H1 en H3 | 1-5 | deels: de cumulatieve frequentiepolygoon is na te kijken |
| S4 *Statistics*, *Probability* (uitkomstenverzameling, Venn, boom, soorten gebeurtenissen) | 3g Kansrekenen H1 (2g Telproblemen telt alleen) | 3g 1-4 | ontbreekt in de 2de graad; volledig in de 3de graad |
| S5 *Algebra*, *Powers* (negatieve en rationale exponenten) | 2g Reële getallen H2 (gehele exponenten); 3g Exponentiële en logaritmische functies H1 | 3g 1-4 | deels in de 2de graad; volledig met de 3de graad |
| S5 *Algebra*, *Scientific notation* (SI-voorvoegsels, beduidende cijfers) | 2g Reële getallen H2 | 1-5 | volledig |
| S5 *Algebra*, *Polynomials*: *Quadratic models* | 2g Tweedegraadsfuncties H1-H3 | 2-5 | volledig |
| S5 *Algebra*, *Polynomials order greater than 2* (ook (a ± b)³ en de driehoek van Pascal) | 2g Veeltermen H1-H2; 3g Telproblemen H2 (Pascal) | 5; 3g 2-4 | deels: in pakket 4 alleen via de Kernvaardigheden |
| S5 *Algebra*, *Exponential growth and decay* | 3g Exponentiële en logaritmische functies H1 | 3g 1-8 | ontbreekt in de 2de graad; volledig in de 3de graad |
| S5 *Algebra*, *Periodic models* (sin en cos op de eenheidscirkel, grafieken) | 2g Goniometrie H1 (de cirkel); 3g Goniometrische functies H1 en H3 | 4-5; 3g 1-8 | deels in de 2de graad (geen grafieken); volledig met de 3de graad |
| S5 *Algebra*, *Algorithm and program notions* | – | – | **ontbreekt** |
| S5 *Geometry*, *Units of angles* (radialen, bijzondere hoeken) | 3g Goniometrische functies H1; 2g Driehoeksmeting H2 (bijzondere hoeken in graden) | 3g 1-8 | deels in de 2de graad |
| S5 *Geometry*, *Solid geometry*: lengtes (Pythagoras in de ruimte) | 2g Driehoeksmeting H1 | 1-5 | volledig |
| S5 *Geometry*, *Solid geometry*: oppervlakte en volume van lichamen | voorkennis; 2g Gelijkvormigheid H1 (effect van een schaal) | 1-5 | deels: de formules voor kegel en bol worden niet herhaald |
| S5 *Statistics*, *Probability* (Laplace, complement, voorwaardelijke kans, onafhankelijk) | 3g Kansrekenen H1-H2 | 3g 1-4 | ontbreekt in de 2de graad; volledig in de 3de graad |
| S5 *Statistics*, *Data collection* (enquêtes, bias) | 2g Statistiek H3 (misleidend); 3g Statistiek H1 | 1-5; 3g 1-8 | deels in de 2de graad |
| S5 *Statistics*, *Sampling*, *Population*, *Inference* | 3g Statistiek H1 (ook gestratificeerd) | 3g 1-8 | ontbreekt in de 2de graad; volledig in de 3de graad |
| S5 *Statistics*, *Data set characteristics* (standaardafwijking, data vergelijken) | 2g Statistiek H2-H3 | 1-5 | volledig |

### 2.4 S4-S5, 6 lestijden (2019-01-D-49)

S4 bevat de leerstof van 4 lestijden, dieper en met bewijzen. Hieronder alleen wat erbij komt of anders is.

| Jaar, topic, subtopic | Axiomath | Pakket | Dekking |
|---|---|---|---|
| S4 *Algebra*: priemgetallen, kgv, ggd | voorkennis; 2g Kernvaardigheden 3de jaar H1 | 1-7 | deels |
| S4 *Algebra*: notatie Δ en Σ | 3g Rijen H3 (somteken) | 3g 1-4 | ontbreekt in de 2de graad |
| S4 *Algebra*, *Rational numbers* (repeterende decimalen als breuk) | 2g Reële getallen H1 | 1-5 | volledig |
| S4 *Algebra*, *Radicals and surds* (bewijs √2 ∉ ℚ, noemer wortelvrij ook met b ± √a) | 2g Reële getallen H3; 2g Logica H3 (bewijs) | 5 | volledig in pakket 5 |
| S4 *Algebra*, *Real numbers* | 2g Reële getallen H1 | 1-5 | volledig |
| S4 *Algebra*, *Powers and algebraic expressions* | 2g Reële getallen H2 | 1-5 | volledig |
| S4 *Algebra*, *Linear models* (ook rechte door twee punten, evenwijdig en loodrecht) | 2g Functies H2-H3; 2g Analytische meetkunde H1-H2 | 1-5; AM 5 | volledig in pakket 5 |
| S4 *Algebra*, *Simultaneous equations* | 2g Stelsels | 1-5 | volledig |
| S4 *Algebra*, *Polynomials* (ontbinden), *Pascal's triangle*, (a + b)ⁿ | 2g Veeltermen H1-H2; 3g Telproblemen H2-H3 | 5; 3g 2-4 | deels: Pascal en het binomium pas in de 3de graad |
| S4 *Algebra*, *Power function* y = a·xⁿ | 3g Algemene functies H2 (basisfuncties) | 3g 1-4 | ontbreekt in de 2de graad |
| S4 *Algebra*, *Simple quadratic equations* | 2g Tweedegraadsfuncties H3 | 2-5 | volledig |
| S4 *Geometry*, *Properties of right-angled triangles* (zwaartelijn, omgeschreven cirkel) | 2g De cirkel H1 (Thales); 2g Gelijkvormigheid H2 (zwaartelijnen) | 4-5 (De cirkel is een keuze) | deels |
| S4 *Geometry*, *Pythagoras* (ook het omgekeerde), *Trigonometric ratios* | 2g Driehoeksmeting | 1-5 | volledig |
| S4 *Geometry*, *Properties of the circle* (boog, sector, koorde, raaklijn, ingeschreven rechthoekige driehoek) | 2g De cirkel H1-H2 | 4-5 (keuze) | deels: de oppervlakte van een sector staat pas in 3g Goniometrische functies H1 |
| S4 *Geometry*, *Enlargement*, *Congruent and similar*, *Intercept theorem* | 2g Gelijkvormigheid H1-H2 | 4-5 | volledig |
| S4 *Geometry*, *Numbers and points on a plane: coordinate and vectors* | 2g Vectoren H1-H2 | 4-5 | volledig |
| S4 *Geometry*, *Vectors and transformations* | 2g Vectoren H1 | 4-5 | deels: transformaties die vectoren behouden, ontbreken |
| S4 *Statistics* (ook histogram met ongelijke klassen, verdelingen vergelijken) | 2g Statistiek H1-H3 | 1-5 | volledig (meetniveaus: zie 4 lestijden) |
| S4 *Statistics*, *Probability* | 3g Kansrekenen H1 | 3g 1-4 | ontbreekt in de 2de graad |
| S5 *Algebra*, *Powers* (rationale exponenten en wortels) | 3g Exponentiële en logaritmische functies H1; 2g Reële getallen H3 (derdemachtswortels, pakket 5) | 3g 1-8 | deels in de 2de graad |
| S5 *Algebra*, *Quadratic models* (drie vormen, kwadraat afsplitsen, discriminant, tekenschema, snijpunt van rechte en parabool) | 2g Tweedegraadsfuncties H1-H4 | 2-5 | volledig (na te kijken: kwadraat afsplitsen staat vooral in de Kernvaardigheden) |
| S5 *Algebra*, *Exponential (growth) models* | 3g Exponentiële en logaritmische functies H1 | 3g 1-8 | ontbreekt in de 2de graad |
| S5 *Algebra*, *Introduction of logarithms* | 3g Exponentiële en logaritmische functies H2 | 3g 1-8 | ontbreekt in de 2de graad |
| S5 *Algebra*, *Periodic models* (sin, cos en tan op ℝ, a·sin(b(x + c)) + d) | 3g Goniometrische functies H3 | 3g 1-8 | ontbreekt in de 2de graad |
| S5 *Algebra*, *Algorithm and program notions* | – | – | **ontbreekt** |
| S5 *Geometry*, *Measure of angles* (radialen, eenheidscirkel, verwante hoeken, grondformule) | 2g Goniometrie H1 (in graden); 3g Goniometrische functies H1 | 4-5; 3g 1-8 | deels in de 2de graad |
| S5 *Geometry*: goniometrische vergelijkingen | 3g Goniometrische functies H4 | 3g 1-8 | ontbreekt in de 2de graad |
| S5 *Geometry*: som- en verdubbelingsformules | 3g Goniometrische functies H2 | 3g 3-4 | ontbreekt in de 2de graad |
| S5 *Geometry*: sinusregel, cosinusregel, oppervlakte | 2g Goniometrie H2 | 4-5 | volledig |
| S5 *Geometry*, *Vectors in two dimensions* (basis, inproduct, loodrecht, afstand) | 2g Vectoren H2; 2g Analytische meetkunde H2 | 4-5; AM 5 | volledig in pakket 5 |
| S5 *Geometry*, *Lengths and distances in 3D objects* | 2g Driehoeksmeting H1 | 1-5 | volledig |
| S5 *Statistics*, *Probability* (kanswetten, voorwaardelijk, onafhankelijk) | 3g Kansrekenen H1-H2 | 3g 1-4 | ontbreekt in de 2de graad |
| S5 *Statistics*, *Sampling*, *Inference*, onderzoekscyclus | 3g Statistiek H1; 3g Onderzoekscompetentie | 3g 1-8; 2-4 | ontbreekt in de 2de graad |
| S5 *Statistics*, *Data set characteristics* (standaardafwijking, lineaire transformatie van gegevens) | 2g Statistiek H2 | 1-5 | deels: het effect van een lineaire transformatie is na te kijken |

### 2.5 S6-S7, 3 lestijden (2021-01-D-52)

| Jaar, topic, subtopic | Axiomath | Pakket | Dekking |
|---|---|---|---|
| S6 *Analysis*, *Function* (domein, bereik, stijgen, teken, \|f\| van een grafiek) | 3g Algemene functies H1-H2 | 1-4 | volledig (\|f\| is na te kijken) |
| S6 *Analysis*, *Rate of change*, *Derivative* (gemiddeld en ogenblikkelijk, raaklijn, machtsregel) | 3g Afgeleiden H2 (pakket 1-3), 3g Limieten en afgeleiden (4) | 1-4 | volledig |
| S6 *Analysis*, *Applications of derivatives* (stijgen, extrema, optimaliseren) | 3g Afgeleiden H4 | 1-3 | volledig |
| S6 *Analysis*, *Periodic modelling* | 3g Goniometrische functies H3 | 1-8 | volledig |
| S6 *Statistics*, *Combinatorics* (nᵏ, n!, variaties, combinaties) | 3g Telproblemen H1-H2 | 2-4 (in 2-3 alleen GO!) | volledig in pakket 2-4; ontbreekt in pakket 1 |
| S6 *Statistics*, *Probability* (kanswetten, onafhankelijk, Bayes) | 3g Kansrekenen H1-H2 | 1-4 | volledig |
| S6 *Statistics*, *Random variables* (discreet, E en σ, Bernoulli, binomiaal) | 3g Kansrekenen H3-H4 | **alleen 4** | volledig in pakket 4; ontbreekt in pakket 1-3 |
| S6 *Statistics*, *Overview of models* | 3g Onderzoekscompetentie H2 (modelleren) | 2-4 | deels |
| S7 *Analysis*, *Exponential and logarithmic functions* (eˣ, ln, omzetten) | 3g Exponentiële en logaritmische functies H1-H3; 3g Afgeleiden H3 (afgeleide van eˣ en ln) | 1-4; H3 Afgeleiden 2-3 | volledig in pakket 2-4 |
| S7 *Analysis*, *Exponential and logarithmic models* (ook een begrensd, logistisch model) | 3g Exponentiële en logaritmische functies H1-H2; 3g Differentiaalvergelijkingen H3 | 1-4; 4 | deels: het logistisch model alleen in pakket 4 |
| S7 *Analysis*, *Area under a graph* (benaderen met rechthoeken) | 3g Integralen H1 | 2-4 | volledig |
| S7 *Analysis*, *Integral calculus* (primitieve, bepaalde integraal, oppervlakte, ook tussen twee grafieken) | 3g Integralen H2 | 2-4 | volledig |
| S7 *Analysis*, *Integral calculus as a tool* (beweging, hoeveelheid uit een debiet, booglengte, omwentelingsvolume) | 3g Integralen H4 | 2-4 | volledig |
| S7 *Statistics*, *Bivariate statistics* (spreidingsdiagram, gemiddeld punt, r, regressielijn) | 2g Spreidingsdiagrammen H1-H2; 3g Lineaire regressie (4) | 2g 2-5 | volledig met het handboek van de 2de graad |
| S7 *Statistics*, *Random variables* (continu, normale verdeling, 68-95-99,7) | 3g Statistiek H2 | 1-4 | volledig |
| S7 *Statistics*, *NHST* (toets voor een binomiaal model, fouten van soort 1 en 2) | 3g Statistiek H3 | 1-4; exact binomiaal alleen 4 | volledig in pakket 4; in pakket 1-3 deels (normale benadering) |

**Wat pakket 2 meer heeft dan deze cursus:** Matrices, Rijen, Rationale functies, betrouwbaarheidsintervallen (Statistiek H4), logaritmische functies en ongelijkheden (Exponentiële en logaritmische functies H3), de kettingregel voor goniometrische functies, de goniometrische vergelijkingen (Goniometrische functies H4) en het binomium (Telproblemen H3).

### 2.6 S6-S7, 5 lestijden (2021-01-D-53)

| Jaar, topic, subtopic | Axiomath | Pakket | Dekking |
|---|---|---|---|
| S6 *Algebra*, *Introduction to complex numbers* | 3g Complexe getallen H1-H2 | 3-4 | volledig |
| S6 *Algebra*, *Sequences* (expliciet en recursief, monotoon, limiet) | 3g Rijen H1 en H4 | 1-4; H4 alleen 4 | volledig in pakket 4 |
| S6 *Analysis*, *Introduction to real functions* (domein, pariteit, periodiek, samenstellen, inverse, transformaties) | 3g Algemene functies H1-H3 | 1-4 | volledig |
| S6 *Analysis*, *Limits* (eenzijdig, in oneindig, asymptoten) | 3g Limieten en afgeleiden H1; 3g Rationale functies H2 | 4; 2-4 | volledig |
| S6 *Analysis*, *Differentiation* (definitie, rekenregels, kettingregel, tweede afgeleide, raaklijn) | 3g Limieten en afgeleiden H2-H3 | 4 | volledig |
| S6 *Analysis*, *Application of limits and derivatives* (asymptoten, extrema, hol en bol, buigpunten, optimaliseren) | 3g Limieten en afgeleiden H4 | 4 | volledig |
| S6 *Analysis*, *Exponential and Logarithms* (e als oplossing van y′ = y, rekenregels, vergelijkingen en ongelijkheden, verloop) | 3g Exponentiële en logaritmische functies H1-H3; 3g Differentiaalvergelijkingen H2 | 1-4; 4 | volledig |
| S6 *Geometry*, *Vectors model for 2D space* (vector-, parameter- en cartesiaanse vergelijking, afstanden, cirkel, hoek, loodrechte projectie) | 2g Analytische meetkunde H1-H3 | 2g 5 | volledig (met een handboek van de 2de graad) |
| S6 *Geometry*: snelheidsvector van een bewegend punt | 3g Krommen en meetkundige plaatsen H1 | 4 | volledig |
| S6 *Statistics*, *Combinatorics* (ook combinaties met herhaling, Pascal, het binomium van Newton, somteken) | 3g Telproblemen H1-H3; 3g Rijen H3 | 2-4 | volledig |
| S6 *Statistics*, *Probability* (ook totale kans en Bayes) | 3g Kansrekenen H1-H2 | 1-4 | volledig |
| S6 *Statistics*, *Discrete distributions* (kansfunctie, verdelingsfunctie, E, Var, binomiaal, binomiale benadering) | 3g Kansrekenen H3-H4; 3g Kansverdelingen H1 | 4 | volledig |
| S7 *Algebra*, *Complex numbers* (modulus, argument, drie vormen, n-de machtswortels) | 3g Complexe getallen H3-H4 | 4 | deels: de exponentiële vorm r·e^(iθ) ontbreekt |
| S7 *Algebra*, *Sequences: arithmetic and geometric* (ook sommen en het somteken) | 3g Rijen H2-H3 | 1-4 | volledig |
| S7 *Analysis*, *Study of real functions* (onbepaalde vormen, schuine asymptoten) | 3g Limieten en afgeleiden H1 en H4; 3g Rationale functies H2 | 4 | volledig |
| S7 *Analysis*, *Integration* (eigenschappen, partiële integratie, substitutie, oneigenlijk, oppervlakte, omwentelingsvolume) | 3g Integralen H1-H4 | 3-4 | volledig |
| S7 *Geometry*, *Vectors model for 3D spaces*: coördinaten, rechten, vlakken, snijden, loodrechte projectie, afstanden, hoeken | 3g Ruimtemeetkunde H1-H4 | 4 | volledig (de afstand tussen evenwijdige rechten en de hoek tussen een rechte en een vlak zijn na te kijken) |
| S7 *Geometry*: vectorieel product, gemengd product, oppervlakte en volume ermee | – | – | **ontbreekt** |
| S7 *Statistics*, *Bivariate statistics* (kleinste kwadraten, r, andere modellen, determinatiecoëfficiënt) | 3g Lineaire regressie H1-H3 | 4 | volledig |
| S7 *Statistics*, *Continuous distributions*: begrip, dichtheidsfunctie, verdelingsfunctie, E en Var met integralen | 3g Statistiek H2 (van histogram naar dichtheid) | 1-4 | deels: een algemene dichtheidsfunctie met integralen, en E en Var ervan, ontbreken |
| S7 *Statistics*: normale verdeling, standaardiseren, een model aanpassen aan gegevens | 3g Statistiek H2 | 1-4 | volledig |

De suggesties in kolom 4 (Euler, Newton, bisectie, Monte Carlo, Poisson, de exponentiële verdeling, de centrale limietstelling) staan grotendeels in 3g Numerieke methodes, Differentiaalvergelijkingen, Kansverdelingen en Statistiek H3 (pakket 4). De exponentiële verdeling en Monte Carlo ontbreken.

### 2.7 *Advanced Mathematics* (2021-01-D-54)

| Jaar, topic, subtopic | Axiomath (alles pakket 4) | Dekking |
|---|---|---|
| S6 *Foundations*, *Set theory* (deelverzameling, De Morgan, machtsverzameling, cartesisch product, kardinaliteit, aftelbaar) | 2g Logica H1 (De Morgan voor uitspraken) | **ontbreekt** grotendeels |
| S6 *Foundations*, *Vocabulary, reasoning and proof* (waarheidstabellen, kwantoren, bewijsmethodes, inductie) | 3g Logica en bewijzen H1-H3; 3g Predicatenlogica | volledig |
| S6 *Foundations*, *Relations and functions* (orde- en equivalentierelaties, injectief, surjectief, bijectief, ladenprincipe) | 3g Algemene functies H3 (inverse); 3g Vectorruimten H3 | deels: relaties en het ladenprincipe ontbreken |
| S6 *Arithmetic* (euclidische deling, congruenties, priemgetallen, ggd, Bézout, Gauss, Euclides, Fermat, RSA) | 3g Getaltheorie H1-H4 | volledig |
| S6 *Linear algebra*, *Vector spaces*, *Dimension* | 3g Vectorruimten H1-H2 | volledig |
| S6 *Linear algebra*, *Basic concepts of matrices*, *Operations*, inverse, Gauss | 3g Matrices H1-H3 | volledig (blokmatrices: na te kijken) |
| S6 *Analysis*, *Classical theorems* (continuïteit, afgeleide van een inverse functie, tussenwaardestelling, Rolle, middelwaardestelling, Lipschitz, dekpunten) | 3g Limieten en afgeleiden H1 en H4; 3g Numerieke methodes H2; 3g Iteraties en fractalen H1 | deels: de afgeleide van een inverse functie, de middelwaardeongelijkheid en Lipschitz ontbreken |
| S7 *Linear algebra*, *Finite-dimensional vector spaces and linear transformations* (kern, beeld, matrix, basisverandering) | 3g Vectorruimten H3; 3g Eigenwaarden en eigenvectoren H3 | volledig |
| S7 *Linear algebra*, *Determinants* (Sarrus, cofactoren, eigenschappen, rang, adjunct-matrix, Rouché-Frobenius, Cramer) | 3g Matrices H2-H3 | deels: de ontwikkeling naar cofactoren, de adjunct-matrix en Rouché-Frobenius ontbreken |
| S7 *Analysis*, *Taylor and Maclaurin* (restterm van Lagrange en Peano) | 3g Reeksen H3 | volledig (de vorm van Peano is na te kijken) |
| S7 *Analysis*, *Integration techniques* (bgtan en bgsin, splitsen, recursieformules) | 3g Integratiemethodes H1-H2; 3g Integralen H3 | volledig |
| S7 *Analysis*, *Differential equations* (lineair, 1ste en 2de orde, constante coëfficiënten) | 3g Differentiaalvergelijkingen H3-H4 | volledig |
| Keuze: algebraïsche structuren | 3g Groepen; 3g Groepentheorie | volledig |
| Keuze: algoritmen en programmeren | – | ontbreekt |
| Keuze: toepassingen van integralen | 3g Integratiemethodes H3 | volledig |
| Keuze: AI en machine learning | 3g Multivariate statistiek (raakt het) | ontbreekt |
| Keuze: barycentrische en affiene meetkunde | 3g Affiene en projectieve meetkunde H1 | deels (geen barycentrische coördinaten) |
| Keuze: klassieke meetkunde | 2g Gelijkvormigheid, De cirkel | deels |
| Keuze: betrouwbaarheidsintervallen, toetsen, chi-kwadraat | 3g Statistiek H3-H4; 3g Kansverdelingen H3-H4 | volledig |
| Keuze: kegelsneden | 3g Kegelsneden | volledig |
| Keuze: beschrijvende meetkunde | – | ontbreekt |

### 2.8 Dekking in cijfers

Geteld uit de tabellen hierboven: volledig telt 1, deels ½, ontbreekt 0, per subtopic en niet per leerdoel. Het is een **ruwe schatting**. Bij *Advanced* telt alleen het verplichte deel.

| Cursus | Met het best passende pakket alleen | Met de aanvullingen uit [2.2](#22-welk-pakket-past) |
|---|---|---|
| S4-S5, 4 lestijden | ongeveer 65 % (2g pakket 4; 18 van 27) | ongeveer 90 % (24 van 27) |
| S4-S5, 6 lestijden | ongeveer 55 % (2g pakket 5; 19 van 34) | ongeveer 90 % (31 van 34) |
| S6-S7, 3 lestijden | ongeveer 80 % (3g pakket 2; 12,5 van 16) | ongeveer 95 % (15 van 16) |
| S6-S7, 5 lestijden | ongeveer 90 % (3g pakket 4 met 2g Analytische meetkunde; 19 van 21) | idem |
| *Advanced*, verplicht deel | ongeveer 80 % (uitbreidingen van 3g pakket 4; 9,5 van 12) | idem |

Van de negen keuzeonderwerpen van *Advanced* zijn er vier volledig gedekt (algebraïsche structuren, toepassingen van integralen, intervallen en toetsen, kegelsneden) en twee deels. Een leerkracht kiest er twee, dus dat volstaat.

Wat de cijfers niet tonen: bij 4 en 6 lestijden ontbreken in de 2de graad vooral hele topics (kansrekenen, exponentiële groei, goniometrische functies), die als hoofdstuk in de 3de graad bestaan. Het verschil tussen de twee kolommen is dus vooral een kwestie van welke handboeken je naast elkaar legt.

### 2.9 Wat Axiomath meer heeft

Wat een Europese School niet nodig heeft (wel bruikbaar als verdieping):

- **2de graad:** Logica H1-H2 (behalve als voorbereiding op *Advanced*), Ruimtemeetkunde (onderlinge ligging zonder coördinaten), Grafen, Telproblemen als apart handboek, de constructies met passer en liniaal (Gelijkvormigheid H3), Veeltermen H2-H3 (reststelling, rationale vormen) voor 4 lestijden.
- **3de graad, naast 3 lestijden:** zie het einde van [2.5](#25-s6-s7-3-lestijden-2021-01-d-52).
- **3de graad, naast 5 lestijden:** Matrices (die zitten alleen in *Advanced*), Financiële algebra, Lineair programmeren, Kegelsneden, Oppervlakken, Krommen en meetkundige plaatsen, Iteraties en fractalen, Multivariate statistiek, Kansverdelingen H3-H4, Reeksen H1-H2 en de betrouwbaarheidsintervallen. Een deel daarvan dient wel voor *Advanced*.

## 3 Praktisch

### 3.1 Taal

- Axiomath bestaat alleen in het Nederlands. Voor de Nederlandstalige afdeling is dat juist goed, want de les wiskunde gebeurt daar in het Nederlands.
- De leerplannen en het formularium bestaan niet in het Nederlands. Een leerling die het drietalige formularium gebruikt, of van afdeling wisselt, heeft baat bij een woordenlijst Nederlands-Engels-Frans-Duits van de begrippen.
- De Nederlandstalige afdeling heeft leerlingen en leerkrachten uit Vlaanderen en uit Nederland. Axiomath gebruikt Vlaamse termen: *rekentoestel* (in Nederland *rekenmachine*), *toevalsvariabele* (*stochast*), *richtingscoëfficiënt*, *tweedegraadsvergelijking* (*kwadratische vergelijking*), *goniometrische cirkel* (*eenheidscirkel*). Dat is geen hinder, maar een korte lijst helpt.

### 3.2 Notatie

| Wat | Axiomath | Leerplannen en formularia van de Europese Scholen | Gevolg |
|---|---|---|---|
| Decimaalteken | komma (`0{,}5`) | de tekst gebruikt een punt, de voorbeeldexamens (ook in het Engels) een komma | geen probleem in de Nederlandstalige afdeling |
| Intervallen | Vlaams: ]a, b[ | Engels meestal (a, b), soms ]−π; π]; in Nederland ⟨a, b⟩ | kort uitleggen; de leerkrachtenversie zegt het al |
| Logaritme | log_a x, log, ln | log_a x, log, ln (formularium) | hetzelfde; in Nederland schrijft men ᵃlog x |
| Inverse goniometrische functies | bgsin, bgcos, bgtan | arcsin, arccos, arctan (*Advanced*); sin⁻¹ op het toestel | vermelden |
| Voorwaardelijke kans | P(A \| B) | P(A \| B) en P_B(A) | P_B(A) vermelden |
| Telproblemen | V_n^k, C_n^k en de binomiaalcoëfficiënt | n!/(n − k)!, (n boven k) | de notatie V en C is Vlaams: vermelden |
| Vectoren | pijl boven de letters | pijl, ook vetgedrukt | hetzelfde |

### 3.3 Rekentoestel en ICT

- De handboeken noemen de **TI-84** (soms Casio) en **GeoGebra**, en een rekenblad. De TI-84 is een grafisch rekentoestel zonder CAS, zoals de Europese Scholen vanaf S5 vragen. GeoGebra is in de klas daar de standaard. Het past dus.
- In S4 is bij toetsen alleen een wetenschappelijk rekentoestel toegelaten. Opgaven in 2g-handboeken die een grafisch rekentoestel vragen, zijn in S4 klaswerk.
- De opdeling **met en zonder hulpmiddel** is bij de Europese Scholen streng (aparte examendelen). In Axiomath staat bij een oefening niet of een rekentoestel mag. Het label `ict` in de oefeningenbank (bij ongeveer 300 oefeningen van de handboeken en de oefenbundels; de handboeken alleen hebben er ruim 10 000) zegt alleen dat ICT nodig is, niet dat het verboden is.
- Programmeren is in S5 verplicht (4 en 6 lestijden). Axiomath heeft dat niet. In S6-S7 komt programmeren alleen als suggestie voor, en in *Advanced* als keuze.

### 3.4 Oefenen in de stijl van het examen

Wat de oefeningenbank al heeft: niveaus, `tags`, en vragen van het type waar of niet waar, fout zoeken en contexten. Alles heeft antwoorden, en de oefenbundels hebben veel drill. Wat ontbreekt voor het BAC:

- een veld dat zegt of een oefening **zonder hulpmiddel** gemaakt moet worden, of **met** een grafisch rekentoestel;
- **lange vragen in één context** over meerdere hoofdstukken (25 punten in de cursus van 3 lestijden). De Koppel-oefeningen van de 3de graad komen het dichtst in de buurt;
- **punten per deelvraag** en de koppeling met de zes competenties. De sleutelwerkwoorden staan bij de Europese Scholen in het vet;
- een **proefexamen per cursus** in de vorm van het BAC.

### 3.5 Licentie en beschikbaarheid

- De inhoud valt onder CC BY-NC-SA 4.0, de code onder PolyForm Noncommercial. Een school mag de handboeken gebruiken, afdrukken en aanpassen voor de les, met bronvermelding. Bewerkingen deelt ze onder dezelfde licentie. Er geldt **geen geografische beperking**: een school in Luxemburg, Duitsland of Italië mag het evengoed. Verkopen, of opnemen in een betaald aanbod, mag niet zonder toestemming. Ook een erkende Europese School (*Accredited European School*) die schoolgeld vraagt, gebruikt de handboeken in de les volgens ons niet commercieel. Bij twijfel vraagt de school het via een issue, zoals `LICENSE.md` zegt.
- De PDF's staan op axiomath.be. Er is geen licentie per toestel nodig, wat het probleem met de digitale licentie van Plantyn oplost.
- Bijna alle handboeken zijn nog een eerste of tweede versie, nog niet nagelezen door leerkrachten. Dat moet de leerkracht weten.

## 4 Hiaten: voorstellen

Alleen voorstellen, niet gebouwd. Gerangschikt naar wat een leerkracht van een Europese School het meest helpt. De grootte is ruw: een *sectie*, een *hoofdstuk* of een *cursus*.

1. **Een leeswijzer per cursus van de Europese Scholen** (klein: één pagina per cursus, vijf in totaal). Per jaar en per topic de handboeken en hoofdstukken uit [deel 2](#2-naast-axiomath), in de volgorde van het leerplan, met wat ontbreekt. Dat lost het grootste verschil op, de volgorde: de leerstof van S5 zit verspreid over handboeken van de 2de en de 3de graad. Dit kan met de hand, of later als studiewijzer uit `Studiewijzers/` met een eigen "richting" per cursus. *Vraag:* willen we de Europese Scholen in `koepels.yaml` of op de site, of alleen als document?
2. **Kansrekenen voor S4-S5** (een cursus van twee hoofdstukken in de 2de graad, of een keuze uit de bron van 3g Kansrekenen H1-H2). Kansrekenen komt in alle vier de jaren van de Europese Scholen terug, maar Axiomath heeft het in de 2de graad niet. Het leerplan van de 2de graad vraagt het niet, dus het is extra werk voor alleen deze doelgroep. *Vraag:* een nieuw handboek in de 2de graad, of het handboek Kansrekenen van 3g pakket 1 aanraden?
3. **Oefenen in de stijl van het BAC, met en zonder hulpmiddel** (een veld in de bank en per cursus een proefexamen; ongeveer een hoofdstuk per cursus). Een veld `hulpmiddel: geen | rekentoestel` in de oefeningenbank helpt ook Vlaamse leerkrachten bij toetsen. Daarbij komt per cursus een bundel met een deel A (korte vragen zonder hulpmiddel) en een deel B (lange contextvragen met het grafisch rekentoestel). *Vraag:* hoort zo'n veld bij de geplande toetsen uit de bank?
4. **Een hoofdstuk programmeren en algoritmen** (een hoofdstuk, in de 2de graad). Een programma opbouwen in deelproblemen, variabelen, voorwaarden en lussen, met wiskundige voorbeelden (de methode van Heron, een rij, een simulatie). Verplicht in S5 en een keuze in *Advanced*. In Vlaanderen hoort het bij ICT en STEM, niet bij het leerplan wiskunde. *Vraag:* doen we dat, en in welke taal (Python)?
5. **Drie secties voor de cursus van 5 lestijden** (drie secties). Het vectorieel product en het gemengd product (bij 3g Ruimtemeetkunde H4), de exponentiële vorm r·e^(iθ) (bij 3g Complexe getallen H3), en continue toevalsvariabelen met een dichtheidsfunctie, met E en Var via integralen (bij 3g Statistiek H2 of 3g Integralen H4). Dat zijn alle drie verplichte delen van het BAC, en ze passen ook als extra in pakket 4.
6. ***Advanced*: verzamelingen, relaties en functies** (een hoofdstuk, bij 3g Logica en bewijzen). Verzamelingen, machtsverzameling, cartesisch product, aftelbaarheid, equivalentie- en orderelaties, injectief, surjectief en bijectief, het ladenprincipe. Ook nuttig voor Predicatenlogica en Groepen.
7. ***Advanced*: determinanten en klassieke stellingen** (twee secties). De ontwikkeling naar een rij met cofactoren, de adjunct-matrix en de stelling van Rouché-Frobenius (bij 3g Matrices H3). De afgeleide van een inverse functie, de middelwaardeongelijkheid en Lipschitz-functies (bij 3g Limieten en afgeleiden H4).
8. **Kleine hiaten in S4-S5** (vijf korte secties of extra's). Meetniveaus interval en ratio, de cumulatieve frequentiepolygoon, het effect van een lineaire transformatie op gemiddelde en standaardafwijking (2g Statistiek), de oppervlakte van een cirkelsector en de formules voor oppervlakte en volume van kegel en bol (2g De cirkel, Driehoeksmeting).
9. **Woordenlijst en notatieblad** (klein). Nederlands-Engels-Frans-Duits, met de Vlaamse en de Nederlandse termen en de notaties van [3.2](#32-notatie).

Niet voorgesteld: de keuzeonderwerpen AI en machine learning en beschrijvende meetkunde van *Advanced*, en de suggesties in kolom 4 (geen verplichte leerstof).

## 5 Wat niet nagegaan is

- **Geen Nederlandse versie van de leerplannen gevonden.** Alleen Engels, Frans en Duits. Gelezen is de Engelse versie.
- **In welke taal het schriftelijk BAC wiskunde verschijnt** (in de taal van de afdeling of in een werktaal), staat niet in de gelezen documenten. Niet gevonden.
- **Het memorandum over het hulpmiddel** (2026-04-M-2-en) staat niet op de gelezen pagina's van eursc.eu. We lazen een kopie op de site van een school. De referentie en de inhoud zijn consistent met de examenregeling, maar de vindplaats is niet officieel. Het onderliggende document 2022-05-D-45 en de regeling voor summatieve evaluatie in S4-S6 (2022-12-D-19) zijn niet gelezen.
- **Of er een herziening van S4-S5 op komst is**, is niet bekend. Op de site staat alleen de versie van 2019.
- **De dekking is een schatting** per subtopic, niet per leerdoel. Waar een tabel "na te kijken" zegt, is het hoofdstuk niet volledig gelezen.
- **Hoeveel Nederlandstalige afdelingen er zijn**, en of de leerkrachten daar uit Vlaanderen of Nederland komen, is niet onderzocht.
