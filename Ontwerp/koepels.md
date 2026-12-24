# Koepels en leerplannen

Welke richting in welke koepel welke wiskunde krijgt, in de 2de en de 3de graad doorstroom, en wat dat betekent voor de handboeken. De dubbele finaliteit en de arbeidsmarkt staan [onderaan](#dubbele-finaliteit-en-arbeidsmarkt). Stand van 15 november 2026, aangevuld op 1 december 2026 (versies van KOV, cluster 06.11, POV, GO! D/A, constructies en telproblemen bij GO!). De gegevens voor de website staan in [Handboeken/koepels.yaml](../Handboeken/koepels.yaml); dit document legt ze uit.

Er staat hier geen leerplantekst: alleen nummers, de namen van clusters en een eigen korte omschrijving van de inhoud. Lees de leerplannen zelf bij de koepel (bronnen onderaan).

## Kort

- **Eén reeks volstaat.** Alle koepels bouwen op dezelfde doelen van de Vlaamse overheid. De verschillen zitten in welke richting welk pakket krijgt, en in een beperkt aantal eigen doelen per koepel.
- **De pakketten van Axiomath zijn de clusters van het decreet.** Pakket 2 (B+S), 3 (B+S') en 4 (B+S'') in de 3de graad vallen samen met de clusters 06.05, 06.04 en 06.08. Wat er per koepel bij moet, zijn een paar modules, geen nieuwe reeks.
- **De website kiest per graad, koepel en richting:** eerst de verplichte handboeken, daarachter apart de keuzes en de uitbreidingen.
- **De kopieën van een cursus in de verschillende pakketten zijn nu voor 99 à 100 % gelijk.** Alleen de leerplanverwijzingen in de leerkrachtennoten verschillen. Eén bron per cursus, met de koppeling aan pakket en koepel als gegevens, ligt dus voor de hand (zie [Werkwijze](#werkwijze-één-bron-per-cursus)).

## De netten en hun aandeel

| Net | Koepel | Leerlingen gewoon secundair, 2021-2022 | Aandeel |
|---|---|---|---|
| Vrij gesubsidieerd | vooral Katholiek Onderwijs Vlaanderen (KOV) | 322.471 | 71,4 % |
| Gemeenschapsonderwijs | GO! | 94.675 | 21,0 % |
| Officieel gesubsidieerd, gemeente en stad | OVSG | 19.786 | 4,4 % |
| Officieel gesubsidieerd, provincie | POV | 14.957 | 3,3 % |
| **Totaal** | | **451.889** | |

Bron: Statistisch jaarboek van het Vlaams onderwijs 2021-2022, de laatste editie als PDF. Het vrij net omvat ook scholen buiten KOV (methodescholen, Steiner, andere levensbeschouwingen). Recentere cijfers van de koepels zelf: KOV 334.027 leerlingen in het gewoon voltijds secundair (oktober 2024), GO! 99.351 (2026-2027), OVSG 20.957 (2025-2026). **OVSG en POV samen zijn dus ongeveer 8 %, GO! ongeveer 21 %.**

**OVSG heeft geen eigen leerplannen meer voor de 2de en 3de graad.** Een stedelijke of gemeentelijke school kiest via de gemeenteraad de leerplannen van GO!, KOV of POV. Op de website kiest een OVSG-school dus eerst welk leerplan ze volgt. POV heeft wel eigen leerplannen en doelenpakketten per richting.

## Hoe de koepels hun leerplannen opbouwen

| | KOV | GO! | POV |
|---|---|---|---|
| Eenheid | een vakleerplan wiskunde per pakket | één leerplan basisvorming voor alle vakken, plus een leerplan per studierichting | een leerplan per wetenschapsdomein, plus een doelenpakket per richting |
| Basis en specifiek | samen in één leerplan | in twee documenten | in twee documenten |
| Nummers | eigen LPD-nummers per leerplan, keuzedoelen met `K` | `BV2_06.xx`, `BV3_06.xx` (basis), `WD2_06.xx.yy`, `WD3_06.xx.yy` (specifiek), `OP2_WI.xx` (optiepakket) | `SV06.xx` |
| Eigen doelen | doelen met een `+`, keuzedoelen, wenken "extra", aparte leerplannen (Statistiek, Complementair) | GO!-doelen (een doel zonder nummer van de overheid), optiepakketten | doelen met het label "Pro" |
| Beheersingsniveau | in het werkwoord | per doel: begrijpen, toepassen, analyseren, … | per doel, volgens Bloom |

Alle koepels verwijzen naar de nummers van de overheid: de minimumdoelen van de basisvorming (MD 06.xx) en de specifieke minimumdoelen of cesuurdoelen per cluster (06.xx.yy). **Die nummers zijn de gemeenschappelijke sleutel.**

## De clusters van het decreet

Elke richting krijgt van de overheid nul, één of twee wiskundeclusters bovenop de basisvorming. Ik leidde ze af uit de tabellen in de GO!-leerplannen die de doelen aan de nummers van de overheid koppelen, en controleerde ze met de labels in de doelenpakketten van POV en met de indeling van KOV.

**3de graad**

| Cluster | Inhoud in het kort |
|---|---|
| 06.08 Gevorderde wiskunde (39 doelen) | analyse met limieten, afgeleiden en integralen (ook booglengte en omwentelingslichamen), matrices met determinant en rang, complexe getallen, vectoren en analytische ruimtemeetkunde, goniometrische formules, telproblemen, binomiale verdeling, hypothesetoetsen, algebraïsche structuur, bewijzen (ook volledige inductie) |
| 06.04 Uitgebreide wiskunde in functie van wetenschappen (27) | functies, afgeleiden en integralen, matrices, complexe getallen, vectoren in het vlak, goniometrische formules, hypothesetoetsen |
| 06.05 Uitgebreide wiskunde in functie van economie (18) | functies, afgeleiden en integralen (veeltermen), matrices en matrixmodellen, Gauss-Jordan, hypothesetoetsen |
| 06.01 Statistiek (6) | telproblemen, spreidingsdiagram en regressie, binomiale verdeling, betrouwbaarheidsintervallen, hypothesetoetsen, grote datasets met software |
| 06.02 Pakket uit statistiek (2) | betekenis van een hypothesetoets, spreidingsdiagram |
| 06.11 Toegepaste ruimtemeetkunde (1) | het verband tussen een ruimtelijke situatie en haar tekeningen in het vlak; GO! realiseert dit in de andere vakken van de richting, KOV in het vakleerplan van de richting (zie hieronder) |
| 06.03 Beschrijvende statistiek (D/A) | het spreidingsdiagram; bij KOV alleen in B+S'' D/A (Biotechnologische en chemische technieken), bij GO! in de meeste STEM-richtingen van D/A (zie [onderaan](#dubbele-finaliteit-en-arbeidsmarkt)) |

**Waar KOV 06.11 realiseert** (nagegaan op 1 dec 2026): niet in een wiskundeleerplan (de wiskundeleerplannen van KOV noemen alleen MD 06.11 van de basisvorming), maar in het vakleerplan van de richting: Architecturale vorming III-ArVo-d (LPD 12), Beeldende vorming III-BeVo-d (LPD 11, rubriek 4.4), Audiovisuele vorming III-AuVo-d (LPD 13, rubriek 4.5), en in D/A Architectuur en interieur III-ArIn-da (LPD 7 en 15) en Bouwtechnieken III-Bou-da (LPD 26). Alle versie oktober 2024, behalve III-ArIn-da (januari 2024). Voor Axiomath vraagt dat dus geen eigen handboek.

**2de graad** (cesuurdoelen)

| Cluster | Inhoud in het kort |
|---|---|
| 06.04 en 06.08 (9 doelen, dezelfde in beide clusters) | tweedegraadsfuncties, -vergelijkingen en -ongelijkheden, de functie c/x, sinus- en cosinusregel, goniometrische formules voor verwante hoeken, vectoren in het vlak, spreidingsdiagram |
| 06.05 (6) | tweedegraadsfuncties, -vergelijkingen en -ongelijkheden, de functie c/x, spreidingsdiagram |
| 06.07 Pakket uit uitgebreide wiskunde (3) en 06.01 (1) | tweedegraadsfuncties en -vergelijkingen, spreidingsdiagram |

## 3de graad: welke richting wat krijgt

Pakket betekent hier een pakket van Axiomath (3de graad: 1 Basis, 2 B+S, 3 B+S', 4 B+S'').

| Richtingen | Decreet | KOV | GO! | POV |
|---|---|---|---|---|
| Economie-Wiskunde, Grieks-Wiskunde, Latijn-Wiskunde, Technologische wetenschappen en engineering, Wetenschappen-Wiskunde | 06.08 | B+S'' (pakket 4); bij meer dan 6 uur het leerplan Complementair | 06.08 + 10 GO!-doelen | 06.08 |
| Latijn-Wetenschappen, Moderne talen-Wetenschappen, Sportwetenschappen, Topsport-Wetenschappen, Biotechnologische en chemische (STEM-)wetenschappen, Informatica- en communicatiewetenschappen, Mechatronica, Bouw- en houtwetenschappen, Architecturale vorming (+ 06.11) | 06.04 | B+S' (pakket 3) | 06.04 + 9 GO!-doelen | 06.04 |
| Economie-Moderne talen, Bedrijfswetenschappen, Bedrijfsondersteunende informaticawetenschappen, Topsport-Bedrijfswetenschappen, Topsport-Economie | 06.05 | B+S (pakket 2) | 06.05 + 06.01 Statistiek (GO!-doelen) + limieten en asymptoten | 06.05 |
| Humane wetenschappen, Freinetpedagogie | 06.01 (Humane ook 06.07) | Basis + Statistiek (III-Sta-d, 2 graaduren) | 06.01 + **heel 06.05** (GO!-doelen) | 06.01 |
| Welzijnswetenschappen | 06.02 | Basis + Statistiek' (III-Sta'-d, 1 graaduur) | 06.02 + 2 GO!-doelen | 06.02 |
| Grieks-Latijn | geen | Basis | **06.01 + 06.05** (alles GO!-doelen) | niet aangeboden (geen doelenpakket) |
| Latijn-Moderne talen, Moderne talen, Taal- en communicatiewetenschappen | geen | Basis | **06.02** (GO!-doelen) | basis |
| Audiovisuele vorming, Beeldende vorming (06.11), Dans, Muziek, Woordkunst-drama | geen (of 06.11) | Basis | basis | basis (+ 06.11) |

**Wat GO! zelf toevoegt** (de GO!-doelen, in eigen woorden):

- *bij 06.08:* deelbaarheid van gehele getallen en modulorekenen, kegelsneden, de oplosbaarheid van stelsels, veeltermongelijkheden en rationale ongelijkheden, de grafieken van cos en tan, de definitie van de afgeleide, voorwaardelijke kans met de wet van de totale kans en Bayes, de normale benadering van de binomiale verdeling, betrouwbaarheidsintervallen, logica (wetten, omzetting van de implicatie);
- *bij 06.04:* de grafieken van cos en tan, continuïteit, limieten en asymptoten, de definitie van de afgeleide, telproblemen met het binomium van Newton, voorwaardelijke kans en Bayes, de binomiale verdeling, betrouwbaarheidsintervallen;
- *bij 06.05:* limieten en asymptoten, en de cluster 06.01 Statistiek;
- *bij 06.02 en voor de talenrichtingen:* combinaties, voorwaardelijke kans, de betekenis van een hypothesetoets, het spreidingsdiagram.

**De modules van KOV Complementair en GO! 06.08** (nagegaan op 1 dec 2026 in het GO!-leerplan Wetenschappen-wiskunde, versie 31/01/2025; de andere 06.08-richtingen hebben hetzelfde deel wiskunde). Van de 18 modules in pakket 4 vraagt GO! er één grotendeels als verplichte leerstof, de rest blijft uitbreiding:

- **Getaltheorie, hoofdstuk 1-3** (deelbaarheid, Euclides, priemgetallen, modulorekenen) dekt het GO!-doel WD3_06.08.01 (deelbaarheid, Euclidische deling, modulorekenen, priemfactoren). Hoofdstuk 4 (Fermat, Wilson, RSA) gaat verder. Voor GO! hoort Getaltheorie dus bij de verplichte handboeken van pakket 4, net als Kegelsneden (WD3_06.08.11).
- **Logica:** het GO!-doel WD3_06.08.41 (implicatie als disjunctie, De Morgan, dubbele negatie, uitgesloten derde, negatie en volgorde van kwantoren) valt grotendeels samen met hoofdstuk 1 van Logica en bewijzen (pakket 4); Predicatenlogica is niet nodig. Dubbele negatie en de wet van de uitgesloten derde staan daar niet met naam.
- **Kansverdelingen, Lineaire regressie, Multivariate statistiek:** GO! vraagt alleen wat pakket 4 al heeft (binomiale verdeling, de normale benadering ervan, betrouwbaarheidsintervallen, spreidingsdiagram).
- **Groepentheorie, Vectorruimten, Eigenwaarden, Lineair programmeren, Reeksen, Differentiaalvergelijkingen, Numerieke methodes, Integratiemethodes, Iteraties en fractalen, Krommen en meetkundige plaatsen, Oppervlakken, Affiene en projectieve meetkunde, Predicatenlogica:** geen GO!-doel. De integratiemethoden van GO! (substitutie, partiële integratie) staan al in Integralen.
- **Financiële algebra** past niet bij 06.08, wel bij GO! D/A Bedrijfsorganisatie (WD3_06.12, zie [onderaan](#dubbele-finaliteit-en-arbeidsmarkt)), dat in pakket 5 valt.

Ook in het GO!-deel 06.08, maar nog niet in pakket 4: **de regel van de l'Hôpital** (bij het GO!-doel over afgeleiden, WD3_06.08.28; bij KOV B+S'' een extra en in het servicedocument van het "Wiskundeplan" voor 6 uur). Verder vraagt GO! tweedegraadsvergelijkingen met complexe coëfficiënten (staat in Complexe getallen), afgeleiden van cyclometrische functies (alleen in de oefeningen van Limieten en afgeleiden) en continuïteit en limiet formeel (WD3_06.08.25, met de tussenwaardestelling).

**Wat KOV als keuze of uitbreiding heeft:**

- Basis: matrices als keuzedeel (K3, K4), en enkele keuzedoelen in exponentiële functies, goniometrische functies en statistiek (K1, K2, K5).
- B+S en B+S': een keuzedoel bij rationale functies (K1: veeltermvergelijkingen van hogere graad); betrouwbaarheidsintervallen (Statistiek, hoofdstuk 4) zijn daar geen doel. B+S'': een keuzedoel bij statistiek (K1).
- **Complementair (III-WiCo-d)** voor de wiskunderichtingen die meer dan 6 uur geven: een menu met predicatenlogica, kegelsneden, krommen en oppervlakken, euclidische, affiene en projectieve meetkunde, extra integratiemethodes, differentiaalvergelijkingen, reeksen, numerieke methodes, vectorruimten, getaltheorie, lineair programmeren, financiële algebra, iteraties en fractalen, kansverdelingen, regressie en multivariate statistiek.
- Overal: de wenken "extra" bij een leerplandoel.

**POV** volgt in de 3de graad de clusters van het decreet zonder eigen wiskundedoelen. In de databank van POV ([pov.classid.io/website/sapo](https://pov.classid.io/website/sapo), bevraagd op 1 dec 2026, lijsten "Specifieke vorming … [2025]") staat geen lijst voor Grieks-Latijn, Grieks-Wiskunde en Latijn-Wetenschappen (3de graad) en ook niet voor Grieks-Latijn en Freinetpedagogie (2de graad): die richtingen biedt geen provinciale school aan. Moderne talen (3de graad) heeft sinds kort een lijst ("[2026 - nieuw]") zonder wiskundedoelen: alleen de basisvorming, zoals in de tabel. Uren staan niet in de databank.

## 2de graad: welke richting wat krijgt

Pakket betekent hier een pakket van Axiomath in de 2de graad (1 Basis, 2 B+, 3 B+S', 4 B+S, 5 B+S''), zoals in [Handboeken/2de graad/README.md](<../Handboeken/2de graad/README.md>).

| Richtingen | Decreet | KOV | GO! | POV |
|---|---|---|---|---|
| Natuurwetenschappen, Technologische wetenschappen | 06.08 | B+S'' (Technologische wetenschappen ook B+S) | 13 doelen + optiepakket Gevorderde wiskunde | 11 + "Pro"-uitbreiding |
| Economische wetenschappen, Grieks-Latijn, Latijn | 06.04 | B+S of B+S'' | 13 doelen + optiepakket Gevorderde wiskunde | 11 + "Pro"-uitbreiding |
| Moderne talen, Sportwetenschappen, Architecturale en beeldende vorming, Biotechnologische (STEM-)wetenschappen, Bouwwetenschappen, Topsport-Natuurwetenschappen | 06.04 | B+S | 13 doelen | 11 |
| Bedrijfswetenschappen, Topsport-Economie | 06.05 | B+S' | **13 doelen** | 6 |
| Humane wetenschappen | 06.07 + 06.01 | B+ | **13 doelen** | 4 |
| Freinetpedagogie | 06.01 (1 doel) | B+S | **13 doelen** | niet aangeboden (geen doelenpakket) |
| Beeldende en audiovisuele vorming, Dans, Maatschappij- en welzijnswetenschappen, Muziek, Woordkunst-drama | geen | Basis | basis | basis |

- **GO! heeft in de 2de graad maar één specifieke set:** de 9 cesuurdoelen plus 4 GO!-doelen (homothetie, de stelling van Thales, constructies met passer en liniaal, transformaties van grafieken). Elke richting met specifieke wiskunde krijgt die set, ook Humane wetenschappen en Bedrijfswetenschappen, en altijd onder de nummers WD2_06.04.01-13, ook waar het decreet 06.05 of 06.07 zegt. Bij KOV krijgen die richtingen minder.
- **De meetkunde van die set** (nagegaan op 1 dec 2026 in de GO!-leerplannen 2de graad, versie 31/01/2025: Natuurwetenschappen, Latijn, Grieks-Latijn, Economische wetenschappen, Bedrijfswetenschappen, Humane wetenschappen, Moderne talen, Freinetpedagogie; overal dezelfde tekst):
  - WD2_06.04.01: het beeld van een vlakke figuur onder een homothetie bepalen (niveau toepassen); een negatieve factor of de homothetie als samenstelling noemt het doel niet.
  - WD2_06.04.02: de stelling van Thales gebruiken bij meetkundige problemen, met als inhoud verhouding en **projectie** (niveau analyseren): de stelling met een evenwijdige projectie, niet alleen de evenwijdige met een zijde.
  - WD2_06.04.06: constructies met passer en liniaal, met als inhoud **de cirkel, afstand, de raaklijn en de bijzondere lijnen in een driehoek** (niveau analyseren). Verdelen in gelijke delen, de vierde en de middelevenredige, √n en vergroten noemt het doel niet.
- **Het optiepakket Gevorderde wiskunde van GO!** (7 doelen: bewijzen, inproduct, vergelijkingen van rechten, onderlinge ligging, afstanden en hoeken, deelbaarheid bij veeltermen met de reststelling, grafen) bereidt voor op de wiskunderichtingen van de 3de graad. Het bestaat in Economische wetenschappen, Grieks-Latijn, Latijn, Natuurwetenschappen en Technologische wetenschappen, en de school kiest of ze het inricht. Het komt grotendeels overeen met wat KOV B+S'' toevoegt (B1-B6, de grafen zijn daar keuze).
- **POV** voegt in dezelfde vijf richtingen een eigen uitbreiding toe (vectoren, vergelijkingen van rechten, onderlinge ligging, afstanden en hoeken, veeltermen), maar zonder bewijzen en grafen. POV voegt ook de stelling van Thales en transformaties toe aan de 06.04-richtingen.
- **Basisvorming:** GO! neemt de minimumdoelen MD 06.01-06.23 één op één over. KOV werkt ze uit in LPD 1-29 met keuzedoelen in B+ en B+S.

## Uren wiskunde bij GO!

Uit de indicatieve lessentabellen van GO! (graaduren, basisvorming en specifiek gedeelte samen; 2 graaduren = 1 uur per week in beide jaren). De topsportrichtingen hebben een eigen lessentabel.

| 3de graad | Graaduren | 2de graad | Graaduren |
|---|---|---|---|
| wiskunderichtingen (06.08) | 13 | elke richting met specifieke wiskunde | 8 |
| wetenschapsrichtingen (06.04) | 9 | kunstrichtingen, Maatschappij- en welzijnswetenschappen | 5 |
| economische richtingen, Grieks-Latijn, Humane wetenschappen, Freinetpedagogie | 8 | | |
| Latijn-Moderne talen, Moderne talen, Taal- en communicatiewetenschappen, Welzijnswetenschappen | 6 | | |
| kunstrichtingen | 5 | | |

Ze staan als `graaduren` in [koepels.yaml](../Handboeken/koepels.yaml) en komen op de GO!-voorkant.

## Op de website en de voorkant

Beslist op 15 november 2026:

- **De website** laat kiezen: koepel (KOV of GO!), graad en richting. Eerst komen de verplichte handboeken, gegroepeerd per voorgesteld leerjaar (een richtingaangever: de school kiest), daarachter apart de keuzes en de uitbreidingen.
- **De voorkant** is modulair: dezelfde inhoud, een andere voorkant per koepel. KOV houdt de voorkant zoals hij was. GO! krijgt de richtingen en uren van GO!; een lange lijst wordt korter met de groepsnamen uit `koepels.yaml`. Bij het downloaden zet de site de voorkant van de gekozen koepel op de PDF. Zie [voorkanten/README.md](voorkanten/README.md).
- **OVSG en POV:** de site legt uit dat een OVSG-school de leerplannen van GO!, KOV of POV volgt. POV krijgt een eigen indeling pas als iemand erom vraagt.

## Wat dat betekent voor de handboeken

**3de graad.** Wat er per koepel bovenop een bestaand pakket nodig is:

| Nodig voor | Wat | Hoe |
|---|---|---|
| GO! pakket 2 en 3; GO! Grieks-Latijn en Humane; KOV Statistiek (Humane, Freinet) | telproblemen met en zonder herhaling, volgorde wel of niet van belang (WD3_06.04.23 met binomium en driehoek van Pascal; WD3_06.01.01 zonder binomium); bij 06.02 alleen combinaties zonder herhaling (WD3_06.02.01) | de lichtere Telproblemen van pakket 2 en 3 (sinds 18 nov 2026); zie [de README](<../Handboeken/3de graad/cursussen/Telproblemen/README.md>) |
| GO! 06.01; KOV Statistiek | betrouwbaarheidsintervallen en hypothesetoetsen als verplichte stof | staat al in Statistiek (hoofdstuk 3 en 4), daar nu keuze |
| GO! 06.01 | grote datasets met statistische software | na te gaan: komt nu nauwelijks aan bod |
| GO! 06.08; KOV Complementair | kegelsneden | de cursus `4/Meetkunde/Kegelsneden` (eerste versie sinds 16 nov 2026) |
| GO! Grieks-Latijn, Humane wetenschappen, Freinetpedagogie | de wiskunde van 06.05 | de handboeken van pakket 2 |
| GO! talenrichtingen; KOV Statistiek' | combinaties, de betekenis van een hypothesetoets | Telproblemen (deel) en Statistiek hoofdstuk 3 |
| GO! basis | geen matrices | Matrices van pakket 1 is voor GO! geen leerstof (toon het als uitbreiding) |

**2de graad.** Er is nog geen cursus geschreven, dus dit kan meteen mee in de planning:

- **GO!** gebruikt voor elke richting met specifieke wiskunde de handboeken van pakket 4 (B+S). Daarbij komen homothetie en constructies met passer en liniaal: die staan in Gelijkvormigheid (homothetie in hoofdstuk 1, constructies in hoofdstuk 3, pakket 4 en 5). Hoofdstuk 3 behandelt nu vooral verdelen en evenredigheden, terwijl GO! constructies met cirkels, afstanden, raaklijnen en de bijzondere lijnen van een driehoek vraagt, en de stelling van Thales met een projectie staat alleen in pakket 5: zie "Wat open blijft" in [de README van Gelijkvormigheid](<../Handboeken/2de graad/cursussen/Gelijkvormigheid/README.md>).
- **Het optiepakket van GO!** en de uitbreiding van POV vallen samen met de extra handboeken van pakket 5: Logica (bewijzen), Analytische meetkunde, Veeltermen en Grafen.
- **POV** Bedrijfswetenschappen en Humane wetenschappen passen in pakket 3 en 2.

## Werkwijze: één bron per cursus

De kopieën van een cursus over de pakketten zijn nu bijna identiek. Gemeten met `difflib` over de hoofdstukken en de oefeningen:

| Cursus | Gelijk tussen de pakketten |
|---|---|
| Statistiek, Kansrekenen, Algemene functies, Exponentiële en logaritmische functies, Goniometrische functies, Complexe getallen, Integralen, Rationale functies | 99-100 % |
| Afgeleiden (pakket 1-3) | 99-100 % |
| Rijen (pakket 1-3 tegenover 4) | 86 % |
| Matrices (pakket 1 tegenover 4) | 53 % |

Wat verschilt, zijn bijna alleen de leerplanverwijzingen in `\lkr{...}`. **Pakket 1 krijgt dus dezelfde leerstof als pakket 4,** behalve waar een hoofdstuk is weggelaten. Dat is meteen een inhoudelijk werkpunt: de leerstof van Basis is nu niet op Basis afgestemd.

Werkwijze (stap 1 en 2 klaar sinds 16 nov 2026, zie "Eén bron per cursus" in `Opmaak/README.md`):

1. **Eén map per cursus**, bv. `Handboeken/3de graad/cursussen/Statistiek/`, met alle hoofdstukken en oefeningen. *Klaar.*
2. **Per pakket een `handboek.tex`** dat kiest welke hoofdstukken erin komen (`\cursushoofdstukken`). Verschillen binnen een hoofdstuk krijgen een voorwaarde, `\alleenvoor{4}{...}` of `\begin{alleenvoor}{4}`, en oefeningen een veld `pakketten:` in de YAML. *Klaar*; het niveau per hoofdstuk nog niet.
3. **De leerplanverwijzing als gegevens**, niet als tekst in `\lkr`: per hoofdstuk de nummers van de overheid (MD/SMD), waaruit de nummers van KOV, GO! en POV volgen. Zo toont de leerkrachtenversie het leerplan dat de school volgt, en blijft het boek zelf "wat het is". *Klaar voor KOV en GO! sinds 1 dec 2026:* `\doelen{…}` met de KOV-nummers, de concordanties in [doelen/](doelen/), `maak-pdf.py --koepel GO` (zie "Leerplandoelen per koepel" in `Opmaak/README.md`).
4. **Uitgeverijen moeten knippen omdat ze per richting drukken.** Axiomath drukt niet: de website toont per graad, koepel en richting welke handboeken verplicht zijn, en daarachter de keuzes en uitbreidingen. Het handboek blijft één geheel.

## Bronnen

- GO! Pro, leerplannen [2de graad doorstroom](https://pro.g-o.be/themas/leerplannen/tweede-graad-secundair-onderwijs/doorstroomfinaliteit/) en [3de graad doorstroom](https://pro.g-o.be/themas/leerplannen/derde-graad-secundair-onderwijs/doorstroomfinaliteit/): de basisvorming en alle leerplannen per richting (versie 31/01/2025), de lessentabel. Dubbele finaliteit: [2de graad D/A](https://pro.g-o.be/themas/leerplannen/tweede-graad-secundair-onderwijs/dubbele-finaliteit/) en [3de graad D/A](https://pro.g-o.be/themas/leerplannen/derde-graad-secundair-onderwijs/dubbele-finaliteit/), met de leerplannen per richting (versie 31/01/2025) en de lessentabellen ([2de graad](https://pro.g-o.be/download/GOPRO-1830562155-17084), [3de graad](https://pro.g-o.be/download/GOPRO-1830562155-17141), versie 31/01/2024). Arbeidsmarktfinaliteit: [2de graad A](https://pro.g-o.be/themas/leerplannen/tweede-graad-secundair-onderwijs/arbeidsmarktfinaliteit/), met de basisvorming (2024/2A/BAS, versie 31/01/2025), de leerplannen per richting en per duale opleiding (OK2) en de lessentabel 2A (versie 31/01/2024), gelezen op 22 dec 2026. Downloads hebben de vorm `pro.g-o.be/download/GOPRO-1830562155-<nummer>`.
- KOV PRO: [III-Wis-d](https://pro.katholiekonderwijs.vlaanderen/download/content/bdbad52f-baf1-454b-994e-b09968ee8760/attachments/III-Wis-d_oktober_24.pdf), [III-WisS''-d](https://pro.katholiekonderwijs.vlaanderen/download/content/33609207-68a9-403e-a47f-c894675cbc3d/attachments/III-WisS''-d_oktober_24.pdf), [III-WisS-d](https://pro.katholiekonderwijs.vlaanderen/download/content/20ce7821-4a70-4e60-9160-eadf2d34de5c/attachments/III-WisS-d_oktober_24.pdf), [III-WisS'-d](https://pro.katholiekonderwijs.vlaanderen/download/content/e4a12b53-39e7-47ed-b024-570a30bdfd32/attachments/III-WisS'-d_oktober_24.pdf), [III-WiCo-d](https://pro.katholiekonderwijs.vlaanderen/download/content/b6ef5b91-c39a-479b-954a-6d2b36e8da47/attachments/III-WiCo-d_september_25.pdf), [III-Sta-d](https://pro.katholiekonderwijs.vlaanderen/download/content/c8044ed1-1526-46b5-af57-b927632e4e3d/attachments/III-Sta-d_oktober_24.docx), [III-Sta'-d](https://pro.katholiekonderwijs.vlaanderen/download/content/6b41aa0e-2622-468a-8b7c-ce739133ef9b/attachments/III-Sta'-d_januari_24.pdf); 2de graad: [II-Wis-d](https://pro.katholiekonderwijs.vlaanderen/download/content/36e51f36-15a9-45e4-a77c-bbc8f2862691/attachments/II-Wis-d_oktober_24.pdf), [II-Wis'-d](https://pro.katholiekonderwijs.vlaanderen/download/content/1b492345-cca4-49bf-a106-97724a6dcb66/attachments/II-Wis'-d_oktober_24.pdf), [II-WisS-d](https://pro.katholiekonderwijs.vlaanderen/download/content/0f8420af-1119-4904-8320-6a3eac1058d6/attachments/II-WisS-d_oktober_24.pdf), [II-WisS'-d](https://pro.katholiekonderwijs.vlaanderen/download/content/b3d34d48-4fdb-4bd4-b93f-01b723a5a454/attachments/II-WisS'-d_oktober_24.pdf) (versie juni 2024) en [II-WisS''-d](https://pro.katholiekonderwijs.vlaanderen/download/content/88330b3d-a190-4056-8c5a-0ef2fb41ac56/attachments/II-WisS''-d_oktober_24.pdf), met het [servicedocument voor 5 uur](https://pro.katholiekonderwijs.vlaanderen/download/content/7fd315f5-b9da-4fae-ad11-7063473619dd/attachments/Servicedocument_bijkomende_leerinhouden_2D_5u.docx). Let op: de geldende versies staan op `pro.katholiekonderwijs.vlaanderen/ii--<code>/leerplan` (met twee streepjes); de pagina's `ii-wis-d/leerplan` en `ii-wiss-d/leerplan` geven nog de versies van 2021-2022. Uitzonderingen met één streepje: II-Wis'-d (`ii-wis'-d`), en de leerplannen D/A en A (`ii-wis-da`, `ii-wiss-da`, `ii-wis-a`). In de 3de graad: `iii-<code>/leerplan`.
- **KOV, nieuwste versies nagekeken op 1 dec 2026:** op de leerplanpagina's van alle wiskundeleerplannen (2de en 3de graad, D, D/A en A, Statistiek, Complementair) staan nog dezelfde bestanden als hierboven (versie oktober 2024 of januari 2024, II-WisS'-d juni 2024, III-WiCo-d september 2025), elk "geldig vanaf 1 september 2024". Er is geen nieuwere versie. Bij III-WisS''-d staat wel een [servicedocument voor 6 uur](https://pro.katholiekonderwijs.vlaanderen/download/content/e07ed798-ea1b-46a6-808b-356190f93dec/attachments/Servicedocument_bijkomende_leerinhouden_wiskunde_3D_6u.docx) (23 mei 2024): het geeft aan welke wenken en extra's van B+S'' verplicht worden voor wie de leerlijn "Wiskundeplan" van 6-8 uur volgt, zoals het servicedocument voor 5 uur in de 2de graad. Het is nog niet naast pakket 4 gelegd.
- KOV-vakleerplannen met 06.11: [III-ArVo-d](https://pro.katholiekonderwijs.vlaanderen/download/content/8dffd282-3579-4f50-82de-444568b91a9f/attachments/III-ArVo-d_oktober_24.pdf), [III-BeVo-d](https://pro.katholiekonderwijs.vlaanderen/download/content/06847423-264e-4644-9791-701d31b169ff/attachments/III-BeVo-d_oktober_24.pdf), [III-AuVo-d](https://pro.katholiekonderwijs.vlaanderen/download/content/98fca570-e1da-48eb-b96d-6c538ce35de9/attachments/III-AuVo-d_oktober_24.pdf), [III-ArIn-da](https://pro.katholiekonderwijs.vlaanderen/download/content/b520a5dc-7dab-4bc8-b57a-e109e71ef3bc/attachments/III-ArIn-da_januari_24.pdf), [III-Bou-da](https://pro.katholiekonderwijs.vlaanderen/download/content/124683aa-a7e5-4175-9cdd-ccec8b0c2b0b/attachments/III-Bou-da_oktober_24.pdf). Zie ook [Handboeken/2de graad/README.md](<../Handboeken/2de graad/README.md>).
- POV: [doelenpakketten per richting](https://www.povsites.be/files/sapo/doelenpakketten/3de%20graad%20SO-Doorstroomfinaliteit-3D%20-%20wetenschappen-wiskunde.pdf) (één voorbeeld; de andere richtingen volgen hetzelfde patroon), [minimale materiële vereisten](https://provinciaalonderwijs.vlaanderen/mmv/) met de clusters. De databank op [pov.classid.io](https://pov.classid.io/website/sapo) (doelenlijsten per richting, "[2025]" en enkele "[2026 - nieuw]") is bevraagd op 1 dec 2026.
- OVSG: [leerplannen secundair onderwijs](https://www.ovsg.be/onze-themas/leerplannen-didactiek/secundair-onderwijs/leerplannen-en-curriculumimplementatie/leerplannen).
- Cijfers: [Statistisch jaarboek 2021-2022](https://publicaties.vlaanderen.be/view-file/61617), [KOV oktobertelling 2024](https://pro.katholiekonderwijs.vlaanderen/download/content/a838f5cd-abce-4e28-b8cb-bc5518c1b4cc/attachments/2024_10_08_Oktobertelling_schooljaar_2024-2025.pdf), [GO! leerlingencijfers](https://g-o.be/pers/leerlingencijfers-go-groeit-tegen-de-stroom-in/), [OVSG leerlingencijfers](https://www.ovsg.be/nieuws/leerlingen-kiezen-voor-lokaal-onderwijs).

## Nog na te gaan

Opgelost op 1 dec 2026: de versies van KOV (geen nieuwere), waar KOV 06.11 realiseert, de POV-doelenpakketten, GO! D/A per richting met de uren. Nog open:

- Het [servicedocument voor 6 uur](https://pro.katholiekonderwijs.vlaanderen/download/content/e07ed798-ea1b-46a6-808b-356190f93dec/attachments/Servicedocument_bijkomende_leerinhouden_wiskunde_3D_6u.docx) van KOV (3de graad, "Wiskundeplan") naast pakket 4 leggen, zoals in de 2de graad met het servicedocument voor 5 uur.
- GO! D/A: tien leerplannen van de 3de graad (o.a. Elektromechanische technieken, Elektrotechnieken, Houttechnieken, Dentaal- en Optiektechnieken, Biotechnologische en chemische technieken) geven op pro.g-o.be nu een 404 en zijn gelezen via het Internet Archive (stand juni 2025); de versies "wijzigingen" vragen een GO!-login. Kijk na of GO! nieuwe versies publiceert.
- GO! D/A: is WD 06.03 *Beschrijvende statistiek* een cluster van het decreet voor die richtingen (bij Autotechnieken en Biotechnologische en chemische technieken verwijst GO! naar SMD 06.03.01, elders heet het een GO!-doel)? Orthopedietechnieken: het leerplan (2025) heeft alleen 06.09, de lessentabel (2024) ook 06.03 en 06.10.
- GO! D/A: Topsport heeft geen uren in de lessentabellen.
- Richtingen die alleen GO! aanbiedt (Elektronicatechnieken, Binnenvaarttechnieken, Maritieme technieken dek en motoren) staan nog niet in `koepels.yaml`.

## Dubbele finaliteit en arbeidsmarkt

Sinds 16 november 2026 in de indeling (zie de README's van [de 3de graad](<../Handboeken/3de graad/README.md#dubbele-finaliteit-da>) en [de 2de graad](<../Handboeken/2de graad/README.md#dubbele-finaliteit-da>)).

- **KOV** heeft in de 3de graad D/A vier leerplannen (III-Wis-da, III-WisS-da, III-WisS'-da, III-WisS''-da) en in de 2de graad twee (II-Wis-da, II-WisS-da; de vier van 2022 zijn vervangen). Voor de 2de graad A is er II-Wis-a.
- **De clusters van het decreet in de 3de graad D/A:** 06.09 *Goniometrie en vectoren* (de sinusfunctie, vectoren in het vlak) en 06.10 *Uitgebreide analyse en algebra* (tweedegraadsfuncties, de logaritmische schaal, de afgeleide als begrip, de functie c/x). Veel STEM-richtingen hebben ook 06.11 *Toegepaste ruimtemeetkunde* (KOV: in het vakleerplan, bv. III-Bou-da LPD 26). KOV B+S = 06.09 + 06.10, B+S' = 06.09, B+S'' = 06.09 + 06.10 + het spreidingsdiagram (SMD 06.03.01).
- **GO!** schrijft de clusters in het leerplan van elke richting (WD3_06.09, WD3_06.10, WD3_06.03) en voegt eigen doelen toe. Op de site krijgen de GO!-richtingen het pakket dat bij hun clusters hoort, met de opmerking en de uren hieronder (in `koepels.yaml` sinds 1 dec 2026).

**GO! D/A per richting** (nagegaan op 1 dec 2026: alle leerplannen per richting, versie 31/01/2025; de lessentabellen, versie 31/01/2024). Uren in graaduren: totaal = basisvorming + specifiek, 2 graaduren = 1 uur per week in beide jaren.

| Graad | Richtingen | Wiskunde in het leerplan van de richting | Graaduren |
|---|---|---|---|
| 3de | Autotechnieken, Bouwtechnieken, Elektromechanische technieken, Elektronicatechnieken, Elektrotechnieken, Houttechnieken, Industriële ICT, Koel- en warmtetechnieken, Mechanische vormgevingstechnieken, Podiumtechnieken | 06.09, 06.10, 06.11 en de doelen A, B, C | 6 = 4 + 2 |
| 3de | Applicatie- en databeheer, Biotechnologische en chemische technieken | 06.09, 06.10 (geen 06.11) en A, B, C | 6 = 4 + 2 |
| 3de | Crossmedia, Grafimedia, Binnenvaarttechnieken, Maritieme technieken (dek, motoren) | 06.09, 06.11 en B | 5 = 4 + 1 |
| 3de | Dentaaltechnieken, Optiektechnieken, Orthopedietechnieken | 06.09 en B | 5 = 4 + 1 |
| 3de | Bedrijfsorganisatie | geen cluster; D | 5 = 4 + 1 |
| 3de | Architectuur en interieur | 06.11, in de vakken van de richting | 4 |
| 3de | alle andere | geen | 4 |
| 2de | Biotechnieken, Bouwtechnieken, Elektromechanische technieken, Elektrotechnieken, Houttechnieken, Mechanische technieken, Voertuigtechnieken | 06.09 en 06.10 met E en F | 7 = 5 + 2 |
| 2de | Grafische technieken, Binnenvaarttechnieken, Maritieme technieken (dek, motoren) | 06.09 met E | 6 = 5 + 1 |
| 2de | alle andere | geen | 5 |

De eigen doelen van GO!, in eigen woorden:

- **A** (WD3_06.03, *Beschrijvende statistiek*): spreidingsdiagram met trendlijn en correlatiecoëfficiënt, telproblemen zonder herhaling, kansen uit een kruistabel.
- **B** (WD3_06.09.03): vergelijkingen sin(ax + b) = c. De vectoren schuiven daardoor op naar WD3_06.09.04.
- **C** (bij 06.10): tweedegraadsvergelijkingen ook grafisch (WD3_06.10.02) en in de algemene vorm met de discriminant, de tweedegraadsfunctie ook als ax² + bx + c, en exponentiële vergelijkingen aˣ = c algebraïsch (WD3_06.10.06). De functie c/x (SMD 06.10.04) staat bij GO! niet in de 3de graad maar in de 2de (WD2_06.10.02).
- **D** (Bedrijfsorganisatie, WD3_06.12 *Financiële algebra*): enkelvoudige en samengestelde interest met rekenkundige en meetkundige rijen, annuïteiten met een aflossingstabel. Dat is een deel van de module Financiële algebra van pakket 4.
- **E** (2de graad, 06.09): vectoren (het cesuurdoel 06.09.01), formules voor verwante hoeken, eerstegraadsongelijkheden.
- **F** (2de graad, 06.10): de vergelijking van een rechte, de functie c/x (het cesuurdoel 06.10.01), transformaties f(x) + k, f(x + k) en k·f(x) van x², 1/x en x³.

Wat dat betekent: de GO!-STEM-richtingen van de 3de graad (pakket 6) vragen ook het spreidingsdiagram, telproblemen zonder herhaling en kruistabellen, wat KOV alleen in B+S'' (pakket 8) heeft; de functie c/x van pakket 6 hoort bij GO! in de 2de graad.
- **Arbeidsmarktfinaliteit:** alleen de 2de graad, één handboek (Wiskunde in de praktijk, pakket 8). De minimumdoelen van de basisvorming gelden voor elke koepel, dus GO! krijgt hetzelfde handboek.

**GO! A-finaliteit** (nagegaan op 22 dec 2026, alle documenten op de [pagina A-finaliteit 2de graad](https://pro.g-o.be/themas/leerplannen/tweede-graad-secundair-onderwijs/arbeidsmarktfinaliteit/)): **GO! heeft geen eigen leerplan wiskunde voor de A-finaliteit, en geen eigen doelen wiskunde.**

- De wiskunde staat in het [leerplan Basisvorming 2de graad A-finaliteit](https://pro.g-o.be/download/GOPRO-1830562155-27482) (leerplannummer 2024/2A/BAS, versie 31/01/2025), voor alle A-richtingen samen en geordend per sleutelcompetentie, niet per vak. Onder sleutelcompetentie 6, deel Wiskunde, staan zes doelen, BV2_06.01-06.06, elk met het minimumdoel van de A-finaliteit met hetzelfde nummer (MD 06.01-06.06). Er is geen GO!-doel (een doel zonder nummer van de overheid) en geen subdoel bij wiskunde; alleen BV2_06.04 heeft een korte afbakening (de samenhang tussen voorstellingen, absolute en relatieve frequenties, misleiding). Het doel BV2_06.14 (STEM: een probleem oplossen met de ontwerpcyclus, met wetenschappen, technologie of wiskunde) is vakoverschrijdend.
- De leerplannen van het specifiek gedeelte (21 richtingen, 2A/<richting>, en 32 duale opleidingen, OK2/<opleiding>, alle versie 31/01/2025) bevatten alleen doelen uit de beroepskwalificaties (BK2_…): het woord wiskunde komt er niet in voor.
- In de [lessentabel 2A](https://pro.g-o.be/download/GOPRO-1830562155-17086) (versie 31/01/2024) en die van OK2 is wiskunde een pedagogische vakbenaming met **4 graaduren** (2 uur per week) in elke richting, behalve Topsport (eigen tabel, zonder uren). GO! raadt aan wiskunde te clusteren in een *Project Algemene vakken A*, met toegepaste informatica, natuurwetenschappen en aardrijkskunde (8 graaduren); de [vakkenkoppeling](https://pro.g-o.be/download/GOPRO-1830562155-28855) (2A/VAK) koppelt BV2_06.01-06.06 aan het vak *Project algemene vakken* of *Wiskunde*.
- Gevolg: GO! vraagt dezelfde doelen als KOV II-Wis-a LPD 1-6 (de concordantietabel van KOV koppelt LPD 1 aan MD 06.06 en LPD 2-6 aan MD 06.01-06.05). De GO!-versie van het handboek toont dus de juiste nummers, via `kov.yaml` en de rij MD 06.0n → BV2_06.0n in `go.yaml` (die volgt uit de basisvorming van de doorstroom, maar de nummers vallen samen; zie `lees-leerplannen.py`). Het keuzedoel K1 van KOV (zelf een schets op schaal maken) en de variatiebreedte (een uitbreiding bij KOV LPD 6) hebben bij GO! geen eigen doel; het handboek laat ze staan.
