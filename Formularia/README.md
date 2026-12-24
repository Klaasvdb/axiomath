# Formularia

Per graad, jaar en pakket één formularium: een A4 met de kernformules die een leerling van dat pakket in dat jaar nodig heeft, bijvoorbeeld tijdens een toets. Geen samenvatting van de cursus: alleen de formules die je opzoekt, niet de definities in woorden of wat je in een schets terugvindt. Liefst één bladzijde, hoogstens twee. Werkplan, "Formularia per jaar uitwerken" (23 december 2026).

De PDF's staan in `Formularia/<graad>/<jaar>/pakket-<n>.pdf` en horen niet in git, net als de handboeken en de studiewijzers. Opmaak: het lettertype en de kleuren van `Opmaak/opmaak.tex`, in de kleur van de graad (2de graad bordeaux met goud, 3de graad petrol), met het logo. Bovenaan staan het jaar, de graad, de finaliteit, het pakket en de richtingen (KOV en GO!, uit `Handboeken/koepels.yaml` via `koepeltabel()` in `Ontwerp/voorkanten/maak-voorkanten.py`), onderaan de licentie (CC BY-NC-SA 4.0) en axiomath.be. De rubrieken staan in twee kolommen, elk met een titel in de kleur van de graad.

## Maken

Vanuit de hoofdmap (Python 3.13 met `pyyaml` en `pymupdf`, TeX Live met `pdflatex`):

```
python Formularia/maak-formularia.py                                  alles
python Formularia/maak-formularia.py --alleen "2de graad/3de jaar/5"  één formularium (ook "2de graad/3de jaar" of "2de graad")
python Formularia/maak-formularia.py --zonder-uitleg                  een toetsversie: pakket-<n>-zonder-uitleg.pdf
python Formularia/maak-formularia.py --controleer                     alleen de controles, zonder PDF's
```

Het script leest elke `Formularia/<graad>/<jaar>.yaml`, kiest per pakket de rubrieken en formules, schrijft de LaTeX in `Formularia/bouw/` en bouwt de PDF. Wie weinig formules heeft, krijgt een grotere letter (12 pt tot 16 formules, 11 pt tot 22, anders 10 pt). Een formule die te breed is voor de plaats naast haar uitleg, komt onder de uitleg, in het midden van de kolom.

## Schema

```yaml
graad: 2
jaar: 3
titel: Formularium 3de jaar          # niet verplicht
rubrieken:
  - titel: Machten en wortels
    cursus: Reële getallen            # de map in Handboeken/<graad>/cursussen
    pakketten: [1, 2, 3, 4, 5, 6, 7]  # niet verplicht: zonder, elk pakket met die cursus in dat jaar
    formules:
      - tex: 'a^m \cdot a^n = a^{m+n}'   # wiskunde (display), zonder $; met \\ worden het regels onder elkaar
        bij: 'product van machten'        # niet verplicht: een korte uitleg in woorden, met $...$ als het moet
        pakketten: [3, 4, 5]              # niet verplicht: alleen in deze pakketten van de rubriek
      - tekst: 'De mediaan is ...'        # of een regel tekst, met $...$ voor wiskunde
```

- **De notatie** van de handboeken werkt: `\vect`, `\abs`, `\lengte`, `\hoek`, `\xbar`, `\Me`, `\IKA`, `\niet`, `\en`, `\dan`, `\ivgg`, ... (in het script), en daarna de eenvoudige macro's uit `notatie.tex` van elke cursus in het formularium (zonder figuren).
- **Welk jaar.** Een cursus valt in een jaar als de site (`jaar_voorstel` in `maak-voorkanten.py`) of de studiewijzer (`jaar` in `Studiewijzers/lestijden.yaml`) ze daar zet. Waar die verschillen (bv. Driehoeksmeting in pakket 1, 2, 4 en 5: site 3de jaar, studiewijzer 4de jaar), staat de cursus in beide formularia, zodat een school die de ene of de andere volgorde volgt, de formules heeft. Een handboek zonder voorstel valt in beide jaren.
- **Controle** (bij elke run, met `--controleer` alleen dat): het schema (geen onbekende sleutels, `tex` of `tekst`, accolades en `$` in evenwicht, een `bij` van hoogstens een zestal woorden); elke `cursus` bestaat; elk pakket in `pakketten` heeft die cursus in zijn handboeken, en wel in dat jaar; de pakketten van een formule zitten in de rubriek. Na het bouwen: hoogstens twee bladzijden, en geen formule breder dan de kolom.

## Keuzes

### Wat erin staat, en wat niet

De formules komen uit de theoriekaders van de handboeken zelf (`theorie` en `stelling` in `Handboeken/<graad>/cursussen/<cursus>/hoofdstukken/`), met `\alleenvoor`: een pakket krijgt alleen wat het in zijn handboeken ziet. Zuinig, als richtlijn 15 tot 30 regels per formularium.

- **Erin:** rekenregels en formules die je toepast (machten, wortels, rico, Pythagoras, sinus en cosinus, gemiddelde en standaardafwijking, discriminant, sinus- en cosinusregel, productregel, ...), een tabel waar ze kort is (de waarheidstabel van de voegwoorden, de verwante hoeken, de eenheden in pakket 8) en een paar afspraken die een leerling op een toets nodig heeft (wat een kwartiel is in deze boeken, wanneer een correlatie sterk is).
- **Niet erin:**
  - **definities in woorden** (wat een functie, een vector of een graaf is), de kenmerken van gelijkvormigheid (HH, ZZZ, ZHZ) en de stellingen van de ruimtemeetkunde: daar is geen formule aan;
  - **Stelsels** (methodes, geen formules), de nulwaarde $-q/m$ van een eerstegraadsfunctie, het tekenschema van een tweedegraadsfunctie, de exacte waarden van 30°, 45° en 60° en het teken in elk kwadrant: het boek zegt telkens dat je ze niet van buiten leert, maar met een vergelijking of een schets terugvindt, en dat is net de vaardigheid;
  - **de merkwaardige producten** (ook niet in het 4de jaar): leerstof van de 1ste graad, die de bundel Kernvaardigheden 4de jaar als automatisme drilt; ze staan ook niet in een theoriekader van de handboeken van de 2de graad. Alleen pakket 5 krijgt de som en het verschil van derdemachten (Veeltermen);
  - **de intervalnotatie**, de wetenschappelijke notatie en de gelijkwaardige vergelijkingen: notatie en werkwijze, geen formule;
  - wat maar één keer voorbijkomt of een uitbreiding is (derdemachtswortel, middenparallel en zwaartepunt in pakket 5, regelmatige veelhoeken, bissectrices, parametervoorstelling).
- **Omtrek, oppervlakte en volume** (rechthoek, driehoek, cirkel, prisma en cilinder, piramide en kegel) alleen in D/A (pakket 6 en 7): het handboek Gelijkvormigheid verwijst daar naar "een formule uit je formularium". In de doorstroom is dat leerstof van de 1ste graad.

### Per pakket ("verschillende variaties")

Het werkplan vraagt "verschillende variaties". We lezen dat zo: **een versie per pakket en per jaar**, met de formules die dat pakket in dat jaar ziet. Een lichter pakket (Basis, D/A, A) krijgt minder en eenvoudigere formules, een zwaarder pakket meer: zo krijgt pakket 5 Thales, de metrische betrekkingen en de uitschieters, pakket 4 en 5 $\sqrt{a^2} = \lvert a\rvert$ en het ontbinden met de oplossingen, D/A de telregels in woorden en de componenten van een kracht (pakket 7). Daarnaast is er één optie, `--zonder-uitleg`: dezelfde formules zonder de uitleg ernaast, bv. voor bij een toets.

Stand op 23 december 2026, 2de graad (regels; een regel kan twee of drie verwante formules hebben, bv. sinus, cosinus en tangens). Alle 16 op één bladzijde.

| Pakket | 3de jaar | 4de jaar |
|---|---:|---:|
| 1 Basis | 23 | 12 |
| 2 B+ | 25 | 12 |
| 3 B+S' | 25 | 13 |
| 4 B+S | 27 | 24 |
| 5 B+S'' | 29 | 31 |
| 6 D/A Basis | 18 | 12 |
| 7 D/A B+S | 22 | 15 |
| 8 A | 11 | 15 |

### Pakket 8 (A)

De arbeidsmarktfinaliteit heeft één handboek voor de hele graad, Wiskunde in de praktijk, met hoofdstuk 1-2 in het 3de jaar en 3-5 in het 4de (`jaar` in `lestijden.yaml`). Daarom: **het 3de jaar krijgt de formules van hoofdstuk 1-2** (procenten, btw, regel van drie, mengen, materiaal en eenheden), **het 4de jaar het hele boek**, ook dat rekenen (de praktijkopdracht op het eind steunt op het hele boek). Het 4de jaar is dus het formularium van de graad. Alle formules staan in woorden, zoals in het boek.

### De 2de graad per jaar

- **3de jaar:** Machten, Vierkantswortels, Ongelijkheden (1-5), Eerstegraadsfuncties (met $c/x$ in 2, 3, 4, 5 en 7), Gelijkvormigheid, Omtrek, oppervlakte en volume (6-7), Pythagoras en driehoeksmeting (1-5), Logica (1-5), Statistiek, Spreidingsdiagrammen (2-5), Telproblemen (7, dat het in het 3de jaar ziet), en voor pakket 8 Procenten en Verhoudingen en maten.
- **4de jaar:** Tweedegraadsfuncties (1: alleen $y = ax^2$), Veeltermen (5), Goniometrie (4-5), Pythagoras en driehoeksmeting (1, 2, 4, 5, 6, 7), Vectoren (1-3: Chasles; 4-5: componenten; 7: krachten), Analytische meetkunde (5), De cirkel en Grafen (keuze, 4-5), Telproblemen, en wat de studiewijzer naar het 4de jaar schuift (Logica in 1, Statistiek in 3, 6 en 7, Spreidingsdiagrammen in 2 en 3); pakket 8 het hele handboek.

## Te beslissen

- **"Verschillende variaties"**: hier een versie per pakket en per jaar (lichtere pakketten minder en eenvoudiger), plus een versie zonder uitleg (`--zonder-uitleg`). Bedoelde het team iets anders? Bijvoorbeeld een **compacte kaart** (een halve A4 of A5, alleen de formules) naast een **volle bladzijde** met uitleg, of een versie per koepel. Een kaart is een kleine aanpassing in het script (een kleinere bladspiegel of drie kolommen).
- **Eén jaarverdeling.** Waar de site en de studiewijzer verschillen, staat een cursus nu in beide formularia (bv. Driehoeksmeting in het 3de en het 4de jaar van pakket 1, 2, 4 en 5). Kiest het team één volgorde, dan staan die formules maar één keer, en worden de formularia nog wat korter.
- **Cumulatief of niet?** Nu heeft elk jaar alleen zijn eigen leerstof (behalve pakket 8). Een 4de jaar dat ook de kern van het 3de jaar herhaalt (machten, rico, Pythagoras) wordt een formularium van de graad, maar al snel twee bladzijden.
- **Merkwaardige producten** in het formularium van het 4de jaar? Nu niet (1ste graad, gedrild in Kernvaardigheden).
- **Omtrek, oppervlakte en volume** ook voor de doorstroom, of alleen voor D/A zoals nu?
- **Het 4de jaar van pakket 1, 2, 3 en 6** is kort (12 à 13 regels): goed zo, of mag er een herhaling van het 3de jaar bij?

## Na te kijken

- **Door een leerkracht per pakket**: is dit wat een leerling op een toets mag gebruiken? Vooral de grens tussen "formule" en "moet je kennen" (de grondformule, de rekenregels voor machten, de waarheidstabel).
- **De keuzehoofdstukken** (De cirkel, Grafen, $c/x$ in pakket 2) staan erin; een school die ze niet geeft, kan ze nu niet weglaten. Een optie per school zou dat oplossen.
- **De richtingen in de kop** zijn die van KOV en GO! samen; POV volgt dezelfde pakketten en staat er niet apart bij.
