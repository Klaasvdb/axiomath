# Ruimtemeetkunde: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Ruimtemeetkunde van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Voorlopig gebruikt alleen pakket 4 (B+S'') de cursus: zie de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Meetkunde/Ruimtemeetkunde/README.md>) voor de leerplandoelen (LPD 5-8) en de afbakening per hoofdstuk. Komt er een ander pakket bij, dan staan de verschillen hier in `\alleenvoor` en `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Ruimtemeetkunde van de 2de graad is een andere cursus (`Handboeken/2de graad/cursussen/Ruimtemeetkunde/`). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Probleem |
|---|---|---|
| 1. Vectoren in de ruimte | `hoofdstukken/01-vectoren.tex` | de kabels van een camera boven een voetbalveld |
| 2. Rechten en vlakken | `hoofdstukken/02-rechten-vlakken.tex` | een lamp onder een schaduwdoek |
| 3. Onderlinge ligging | `hoofdstukken/03-ligging.tex` | twee tokkelbanen die elkaar op het plan kruisen |
| 4. Hoeken en afstanden | `hoofdstukken/04-scalair-product.tex` | de bindingshoek en de hoogte van methaan |

Aantallen in het boek (Start, korte oefeningen, opdrachten, Koppel, test): H1 2, 10, 27, 3, 7; H2 2, 11, 27, 3, 7; H3 2, 10, 26, 3, 7; H4 2, 12, 27, 3, 7.

Eigen macro's in `notatie.tex`: `\vc` (kolomvector), `\vcr` (vector op één regel), `\norm`, `\scal`, `\R`; de TikZ-stijl `ruimte` (schuine projectie: $x$ schuin naar voren, $y$ naar rechts, $z$ omhoog) met `\assendrie`; en uit Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed` en `stappenvrij`. Geen prenten.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Alle vier begonnen met `\doelen[B+S'']{5-8}`; nu `\doelen{5-8}`, zoals de andere cursussen van pakket 4, zonder tekstverlies. De GO!-versie toont WD3_06.08.07-10. Geen noot meer met `Leerplan ...: LPD` met de hand.
- **Een vraag vooraan.** 21 secties en onderdelen die met een vaststelling begonnen, beginnen nu met een vraag: H1 *Optellen en vermenigvuldigen*, *De norm*, *Het midden*, *Coplanaire vectoren*; H2 *Eén rechte, veel vergelijkingen*, *Vlakken evenwijdig met een as*, *De asafsnedenvergelijking*, *Van parametervergelijkingen naar twee vergelijkingen*; H3 *Vier mogelijke liggingen*, *Evenwijdige rechten*, *Kruisende rechten*, *Drie vlakken*; H4 *Rekenregels*, *Scalair product en hoek*, *Loodrechte vectoren*, *Een vlak met een gegeven normaalvector*, *Een rechte loodrecht op een vlak*, *Loodrechte vlakken*, *Afstand van een punt tot een vlak*, *Het voetpunt*, *Afstand van een punt tot een rechte*.
- **Het probleem.** Elk hoofdstuk heeft één *Terug naar het probleem*, volledig geformuleerd. In H4 verwees de uitleg bij *Scalair product en hoek* naar "wat we bij methaan opmerkten", terwijl de sectie met $\overrightarrow{OA}$ en $\overrightarrow{OB}$ rekende (een verkapte verwijzing naar het probleem): nu naar het eigen voorbeeld.
- **Inhoud.** De Koppel-noot van H1 noemde Matrices, Telproblemen en Complexe getallen, maar de derde oefening is Logica en bewijzen (`h1-koppel-3`). `h3-o7` vroeg aan te tonen dat drie vlakken "geen enkel gemeenschappelijk punt hebben, maar een hele rechte" (tegenstrijdig): nu "niet één punt gemeen hebben, maar een hele rechte". De uitwerking van `h3-koppel-1` noemde het stelsel met oplossing $(1, 2, 3)$ "het laatste voorbeeld van de leerstof"; het is een voorbeeld uit het midden. Niveaus: `h1-o7` (een parameter bij coplanaire punten) en `h1-o8` (de drone) van 3 naar 2, `h2-o8` (twee voorstellingen van dezelfde rechte, zoals voorbeeld 3) van 3 naar 1; ze staan nu bij hun niveau. Ids ongewijzigd.
- **Figuren.** Nieuw: de snijlijn van twee vlakken (H2, sectie 2.3) en het loodvlak door $P$ met het voetpunt $V$ bij de afstand van een punt tot een rechte (H4, voorbeeld 12, met $P(3, 1, 2)$, $V(2, 2, 2)$ en een stuk van het vlak $x + y + z = 6$). Bij de vectorvergelijking van een vlak (H2) was $\vec u$ zo kort dat de labels $\vec u$, $\vec v$ en $A$ op elkaar stonden. Alle coördinaten en labels van de figuren nagekeken tegen de tekst (het voetbalveld met strafschopgebied en doel op schaal, het schaduwdoek en $z = \frac{29}{12}$ boven de tafel, het plan van de tokkelbanen, de kubus van methaan, de balken, piramides, kubussen en het zadeldak in de opdrachten).
- **Bladspiegel.** De extra zinnen schoven korte oefening 10 van H1 en 13 van H2 alleen naar een pagina, en in H3 stond korte oefening 6 alleen op een pagina: opgelost met bredere kolommen in de voorbeelden, kortere controles en werkwijzen (zelfde inhoud). Een onderdeelkop met twee regels onderaan een pagina (1.2.2 in alle versies, 4.3.3 in het handboek, 3.1.2, 3.1.4 en 4.1.4 in de leerkrachtenversie) staat nu bij zijn kader of voorbeeld (`\needspace`). Formules in bewijzen en lopende tekst die over twee regels braken, staan in een `\mbox` of met `\bewijsregel`. Handboek 69 pagina's, leerkrachtenversie 75, zelfstudie 77 (zoals voorheen). Logs zonder `!`, `undefined`, `??` of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*.
- **Nagerekend** (script in de scratchpad, niet in de repo): 533 controles met SymPy op alle antwoorden en uitwerkingen van de vier hoofdstukken, de voorbeelden en de getallen in de theorie: afstanden, middens, vectoren, collineair en coplanair (met het vectorieel product en de determinant), vergelijkingen van rechten en vlakken (via normaalvector en een punt), snijpunten en snijlijnen, de liggingen van twee rechten en van alle paren ribben van de kubus, stelsels van drie vlakken, hoeken (op $0{,}1^\circ$), afstanden en voetpunten, de afrondingen. Geen fout antwoord gevonden.

## Na te kijken

- **Nalezen door een leerkracht**, ook de nieuwe vragen vooraan in de secties en de twee nieuwe figuren; open feedback op axiomath.be eerst bekijken met de skill `feedback-verwerken`.
- **De verdeling over de doelen 5 tot 8** van III-WisS''-d (zie de README van pakket 4).
- **Pagina's met veel wit** zijn alleen nog het einde van een sectie of hoofdstuk, omdat elke sectie op een nieuwe pagina begint (handboek pagina 24, 30, 37, 42, 44, 57, 64). Pagina 57 (einde van 4.1: voorbeeld 4 en korte oefening 6) is het grootste stuk wit.
- **Niveau 3** is in H4 vrij licht (`h4-o7`, het spiegelbeeld, is één stap verder dan het voetpunt); te beslissen of er een echte denkopgave bij moet.

## Oefenbundel

Eerste versie (19 dec 2026), nog na te lezen door een leerkracht. De eerste bundel in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags`, en 317 van de 335 deelvragen hebben `nakijken` (getal, getallen, meerkeuze of waar/niet waar). Open blijven alleen vragen met meer dan één goed antwoord (parametervergelijkingen, een vergelijking van een vlak) en bewijzen. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-vectoren.yaml` | 91 | 53/32/6 | 12 |
| `02-rechten-vlakken.yaml` | 70 | 35/29/6 | 11 |
| `03-ligging.yaml` | 68 | 30/34/4 | 10 |
| `04-scalair-product.yaml` | 73 | 40/27/6 | 13 |
| `gemengd.yaml` | 33 | 14/17/2 | 6 |
| **Totaal** | **335** | **172/139/24** | |

- **Soorten:** drill (afstand, norm, vectoren, snijpunten, hoeken, afstanden, voetpunten), meerkeuze (de ligging van twee rechten, van een rechte en een vlak, van twee en drie vlakken, in een kubus; wat een vergelijking voorstelt), waar of niet waar met een korte reden, een parameter bepalen, zoek de fout, contexten (een klaslokaal, een drone, een dak, een laserstraal, twee vliegtuigen, glasplaten) en denkopgaven. De keuzes van een meerkeuzevraag staan in `nakijken` en het boek toont ze zelf (zie `Opmaak/oefeningenbank.py`).
- **Fouten:** bij enkele drill staat in `fouten` een typisch fout antwoord met uitleg (de vector van $B$ naar $A$, het midden van $A$ en $M$, de stompe hoek tussen twee vlakken).
- **Nagerekend:** alle opgaven met getallen zijn door een script gemaakt en uitgerekend (exacte breuken en SymPy, niet in de repo): het antwoord in het boek en `nakijken` komen uit dezelfde berekening. De liggingen zijn geconstrueerd en daarna nog eens berekend (collineair, determinant). `py -3.13 -P Opmaak/controleer-bank.py Ruimtemeetkunde` kijkt `nakijken` na: 0 fouten. Geen formule van een opgave staat ook in de hoofdstukken, de oefeningenbank of een andere bundel (op losse vectoren en een rekenregel na).
- **Na te kijken:** de uitleg bij *Waar of niet waar* en *Zoek de fout*, de contexten en de denkopgaven (niet machinaal gecontroleerd); de omvang (de richtwaarde, niet de 150 per hoofdstuk van Kegelsneden); de logs zijn schoon (geen `Overfull`).
