# Getaltheorie: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Getaltheorie van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Voorlopig gebruikt alleen pakket 4 (B+S'') de cursus, als uitbreiding: zie de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Getaltheorie/README.md>) voor de leerplandoelen (KOV Complementair III-WiCo-d, LPD 35; GO! WD3_06.08.01 voor hoofdstuk 1-3) en de afbakening. Komt er een ander pakket bij, dan staan de verschillen hier in `\alleenvoor` en `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Probleem | Leerplannoot |
|---|---|---|---|
| 1. Deelbaarheid | `hoofdstukken/01-deelbaarheid.tex` | maatbekers van 91 ml en 35 ml: kun je 7 ml afmeten, en 10 ml? | `\doelen[Complementair (III-WiCo-d)]{35}` |
| 2. Priemgetallen | `hoofdstukken/02-priemgetallen.tex` | waarom zou een cyclus van 17 jaar cicaden beschermen? | `{35}` |
| 3. Modulorekenen | `hoofdstukken/03-modulorekenen.tex` | het controlegetal van een Belgisch rekeningnummer (twee vragen, elk een eigen *Terug naar het probleem*) | `{35}` |
| 4. Fermat, Wilson en RSA | `hoofdstukken/04-fermat-wilson-rsa.tex` | hoe ontcijfert Tom een getal dat met een openbare sleutel versleuteld is? | `{35}`, met de vermelding dat het hoofdstuk bij GO! uitbreiding is |

Aantallen in het boek (Start, korte oefeningen, opdrachten, Koppel, test): H1 2, 7, 22, 3, 7; H2 2, 7, 22, 3, 7; H3 2, 7, 22, 3, 7; H4 2, 7, 21, 3, 7. Samen 163. Geen prenten.

Eigen macro's in `notatie.tex`: de grafiekmacro's van Integralen (`\rooster`, `\kromme`, `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`), en voor deze cursus `\deelt`, `\ndeelt`, `\ggd`, `\kgv`, `\md{n}`, `\Zn`, `\getallenas`, `\sprong`, `\getalvak` en `\klokmod`.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (150 van de 163). 232 van de 502 deelvragen met een antwoord hebben `nakijken`, zoals in de oefenbundel: een getal (een ggd of kgv, een rest, een omgekeerde, een aantal delers, een RSA-sleutel of -bericht), een rij getallen in de volgorde van de vraag (quotiënt en rest, ggd en kgv, $n$, $m$ en $d$, de resten van een rij), een verzameling met `volgorde: vrij` (alle delers, de $n$ waarvoor een deelbaarheid geldt, de priemfactoren zo vaak als ze voorkomen), of waar of niet waar. 138 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 94 met de hand: 76 nieuwe en 18 verbeterde voorstellen (een ontbinding is de rij priemfactoren, niet het getal zelf, dat de opgave zou goedkeuren). Elke waarde is in Python (SymPy) herrekend. 12 voorstellen zijn geschrapt: 10 keer de ggd waar de opgave de lineaire combinatie vraagt (en die is niet uniek), en 2 getallen die al in de opgave staan. Zonder `nakijken` blijven de oplossingen van een lineaire congruentie of een stelsel ($x \equiv a \pmod n$: de opgave vraagt niet de kleinste natuurlijke oplossing), algemene oplossingen met $k \in \mathbb{Z}$, koppels als oplossing, voorbeelden, ja of nee, antwoorden met een getal en een uitleg, en de bewijzen. Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel). Bestaande oefening-ids ongewijzigd.

- **Fouten in de tekst.** H1 voorbeeld 10 (tickets van 7 en 11 euro, samen 300 euro): de voorwaarde "meer dan 30 en minder dan 40 tickets" liet twee oplossingen toe (32 en 36 tickets); nu "minder dan 40, en meer in voorverkoop dan aan de deur", met één oplossing $(24, 12)$. H1 *Nu jij* bij de oplosbaarheid: $x = -2$, $y = 1$ geeft $18x + 42y = 6$, niet 12; nu $x = 3$, $y = -1$. H4 opdracht 14c: $2^{16} \cdot 2^8 = 16 \cdot 74$ was een congruentie. De inleiding van H4 verwees naar $3^k$ modulo 7 "uit hoofdstuk 3", wat daar alleen in een opdracht staat; nu naar de laatste cijfers van $7^k$ uit de leerstof.
- **Leerplannoten.** Ze stonden al met `\doelen[Complementair (III-WiCo-d)]{35}`; GO! toont WD3_06.08.01. H1 zegt nu dat hoofdstuk 1-3 bij GO! verplichte leerstof is, H4 dat dat hoofdstuk bij GO! uitbreiding is.
- **Een vraag vooraan.** Secties 1.1, 2.1, 3.1, 4.1 en 4.4 en het onderdeel *Drie eigenschappen* beginnen nu met een vraag (de andere hadden er al een).
- **Feiten.** De priemgetalstelling noemt nu wie ze in 1896 bewees (Hadamard en de Leuvense Charles de la Vallée Poussin), met de verhouding $\pi(x) : \tfrac{x}{\ln x}$ voor $x = 100$ en $10^6$; de zeef heet naar Eratosthenes in plaats van "Eratosthenes beschreef"; bij Wilson staat duidelijk dat Waring de stelling in 1770 publiceerde. Online nagekeken: Bachet 1624 en Bézout (veeltermen), Waring 1770 en Lagrange 1771, de controle modulo 97 van het Belgische rekeningnummer (97 als de rest 0 is). Uit het geheugen, niet online nagekeken: Euclides rond 300 v.C., Diophantus rond 250, Gauss 1801 (lemma en notatie van congruenties) en rond 1792 (vermoeden priemgetalstelling), Eratosthenes rond 240 v.C., Goldbach 1742, *Sunzi Suanjing* (3de-5de eeuw), Fermat 1640, Leibniz rond 1683, Euler 1736 en 1763, RSA 1977 en Cocks 1973/1997, Mersenne rond 1640, Euler en $F_5$ (1732), Euler en $n^2 + n + 41$, Carmichael 1910, Hill 1929, het grootste bekende priemgetal in 2024 ($2^{136\,279\,841} - 1$), de cicaden van 13 en 17 jaar.
- **Figuren.** H3 opdracht 25 (machten modulo 7): het rooster stond om de centimeter, niet op de gehele $k$ en de resten; nu op de eenheden. Koppel Hill (H3): de matrix heette $A$, net als de letter $A = 0$; nu $S$, met kleine matrices zodat de opgave niet breekt. De titel *Een faculteit modulo p* heeft nu een wiskundige $p$. Alle coördinaten van de figuren nagerekend (tabellen modulo 6, 7, de Chinese tabel van 35 vakjes, de machten modulo 7, de paren omgekeerden modulo 11, de kom, de roosterpunten, de tegels, de zeef, $\pi(x)$).
- **Bladspiegel.** Handboek 71 pagina's (was 73), leerkrachtenversie 77 (was 78), zelfstudie 80 (was 82). In H3 stond *Fout? Herhaal* alleen op een pagina (nu Koppel in een andere volgorde: goniometrie, groepen, Hill), in H4 stond korte oefening 9 alleen op een pagina (voorbeeld 7 en *Waarom is het veilig?* korter, `\enlargethispage`). De kop *Relatief priem* (H1) en *Een stelling van Euler* (H4) stonden met twee regels onderaan een pagina; in voorbeeld 7 van H1, de uitleg van voorbeeld 7 van H4 en opdracht 26 en 21c van H4 brak een formule. Logs zonder `!`, `undefined`, `??` of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*; drie pijlen in *Fout? Herhaal* wijzen nu naar de best passende oefening (H2 test 5, H4 test 2 en 5).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 231 inhoudelijke controles op alle antwoorden en voorbeelden (resten, ggd en Bachet-Bézout, alle oplossingen van diophantische vergelijkingen, ontbindingen, delers, kgv, priemtests, inversen, lineaire congruenties, Chinese reststelling, weekdagen, ISBN, Fermat, Wilson, Euler, RSA-sleutels en machten, ordes, Carmichael, Hill), plus 1029 rekenkundige gelijkheden en 268 congruenties die automatisch uit de LaTeX gelezen zijn. Drie fouten gevonden (zie boven), geen fout antwoord in de oplossingen.

## Oefenbundel

Eerste versie (19 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags`, en 275 van de 286 deelvragen hebben `nakijken` (een getal, een paar of rij getallen, waar of niet waar, meerkeuze). Open blijven de bewijzen. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-deelbaarheid.yaml` | 72 | 34/34/4 | 11 |
| `02-priemgetallen.yaml` | 60 | 31/25/4 | 9 |
| `03-modulorekenen.yaml` | 63 | 32/27/4 | 10 |
| `04-fermat-wilson-rsa.yaml` | 61 | 28/29/4 | 9 |
| `gemengd.yaml` | 30 | 12/15/3 | 5 |
| **Totaal** | **286** | **137/130/19** | |

- **Soorten:** delers en eigenschappen (waar of niet waar), deling met rest (ook negatief, met de negatieve rest als klassieke fout in `fouten`), ggd met Euclides, Bachet-Bézout (de oplossing met de kleinste $x > 0$, zodat ze online na te kijken is), oplosbaarheid, natuurlijke oplossingen tellen, diophantische vergelijkingen in context, priemtest, ontbinden, aantal delers, ggd en kgv, rekenen met congruenties, kenmerken van deelbaarheid, omgekeerde, lineaire congruenties, de Chinese reststelling (ook in context), laatste cijfers, Fermat, Wilson, snel machtsverheffen, Euler voor $n = pq$, RSA (sleutels, versleutelen, ontcijferen), de Fermattest (met $341$ en $561$), welk middel je kiest, klassieke fouten en denkopgaven.
- **Nagerekend met een script** (scratchpad, niet in de repo, met SymPy voor priemen en ontbindingen): elk getal in de opgaven en de antwoorden; de contexten hebben gecontroleerd precies één oplossing.
- **Overlap met het boek:** gecontroleerd; geen enkele opgave of stelsel komt uit het boek of de oefeningen.

## Na te kijken

- **Nalezen door een leerkracht**; open feedback op axiomath.be eerst bekijken met de skill `feedback-verwerken`.
- **Pagina's met veel wit** zijn alleen nog het einde van een sectie (handboek pagina 9, 16, 27, 32, 44, 62), omdat elke sectie op een nieuwe pagina begint.
- **Feiten uit het geheugen** (zie de lijst hierboven) online nakijken.
