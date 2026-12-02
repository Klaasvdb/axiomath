# Studiewijzers

Per richting en per koepel één PDF voor de leerkracht en de leerling:

1. **Graadoverzicht** (vooraan, liggend): de hoofdstukken van de twee jaren van de graad in een kalender met vier semesters. Elke kolom is een week van een gewoon Vlaams schooljaar, met de herfst-, kerst-, krokus- en paasvakantie en de examens in december en juni. Elk hoofdstuk is een blok in zijn kleur uit het handboek, met zijn nummer; daarboven de naam van het handboek, een **T** voor een toets en grijs voor de marge. Daarna een pagina met de volgorde, de lestijden per hoofdstuk, de weken en wat niet ingepland is (keuze, uitbreiding, kernvaardigheden).
2. **Een studiewijzer per hoofdstuk**, les per les: welke secties, kaders en voorbeelden (met de nummers en bladzijden uit het handboek van dat pakket), welke korte oefeningen in de les, welke Opdrachten per niveau als klas- of huiswerk, en op het eind *Test jezelf* met het schema *Fout? Herhaal* en de toets.

De PDF's staan in `Studiewijzers/<graad>/<koepel>/<richting>.pdf` (koepel `KOV` of `GO`) en horen niet in git, net als de handboeken. Stand op 1 december 2026: **106 PDF's** voor de 53 richtingen van de doorstroom in de 2de en 3de graad, bij KOV en bij GO!. Richtingen met hetzelfde pakket, dezelfde uren en dezelfde leerstof delen hun inhoud: dat zijn **20 verschillende studiewijzers**, die het script één keer bouwt en naar elke richting kopieert.

## Maken

Vanuit de hoofdmap (Python 3.13 met `pyyaml` en `pymupdf`, TeX Live met `pdflatex`):

```
python Studiewijzers/maak-studiewijzers.py                 alles
python Studiewijzers/maak-studiewijzers.py --alleen "3/KOV/Latijn-Wetenschappen"
python Studiewijzers/maak-studiewijzers.py --controleer    alleen de controles
python Studiewijzers/maak-studiewijzers.py --schat         de lestijden opnieuw schatten (overschrijft ze)
```

Het script

1. leest uit `Handboeken/koepels.yaml` (via `koepeltabel()` in `Ontwerp/voorkanten/maak-voorkanten.py`) welke handboeken elke richting volgt, met de keuzes, uitbreidingen en kernvaardigheden;
2. bouwt de handboekversie van elk handboek waarvan `handboek.aux` ontbreekt of ouder is dan de bron, met de functies van `Opmaak/maak-pdf.py` (alleen `handboek.pdf`, niet de andere versies; de eerste keer duurt dat een kwartier);
3. leest per hoofdstuk de bron zoals het pakket ze ziet (`\alleenvoor`, `pakketten:` in de oefeningenbank): secties, kaders, voorbeelden, korte oefeningen, Opdrachten, Koppel, Test jezelf en *Fout? Herhaal*. De nummers telt het in volgorde, zoals LaTeX, en het controleert ze met de labels in `handboek.aux`; de bladzijden komen uit `handboek.aux`;
4. plant elke richting (hieronder), controleert ze en maakt de PDF's (LaTeX in `Studiewijzers/bouw/`, met het lettertype en de kleuren van `Opmaak/opmaak.tex`).

## Gegevens: `lestijden.yaml`

Alles wat een leerkracht wil aanpassen, staat daar, met uitleg:

| Sleutel | Wat |
|---|---|
| `marge`, `afronden` | de marge voor snipperruimte en herhalingstoetsen (15 %, afgerond op 5) |
| `toets_na`, `toets_minstens` | wanneer er een toets komt |
| `kalender` | het schooljaar: lesweken, vakanties en examens, per semester |
| `uren` | uren per week in het eerste en tweede jaar van de graad, per profiel van `koepels.yaml` (KOV); GO! uit de graaduren |
| `jaar` | waar de jaarverdeling afwijkt van het voorstel op de site, met de reden |
| `volgorde`, `steunt_op` | de volgorde binnen een jaar en wat op wat steunt |
| `niet_standaard` | hoofdstukken die niet voor elke richting leerstof zijn (keuzedoelen, uitbreidingen, GO!-doelen) |
| `lestijden` | per graad, cursus, pakket en hoofdstuk het aantal lestijden, met de les voor Test jezelf |

## De keuzes

### Richtingen en uren

De richtingen en hun handboeken komen uit `koepels.yaml`: doorstroom, 2de en 3de graad, KOV en GO!. De dubbele finaliteit volgt zodra die handboeken bestaan (`FINALITEITEN` bovenaan het script); POV en OVSG hebben geen eigen indeling.

De uren per week (in `uren`):

| Graad | KOV | GO! |
|---|---|---|
| 2de | B+S'' 5, B+S 4, B+S' 4 en 3, B+ 4, Basis 3 | 4 (8 graaduren), Basis 2,5 (5 graaduren) |
| 3de | B+S'' 6, B+S' 4, B+S 3 en 4, Basis 3 en 2; Humane en Freinet (met Statistiek) 3 en 4, Welzijn 3 en 3 | 6,5, 4,5, 4, 3, 2,5 (de graaduren gedeeld door twee) |

GO! geeft alleen graaduren: het script neemt het gemiddelde, in beide jaren gelijk (6,5 uur: afwisselend 6 en 7).

### Beschikbare lestijden en marge

Het schooljaar in `kalender` is een gewoon Vlaams schooljaar met de kalender van sinds 2023-2024 (vakanties van twee weken), zonder bepaald jaar: van september tot juni 43 weken, min 8 weken vakantie en 5 weken examens (2 in december, 3 in juni), geeft **30 lesweken** (12 in het eerste, 18 in het tweede semester). Per jaar:

- beschikbaar = uren per week × 30;
- ingepland = beschikbaar × 0,85, naar beneden afgerond op 5. De **marge van 15 %** is voor lessen die wegvallen (studiedagen, feestdagen, uitstappen, ongeveer twee weken) en herhalingstoetsen.

Zo heeft 6 uur per week 180 lestijden en 150 ingepland, 4 uur 120 en 100, 3 uur 90 en 75. Dat valt samen met de lestijden per graad in de KOV-leerplannen (B+S'' 300, B+S' 200, B+S 175, Basis 125). De marge staat in de kalender aan het eind van elk semester, voor de examens: wie achterop raakt, schuift erin.

### De lestijden per hoofdstuk

Geschat uit de inhoud, en daarna geijkt (de uitleg staat ook bovenaan `lestijden.yaml`):

- **Ruw gewicht** per hoofdstuk, in het handboek van het pakket: bladzijden theorie / 2 + voorbeelden / 3 + Opdrachten / 15. Twee bladzijden uitleg, drie uitgewerkte voorbeelden of vijftien opdrachten wegen elk ongeveer een les.
- **Ijking per pakket**: theorielessen = afgerond(f × gewicht), minstens één, plus één les voor Test jezelf. De factor f is per pakket zo gekozen dat de verplichte hoofdstukken van de KOV-richting van het pakket, met de toetsen, de ingeplande lestijden van de twee jaren vullen. Pakket 1 (3de graad) krijgt zo naar verhouding meer tijd per bladzijde (f = 0,58) dan pakket 4 (0,32): Basis gaat trager.
- **Per richting**: past een jaar niet (minder uren dan de KOV-richting van het pakket, of meer leerstof zoals bij GO!), dan krijgt elk hoofdstuk van dat jaar naar verhouding minder theorielessen, en gaat wat de afronding liet liggen terug naar de hoofdstukken die het meest verloren. Het overzicht zegt dat dan ("theorielessen × 0,83"). Een richting met meer uren houdt meer marge.

Een eerste schatting: na te lezen door leerkrachten die het hoofdstuk gegeven hebben. Een aangepast getal in `lestijden.yaml` werkt meteen door.

### De jaarverdeling

Het voorstel van de site (`JAAR_VOORSTEL` in `maak-voorkanten.py`) is het vertrekpunt. Het script wijkt af waar de uren dat vragen (in `jaar`, met de reden); wat verschuift, bouwt niet voort op iets van hetzelfde jaar dat erna komt, en wat erop steunt, komt later (gecontroleerd met `steunt_op`):

| Pakket | Naar het 4de of 6de jaar | Reden |
|---|---|---|
| 2de graad, alle | – | op de site staan 9 van de 14 tot 20 handboeken in het 3de jaar: dat past niet |
| 2g1 Basis | Stelsels, Driehoeksmeting, Logica | zoals in D/A (Tweedegraadsfuncties is maar één hoofdstuk); Driehoeksmeting vlak voor Vectoren en Ruimtemeetkunde |
| 2g2 B+ | Stelsels, Driehoeksmeting, Spreidingsdiagrammen | zoals in D/A; het 4de jaar wordt een meetkundejaar |
| 2g3 B+S' | Statistiek, Spreidingsdiagrammen | 3 uur in het 4de jaar: alleen de data schuift op |
| 2g4 B+S | Stelsels, Driehoeksmeting | zoals in D/A; Driehoeksmeting vlak voor Goniometrie, Vectoren en Ruimtemeetkunde |
| 2g5 B+S'' | Driehoeksmeting | vlak voor Goniometrie en de analytische meetkunde; Logica blijft in het 3de jaar (bewijzen, B1) |
| 3de graad, alle | Onderzoekscompetentie | geen voorstel op de site: een onderzoeksopdracht aan het eind van de graad |
| 2 B+S, 3 B+S' (KOV) | Matrices | B+S heeft 3 uur in het 5de jaar; Matrices bouwt niet voort op de functies |
| 4 B+S'' (GO!) | Groepen en Telproblemen naar het **5de** jaar | GO! heeft meer leerstof in het 6de jaar (Kegelsneden, Getaltheorie, Statistiek H4) |
| 1 Basis (GO! kunst) | Afgeleiden | 2,5 uur in beide jaren (KOV: 3 en 2) |

Binnen een jaar volgt het script `volgorde`: eerst wat andere leerstof nodig heeft (functies voor afgeleiden, Telproblemen voor Kansrekenen, Rijen voor Logica en bewijzen). Het eerste semester stopt liefst na een toets, zodat er geen hoofdstuk over de examens heen loopt.

### Toetsen, keuze en uitbreiding

- Een **toets** (één les) na elk handboek, of na een hoofdstuk als er sinds de vorige toets 14 lestijden waren; waren er sinds de vorige toets minder dan 6 lestijden, dan telt het handboek mee voor de volgende toets. De toetsen tellen mee in de planning, herhalingstoetsen zitten in de marge.
- **Niet ingepland, wel vermeld** met de geschatte lestijden en waar het past: keuzedoelen (bv. Rationale functies in KOV B+S en B+S', Matrices in KOV Basis, De cirkel en Grafen in KOV), uitbreidingen (de handboeken van KOV Complementair, Statistiek H4 in KOV B+S en B+S'), de bundels kernvaardigheden (drill doorheen het jaar, geen eigen lessen) en wat nog gemaakt moet worden (Grote datasets).
- Wat de koepel bij een richting vraagt (`koepels.yaml`), staat er wel in: bij GO! bv. Telproblemen, Kansrekenen H3-4 uit het handboek B+S'', Getaltheorie H1-3, Kegelsneden en Gelijkvormigheid H3 (constructies). Een hoofdstuk uit het handboek van een ander pakket krijgt de nummers van dat handboek.

### Les per les

- De **delen** van een hoofdstuk (subsecties, of secties zonder subsecties) worden over de theorielessen verdeeld zodat elke les ongeveer even zwaar is (lengte van de tekst, voorbeelden, korte oefeningen). Les 1 begint met het Probleem en Start. Zijn er meer lessen dan delen, dan komen er oefenlessen bij.
- De **Opdrachten** staan in het boek bewust door elkaar. Het script zet elke opdracht bij het deel waar ze het best bij past (de woorden en wiskundige commando's van het thema en de opgave tegenover die van het deel, met een lichte voorkeur voor latere delen) en zo bij een les. Per les: per niveau de nummers, **vet** de keuze voor iedereen (de eerste drie van niveau 1 en de eerste van niveau 2), de rest om verder te oefenen.
- De laatste les is **Test jezelf** zonder boek, met *Fout? Herhaal* en Koppel voor wie klaar is; daarna eventueel de **toets**.

### Controle

Bij elke run (en met `--controleer` alleen dat) gaat het script na, per studiewijzer:

- elk verplicht handboek en elk verplicht hoofdstuk van de richting staat in de planning, precies één keer;
- elke oefening en elk voorbeeld waarnaar een les verwijst (ook in *Fout? Herhaal*) bestaat in het handboek van dat pakket: volgens de labels in `handboek.aux`, en voor een voorbeeld zonder eigen label op de bladzijden van het hoofdstuk in `handboek.pdf`;
- elke Opdracht staat precies één keer in een les, en elk deel van het hoofdstuk komt aan bod;
- de som van de lestijden past in de ingeplande lestijden van elk jaar, en elke les heeft een week;
- de volgorde volgt `steunt_op`.

## Na te kijken

- **De lestijden zijn een schatting** uit de inhoud: na te lezen door leerkrachten, vooral de korte hoofdstukken (2 à 3 lestijden) en de hoofdstukken die bij GO! korter worden.
- **GO! vraagt soms meer leerstof dan de uren toelaten.** In de 2de graad vraagt GO! met 4 uur meer dan KOV B+S (De cirkel, Grafen, constructies): de theorielessen zijn er 12 % (3de jaar) en 21 % (4de jaar) korter dan bij KOV. GO! Basis (2,5 uur tegenover 3 bij KOV) 27 %, GO! wetenschappen in het 6de jaar 19 %, GO! economie 8 en 12 %. Bij KOV is het hoogstens 5 %. Moet daar iets uit, of verwacht GO! minder diepgang?
- **De uren van KOV pakket 1** (3de graad): de voorkant zegt "5de jaar 3, 6de jaar 4 (W&S), in Moderne talen 2". Het script leest dat als 3 en 2 voor Grieks-Latijn, de talen- en de kunstrichtingen (Basis, 5 graaduren, 125 lestijden), 3 en 4 voor Humane wetenschappen en Freinetpedagogie (met Statistiek), 3 en 3 voor Welzijnswetenschappen. Na te gaan in de lessentabellen.
- **De jaarverdeling wijkt af van de site.** Gaat de site mee (`JAAR_VOORSTEL`)? De bundels kernvaardigheden volgen nog de site: in pakket 2 en 3 drillt Kernvaardigheden 5de jaar matrices, die hier in het 6de jaar staan; in de 2de graad drillt Kernvaardigheden 3de jaar stelsels en Pythagoras, die hier in pakket 1, 2 en 4 in het 4de jaar staan (Driehoeksmeting ook in pakket 5).
- **`koepels.yaml` aangepast:** bij KOV Humane wetenschappen (2de graad) stond "Tweedegraadsfuncties, ongelijkheden (K2)" als keuze, en daardoor viel heel Tweedegraadsfuncties uit de verplichte handboeken (ook op de site). Nu staat er "hoofdstuk 4 (ongelijkheden, K2)": alleen dat hoofdstuk is keuze. De site toont het na de volgende `maak.py`.
- **Statistiek H4** (betrouwbaarheidsintervallen) in KOV B+S en B+S': `koepels.yaml` zet het bij `extra`, maar het is geen doel van III-WisS(')-d; hier staat het als uitbreiding (`niet_standaard`).
- **De koppeling van de Opdrachten aan de lessen** is automatisch en meestal goed, maar niet altijd: een drill die twee secties nodig heeft, kan bij de eerste staan. Na te kijken per hoofdstuk, bij voorkeur door wie het hoofdstuk schreef. Een eigen koppeling (bv. een veld in de oefeningenbank) zou dat vastleggen.
- **Complexe getallen H3** (pakket 3 en 4): twee voorbeelden hebben het label `vb:h3-terug` (voorbeeld 8 en 13). De studiewijzer telt zelf en klopt, maar *Fout? Herhaal* bij testvraag `h3-t3` wijst in het handboek naar voorbeeld 13; kijk na welk voorbeeld bedoeld is en geef voorbeeld 8 een eigen label.
- **Keuzedoel K2 in Goniometrische functies** (pakket 1, H3 sectie 1-2) staat in de planning: het script plant alleen hele hoofdstukken als keuze.
- **Geen datums**: de kalender telt lesweken (1-30). Een school met een andere examenregeling past `kalender` aan.
- **De dubbele finaliteit** volgt zodra de handboeken bestaan.
