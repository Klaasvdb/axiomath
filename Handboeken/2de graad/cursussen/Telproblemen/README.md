# Telproblemen: bron

Bron van het handboek Discrete wiskunde/Telproblemen van de 2de graad, voor de vijf pakketten van de doorstroom en de twee van de dubbele finaliteit (6 en 7, zie *Dubbele finaliteit*), volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (ook het deel "2de graad"). Alle opgaven, teksten en figuren zijn eigen werk. Status: tweede versie (2 december 2026): getoetst aan het leerplan (november 2026), daarna nagekeken op de ontwerpregels, de figuren en de antwoorden (zie *Tweede versie*). Nog na te lezen door een leerkracht.

Niet te verwarren met de cursus Telproblemen van de 3de graad (`Handboeken/3de graad/cursussen/Telproblemen/`): die bouwt hierop verder met variaties, permutaties, combinaties en het binomium.

| Hoofdstuk | Bestand | Pakketten |
|---|---|---|
| 1. Boomdiagrammen en de productregel | `hoofdstukken/01-productregel.tex` | 1-7 |
| 2. Venndiagrammen en de somregel | `hoofdstukken/02-somregel.tex` | 1-7 |

Hoofdstuk 1: systematisch tellen met een boomdiagram (ook een boom die niet overal even breed is), de productregel, kiezen met en zonder herhaling, alle volgordes, beginnen bij de strengste voorwaarde, het wegendiagram en de tabel (roosterdiagram; die twee alleen in pakket 4 en 5). Hoofdstuk 2: verzamelingen en $\#A$, het venndiagram invullen, doorsnede en unie, de somregel, gevallen onderscheiden, de somregel met overlap (inclusie en exclusie bij twee verzamelingen), het complement en de complementregel, *minstens één* en *geen van beide*.

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de eigen macro's in `notatie.tex`: de stijl `boom` voor boomdiagrammen met `child{node{..}}` (met `wortel`, `knoop` en `uitkomst`), `stad` en `tak` voor wegendiagrammen, `\venntwee` en `\vennaantal` voor een venndiagram met twee verzamelingen (met `\cirkelA`, `\cirkelB` en `\vennU` om stukken te kleuren), `\vennlang` (alleen 6-7) voor een venndiagram met lange namen boven in de rechthoek, `\venndrie` en `\vennaantaldrie` voor drie verzamelingen, en `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij` uit Integralen.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 145 oefeningen in `oefeningen/*.yaml` (ook elke variant per pakket) hebben `tags`, uit een eigen lijst (`machten`, `boomdiagram`, `productregel`, `zonder herhaling`, `alle volgordes`, `getallen vormen`, `wegendiagram`, `tabel`, `rekenblad`, `delers`, `venndiagram`, `doorsnede en unie`, `somregel`, `overlap`, `gevallen`, `complementregel`, `minstens`, `wegen in een rooster`, `drie verzamelingen`, `veelvouden`, `tekening kiezen`, `praktijkopdracht`), met `context`, `denkopgave`, `fout zoeken` en `voorkennis`; 68 hebben `sectie` (hoofdstuk 1 niet: de nummering van de secties verschilt per pakket). 338 van de 420 deelvragen met een antwoord hebben `nakijken`: 308 voorgesteld door een script uit het antwoord van het boek en nagelezen (7 geschrapt: zes keer *bereken zonder rekenmachine*, waar de opgave zelf als antwoord aanvaard zou worden, en een controle van een regel met de waarde van de vorige oefening), 30 met de hand (aantallen die in een zin staan, aantallen per geval als `getallen` in de volgorde van de vraag, een paar keer `volgorde: vrij`, en vier keer *klopt dat* als `waar`), alle aantallen herrekend in Python, de meeste door alle mogelijkheden op te sommen, die bij een figuur uit de gegevens van de figuur (wegendiagrammen, venndiagrammen, draaischijven). Zonder `nakijken` blijven opsommingen, verzamelingen, venndiagrammen om in te vullen, formules in een rekenblad, schattingen en antwoorden met tekst. Het boek verandert er niet door.

## Leerplan

Getoetst aan de geldende KOV-leerplannen van de 2de graad D (november 2026): II-Wis-d (pakket 1, versie oktober 2024), II-Wis'-d (pakket 2, oktober 2024), II-WisS'-d (pakket 3, juni 2024), II-WisS-d (pakket 4, oktober 2024) en II-WisS''-d (pakket 5, oktober 2024), met voor pakket 5 ook het servicedocument voor 5 uur wiskunde. Het onderwerp is in elk leerplan de deelrubriek *Telproblemen* (4.5.1), met één doel: telproblemen oplossen met boomdiagrammen en venndiagrammen, met als afbakening de somregel, de productregel en de complementregel, en als samenhang met de 1ste graad de bewerkingen met twee verzamelingen (I-Wis-a LPD 7). Doel, afbakening en de wenk (de moeilijkheid zit in een gepaste tekening, daarna lees je het antwoord af) zijn in de vijf leerplannen woordelijk gelijk. Het enige verschil: andere voorstellingen zoals wegendiagrammen en roosterdiagrammen zijn een *extra* in pakket 4 en een *wenk* in pakket 5; pakket 1-3 noemen ze niet. Het servicedocument 5u voegt bij dit doel niets toe, en geen van B1-B6 gaat over tellen.

| Pakket | Leerplan (versie) | H1 | H2 |
|---|---|---|---|
| 1 | II-Wis-d (oktober 2024) | LPD 25 | LPD 25 |
| 2 | II-Wis'-d (oktober 2024) | LPD 29 | LPD 29 |
| 3 | II-WisS'-d (juni 2024) | LPD 31 | LPD 31 |
| 4 | II-WisS-d (oktober 2024) | LPD 35 (sectie 3: extra) | LPD 35 |
| 5 | II-WisS''-d (oktober 2024) en het servicedocument 5u | LPD 35 (sectie 3: wenk) | LPD 35 |

**Aansluiting met de 3de graad.** Kansrekenen van de 3de graad (KOV III-WisS-d en III-WisS'-d, pakket 2 en 3) verwijst naar dit doel als voorkennis (II-WisS-d LPD 35, II-WisS'-d LPD 31), rekent zonder combinaties of variaties, en noemt roosterdiagrammen (twee dobbelstenen) en venndiagrammen daar zelf als extra. Telproblemen met formules (variaties, permutaties, combinaties, de faculteit) zitten bij KOV alleen in pakket 4 van de 3de graad (6 uur), waar pakket 5 van de 2de graad naartoe leidt; die cursus voert de faculteit zelf opnieuw in.

## Verschillen per pakket

| Onderdeel | 1 | 2 | 3 | 4 | 5 | Reden |
|---|---|---|---|---|---|---|
| H1, sectie 3: wegendiagram en tabel (roosterdiagram), met de korte oefeningen `h1-wegen` en `h1-tabel`, de opdrachten `h1-o4`, `h1-o6`, `h1-o16`, `h1-o17` en de testvragen `h1-t7`, `h1-t8`; Terug naar het probleem staat in alle pakketten vóór sectie 3 | | | | x | x | extra bij LPD 35 (pakket 4), wenk bij LPD 35 (pakket 5) |
| H2: voorbeeld met een wegendiagram bij Gevallen onderscheiden (`vb:h2-routes`), en de opdrachten `h2-o12` (wegendiagram), `h2-o17` (tabel) en `h2-o22` (rooster) | | | | x | x | idem |
| H1: de faculteit als notatie ($4! = 4 \cdot 3 \cdot 2 \cdot 1$), alleen als uitleg zonder kader, niet gebruikt in de oefeningen | | | | | x | niet gevraagd; bereidt Telproblemen van pakket 4 van de 3de graad voor |
| H1, opdrachten van niveau 3: getallen aanvullen met nullen (`h1-o21`), jongens en meisjes afwisselend in een rij (`h1-o24`) | | x | x | x | x | didactische keuze (het leerplan is in alle pakketten hetzelfde) |
| H2, opdracht van niveau 3: minstens één 1 en minstens één 2 (`h2-o25`, complement van een unie) | | x | x | x | x | didactische keuze |
| H2, onderdeel Drie verzamelingen: voorbeeld, korte oefening, twee opdrachten (met de regel voor drie verzamelingen) en een testvraag | | | | | x | niet gevraagd; meer diepgang in B+S'' (de leerkrachtenversie zegt dat je het kunt overslaan) |

## Aantallen

| | korte oefeningen | opdrachten (deelvragen) | testvragen |
|---|---|---|---|
| Hoofdstuk 1, pakket 1 | 6 | 18 (55) | 6 |
| Hoofdstuk 1, pakket 2-3 | 6 | 20 (59) | 6 |
| Hoofdstuk 1, pakket 4-5 | 8 | 24 (73) | 8 |
| Hoofdstuk 2, pakket 1 | 8 | 19 (57) | 7 |
| Hoofdstuk 2, pakket 2-3 | 8 | 20 (58) | 7 |
| Hoofdstuk 2, pakket 4 | 8 | 23 (66) | 7 |
| Hoofdstuk 2, pakket 5 | 9 | 25 (72) | 8 |

## Dubbele finaliteit (pakket 6-7)

Status: tweede versie (23 dec 2026: nagelopen tegen de ontwerpregels, nagerekend, gebouwd met GO!, het handboek bekeken; wat veranderd is, staat in `DONE.md`), nog na te lezen door een leerkracht. Pakket 6 (II-Wis-da, januari 2024: LPD 21) en pakket 7 (II-WisS-da, oktober 2024: LPD 23) hebben hier hetzelfde doel met een ander nummer: telproblemen oplossen met boomdiagrammen en venndiagrammen (productregel, somregel, complementregel). Ze verschillen in de problemen, de voorbeelden, de opdrachten met een context en de praktijkopdracht. **Alle aantallen en gegevens zijn verzonnen**, met een gewone grootte voor de sector. Pakket 1-5 veranderden niet: wat LaTeX leest, is vóór en na gelijk.

| Hoofdstuk | Leerplan (6 / 7) | Wat D/A overneemt | Wat D/A anders of extra krijgt | Oefeningen (start, kort, opdrachten, test) |
|---|---|---|---|---|
| 1. Boomdiagrammen en de productregel | LPD 21 / 23 | systematisch tellen, een boom die niet overal even breed is, de productregel (ook het kader met $n_1 \cdot n_2 \cdots n_k$), met en zonder herhaling, alle volgordes, beginnen bij de strengste voorwaarde | eigen probleem per pakket (de menu's van een brasserie; een kast met een schuifje per weerstand, met de kleurcode en de E12-reeks); sectie 1.3 *Tellen met een rekenblad*: alle combinaties in een tabel, en met `AANTAL.ALS` tellen welke aan een voorwaarde voldoen | 2, 7, 17, 7 |
| 2. Venndiagrammen en de somregel | LPD 21 / 23 | het venndiagram, de somregel, de somregel met overlap, de complementregel, *minstens één* en *geen van beide* | in woorden, zonder verzamelingennotatie; eigen probleem (klanten van een supermarkt met en zonder klantenkaart; beugels met een braam of een maatfout); sectie 2.1 met vier delen (het diagram, invullen, aflezen met een kader van vier kleine diagrammen, tellen met `AANTAL.ALS` en `AANTALLEN.ALS`); de praktijkopdracht | 2, 8, 15, 8 + praktijkopdracht |

Handboek 34 (6) en 35 (7) pagina's, leerkrachtenversie 37 en 38, zelfstudie 38 en 39, uitgewerkte oplossingen 13.

### Keuzes

- **In woorden.** Geen $\#A$, geen tekens voor doorsnede, unie en complement, en geen *omgevingsverzameling*: "het aantal in A of B", "allebei", "geen van beide", "alles buiten de cirkel". De woorden doorsnede en unie staan alleen in de uitleg. De leerplannen D/A vragen de regels, geen notatie.
- **Niet opgenomen:** het wegendiagram, de tabel (roosterdiagram), de faculteit, *gevallen onderscheiden* als eigen onderdeel en drie verzamelingen. Geen van beide leerplannen noemt ze.
- **Tellen met een rekenblad** (ICT, in beide hoofdstukken): in hoofdstuk 1 een tabel met alle combinaties (een vlucht met een hotel; twee weerstanden in serie) en `AANTAL.ALS` voor een voorwaarde; in hoofdstuk 2 `AANTAL.ALS` en `AANTALLEN.ALS` om een venndiagram in te vullen uit een lijst met *ja* en *nee* (6) of *ok* en *fout* (7). Lange formules mogen in de tekst na elke puntkomma breken.
- **Contexten.** Pakket 6: horeca, bakkerij, winkel, reisbureau, sportclub, wellness, kapsalon, dierenpension, hotel, fotografie, een eetfestijn. Pakket 7: weerstanden, kabels en aders, schakelaars, een cilinderslot, keukenkasten, ramen en deuren, een cnc-frees, keuring en kwaliteitscontrole (beugels, deuren, lasnaden, wagens), attesten (VCA, heftruck, rijbewijs C, kraan), een domoticamodule.
- **Praktijkopdracht** op een eigen pagina na de opdrachten van hoofdstuk 2: de planning van een eetfestijn van een voetbalclub (6) en het assortiment en de controle van een domoticamodule (7). Voor 7 geen sluitplan, omdat het cilinderslot al in hoofdstuk 1 staat.
- **Varianten met hetzelfde id** (`pakketten: [6]`, `[7]` of `[6, 7]`): `h1-verken`, `h1-boom`, `h1-product`, `h1-voorwaarde`, `h1-rekenblad`, `h1-t6`; `h2-start-1`, `h2-verken`, `h2-doorsnede`, `h2-rekenblad`, `h2-som`, `h2-overlap`, `h2-complement`, `h2-minstens`, `h2-geenvan`. De doorstroomversie van die ids heeft nu `pakketten: [1, 2, 3, 4, 5]`.
- **Nieuw voor D/A:** `h1-o30` tot `h1-o38`, `h1-t9`; `h2-o30` tot `h2-o38`, `h2-t9` tot `h2-t12` en `h2-praktijk`. Van `o30` tot `o37` heeft elk pakket een eigen context; `o38` is gedeeld.
- **Uit de doorstroom, voor alle pakketten:** in hoofdstuk 1 de korte oefeningen `h1-onregelmatig`, `h1-herhaling`, `h1-volgorde`, de opdrachten `h1-o1`, `o2`, `o3`, `o5`, `o7`, `o13`, `o14`, `o19` en de testvragen `h1-t1` tot `h1-t5`; in hoofdstuk 2 `h2-venn`, de opdrachten `h2-o3`, `o6`, `o10`, `o14`, `o16`, `o26` (zelf de tekening kiezen, de wenk van het leerplan) en de testvragen `h2-t1`, `t3`, `t6`, `t7`. De andere doorstroomoefeningen hebben nu `pakketten: [1, 2, 3, 4, 5]` (of hadden al een kleinere lijst).
- **Opdrachten door elkaar,** vooral van niveau 1 en 2, met enkele van niveau 3: in hoofdstuk 1 de groepsfoto (6) of weerstanden in serie (7), in hoofdstuk 2 het trouwfeest (6) of de monteurs (7), waar je een grens zoekt, en de gedeelde `h2-o16`.
- **Nieuwe macro's** in `notatie.tex`, alleen voor 6-7: `\rekenblad` (zoals in Stelsels), `\vakjes` en `\vennlang`.

### Na te kijken in D/A

- **Tekst en niveau,** door een leerkracht D/A: is "in woorden" genoeg, en is sectie 2.1 met vier delen niet te lang?
- **ICT.** De formules met `AANTAL.ALS` en `AANTALLEN.ALS` zijn niet getest in een echt rekenblad (Excel of LibreOffice in het Nederlands). De uitkomsten zijn wel nagerekend.
- **Gegevens uit de praktijk,** door een vakleerkracht; uit het hoofd. Pakket 7: de kleurcode van weerstanden met vier ringen (zwart tot geel als vermenigvuldiger in het lokaal, goud of bruin als tolerantie) en de E12-reeks, installatiekabel met 2 tot 5 aders en 1,5 tot 6 mm², een cilinderslot met 6 lengtes per stift, E27- en GU10-fittingen, VCA en een heftruckattest, MIG en TIG, de keuring van verlichting en remmen, een L-beugel van 40 ± 0,2 mm. Pakket 6: jeansmaten (W28-W36, L30-L34), een boekingscode met hoofdletters zonder I en O en de cijfers 2-9, een computer die 1 miljard wachtwoorden per seconde probeert. Alle aantallen zijn verzonnen.
- **Witruimte.** Elke sectie begint op een nieuwe pagina en een voorbeeld breekt niet, dus sommige pagina's zijn half leeg.
- **Gedeelde oefening `h2-o6`:** in de uitgewerkte oplossingen loopt het woord *instrument* in het venndiagram net tot aan de rand van de rechthoek. Die oefening is ook van pakket 1-5 en is niet aangepast.
- **Feedback:** opgehaald op 23 dec 2026, geen opmerkingen over pakket 6-7.
- **Niet gedaan:** lestijden in `Studiewijzers/lestijden.yaml`. De oefenbundel kwam later (23 dec 2026, zie *Oefenbundel*).

### Controle van D/A

Met Python-scripts: 464 (6) en 470 (7) gelijkheden in antwoorden en uitwerkingen nagerekend, alles klopt, en 3 vergelijkingen per pakket waarin een oplossing werd ingevuld, die ook kloppen. Een eigen script met `itertools` somt waar het kan alle mogelijkheden op (menu's, codes, volgordes, schakelaars, weerstanden in serie, klanten in een venndiagram) en controleert zo elk aantal van de D/A-oefeningen, de voorbeelden, de problemen en de praktijkopdrachten: 202 controles, geen fouten. Wachtwoorden en codes met $36^8$ en $32^6$ mogelijkheden zijn met de formule gecontroleerd, en met een opsomming van dezelfde soort code met 3 tekens. De gedeelde doorstroomoefeningen zijn niet opnieuw nagerekend (zie *Controle*). De logs van handboek, leerkrachtenversie (KOV en GO!) en zelfstudie hebben geen fouten of ongedefinieerde verwijzingen (enige Overfull: 0,6 pt, op de gedeelde pagina *Zo werk je met dit boek*). Alle pagina's van de twee handboeken zijn bekeken, sommige vóór de laatste kleine correcties; van de leerkrachtenversie, de zelfstudie en de uitgewerkte oplossingen een steekproef. Niet getest: ICT in een echt rekenblad, een afdruk en het gebruik in de klas.

## Wat het leerplan besliste

- **Afbakening.** Boomdiagram, venndiagram, productregel, somregel (ook met overlap bij twee verzamelingen) en complementregel in alle pakketten: dat is het doel met zijn afbakening. Geen formules voor variaties, permutaties of combinaties: het leerplan noemt ze niet, en de 3de graad voert ze in (Kansrekenen in pakket 2 en 3 van de 3de graad heeft ze niet eens nodig). *Alle volgordes* blijft met de productregel geteld.
- **Wegendiagram en tabel (roosterdiagram)** stonden in alle pakketten. Ze zijn een extra in pakket 4 en een wenk in pakket 5, en ontbreken in pakket 1-3. Ze staan nu alleen in 4-5 (zie de tabel); de leerkrachtenversie van pakket 4 zegt dat sectie 3 een extra is. De tabel heet nu ook *roosterdiagram*, het woord van het leerplan (ook in Kansrekenen van de 3de graad). Een route die in woorden beschreven is en geen wegendiagram vraagt (`h2-gevallen` c) blijft in alle pakketten: die los je op met de productregel en de somregel.
- **Faculteit.** Geen enkel leerplan van de 2de graad vraagt haar. Ze blijft alleen in pakket 5, als korte uitleg zonder kader, omdat pakket 5 naar pakket 4 van de 3de graad leidt, waar Telproblemen haar gebruikt; uit pakket 4 is ze weg (B+S leidt naar de 3de graad met 4 uur, waar KOV geen telproblemen met formules heeft).
- **Drie verzamelingen** (alleen pakket 5) vraagt het leerplan niet (de samenhang met de 1ste graad noemt twee verzamelingen). Het blijft als verdieping, zoals in andere handboeken van pakket 5 ("meer diepgang"), en de leerkrachtenversie zegt dat je het kunt overslaan.
- **Wenk over de gepaste tekening.** In alle pakketten. Pakket 4-5 hadden al de subsectie *Welke tekening kies je?*; voor alle pakketten is er nu opdracht `h2-o26` (niveau 2): zelf kiezen tussen een boomdiagram en een venndiagram, en uitleggen waarom. De leerkrachtenversie van hoofdstuk 1 noemt de wenk.
- **LPD per hoofdstuk.** Eén doel voor beide hoofdstukken: 25, 29, 31, 35, 35. De nummers klopten. De `\lkr`-kaders noemen nu ook de extra of de wenk (pakket 4-5) en de 1ste graad (I-Wis-a LPD 7).

## Oefenbundel

Eerste versie (23 dec 2026), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` met de labels van het boek, en `sectie` (de nummers van de secties zijn in alle pakketten dezelfde; drie verzamelingen staat in pakket 5 onder sectie 4, zoals `h2-drie` en `h2-t8` in het boek; de opdrachten `h2-o23` en `h2-o24` hebben er sectie 3). Gemengd heeft `hoofdstukken` en geen `sectie`. Wat een pakket niet ziet, heeft `pakketten:`, zoals in het boek: getallen vormen, de notatie $\#A$ met doorsnede, unie en complement, gevallen onderscheiden en veelvouden `[1, 2, 3, 4, 5]`; enkele denkopgaven van niveau 3 vanaf pakket 2 (zoals `h1-o21` in het boek); wegendiagram, tabel en rooster `[4, 5]`; drie verzamelingen `[5]`; het rekenblad en eigen D/A-opgaven `[6]` of `[7]`. De faculteit (alleen pakket 5 in het boek) komt niet voor. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | P1 | P2 | P3 | P4 | P5 | P6 | P7 |
|---|---|---|---|---|---|---|---|
| `01-productregel.yaml` | 83 | 87 | 87 | 101 | 101 | 89 | 90 |
| `02-somregel.yaml` | 74 | 75 | 75 | 83 | 90 | 62 | 62 |
| `gemengd.yaml` | 36 | 36 | 36 | 39 | 39 | 38 | 39 |
| **Totaal** | **193** | **198** | **198** | **223** | **230** | **189** | **191** |
| Niveau 1/2/3 | 90/92/11 | 90/92/16 | 90/92/16 | 97/108/18 | 97/115/18 | 98/82/9 | 97/84/10 |
| Met `nakijken` | 179 | 184 | 184 | 209 | 215 | 176 | 178 |

De getallen zijn deelvragen, na de keuze per pakket. `nakijken` (pakket 4; pakket 6): 184 en 159 aantallen (`getal`, een exact geheel getal), 1 en 0 lijst van getallen ($\#A$, $\#B$ en $\#(A \cap B)$ uit een tabel, in de volgorde die de opgave noemt), 5 en 5 meerkeuze (welke regel, welke tekening), 19 en 12 waar of niet waar (ook ja of nee). Zonder `nakijken` blijven de uitkomsten van een boomdiagram opschrijven, een venndiagram invullen, een formule voor het rekenblad, een verzameling opsommen, een notatie of een situatie bedenken, en uitleg.

- **Volgt het handboek:** hoofdstuk 1 (een boomdiagram tekenen en lezen, ook een boom die niet overal even breed is; de productregel met en zonder herhaling, alle volgordes, codes en getallen vormen, beginnen bij de strengste voorwaarde; pakket 4-5 het wegendiagram en de tabel; pakket 6-7 tellen met een rekenblad), hoofdstuk 2 (een venndiagram lezen en invullen; pakket 1-5 verzamelingen met doorsnede, unie en complement; de somregel en gevallen onderscheiden; de somregel met overlap; de complementregel met *minstens één* en *geen van beide*; pakket 4-5 wegen in een rooster; pakket 5 drie verzamelingen; pakket 6-7 `AANTAL.ALS` en `AANTALLEN.ALS`).
- **Soorten:** drill in reeksen (`meng:` zet de reeksen met dezelfde opdracht samen: `manieren`, `codes`, `getallen` en `tel`), meerkeuze, waar of niet waar, zoek de fout, de gepaste tekening kiezen, en denkopgaven op niveau 3 (een tornooi met uitschakeling, getallen die ondersteboven een getal blijven, stijgende codes, jongens en meisjes in een rij, het minimum en maximum van een doorsnede, getallen met minstens één nul, wegen in een rooster, de grootste worp precies 4, precies twee gelijke cijfers).
- **Contexten** (eigen, aantallen verzonnen): onder meer een schoolreis, broodjes, ijsjes, een kleurenslot, een kluis, een quiz, een fietsverhuur, renners, een dj, een pizzeria, een vereniging, een loterij, een jeugdbeweging, een bakker, een café, een bibliotheek, een skireis, streaming en een console, een sportweek, een jeugdhuis, een lift, een parking. Pakket 6: een hotel, een kapsalon, een webshop, een restaurant, een sportkamp, een feestzaal, een broodjesbar, een reisbureau, een frituur, tickets. Pakket 7: bouten, tegels, een draaibank, ledlampen, een hek, onderhoud, schroeven, een keuring, kasten, een installateur, een lasrobot, attesten, ramen, een alarm.
- **Nagerekend:** elk antwoord en elke `nakijken` komt uit een script (scratchpad, niet in de repo) met een assert per deelvraag: elk aantal is opgesomd met `itertools` (alle codes, getallen, worpen, volgordes, routes en verzamelingen), de grote aantallen ($10^6$, $26^3 \cdot 10^3$) met de formule en met een kleinere code van dezelfde soort. `Opmaak/controleer-bank.py "Telproblemen"`: 0 fouten. Een script vergeleek de formules, reeksen van zeven woorden en de getallen per deelvraag met de hoofdstukken en oefeningen van alle cursussen van de 2de graad, en met Telproblemen en Kansrekenen van de 3de graad; vervangen zijn onder meer een tennismatch (voorbeeld in hoofdstuk 1), een cijferslot (het probleem van hoofdstuk 1), letters die op een klinker eindigen (3de graad), de verzamelingen bij doorsnede en unie (`h2-doorsnede`), even getallen van drie verschillende cijfers en oneven getallen boven 300 (voorbeelden in hoofdstuk 2), een straat met tuin en garage (`h2-t7`), fiets en step in een klas (`h2-t1`), het rekenblad van de fitness en de 250 rijen (hoofdstuk 2) en een sportclub voor pakket 6 (`h2-o34`). Wat overblijft, zijn vaste vraagzinnen (*Op hoeveel manieren kan dat?*, *Vul een venndiagram in*) en toevallig gelijke getallen. Pakket 1-7 zijn gebouwd (`--versie oefenbundel`: door elkaar, gesorteerd en antwoorden) zonder fouten, ongedefinieerde verwijzingen of `Overfull`; de pagina's van pakket 4 en 6 zijn bekeken als PNG. De `gen/` van het handboek (pakket 4) is ongewijzigd.
- **Onzeker:** het aandeel van niveau 3 in pakket 1, 6 en 7 (ongeveer 5 %); hoofdstuk 1 in pakket 4-5 (101 deelvragen, net boven de richtwaarde); de formules voor het rekenblad zijn niet in een echt rekenblad getest; of een gesorteerde reeks met maar één deelvraag (zoals de panini's in pakket 6) een *a.* moet krijgen.

## Wat open blijft

- **Oefenbundel:** nalezen door een leerkracht, vooral de contexten en het rekenblad van pakket 6 en 7, de hoeveelheid in hoofdstuk 1 en de denkopgaven.
- **Notatie.** $\#A$ voor het aantal elementen (zoals in de 3de graad), $\overline{A}$ voor het complement (met de vermelding $U \setminus A$, die de 3de graad gebruikt), en het woord *omgevingsverzameling* voor $U$. Het leerplan legt geen notatie op; kies de afspraak van de school (of die van de 1ste graad) als die anders is, bijvoorbeeld $n(A)$, $A'$ of *referentieverzameling*.
- **Termen.** *Somregel met overlap* (zoals in de 3de graad), met de vermelding *regel van inclusie en exclusie*; *disjunct* wordt genoemd maar niet gebruikt in de oefeningen. *Wegendiagram* en *tabel* staan als uitleg, niet in een theoriekader. Het leerplan noemt alleen de drie regels.
- **Didactische keuzes** die het leerplan niet beslist: de niveau 3-opdrachten `h1-o21`, `h1-o24` en `h2-o25` pas vanaf pakket 2 (kan ook naar pakket 1, want het doel is overal hetzelfde); de boom die niet overal even breed is; beginnen bij de strengste voorwaarde.
- **Titel van hoofdstuk 2** is ingekort tot *Venndiagrammen en de somregel* (tweede versie; eerst *Venndiagrammen, som- en complementregel*, die in de hoofdstukband op twee regels kwam): de volledige titel uit het voorstel past niet. De complementregel staat in de inleiding en de inhoud (sectie 2.4). Kies gerust een andere korte titel.
- **Contexten** zijn verzonnen: de nummerplaat (een cijfer, drie letters en drie cijfers) is "in een land" en geen bewering over een echt land.
- Hoofdstuk 2 verwijst één keer naar een voorbeeld van hoofdstuk 1 (`vb:h1-voorwaarde`); in een snelle bouw van alleen hoofdstuk 2 geeft dat "??".

## Tweede versie (2 dec 2026)

Beide hoofdstukken nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vijf pakketten gebouwd en elke pagina van de handboeken bekeken (steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies). De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Hoofdstuk 1.** *Terug naar het probleem* (het cijferslot van Noor) staat nu in alle pakketten aan het einde van sectie 2, waar het opgelost kan worden; in pakket 4-5 stond het na sectie 3 (wegendiagram en tabel), zodat de noot voor pakket 4 moest zeggen dat je sectie 3 overslaat *op het voorbeeld na*. De inleiding zegt nu eerst boomdiagram en productregel, daarna (4-5) de twee andere tekeningen. Sectie 3 begint met een vraag. Nieuwe figuren: vakjes met het aantal mogelijkheden bij het wachtwoord (26 · 26 · 10 · 10 · 10) en bij de oneven getallen, met de volgorde van de stappen (eerst het laatste cijfer); de stappen zeggen nu ook *stap 1, 2, 3*. Testvragen 3-6 korter geformuleerd, zodat de test van pakket 1-3 met *Fout? Herhaal* op één pagina past (geen schema meer alleen op een pagina).
- **Hoofdstuk 2.** Titel ingekort (zie *Wat open blijft*). Sectie 2.1 begint met een vraag. Voorbeeld 3 zei "dat zoeken we in de volgende sectie uit", maar dat gebeurt pas in de sectie daarna: nu "bij de somregel met overlap". Nieuwe figuren: een venndiagram bij het voorbeeld Frans en Engels (19, 9, 12, buiten 0) en een complement in $U$ (648 en 252) bij *minstens twee gelijke cijfers*. In pakket 5 staan de opdrachten met drie verzamelingen (`h2-o23`, `h2-o24`) nu vóór de andere van niveau 3, zodat de regel en de opgave die ernaar verwijst samen blijven en de test geen bijna lege pagina meer achterlaat.
- **Opmaak.** Een `Overfull \hbox` van 11 pt in `h2-o7` (opgave van Tuur) en enkele krappe kolommen naast figuren opgelost. De logs hebben geen `!`, `undefined` of `??` meer, alleen een overfull van 0,6 pt in het gedeelde documentskelet.
- **Antwoorden.** 275 controles met een Python-script dat waar het kan alle mogelijkheden opsomt (itertools: codes, getallen, dobbelsteenworpen, volgordes, routes, verlopen van een match, kaarten), voor elk antwoord in de oefeningenbank, de tussenresultaten in de uitwerkingen en de getallen in de voorbeelden en de theorie: geen fouten gevonden. Lijsten, tekeningen en uitlegvragen (23 deelvragen) zijn met de hand of met een opsomming nagekeken.

## Controle

Alle aantallen in de voorbeelden, oefeningen en antwoorden zijn nagerekend met een Python-script (ook die van de nieuwe opdracht `h2-o26`), met brute force waar dat kan (alle codes, getallen, dobbelsteenworpen en volgordes echt opgesomd). Uitlegvragen en tekeningen zijn niet automatisch gecontroleerd. Opnieuw nagerekend op 2 december 2026 (275 controles, zie *Tweede versie*). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
