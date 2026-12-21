# TODO's

Alles wat nog moet gebeuren, op één plaats. Wat af is, gaat naar [DONE.md](DONE.md). **[Ingmar]**: dit mag Ingmar maken. Een nieuw handboek begint met de skill `handboek-hoofdstuk` en volgt de [ontwerpregels](Ontwerp/ontwerpregels.md); zet daarna de status in `voortgang.yaml` en draai `python maak-voortgang.py`.

## Handboeken maken

### 2de graad: alle 72 handboeken (18 onderwerpen) **[Ingmar]**

Alle 18 onderwerpen hebben een eerste versie sinds 17 nov 2026 (72 handboeken, PR #46), elk uit één bron met de verschillen per pakket in `\alleenvoor`. Op 24 nov 2026 is elk onderwerp getoetst aan de geldende KOV-leerplannen van 2024 (PR #52; links in `Ontwerp/koepels.md`): LPD per hoofdstuk en per pakket, wat te veel of te weinig was, en in de README van elke bron wat het leerplan besliste en wat open blijft. Volgende stap: tweede en derde versie. Indeling, leerplandoelen per pakket en voorkanten: [Handboeken/2de graad/README.md](<Handboeken/2de graad/README.md>). Het jaar is een voorstel. Schrijf een onderwerp het best één keer, met de verschillen per pakket erin (zie "Eén bron per cursus" in [Opmaak/README.md](Opmaak/README.md)): één bron in `Handboeken/2de graad/cursussen/<cursus>/`, en per pakket alleen een `handboek.tex`.

| Jaar | Handboek | Pakketten | |
|---|---|---|---|
| 3 | Algebra/Reële getallen | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Algebra/Eerstegraadsvergelijkingen | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Analyse/Functies | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Algebra/Stelsels | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Meetkunde/Gelijkvormigheid | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Meetkunde/Driehoeksmeting | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Discrete wiskunde/Logica | 1-5 (bewijzen B1 in pakket 5) | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Data en onzekerheid/Statistiek | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 3 | Data en onzekerheid/Spreidingsdiagrammen | 2-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Analyse/Tweedegraadsfuncties | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Algebra/Veeltermen | 5 (ook GO!-optiepakket, POV-uitbreiding) | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Meetkunde/Goniometrie | 4-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Meetkunde/Ruimtemeetkunde | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Meetkunde/Vectoren | 1-5 | tweede versie (1 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Meetkunde/Analytische meetkunde | 5 (ook GO!-optiepakket, POV-uitbreiding) | tweede versie (2 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |
| 4 | Meetkunde/De cirkel (keuze) | 4-5 | tweede versie (2 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht, en beslissen hoe de overlap met Gelijkvormigheid H3 blijft **[Ingmar]** |
| 4 | Discrete wiskunde/Telproblemen | 1-5 | tweede versie (2 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht, ook de kortere titel van hoofdstuk 2 **[Ingmar]** |
| 4 | Discrete wiskunde/Grafen (keuze) | 4-5 (ook GO!-optiepakket) | tweede versie (2 dec 2026: ontwerpregels, figuren, oefeningen nagerekend); nog na te lezen door een leerkracht **[Ingmar]** |

- **Voor GO!:** Gelijkvormigheid is sinds 1 dec 2026 afgestemd op de GO!-doelen (zie DONE.md en de tabel *Wat GO! vraagt* in de README van `cursussen/Gelijkvormigheid/`): de homothetie in hoofdstuk 1 (WD2_06.04.01), de stelling van Thales met projectie nu ook in pakket 4 (WD2_06.04.02), en in hoofdstuk 3 de constructies met de cirkel, afstand, raaklijnen en de bijzondere lijnen in een driehoek (WD2_06.04.06). Nog open: nalezen door een leerkracht (de half lege pagina's in sectie 2 van hoofdstuk 3 zijn weg sinds de tweede versie); nagaan of GO! ook driehoeken uit gegeven elementen of gemeenschappelijke raaklijnen aan twee cirkels bedoelt; beslissen of verdelen, de vierde en de middelevenredige en $\sqrt{n}$ in pakket 4 blijven (GO! noemt ze niet, KOV gebruikt ze). **[Ingmar]**
- **Afspraken tussen de handboeken van de 2de graad:** beslist op 24 nov 2026 (PR #52): het bewijs dat √2 irrationaal is staat alleen in Reële getallen (Logica verwijst ernaar); de standaardafwijking deelt door n (wenk in het leerplan; de 3de graad volgt, PR #51); de rico heet m en een rechte ax + by = c in Functies, Stelsels en Analytische meetkunde. Open: W/O (Logica, 2de graad) tegenover W/V (Logica en bewijzen, 3de graad), en de methode voor kwartielen (mediaan van elke helft; het leerplan kiest niet).

### Dubbele finaliteit (D/A): 45 handboeken (14 onderwerpen) **[Ingmar]**

Indeling, leerplandoelen en voorkanten klaar sinds 16 nov 2026: zie de README's van [de 3de graad](<Handboeken/3de graad/README.md#dubbele-finaliteit-da>) en [de 2de graad](<Handboeken/2de graad/README.md#dubbele-finaliteit-da>). Sinds 8 dec 2026 staan de KOV-leerplannen D/A van de 3de graad in `Ontwerp/doelen/kov.yaml` en past *Zo werk je met dit boek* zich aan D/A aan (geen Koppel, geen bewijzen, wel een Praktijkopdracht).

- **3de graad (pakket 5-8, 26 handboeken):** Functies en verandering, Exponentiële en logaritmische functies, Tweedegraadsfuncties, Vectoren, Goniometrische functies, Kansrekenen, Statistiek. Waar de leerstof overeenkomt met de doorstroom: dezelfde bron in `cursussen/`, met `\alleenvoor{5,6,7,8}`. Klaar (eerste versie, 8 dec 2026): **Functies en verandering** (pakket 5-8), **Exponentiële en logaritmische functies** (pakket 5-8; de tweede in de bron van de doorstroom, met een eigen hoofdstuk Logaritmische schalen voor 6 en 8), **Tweedegraadsfuncties** (pakket 6 en 8, eigen bron, met de algemene vorm en de discriminant als Extra voor GO!), **Vectoren** (pakket 6-8, eigen bron), **Goniometrische functies** (pakket 5-8, in de bron van de doorstroom; in pakket 5 als keuze K1-K2, met sin(ax + b) = c als Extra voor GO! in 6-8), **Kansrekenen** (pakket 5-8, in de bron van de doorstroom, met een eigen hoofdstuk Boomdiagrammen; tellen zonder herhaling en kruistabellen als Extra voor GO! in 6 en 8), **Statistiek** (pakket 5-8, in de bron van de doorstroom, met een eigen hoofdstuk Spreidingsdiagrammen voor 8 en als Extra voor GO! in 6). Daarmee is de 3de graad D/A volledig (eerste versie); nog na te lezen, wat na te kijken is staat in de README van de bron). **[Ingmar]**
- **2de graad (pakket 6-7, 19 handboeken):** dezelfde onderwerpen als de doorstroom; schrijf ze mee in de bron van de 2de graad, met `\alleenvoor{6,7}` voor de lichtere opbouw en de contexten. Leerplannen II-Wis-da en II-WisS-da in kov.yaml (8 dec 2026). Klaar (eerste versie): **Reële getallen** (8 dec 2026), **Eerstegraadsvergelijkingen** (15 dec 2026, zonder ongelijkheden: die staan grafisch bij Functies), **Functies** (15 dec 2026; $\frac cx$ alleen in pakket 7), **Gelijkvormigheid** (15 dec 2026; hoofdstuk 2 over driehoeken mag een school overslaan), **Statistiek** (15 dec 2026; de standaardafwijking alleen als Extra, want het leerplan vraagt ze niet; de rekenbladformules nog te testen in een echt rekenblad), **Stelsels** (15 dec 2026; substitutie als enige methode, combinatie alleen als Extra; de ICT-stappen nog te testen), **Driehoeksmeting** (15 dec 2026; de omgekeerde stelling en de diagonaal van een balk alleen als Extra; de maten uit de praktijk nog na te kijken door een vakleerkracht), **Ruimtemeetkunde** (15 dec 2026; tekenen en aanzichten alleen als Extra, geen snijpunten, snijlijnen of doorsneden tekenen; de GeoGebra-stappen en de maten uit de praktijk nog na te kijken), **Vectoren** (15 dec 2026; alleen pakket 7; H2 *Vectoren ontbinden* is een eigen hoofdstuk zonder coördinaten; de GeoGebra-stappen, de rekenbladformules en de hijsgegevens (werklast, hoek) nog na te kijken), **Telproblemen** (15 dec 2026; in woorden, zonder verzamelingennotatie; geen wegendiagram, roosterdiagram of faculteit; de formules met `AANTAL.ALS` en `AANTALLEN.ALS` nog te testen in een echt rekenblad). Daarmee hebben alle 19 handboeken een eerste versie; wat blijft, is nalezen. Af te stemmen: $k$ is in Reële getallen (6-7) de factor voor de oppervlakte, in Gelijkvormigheid die voor de lengte; Kernvaardigheden 3de jaar (6-7) oefent nog wat D/A in Reële getallen niet meer leert (repeterend naar breuk, wortels vereenvoudigen, de noemer wortelvrij maken). Lestijden en studiewijzers: sinds 15 dec 2026 (zie Studiewijzers hieronder). **[Ingmar]**
- Een ontwerpregel voor D/A: meer contexten uit de richting, minder formele opbouw. Een voorstel staat sinds 1 dec 2026 in de ontwerpregels (deel "Dubbele finaliteit (D/A): voorstel"). Op 8 dec 2026 beslist dat de handboeken het al volgen; de regel zelf blijft te bespreken, met Functies en verandering als eerste voorbeeld.
- GO! D/A per richting: nagegaan op 1 dec 2026 (eigen doelen en uren in `Ontwerp/koepels.md`, uren in `koepels.yaml`). Gevolg voor de handboeken: de GO!-STEM-richtingen van de 3de graad (pakket 6) vragen ook het spreidingsdiagram, telproblemen zonder herhaling en kansen uit een kruistabel (WD 06.03), sin(ax + b) = c en tweedegraadsvergelijkingen met de discriminant; GO! Bedrijfsorganisatie (pakket 5) vraagt interest en annuïteiten (WD3_06.12). Mee te nemen bij het schrijven van pakket 5-8.

### Arbeidsmarktfinaliteit (A): één handboek, op aanvraag

`2g8/Wiskunde in de praktijk` (II-Wis-a), alleen 2de graad. **Eerste versie** (15 dec 2026, zie DONE.md): vijf hoofdstukken (geld en procenten; verhoudingen en maten; van 3D naar 2D met K1; grafieken, tabellen en formules; gemiddelde en mediaan) en een praktijkopdracht. Inhoud en voorkant: [Handboeken/2de graad/README.md](<Handboeken/2de graad/README.md#arbeidsmarktfinaliteit-a>). Nog:

- Nalezen door een leerkracht uit de A-finaliteit, vooral de praktijkgegevens (prijzen, lonen, doseringen, maten) en het niveau; de lijst staat in de README van de bron.
- De leerkrachtensite toont het handboek nog als "op aanvraag" met de vraag om interesse (`Website/leerkrachten/maak.py` en `app.js`, en `op_aanvraag` in `Ontwerp/voorkanten/maak-voorkanten.py`): weghalen bij de volgende uitrol.
- Het eigen leerplan van GO! voor de A-finaliteit is niet nagegaan: de GO!-versie toont de minimumdoelen BV2_06.01-06.06.
- Nog geen oefenbundel. Lestijden en een studiewijzer sinds 15 dec 2026; het boek is dun voor 4 graaduren (zie Studiewijzers hieronder).

### 3de graad: wat nog ontbreekt

- **Kegelsneden**: nagelezen en aangevuld op 18 nov 2026 (PR #49), tweede versie op 2 dec 2026 (ontwerpregels, figuren, oefeningen nagerekend; de normaal en de middellijn erbij, zie DONE.md). Nog: nalezen door een leerkracht, en beslissen of `rechtstreeks` in `Ontwerp/doelen/go.yaml` III-WiCo-d LPD 4-7 aan WD3_06.08.11 koppelt (nu toont de GO!-versie "geen GO!-doel gevonden"; zie de README van de bron).
- **Vertrekken vanuit een probleem:** sinds 18 nov 2026 begint elk hoofdstuk van de 3de graad met een blok Probleem (PR #47). Sinds 25 nov 2026 komt het probleem niet meer tussendoor terug, maar één keer volledig geformuleerd waar het opgelost wordt (PR #54). Na te kijken: de twijfelgevallen in PR #54 (tussenvoorbeelden die nog met de gegevens van het probleem rekenen, hoofdstukken met twee keer "Terug naar het probleem"). Opgelost op 1 dec 2026 (PR #55): Telproblemen 3g (h1-o16, h3-o10), Functies H4 (opwarmer), Statistiek 3g H3 (inleiding), Kansrekenen H1 (vb:h1-complement). Numerieke methodes H1, H2 en H3 opgelost op 2 dec 2026 (tweede versie: eigen functies in de leerstof; H4 houdt twee keer *Terug*, één per vraag). Kansverdelingen H2 nagekeken op 2 dec 2026 (tweede versie: de afleiding gebruikt de webshop, *Terug* de patiënten; alle getallen kloppen). De andere zijn keuzes die bij nalezen horen (bv. Financiële algebra H3). Na te lezen: de keuze van de problemen en de schattingen (zie de PR).
- **Grote datasets met statistische software** (cluster 06.01: GO! en KOV Statistiek). Eerst samen bespreken wat en hoe (welke software, hoofdstuk of eigen cursus), daarna pas maken. Kandidaten: Marimo (Python in de browser, zonder installatie; zie DONE.md), een rekenblad, GeoGebra of JASP. **Voorstel (1 dec 2026), te beslissen:** een eigen klein handboek *Grote datasets* (Data en onzekerheid, pakket 1 en 2, op de site bij `extra` waar koepels.yaml het nu als `nieuw:` noemt), met drie hoofdstukken: 1 een dataset verkennen (filteren, sorteren, draaitabel, frequentietabel en histogram), 2 kengetallen en grafieken van duizenden rijen (gemiddelde, mediaan, kwartielen, boxplot per groep, spreidingsdiagram en regressie), 3 een vraag onderzoeken met echte open data (Statbel, data.vlaanderen.be, met bron en licentie). Software: **een rekenblad** als basis (LibreOffice Calc of Excel, op elke school; de stappen voor beide), GeoGebra *Statistiek* als alternatief zonder installatie. Geen Marimo of JASP in het boek: niet op elke schoolcomputer, en het leerplan vraagt geen programmeren. De datasets (CSV, met bron) komen in de cursusmap en op de site als download.
- **Telproblemen voor pakket 2 en 3** (voor GO!): lichtere versie sinds 18 nov 2026, uit dezelfde bron met `\alleenvoor`. De afbakening is op 1 dec 2026 nagegaan tegenover de GO!-doelen (README van `cursussen/Telproblemen/`): met en zonder herhaling hoort erbij; het binomium alleen bij 06.04 (pakket 3). Tweede versie (pakket 2-4) op 2 dec 2026 (zie DONE.md); nog na te lezen door een leerkracht. Open: de binomiale verdeling, die GO! vraagt maar Kansrekenen van pakket 2 en 3 niet meer heeft.
- **Modules voor KOV Complementair:** alle modules van het menu (LPD 1-54) hebben sinds 23 nov 2026 een eerste versie, elk als eigen handboek in pakket 4 (PR #50, zie DONE.md). Nog te doen: nalezen door een leerkracht, en de punten onder "Na te kijken" in de README van elk handboek en in de PR (feiten en jaartallen uit het geheugen, Belgische wetgeving in Financiële algebra, ICT-commando's). Nagegaan op 1 dec 2026 (`Ontwerp/koepels.md`): alleen Getaltheorie (hoofdstuk 1-3) is ook GO!-leerstof (WD3_06.08.01); Financiële algebra past bij GO! D/A Bedrijfsorganisatie. Getaltheorie staat sinds 1 dec 2026 bij GO! (06.08) bij de verplichte handboeken (hoofdstuk 1-3; `extra` in `koepels.yaml` gaat nu voor `UITBREIDEND`), bij KOV nog bij Extra. Nog na te gaan: de lestijden per module (het leerplan noemt er geen). Tweede versie: Integratiemethodes, Differentiaalvergelijkingen en Kansverdelingen (2 dec 2026, feiten en jaartallen nagekeken; zie de README van de bron). **[Ingmar]**

## Handboeken afwerken (3de graad)

- **Alle 47 handboeken** staan op "eerste versie" (Integralen in pakket 2-4 op "tweede versie"). Ze moeten door de stadia van `voortgang.yaml`: tweede en derde versie, dan nalezen door leerkrachten. **[Ingmar]**
- **Pakket 1 afstemmen op Basis:** gedaan op 18 nov 2026 voor alle acht cursussen van pakket 1 (PR #48), met het leerplan III-Wis-d; wat twijfelachtig is, staat onder "Na te kijken" in de README van elke cursus van pakket 1. Pakket 2 en 3: afgestemd op 24 nov 2026 met III-WisS-d en III-WisS'-d (PR #51, links in `Ontwerp/koepels.md`); wat twijfelachtig is, staat onder "Na te kijken" in de README van elke cursus van pakket 2 en 3. Open: het somteken (Integralen H1 gebruikt het vóór Rijen), en of pakket 3 meer bewijzen of de afleiding van de kleinste-kwadratenrechte als verrijking wil.
- **Rijen in pakket 1, 2 en 3:** ingekort sinds 18 nov 2026 (PR #48), met een eigen motief zonder limiet. Lestijden nagekeken op 2 dec 2026 (tweede versie): `Studiewijzers/lestijden.yaml` geeft 18 (pakket 1), 16 (2), 15 (3) en 21 (4), dus het meest voor het kortste handboek, door de factor per pakket in de schatting; de oude schatting in de README van pakket 1 was 10 à 12. Te beslissen: 18 houden (en weggevallen opdrachten terugzetten) of pakket 1 verlagen in `lestijden.yaml`. Zie de README's van de pakketten.

## Koepels

Zie [Ontwerp/koepels.md](Ontwerp/koepels.md) en [Handboeken/koepels.yaml](Handboeken/koepels.yaml). De voorkant per koepel en de website met koepel, richting en voorgesteld jaar zijn klaar sinds 15 nov 2026 (KOV en GO!).

- **Leerplankoppeling per koepel in de handboeken:** gebouwd op 1 dec 2026 (zie DONE.md): `\doelen{…}` met de KOV-nummers, `maak-pdf.py --koepel GO` maakt `leerkracht-GO.pdf` met de nummers van GO!, gegevens in `Ontwerp/doelen/` (uitleg in `Opmaak/README.md`, "Leerplandoelen per koepel"). Nog open:
  - **22 noten met de hand** omzetten (de lijst: `python Ontwerp/doelen/zet-om.py`): keuzedoelen (Functies H4 in de 2de graad; Exponentiële en logaritmische functies H3, Matrices H1 en H4 in Basis en Statistiek H3 en H4 zijn omgezet op 2 dec 2026; Statistiek H4 in pakket 1-3 hoort bij geen doel en blijft met de hand), "de wenken bij LPD …" (Kansrekenen H3 is omgezet op 2 dec 2026), nummers en tekst in één `\alleenvoor` (Algemene functies H1-H3, Goniometrische functies H4 en Afgeleiden H2 zijn omgezet op 2 dec 2026), en noten die het leerplan midden in de tekst noemen (Logica en bewijzen H3 en Onderzoekscompetentie H2 zijn omgezet op 2 dec 2026; Statistiek H4 in pakket 1-3, dat bij geen doel hoort; Telproblemen H3 is omgezet op 2 dec 2026; Analytische meetkunde H3, Goniometrische functies H2 en Complexe getallen H4 zijn omgezet op 2 dec 2026). Herschrijf zo dat de noot met `\doelen{…}` begint (zoals Integralen H4); een keuzedoel heeft bij GO! meestal geen tegenhanger.
  - **De rest van een noot blijft over KOV gaan** (de wenken, andere LPD-nummers in de tekst). In de GO!-versie zegt de kop dus "Leerplan GO!: …; KOV …: LPD …" en volgt de KOV-uitleg. Beslissen of dat volstaat, of dat de tekst per koepel moet (bv. een macro `\lpd{…}` voor nummers in de tekst, of `\alleenvoorkoepel`).
  - **Na te kijken door een GO!-leerkracht:** de koppelingen "op inhoud" in het deel `rechtstreeks` van `Ontwerp/doelen/go.yaml` (Getaltheorie, de doelen met + van de 2de graad, Grafen). KOV Complementair heeft bij GO! geen doel (behalve getaltheorie): de GO!-versie zegt daar "geen GO!-doel gevonden". De noten van Kegelsneden noemen GO! al zelf.
  - **POV en D/A:** POV gebruikt de nummers van de overheid zelf (SV06.xx): een derde koepel is weinig werk zodra iemand erom vraagt. De D/A-leerplannen van KOV staan nog niet in `kov.yaml` (er zijn nog geen D/A-handboeken met leerplannoten, behalve Kernvaardigheden).
  - **De website, een laag per koepel** (niet gebouwd): (1) bij een release ook `--koepel GO` bouwen en `leerkracht-GO.pdf` meenemen in `Website/leerkrachten/uitrol.py`; (2) in `Website/leerkrachten/maak.py` (nu `("leerkracht", "leerkracht.pdf")`) een editie *leerkracht GO!*; (3) de lezer kiest die editie volgens de koepel uit *Mijn lesopdracht*, met een schakelaar KOV/GO! bij de leerkrachtenversie; (4) feedback hangt aan een PDF: `herplaats.py` moet een opmerking op `leerkracht-GO.pdf` naar dezelfde plek in `leerkracht.pdf` brengen (of feedback alleen op de KOV-versie toelaten); (5) de GO!-voorkant op `leerkracht-GO.pdf`, zoals de site al doet bij het downloaden. Alternatief zonder tweede PDF: de nummers als laag in de lezer (positie van elke noot uit de `.aux` en de tekst per koepel uit `gen/doelen.tex`): minder PDF's, meer werk in de lezer.
- **POV:** een eigen indeling en voorkant pas als iemand erom vraagt. De site legt het uit bij "OVSG of POV?".
- **Na te gaan:**
  - Opgelost op 1 dec 2026: geen nieuwere KOV-versies; 06.11 zit bij KOV in het vakleerplan van de richting; POV heeft geen doelenpakket voor Grieks-Latijn, Grieks-Wiskunde, Latijn-Wetenschappen en Freinetpedagogie; GO! D/A per richting met de uren (zie DONE.md).
  - Het servicedocument voor 6 uur van KOV (III-WisS''-d, "Wiskundeplan", mei 2024) naast pakket 4 leggen.
  - GO! D/A: tien leerplannen van de 3de graad geven nu een 404 (gelezen via het Internet Archive); kijk na of er nieuwe versies komen. Richtingen die alleen GO! heeft (Elektronicatechnieken, Binnenvaart- en Maritieme technieken) staan nog niet in `koepels.yaml`. Zie "Nog na te gaan" in `Ontwerp/koepels.md`.

## Studiewijzers

Gemaakt op 1 dec 2026 (zie DONE.md en [Studiewijzers/README.md](Studiewijzers/README.md)), met de dubbele finaliteit en de arbeidsmarktfinaliteit sinds 15 dec 2026: voor elke richting (2de en 3de graad, KOV en GO!) een PDF met een graadoverzicht in een kalender met vier semesters en per hoofdstuk een studiewijzer les per les, met de nummers uit het handboek van het pakket. `python Studiewijzers/maak-studiewijzers.py`; de lestijden, uren, kalender, marge en jaarverdeling staan in `Studiewijzers/lestijden.yaml`. Na te kijken:

- **De lestijden per hoofdstuk** zijn geschat uit de inhoud (bladzijden, voorbeelden, opdrachten) en geijkt op de uren van het pakket: na te lezen door leerkrachten.
- **De jaarverdeling wijkt af van de site** waar de uren dat vragen (2de graad: Stelsels, Driehoeksmeting of de data naar het 4de jaar; 3de graad pakket 2 en 3: Matrices naar het 6de jaar). Beslissen of de site (`JAAR_VOORSTEL`) en de bundels kernvaardigheden meegaan.
- **GO!** vraagt in de 2de graad (De cirkel, Grafen, constructies) en in GO! Basis meer dan de uren toelaten: de theorielessen zijn er tot een kwart korter dan bij KOV. Moet daar iets uit?
- **De uren van KOV pakket 1** in de 3de graad (3 en 2, Humane wetenschappen 3 en 4) zijn gelezen uit de voorkant: na te gaan in de lessentabellen.
- **De koppeling van de Opdrachten aan de lessen** is automatisch (op woorden): na te kijken per hoofdstuk.
- **D/A in de 2de graad:** de jaarverdeling wijkt af van het voorstel van de handboeken (Statistiek naar het 4de jaar, in pakket 7 ook Telproblemen naar het 3de), want het 3de jaar paste niet. Beslissen of de site (`JAAR_VOORSTEL_FIN`) meegaat.
- **GO! D/A:** de eigen GO!-doelen zijn niet apart ingepland (behalve het spreidingsdiagram in pakket 6); GO! D/A Basis in de 2de graad (2,5 uur) is 21 à 32 % korter; Grafische technieken (6 graaduren, alleen 06.09) volgt het STEM-profiel van 7 graaduren; Bedrijfsorganisatie (5 graaduren, financiële algebra) volgt D/A Basis. De uren van GO! voor de A-finaliteit zijn aangenomen (2 uur, zoals KOV): na te gaan.
- **A (Wiskunde in de praktijk):** het boek vult 4 graaduren met 14 tot 24 lestijden per hoofdstuk, de helft of meer oefenlessen. Meer opdrachten in het boek, of lagere lestijden met marge voor eigen opdrachten uit de richting?
- **Praktijkopdrachten** krijgen één les; sommige leerkrachtennoten vragen er twee.

## Ontwerp: nog open

- De zelfstudieversie bevat nu alle oefeningen. Voorstel: een dun katern dat verwijst naar de nummers in het handboek.
- Stijgt de moeilijkheid in de Opdrachten strikt, of mag die ook door elkaar?
- De afdruk op de schoolkopieerder en het gebruik in de klas zijn nog niet getest.

## Website en ecosysteem

De plannen staan op [axiomath.be/#/plannen](https://axiomath.be/#/plannen), elk met een voorproefje:

- interactieve theorie (voorbeeld: Integralen in `Website/`), voor elke cursus;
- automatisch nakijken, met "Fout? Herhaal";
- differentiërend oefenen;
- toetsen en oefenreeksen op maat;
- het handboek als webpagina;
- een open oefeningenbank.

## Oefeningenbank rijker maken voor online (19 dec 2026) **[Ingmar]**

De bank wordt de bron voor het boek, de website, Puntmuts en later de toetsen: wat online nodig is, staat in de YAML en niet in een omzetter die de LaTeX raadt. Het schema staat in *Oefeningenbank voor online* in de [ontwerpregels](Ontwerp/ontwerpregels.md) en in `Opmaak/oefeningenbank.py` (`sectie`, `tags`, `nakijken`, `fouten`; later `varianten`). Aanleiding: de proef van Puntmuts met pakket 4 (vak `ax4` op puntmuts.be, 18 dec 2026). Daar haalde een omzetter achteraf 7164 van de 17.212 antwoorden uit de LaTeX, maar die koppeling breekt zodra een handboek verandert.

- **Pakket 4 eerst:** de oefenbundels die nog ontbreken, meteen in het nieuwe schema, met gevarieerde soorten vragen (meerkeuze, waar of niet waar, fout zoeken, aflezen, parameter, contexten). Daarna de bestaande bundels en de oefeningen van het handboek aanvullen met `sectie`, `tags` en `nakijken` (de omzetter van Puntmuts kan een voorstel per cursus schrijven, om na te lezen). **[Ingmar]**
- **Controle bij elke build:** een script dat elk `nakijken` naast het `antwoord` legt (getal, of een uitdrukking op willekeurige punten) en het schema nakijkt.
- **Nu jij in de bank** (`soort: nujij`), zodat het online een vraag tussen de theorie wordt.
- **Varianten:** een proef met parameters (`a: 2..9`) bij drill, voor telkens nieuwe getallen online. Eerst het formaat vastleggen.
- **Website en Puntmuts** lezen de nieuwe velden: de omzetter in Puntmuts (`hoofdstukkenAx4/`) gebruikt `nakijken` en `sectie` in plaats van te raden, en `Website/maak-site.py` hetzelfde.
- Daarna de andere pakketten, en de 2de graad. **[Ingmar]**

## Klasomgeving en leerlinggegevens (plan, 26 nov 2026)

Een leerkracht maakt een klas, kiest de handboeken, hun volgorde en welke edities de leerlingen zien (nooit de leerkrachtenversie), eventueel met een datum waarop iets openkomt, zoals de oplossingen na de toets. Zodra er leerlingen op de site komen, verwerken we gegevens van minderjarigen. Daarom bouwen we in trappen, en regelen we per trap eerst de afspraken.

**De rollen (AVG).** Voor leerlinggegevens is de school de verwerkingsverantwoordelijke en Axiomath de verwerker: we verwerken alleen in opdracht van de school. Dat vraagt een verwerkersovereenkomst met elke school. Voor de accounts van leerkrachten zijn we nu al zelf verantwoordelijke; daarvoor hoort er nu al een privacyverklaring op de site.

**Drie trappen**

| Trap | Wat de leerling doet | Wat we bewaren | Wat we eerst moeten regelen |
| --- | --- | --- | --- |
| 1. Klaslink | opent een geheime link van de klas, zonder account | niets over leerlingen | niets bij de school; welke edities een link mag tonen is beslist (zie hieronder) |
| 2. Aanmelden met Smartschool | meldt aan met zijn Smartschool-account, de klas komt mee | id, voornaam, naam, klas | goedkeuring door Smartschool, verwerkersovereenkomst per school, privacyverklaring voor leerlingen |
| 3. Oefenen en toetsen | maakt oefeningen, punten naar het puntenboek | ook resultaten | alles van trap 2, en daarbovenop een DPIA en de scope voor resultaten |

Voorstel: trap 1 eerst bouwen. Dat dekt bijna alles wat de leerkracht vraagt (klassen, rek, volgorde, edities, datums) zonder één persoonsgegeven van een leerling. Leerlingaccounts pas als we iets per leerling moeten onthouden.

**Trap 1 is gebouwd (1 dec 2026), nog niet uitgerold.** *Mijn klassen* en de klaslink `#/klas/<token>` staan in `Website/leerkrachten/` (README, deel "Klassen"; tabel `klassen` en de functies `klassen()`, `klas_leerling()` in `lib.php`; 43 tests in `test.py`). Beslist: een klaslink toont wat de leerkracht kiest uit handboek, zelfstudie, oplossingen en uitgewerkte oplossingen (de uitgewerkte oplossingen standaard uit, eventueel met een datum); de leerkrachtenversie nooit, de server weigert ze. Een klas is actief tot 1 september na het schooljaar en wordt een jaar later gewist als ze niet opnieuw geactiveerd werd. Nog te doen:

- Uitrollen (`maak.py`, `uitrol.py`; de tabel komt er vanzelf bij) en op axiomath.be nakijken: een klas maken, de link op een gsm openen, een PDF met de GO!-voorkant downloaden via een klaslink (lokaal waren er geen GO!-lagen, dus niet getest).
- Een paar leerkrachten laten proberen en vragen wat ontbreekt (bv. een klas delen met een collega, of één editie per hoofdstuk openzetten in plaats van per boek).
- `test/browser.py` (de doorloop in Edge) kent de klassen nog niet; de schermen zijn met een losse Playwright-doorloop bekeken.
- Het register van verwerkingen (zie hieronder) aanvullen met de tabel `klassen`.

**Smartschool** ([OAuth voor ontwikkelaars](https://smartschool.be/OAuth))

- Smartschool is een identity provider via OAuth2. De ontwikkelaar vult het aanvraagformulier voor ontwikkelaars in en ondertekent het; Smartschool toetst aan zijn ontwikkelaarsbeleid en kan een demo of een gesprek vragen. Een sandbox is er op aanvraag, alleen met een voldoende niveau van informatieveiligheid.
- Ook na de goedkeuring door Smartschool beslist elke school zelf of ze de koppeling toelaat, en sluit ze daarvoor een overeenkomst met ons.
- Scopes: `userinfo` (een vaste id over de platformen heen, platform, voornaam, naam, gebruikersnaam) en `groupinfo` (klassen en groepen) volstaan. `fulluserinfo` (e-mail, telefoon, geslacht, geboortedatum) vragen we niet. `exerciseresults` (naar het puntenboek) kan alleen op aanvraag: pas bij trap 3.
- Centraal adres `oauth.smartschool.be` voor alle scholen. Een access token werkt een uur, een refresh token drie jaar. De leerling kan de koppeling zelf verbreken in zijn profiel.
- De SOAP-webservices met een sleutel per school (de hele leerlingenlijst) vragen we niet: dat is meer dan we nodig hebben.
- Nagekeken op 1 dec 2026 ([smartschool.be/oauth](https://www.smartschool.be/oauth/), voorbeeldantwoorden in `smartschool.be/docs/`, [voorwaarden](https://www.smartschool.be/developers/voorwaarden/) en [beleid](https://www.smartschool.be/developers/beleid/) voor ontwikkelaars, versie 1.0, van kracht sinds 5 nov 2026):
  - **De rol staat niet in `userinfo`** (alleen id, naam, gebruikersnaam, platform en of het een co-account is, zoals een ouder). Alleen `fulluserinfo` geeft de basisrol (`basisrol`, bv. Leerling), maar dan ook adres, geboortedatum, e-mail en telefoon. `groupinfo` geeft de klassen en hun bovenliggende groepen; een groep "Leerlingen" kiest elke school zelf, dus daar kunnen we niet op rekenen. Oplossing: de rol bij ons laten kiezen (een leerkracht maakt de klas, een leerling komt binnen via de klas), of bij Smartschool een scope met alleen de rol vragen.
  - **Kosteloos**, tenzij bijzondere voorwaarden een vergoeding bepalen (art. 24.11 van de voorwaarden); er is geen prijslijst. Smartschool keurt elke aanvraag goed aan de hand van het beleid (o.a. minimale gegevens, onderwijsrelevantie, geen minimumaantal scholen, geen reclame of AI-training met de gegevens, TLS 1.2, een veiligheidscontact, eventueel de Intentieverklaring Privacy in Digitale Onderwijsmiddelen). Niets wijst erop dat de school betaalt.
  - Let op: de voorbeeldapp van Smartschool (oktober 2026) stuurt token en userinfo naar het platform van de school zelf, niet naar `oauth.smartschool.be`. Vraag bij de aanvraag welke van de twee voor ons geldt.

**Wat we moeten opstellen**

- Een privacyverklaring op de site (`#/privacy`), in gewone taal, ook voor leerlingen: wat, waarom, hoe lang, wie, je rechten. Voor leerkrachten nu al.
- Een model van verwerkersovereenkomst. Vertrek van wat scholen al kennen (de uitgevers in Vlaanderen gebruiken er een; in Nederland bestaat een model in het Convenant Digitale Onderwijsmiddelen en Privacy), en laat het nalezen door de functionaris voor gegevensbescherming (DPO) van een scholengroep of koepel.
- Een register van verwerkingen: welke gegevens, doel, bewaartermijn, subverwerkers (Vimexx in Nederland, en cdnjs zolang pdf.js daar vandaan komt).
- Een procedure bij een datalek: de school binnen 24 uur verwittigen, zodat zij binnen 72 uur kan melden.
- Een DPIA vóór trap 3 (resultaten van minderjarigen).

**Techniek op axiomath.be**

- Alleen bewaren wat de trap nodig heeft: geen e-mailadres of geboortedatum van leerlingen, de Smartschool-id als sleutel.
- Leerlinggegevens in eigen tabellen, nooit in de feedback of het logboek, en niet zichtbaar voor andere leerkrachten dan die van de klas.
- Klassen en leerlingen automatisch wissen na het schooljaar (1 september), en op vraag van de school meteen.
- Geen statistieken over leerlingen, geen externe scripts in wat leerlingen zien (pdf.js zelf hosten).
- Dagelijkse back-up met een vaste bewaartermijn (30 dagen), zodat gewiste gegevens ook uit de back-ups verdwijnen.

**Stappenplan**

- Privacyverklaring voor de huidige accounts van leerkrachten.
- Beslissen wie Axiomath juridisch is (een vzw of een feitelijke vereniging?): die tekent de overeenkomsten met de scholen.
- ~~Trap 1 bouwen: klassen, klaslink, rek, volgorde, edities, datums.~~ Gebouwd op 1 dec 2026, nog uit te rollen (zie hierboven).
- Model van verwerkersovereenkomst opstellen en laten nalezen.
- Bij Smartschool het ontwikkelaarsformulier indienen en een sandbox vragen.
- Trap 2 testen met één testschool, daarna openstellen.
- Trap 3 pas na de DPIA en met de oefeningenbank online.

**Open vragen**

- Scholen zonder Smartschool: aanmelden met het schoolaccount van Microsoft of Google als alternatief?
- **LeerID** (nagekeken op 1 dec 2026, [vlaanderen.be/…/leerid](https://www.vlaanderen.be/onderwijsprofessionals/organisatie-en-administratie/digitale-organisatie-op-je-school/leerid) en [informatie voor leveranciers](https://www.vlaanderen.be/informatie-voor-leveranciers-van-educatieve-diensten)): de single sign-on van het Departement Onderwijs en Vorming voor leerlingen van het leerplichtonderwijs, op het toegangsbeheer van de Vlaamse overheid (ACM/IDM) met de gegevens uit Discimus; live sinds 2022-2023, met 42 aangesloten toepassingen. Een aanbieder krijgt naam, voornaam en een vaste pseudonieme sleutel per leerling (soms ook school en klasgroep). **Gratis** voor scholen en aanbieders (alleen eigen ontwikkelwerk), en ook vzw's en gratis aanbieders zijn aangesloten (Dwengo, meemoo, Bednet). Werkwijze: aanvraagformulier, beoordeling door het departement, een protocol voor gegevensdeling (met advies van de DPO's van beide kanten, een register van verwerkingen, bewaring hooguit 3 jaar na de laatste aanmelding), daarna een aansluiting van enkele weken via ACM/IDM (OpenID Connect of SAML). Vooraf nodig: een rechtspersoon met een DPO (zie "wie Axiomath juridisch is"). Open: de bestaande protocollen zeggen dat de aanbieder samenwerkt met de school; hoe dat past bij een gratis site zonder contract met de school, en de technische gids (niet openbaar).

## Oefeningenbundels per handboek voorzien. 
Maak er irritant veel, gevarieerd in moeilijkheid en zet ze bij elkaar per hoofdstuk, maar zet ze door elkaar in elk hoofdstuk. Eindig elke bundel met een mengeling van alle hoofdstukken door elkaar.
- voorzie een keuze om ze gesorteerd en gelabeld te bekijken, of net door elkaar.

**Stand op 1 dec 2026:** de infrastructuur is klaar (zie DONE.md en *De oefenbundel* in `Opmaak/README.md`; hoe je er een schrijft: de skill `handboek-hoofdstuk`), en de proef **Integralen** (pakket 2-4) is gevuld. Nog te doen:
- de bundels van Integralen, Afgeleiden (gevuld op 15 dec 2026, pakket 1-3), Limieten en afgeleiden (gevuld op 15 dec 2026, pakket 4), Integratiemethodes (gevuld op 15 dec 2026, pakket 4), Exponentiële en logaritmische functies (gevuld op 15 dec 2026, pakket 1-8), Goniometrische functies (gevuld op 15 dec 2026, pakket 1-8), Rationale functies (gevuld op 15 dec 2026, pakket 2-4), Complexe getallen (gevuld op 16 dec 2026, pakket 3-4), Matrices (gevuld op 16 dec 2026, pakket 1-4), Algemene functies (gevuld op 16 dec 2026, pakket 1-4), Rijen (gevuld op 16 dec 2026, pakket 1-4), Telproblemen (gevuld op 16 dec 2026, pakket 2-4), Kansverdelingen (gevuld op 16 dec 2026, pakket 4), Kansrekenen (gevuld op 16 dec 2026, pakket 1-8), Statistiek (gevuld op 16 dec 2026, pakket 1-8) Kegelsneden (gevuld op 16 dec 2026, pakket 4) , Ruimtemeetkunde, Logica en bewijzen, Groepen, Getaltheorie, Groepentheorie en Vectorruimten (gevuld op 19 dec 2026, pakket 4, als eerste in het schema voor online), Differentiaalvergelijkingen (gevuld op 21 dec 2026, pakket 4, in het schema voor online) laten nalezen door een leerkracht (vooral de denkopgaven, de redeneringen en de contexten; zie de README van de bron van Afgeleiden, Limieten en afgeleiden, Integratiemethodes, Exponentiële en logaritmische functies, Goniometrische functies, Rationale functies, Complexe getallen, Matrices, Algemene functies, Rijen, Telproblemen, Kansverdelingen, Kansrekenen, Statistiek en Kegelsneden);
- de andere cursussen vullen, één opdracht per cursus, het best eerst die met veel rekenwerk: 3de graad, eerst de rest van pakket 4, meteen in het schema voor online (zie *Oefeningenbank rijker maken voor online*); daarna de 2de graad. De bundels Kernvaardigheden hebben er geen nodig (ze zijn al drill);
- beslissen of de zelfstudieversie naar de bundel mag verwijzen;
- uitrollen (na toestemming).

## Feedback verwerken met de eigen Claude van een medewerker
- **Klaar:** een sleutel per medewerker (*Beheer → Leerkrachten*) met de skill `feedback-verwerken` volstaat: geen MCP-server nodig. Sinds 1 dec 2026 legt `feedback.py haal <handboek>` het handboek 4 uur vast, zodat twee medewerkers niet tegelijk dezelfde feedback verwerken (`bezig`, `vrij`; zie de README van de site).
- **Nog te bespreken:** daarna altijd alle PDF's opnieuw bouwen en uitrollen. Uitrollen vraagt de FTP-gegevens van de hosting: wie krijgt die, of rolt één persoon uit na een merge? En wie mag in de repo schrijven (PR's naar `main`, wie merget)?

## Na de feedback op Tweedegraadsfuncties (20 nov 2026)
- **Grafisch vóór algebraïsch, in alle cursussen** (feedback #37): zoek waar een grafische aanpak (een korte schets) achter een algebraïsche regel of een formule om van buiten te leren staat, en draai dat om, zoals bij het tekenschema in Tweedegraadsfuncties. Gedaan: Functies (tekenschema van een eerstegraadsfunctie). Goniometrie (tekens per kwadrant) vertrekt al van een schets van de cirkel. Eerstegraadsvergelijkingen werkt al met de getallenas (nog geen functies). Sinds 1 dec 2026 ook in de 3de graad: Algemene functies, Limieten en afgeleiden, Afgeleiden en Rationale functies (zie DONE.md). Nog: nalezen door een leerkracht, en twee plekken in de opmaak: in Afgeleiden pakket 3 (H3) blijft onderaan een pagina een kwart leeg omdat voorbeeld 2 doorschuift, en in Afgeleiden pakket 2 staan de nieuwe schetsen bovenaan de pagina na hun inleiding (in Limieten en afgeleiden opgelost op 2 dec 2026: de sectie begint op een nieuwe pagina, met inleiding en schetsen samen).

## Bevraging van de leerkrachten
- Begin december 2026 *Beheer → Dekking* bekijken: hoeveel leerkrachten het invullen, en of er richtingen in "Nog iets?" opduiken die op de site ontbreken.

## Kernvaardigheden toevoegen per jaar.

- Voeg per jaar bundels toe van kernvaardigheden toe. Basisrekenvaardigheden die de leerlingen onder de knie moeten hebben. Voorbeelden: ontbinden, dubbele producten, vereenvoudigen van breuken, machten, wortels, goniometrische getallen, ....
- **4de jaar, pakket 5 (B+S''):** eerste versie sinds 20 nov 2026: `2g5/Kernvaardigheden 4de jaar`, zeven hoofdstukken (ook stelsels), 1023 drillopgaven. De regels staan in de ontwerpregels (deel Kernvaardigheden). Na te lezen door een leerkracht; wat na te kijken is, staat in de README van de bron.
- **4de jaar, pakket 1-4 en D/A 6-7:** eerste versie sinds 1 dec 2026, uit dezelfde bron (`2g1` tot `2g4`, `2g6`, `2g7`): lichter dan pakket 5, met alleen wat elk pakket in zijn handboeken ziet (830 tot 991 drillopgaven). Wat elk pakket krijgt en waarom, staat in de README van de bron.
- **3de jaar, pakket 1-7:** eerste versie sinds 1 dec 2026: `2g1` tot `2g7/Kernvaardigheden 3de jaar`, uit één bron (`cursussen/Kernvaardigheden 3de jaar/`), acht hoofdstukken (D/A zes). Na te lezen door een leerkracht; wat elk pakket krijgt en wat na te kijken is, staat in de README van de bron.
- **5de jaar (3de graad), pakket 1-4:** eerste versie sinds 1 dec 2026: `1/` tot `4/Kernvaardigheden 5de jaar`, uit één bron (`3de graad/cursussen/Kernvaardigheden 5de jaar/`). Na te lezen door een leerkracht; welke handboeken in het 5de jaar vallen, wat elk pakket krijgt, hoe D/A aansluit en wat na te kijken is, staat in de README van de bron.
- **6de jaar (3de graad), pakket 1-4:** eerste versie sinds 1 dec 2026: `1/` tot `4/Kernvaardigheden 6de jaar`, uit één bron (`3de graad/cursussen/Kernvaardigheden 6de jaar/`). Na te lezen door een leerkracht; welke handboeken in het 6de jaar vallen, wat elk pakket krijgt, hoe D/A aansluit en wat na te kijken is (vooral Telproblemen in pakket 2-3, alleen GO!, en Ruimtemeetkunde in pakket 4), staat in de README van de bron.
- **Alle bundels bouwen.** Sinds 1 dec 2026 bestaan alle bundels van de doorstroom (2de graad 3de en 4de jaar, pakket 1-5; 3de graad 5de en 6de jaar, pakket 1-4), en die van D/A in de 2de graad (pakket 6-7). Open blijven de bundels van D/A in de 3de graad (pakket 5-8, 5de en 6de jaar; hoe ze aansluiten, staat in de README's van de bronnen) en wat hieronder te bespreken is. Eén bundel per jaar en per pakket, met de regels uit de ontwerpregels (deel Kernvaardigheden): een korte theoriepagina per vaardigheid, vooral drill, met antwoorden die met SymPy zijn nagerekend. Per jaar is er **één bron** (`cursussen/Kernvaardigheden <jaar>/` in de graad); de verschillen per pakket staan erin met `\alleenvoor` en `pakketten:`. Elke nieuwe bundel moet ook in `MODULES_2` (of de lijst van de 3de graad) en `TITELS` van `maak-voorkanten.py`, in `voortgang.yaml` en in de README van de graad en van het pakket. Daarna de site opnieuw maken en uitrollen.

  | Graad | Jaar | Pakketten | Status | Vaardigheden (voorstel) |
  |---|---|---|---|---|
  | 2de | 3de jaar | doorstroom 1-5, D/A 6-7 | eerste versie (1 dec 2026): acht hoofdstukken uit één bron, D/A alleen 1-6 (Stelsels en Driehoeksmeting vallen daar in het 4de jaar); 1207-1328 drillopgaven in de doorstroom, 957 in D/A | rekenen met breuken en negatieve getallen; machten en wetenschappelijke notatie; vierkantswortels; rekenen met letters en merkwaardige producten; eerstegraadsvergelijkingen en formules omvormen; stelsels; Pythagoras en sinus, cosinus en tangens in een rechthoekige driehoek; verhoudingen en gelijkvormigheid |
  | 2de | 4de jaar | 5 | eerste versie | machten en wortels; merkwaardige producten; ontbinden; breuken; vergelijkingen; goniometrische getallen; stelsels |
  | 2de | 4de jaar | doorstroom 1-4, D/A 6-7 | eerste versie | dezelfde bron als pakket 5, lichter: zonder Horner en groeperen (alleen 5), goniometrische cirkel en verwante hoeken alleen in 4-5, minder breuken met letters in 1-3 en D/A |
  | 3de | 5de jaar | doorstroom 1-4 | eerste versie (1 dec 2026): `1/` tot `4/Kernvaardigheden 5de jaar`, uit één bron; pakket 1 zes hoofdstukken (560 drillopgaven), 2 zeven (784), 3 en 4 acht (923 en 1010). D/A 5-8 nog te maken: hoe ze aansluit, staat in de README van de bron | rekenen met functievoorschriften; machten en logaritmen; tekenschema's en ongelijkheden; goniometrie (radialen, formules in 3-4); afgeleiden (rekenregels in 2-4); rekenen met matrices (in plaats van vectoren en coördinaten: geen vectoren in het 5de jaar); veeltermen en rationale vormen (2-4); complexe getallen (3-4) |
  | 3de | 6de jaar | doorstroom 1-4 | eerste versie (1 dec 2026): `1/` tot `4/Kernvaardigheden 6de jaar`, uit één bron; pakket 1 vier hoofdstukken (483 drillopgaven), 2 en 3 zes (718 en 794), 4 zeven (967). D/A 5-8 nog te maken: hoe ze aansluit, staat in de README van de bron | goniometrische vergelijkingen (uit het 5de jaar geschoven); rijen (erbij: in elk pakket in het 6de jaar); kansen berekenen (combinaties en binomiaal in 4); kengetallen en normale verdeling (in plaats van statistische kengetallen); primitieven en integralen (2-4); telproblemen en combinaties (2-4, in 2-3 alleen GO!); limieten (alleen 4, ook van rijen; complexe getallen zitten in de bundel van het 5de jaar) |

  De arbeidsmarktfinaliteit (pakket 8 van de 2de graad) heeft sinds 15 dec 2026 een handboek, maar nog geen bundel: eerst beslissen of ze er een krijgt. Eerst samen nakijken: de verdeling van de vaardigheden over de jaren, en welke pakketten een eigen bundel krijgen. De verdeling voor het 3de jaar is volgens het voorstel gemaakt (pakket 1-7, 1 dec 2026, getoetst aan de handboeken van het 3de jaar; wat na te kijken is, staat in de README van de bron, vooral de ongelijkheden in D/A en het aantal opgaven). De verdeling voor het 4de jaar is volgens het voorstel gemaakt (pakket 1-7, 1 dec 2026, getoetst aan wat elk pakket in zijn handboeken ziet) en blijft na te kijken, vooral de breuken in pakket 4 en het ontbinden in pakket 1 en D/A. De verdeling voor het 6de jaar (3de graad) volgt het voorstel, met rijen erbij en limieten alleen in pakket 4; te bespreken: Telproblemen in pakket 2-3 (alleen GO!) en een hoofdstuk ruimtemeetkunde voor pakket 4.

