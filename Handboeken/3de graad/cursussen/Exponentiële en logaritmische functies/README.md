# Exponentiële en logaritmische functies: bron

De bron van het handboek *Exponentiële en logaritmische functies* voor alle pakketten van de 3de graad: doorstroom (1-4) en dubbele finaliteit (D/A, 5-8). De hoofdstukken (`hoofdstukken/`), de oefeningen (`oefeningen/*.yaml`) en de eigen macro's (`notatie.tex`) staan hier één keer. Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../Opmaak/pakketten.py>)). De mappen per pakket kiezen de hoofdstukken:

| Pakket | Map | Hoofdstukken | Leerplan |
|---|---|---|---|
| 1 Basis | [1 …/Analyse/Exponentiële en logaritmische functies](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Analyse/Exponentiële en logaritmische functies/>) | 1-3 (`01`, `02`, `03`) | zie de README daar |
| 2 B+S | [2 …/Analyse/Exponentiële en logaritmische functies](<../../2 Economie-Moderne talen (B+S)/Analyse/Exponentiële en logaritmische functies/>) | 1-3 | zie de README daar |
| 3 B+S' | [3 …/Analyse/Exponentiële en logaritmische functies](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Analyse/Exponentiële en logaritmische functies/>) | 1-3 | zie de README daar |
| 4 B+S'' | [4 …/Analyse/Exponentiële en logaritmische functies](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Exponentiële en logaritmische functies/>) | 1-3 | zie de README daar |
| 5 D/A Basis | [5 …/Analyse/Exponentiële en logaritmische functies](<../../5 Handel, Zorg, Horeca, Agro e.a. (D-A Basis)/Analyse/Exponentiële en logaritmische functies/>) | 1-2 (`01`, `02`) | III-Wis-da, LPD 7-9 |
| 6 D/A B+S | [6 …/Analyse/Exponentiële en logaritmische functies](<../../6 Bouw, Elektro, Auto, ICT e.a. (D-A B+S)/Analyse/Exponentiële en logaritmische functies/>) | 1-3 (`01`, `02`, `04`) | III-WisS-da, LPD 7-10 |
| 7 D/A B+S' | [7 …/Analyse/Exponentiële en logaritmische functies](<../../7 Crossmedia, Dentaal, Grafimedia, Optiek e.a. (D-A B+S')/Analyse/Exponentiële en logaritmische functies/>) | 1-2 (`01`, `02`) | III-WisS'-da, LPD 8-10 |
| 8 D/A B+S'' | [8 …/Analyse/Exponentiële en logaritmische functies](<../../8 Biotechnologische en chemische technieken (D-A B+S'')/Analyse/Exponentiële en logaritmische functies/>) | 1-3 (`01`, `02`, `04`) | III-WisS''-da, LPD 7-10 |

De keuzes voor pakket 1-4 (wat Basis weglaat, de tweede versie, wat na te kijken is) staan in de README van elk pakket. Hieronder de oefenbundel en de dubbele finaliteit.

## Oefenbundel

Eerste versie (15 dec 2026), nog na te lezen door een leerkracht. 292 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (alleen in hoofdstuk 4: in de andere verschilt de nummering van de secties per pakket); 391 van de 1017 deelvragen hebben `nakijken` (een getal, ook afgerond met een tolerantie, meerdere oplossingen als `getallen`, een uitdrukking, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen; `log` is daarbij de briggse logaritme. Zonder `nakijken` blijven het omzetten tussen machten en wortels (de opgave zelf zou al goed zijn), de intervallen, de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | 1 | 2 en 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| `01-exponentiele-functies.yaml` | 213 | 265 | 244 | 226 | 227 | 227 | 225 |
| `02-logaritmen.yaml` | 180 | 215 | 215 | 142 | 142 | 141 | 141 |
| `03-logaritmische-functies.yaml` | 79 | 86 | 134 | niet | niet | niet | niet |
| `04-logaritmische-schaal.yaml` | niet | niet | niet | niet | 82 | niet | 80 |
| `gemengd.yaml` | 91 | 95 | 98 | 78 | 84 | 78 | 83 |
| **Totaal** | **563** | **661** | **691** | **446** | **535** | **446** | **529** |
| Niveau 1/2/3 | 269/260/34 | 293/313/55 | 300/335/56 | 208/200/38 | 250/240/45 | 211/196/39 | 251/227/51 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Elk pakket krijgt alleen de hoofdstukken uit zijn `handboek.tex`; in pakket 6 en 8 is `04-logaritmische-schaal` hoofdstuk 3. Per hoofdstuk 10 tot 18 thema's, in Gemengd 8 tot 10.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`). Pakket 1 (Basis): de rekenregels voor logaritmen met getallen, zonder letters en zonder bewijs; geen $\ln$, geen vergelijkingen met $\ln$ of met een substitutie, twee grondtallen grafisch met ICT. D/A (5-8): geen rekenregels voor logaritmen (ook niet in *Zoek de fout* of in een antwoord), geen $\ln$, geen $\e$, geen vergelijkingen met hetzelfde grondtal, geen transformaties buiten $b \cdot a^x$ en geen logaritmische functies. Logaritmische vergelijkingen en ongelijkheden, het domein van $\log_a(f(x))$ en grafieken schetsen alleen in pakket 4, net als in het handboek. Bewijzen en rekenen met letters alleen in 2-4. Een opgave die per pakket verschilt, staat als twee items met hetzelfde `id` en andere `pakketten:` (`b2-fout`).
- **D/A (5-8): rekenen en toepassen, geen theorie.** Met het rekentoestel (ook *Wat typt de leerling verkeerd?*), $b \cdot a^x$ uit twee punten, een tijdstip eerst met ICT en daarna met een logaritme, lineair of exponentieel, een model uit twee metingen. Per pakket een thema *Uit de praktijk* met contexten uit de eigen richtingen: 5 listeria in de koelcel, handontsmetting, varroamijten, pasteuriseren, zuurdesem, onkruidzaden, hartslag na een inspanning, menuprijzen, een wonde die geneest; 6 wachtwoorden en bits, de batterij van een elektrische auto, een ventilator die uitloopt, dataverkeer, bandendruk, het drogen van balken, dBm en versterking in dB, geluid op een werf, uv-bescherming van verf, een draadloze sensor; 7 papierformaten A0-A6, een loodschort, ISO-stops, websitebezoek, volgers en podcasts, een verbleekte affiche, een verdoving bij de tandarts, verkleinen van een afbeelding; 8 gist in een fermentor, tritium en jodium-131, een cellijn, OD in een bioreactor, een enzym bij 60 °C, wasstappen, kve-tellingen op een logaritmische as, een acetaatbuffer, logreductie, pH bij yoghurt en bij een gisting.
- **Doorstroom (1-4): ook inzicht en bewijs.** Naast de drill per soort opgave: *Tussen twee gehele getallen*, *Zoek de fout*, *Waar of niet waar*, grafieken herkennen in een figuur, de inverse, raden met de helft (binair zoeken), contexten met de windsnelheid op hoogte, de luchtdruk in de bergen, zuurtegraad, decibel, magnitude en de wet van Weber-Fechner, en denkopgaven op niveau 3.
- **Niveau.** Basisopgaven met kleine getallen en zonder rekentoestel waar het kan, gevorderd met het rekentoestel en contexten, uitdagend in de denkopgaven, de bewijzen en de vergelijkingen met substitutie. Per pakket 43-48 % niveau 1, 43-49 % niveau 2 en 6-10 % niveau 3; in de D/A-pakketten iets meer niveau 3 door de praktijkopgaven met twee stappen.
- **Antwoorden** kort: het getal of het voorschrift, met een tussenstap waar dat helpt (de vergelijking, de logaritme die je intikt), afgerond zoals de vraag zegt.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels. Nagekeken met een script op de tekst van elke opgave en deelvraag; wat te dicht lag (een paar logaritmen en vergelijkingen als $\log_x 49 = 2$, $3^x = 20$, $\log_7 0{,}2$, $16^{\frac34}$, en algemene deelvragen als *Wat is de halveringstijd?*), is vervangen of herschreven.

**Nagerekend** met eigen scripts (SymPy, niet in de repo): 950 van de 1017 verschillende deelvragen automatisch uit de LaTeX van opgave en antwoord (de waarde, de oplossingen van vergelijkingen en ongelijkheden over een fijn rooster, domein, bereik en asymptoot, de inverse in beide richtingen, tekens en rangschikkingen). Elke formule zonder letters in een antwoord moet kloppen, binnen de afronding, en elke tussenstap met $x$, $t$ of $n$ moet kloppen voor de waarde die het antwoord geeft. Die laatste controle vond één fout, nu verbeterd: met de afgeronde groeifactor $1{,}145$ gaf een tussenstap $7{,}5$ jaar in plaats van $7{,}6$. De 67 andere deelvragen (waar of niet waar, uitleg, bewijzen, schetsen) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 2637 van de 2808 mutaties (94 %; eerst 90 %, tot de controles op formules zonder letters en op tussenstappen erbij kwamen). De gemiste mutaties zitten in uitleg bij een antwoord dat wel is nagekeken (een ongelijkheid die na de mutatie nog altijd waar is, een tussenstap met een tweede letter).

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de gegevens uit de praktijk, door een vakleerkracht: listeria (verdubbelen in 30 uur bij 4 °C), varroa (verdubbelen per maand), pasteuriseren (90 % per 0,3 minuut bij 70 °C), een loodschort (halveren per 0,25 mm), tritium (12,3 jaar), jodium-131 (8,0 dagen), de acetaatbuffer ($\mathrm{p}K_a = 4{,}76$), accuzuur (pH 0,8), de windsnelheid $4 + 2{,}8 \log h$ en de luchtdruk $h = 18{,}4 \log \frac{1013}{p}$ (vereenvoudigingen);
- het tempo in pakket 5 en 7: hoofdstuk 1 is met ruim 220 deelvragen groter dan hoofdstuk 2, net als in het handboek;
- de bladspiegel: de figuren (vier exponentiële en vier logaritmische grafieken) staan naast de opgave; de antwoorden staan dicht op elkaar in twee kolommen.

## Dubbele finaliteit (pakket 5-8)

Status: eerste versie (8 dec 2026), nog na te lezen door een leerkracht. Pakket 1-4 veranderden daarbij niet: na het werk geven ze dezelfde `gen/`-bestanden als ervoor.

| Hoofdstuk | Secties | Voorbeelden | Oefeningen per pakket (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Exponentiële functies | machten met rationale exponenten (gebroken exponenten, ook met het rekentoestel; de rekenregels); de exponentiële functie (stijgen en dalen, de grafiek, toenemend en afnemend, de functie $b \cdot a^x$, met schuifknoppen in GeoGebra); exponentiële groei en verval (groeifactor en procent, andere tijdseenheid, verdubbelings- en halveringstijd); werken met een exponentieel model (lineair of exponentieel?, wanneer bereik je een waarde? met ICT) | 18 | 2, 17, 23, 7 (elk pakket) |
| 2. Logaritmen | wat is een logaritme? (op je rekentoestel, een ander grondtal); exponentiële vergelijkingen $b \cdot a^x = c$; rekenen met groeimodellen (een tijdstip, verdubbelings- en halveringstijd, een model uit twee metingen) | 9 | 2, 10, 9, 6; in 5 en 7 ook de praktijkopdracht |
| 3. Logaritmische schalen (6 en 8, bestand `04-logaritmische-schaal.tex`) | een logaritmische as (ook exponentiële groei op een logaritmische as); geluidsniveau in decibel (twee geluiden samen); zuurtegraad; de schaal van Richter | 7 | 2, 6, 10, 5 en de praktijkopdracht |

Elk hoofdstuk heeft een Probleem dat terugkomt in *Terug naar het probleem* (kipsalade op een warm terras, een antibioticum in het bloed, geluiden van fluisteren tot een straaljager op één as), een Start, korte oefeningen na elk stuk leerstof, Opdrachten, Test jezelf met herhaalschema en, in de zelfstudieversie, een opdracht voor een eigen samenvatting. De leerkrachtenversie heeft per hoofdstuk de doelen (`\doelen` met `\alleenvoor` per pakket) en een noot over de link met de praktijkvakken en differentiatie.

### Keuzes

- **Eén bron met pakket 1-4.** D/A neemt over wat in pakket 1 (Basis) al zonder bewijzen staat: de gebroken exponenten, de rekenregels met een getallenvoorbeeld in plaats van een bewijs, stijgen en dalen, toenemend en afnemend, groeifactor en procent, andere tijdseenheid, verdubbelings- en halveringstijd, de definitie van de logaritme en de voorbeelden $\log_2 8$, $3 \cdot 2^x = 50$ en het verdubbelen van een kapitaal. Daarvoor werd `\alleenvoor{1}` op die plaatsen `\alleenvoor{1,5,6,7,8}`, en `pakketten: [1]` in de YAML `[1, 5, 6, 7, 8]`. Wat D/A niet krijgt, staat nu in `\begin{alleenvoor}{1,2,3,4}`: de macht van een product en van een quotiënt, uitrekken en verschuiven, vergelijkingen met hetzelfde grondtal, de rekenregels voor logaritmen, $\ln$, de sectie logaritmische schalen van hoofdstuk 2 en de Koppel.
- **Eigen D/A-stukken** (in `\begin{alleenvoor}{5,6,7,8}`): een eigen Probleem in elk hoofdstuk, machten met het rekentoestel, de functie $b \cdot a^x$, de sectie *Werken met een exponentieel model* (hoofdstuk 1), de logaritme alleen met grondtal 10 op het rekentoestel en $\log_a x = \frac{\log x}{\log a}$ met de toetsen van TI-84, GeoGebra en rekenblad, de werkwijze voor $b \cdot a^x = c$ en de sectie *Rekenen met groeimodellen* (hoofdstuk 2). Varianten van een oefening met hetzelfde `id` staan als aparte items met andere `pakketten:`.
- **Leerplan:** geen logaritmische functies, geen logaritmische vergelijkingen, geen transformaties buiten $b \cdot a^x$, geen $\e$, geen bewijzen. De vergelijking $b \cdot a^x = c$ eerst met ICT (hoofdstuk 1), daarna algebraïsch met een logaritme (hoofdstuk 2). Lineair tegenover exponentieel en de grenzen van een model komen in beide hoofdstukken terug. Hoofdstuk 3 (logaritmische schaal) is LPD 10 in pakket 6 en 8 en staat in een eigen bestand, met ids `h4-…`, zodat het niet botst met `03-logaritmische-functies.tex` van pakket 1-4.
- **Contexten:** gemengd uit de richtingen van alle D/A-pakketten, met echte eenheden. Elk pakket heeft eigen opdrachten (`pakketten:` in de YAML): 5 lactaat na een inspanning, menuprijs, sparen voor een foodtruck, alcohol in het bloed (lineair); 6 condensator, wet van Moore, zelfontlading van een loodaccu, led (L70), kabeldemping, carbonatatie van beton, geluid en afstand; 7 diafragmareeks, getint brillenglas, autoclaaf, viraal filmpje; 8 PCR, fosfor-32, generaties in een kweek, reactie van de eerste orde, verdunningsreeks, absorbantie, verdunnen en pH.
- **Praktijkopdracht:** één per handboek, als laatste `\opdrachtsectie` van het laatste hoofdstuk. Pakket 5: een koelwagen voor een traiteur (afschrijven, lening en sparen; `h2-praktijk`). Pakket 7: grijsfilters bij foto en video (stops als $\log_2$; `h2-praktijk`). Beide in `\begin{alleenvoor}{5,7}` aan het einde van hoofdstuk 2. Pakket 6: geluid in een werkplaats (`h4-praktijk`). Pakket 8: de groeicurve van een bacteriecultuur (`h4-praktijk`).
- **Macro's (`notatie.tex`, in een blok `\begin{alleenvoor}{5,6,7,8}`):** `\assenstelsel`, `\xgetallen`, `\ygetallen`, `\punt`, `\aflezen` en `\waardetabel`, naar het voorbeeld van Functies en verandering, en `\logas` (een logaritmische as met de machten van 10).
- **Pakket 1-4 ongewijzigd:** commentaar en lege regels in de bron staan binnen de `alleenvoor`-blokken, zodat `gen/` van pakket 1-4 byte voor byte gelijk blijft.

### Na te kijken

- **Tekst en niveau:** eerste versie, door een leerkracht D/A na te lezen, vooral het tempo van hoofdstuk 1 (het neemt veel over uit Basis) en of de rekenregels voor machten daar mogen blijven.
- **Gegevens uit de praktijk, door een vakleerkracht na te kijken:** de blootstellingsregel in de praktijkopdracht van pakket 6 (8 uur bij 85 dB, de helft per 3 dB meer: een vereenvoudiging; de Belgische actie- en grenswaarden zijn 80, 85 en 87 dB(A)); de carbonatatie $d = 4\sqrt{t}$ mm (`h4-o41`); 0,35 dB/km voor glasvezel en 6,5 dB per 100 m voor coax (`h4-o40`); de afbraak van alcohol (0,15 promille per uur, `h2-o41`); de autoclaaf (90 % per 1,5 minuten bij 121 °C, norm $10^{-6}$, `h2-o44`); de led (0,8 % per 1000 uur, `h2-o43`); de zonnebril van categorie 3 (8-18 % licht, `h1-o45`); het afschrijven van een koelwagen met 15 % per jaar (`h2-praktijk` in 5).
- **Leerkrachtenversie met GO!:** voor LPD 10 van D/A B+S en B+S'' (logaritmische schaal) is er geen GO!-doel; de noot toont dan het KOV-doel (melding van `maak-pdf.py`).
- **Bladspiegel:** in pakket 6 en 8 staat *Fout? Herhaal* van hoofdstuk 2 alleen op een pagina (p. 37); halve pagina's aan het einde van een sectie (een sectie begint op een nieuwe pagina). Eén Overfull van 0,6 pt, in het kader van een Probleem.
- **Niet gedaan:** feedback van axiomath.be is niet opgehaald; de afdruk op de schoolkopieerder en het gebruik in de klas zijn niet getest. De oefenbundel kwam later (zie *Oefenbundel*).

### Controle

Elk getal in de nieuwe tekst, opgaven, antwoorden en uitwerkingen is nagerekend met eigen Python-scripts (per hoofdstuk de voorbeelden, per oefening de antwoorden en de tussenstappen van de uitwerking), en de grafieken komen uit hetzelfde voorschrift. Alle acht pakketten zijn gebouwd (handboek, numerieke en uitgewerkte oplossingen, leerkracht, zelfstudie, en voor pakket 6 en 8 de leerkrachtenversie met de doelen van GO!) zonder fouten, ongedefinieerde verwijzingen of Overfull boven 2 pt. `gen/` van pakket 1-4 is na het werk vergeleken met een kopie van ervoor: geen verschil. De pagina's zijn bekeken als PNG: alle pagina's van pakket 5 en 6, steekproeven van 7 en 8 (met hun eigen opdrachten en praktijkopdracht) en de oplossingen.
