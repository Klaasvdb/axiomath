# Matrices: handboek (pakket 2)

Cursus voor pakket 2 (B+S), LPD 25-27, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Matrices/](<../../../cursussen/Matrices/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

**Leerplan:** Wiskunde B+S, III-WisS-d (versie oktober 2024), rubriek Algebra, deelrubriek Matrices, drie minimumdoelen (geen keuzedoelen):

- LPD 25: bewerkingen met matrices (optelling, scalaire vermenigvuldiging, matrixvermenigvuldiging, machtsverheffing en transpositie), met de wenken over matrices als opslagplaats van gegevens en over het product (met voorbeelden: niet commutatief, wel associatief, nuldelers);
- LPD 26: matrixmodellen voor evoluties, met de matrixvoorstelling van een graaf, met de wenken over de contexten (lesliematrices, migratie, verbindingsmatrices, Markovketens), eerst een graaf, ICT voor machten en de evolutie op lange termijn;
- LPD 27: stelsels oplossen met de methode van Gauss-Jordan, met de wenken: minstens één stelsel met drie onbekenden, bepaalde, onbepaalde en strijdige stelsels, beperkt rekenwerk met de hand en ICT bij minder eenvoudige stelsels.

De inverse, de determinant, de rang en stelsels met een parameter staan niet in dit leerplan. Bewijsvoering is een extra bij LPD 4, met rekenregels als voorbeeld. Het leerplan geeft geen lestijden per rubriek.

**Afgestemd op B+S** (24 nov 2026). De versie kwam via pakket 3 van pakket 4. `handboek.tex` kiest nu de hoofdstukken 1, 2 en 4 van de bron, als hoofdstuk 1, 2 en 3; hoofdstuk 3 van de bron (Inverse, determinant en rang) valt weg. De andere verschillen staan in de bron met `\alleenvoor` of `pakketten:` in de YAML. Pakket 1 en 4 zijn ongewijzigd (hun `gen/` is na het bouwen identiek aan die van voor de aanpassing). Pakket 3 (B+S', LPD 26-28) heeft dezelfde doelen en dus dezelfde inhoud; alleen de leerkrachtennota's verschillen.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Rekenen met matrices | `hoofdstukken/01-rekenen-met-matrices.tex` | LPD 25 (bewijzen: extra bij LPD 4) | tweede versie, na te lezen |
| 2. Stelsels en Gauss-Jordan | `hoofdstukken/02-stelsels.tex` | LPD 27 | tweede versie, na te lezen |
| 3. Matrixmodellen | `hoofdstukken/04-matrixmodellen.tex` | LPD 26 (evenwicht met Gauss-Jordan: LPD 27) | tweede versie, na te lezen |

## Verschillen met pakket 4

| Waar | In pakket 2 | Reden |
|---|---|---|
| Hoofdstuk 3 van de bron (inverse, determinant en rang) | weg (niet in `handboek.tex`); hoofdstuk 4 van de bron heet hier 3 (`\mychapter` en de verwijzing in hoofdstuk 1 met `\alleenvoor`) | niet in LPD 25-27 |
| 1, inleiding | zonder "zoek je het omgekeerde van een matrix" | geen inverse |
| 2, stelsels met een parameter | weg: de subsectie met voorbeeld `vb:h2-parameter`, de werkwijze en de korte oefeningen `h2-parameter` en `h2-parameter2`; de opdrachten `h2-o10`, `h2-o13` en `h2-o22`; testvraag `h2-t5` en zijn regel in het herhaalschema; de zin erover in *Maak je eigen samenvatting* | de wenken bij LPD 27 noemen geen parameters (die bij LPD 37 van pakket 4 wel) |
| 3, opdracht `h4-o24` b | eigen versie van de uitwerking: eliminatie (of Gauss-Jordan, `rref`) in plaats van de regel van Cramer | Cramer staat bij de determinant, die wegvalt |
| Leerkrachtennota's | LPD 25 (hoofdstuk 1), LPD 27 (hoofdstuk 2) en LPD 26 (hoofdstuk 3) in plaats van "LPD 25-27 (matrices)" bij elk hoofdstuk; geen verwijzing meer naar hoofdstuk 3 (de inverse) en naar Cramer; in hoofdstuk 1: de bewijzen zijn een extra bij LPD 4, en het algemene bewijs van de associativiteit mag wegvallen omdat voorbeeld 14 $ABC$ langs beide wegen uitrekent | III-WisS-d; wenk bij LPD 25 |
| Koppel | ongewijzigd (Rijen, Statistiek, Kansrekenen, Exponentiële en logaritmische functies, en leerstof van de 2de graad) | die cursussen staan in dit pakket |

Aantallen in pakket 2 (pakket 4 tussen haakjes):

| Hoofdstuk | Voorbeelden | Korte oefeningen | Opdrachten | Koppel | Testvragen |
|---|---|---|---|---|---|
| 1. Rekenen met matrices | 20 (20) | 14 (14) | 25 (25) | 3 (3) | 8 (8) |
| 2. Stelsels en Gauss-Jordan | 6 (7) | 7 (9) | 23 (26) | 2 (2) | 6 (7) |
| 3. Matrixmodellen | 8 (8) | 8 (8) | 26 (26) | 3 (3) | 7 (7) |

Elk hoofdstuk heeft verder een Probleem, een Terug naar het probleem en een Start (Opwarmer en Verken). Het handboek telt 71 pagina's (pakket 4: 99, met vier hoofdstukken), de leerkrachtenversie 78, de zelfstudieversie 81, de numerieke oplossingen 7 en de uitgewerkte oplossingen 30.

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken (pakket 2 en 3 hebben op de voorkant na hetzelfde handboek, nagegaan op de tekst van elke pagina), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Wat veranderde, staat in de [README van de bron](<../../../cursussen/Matrices/README.md>); voor dit pakket vooral:

- **Het probleem niet tussendoor:** de Verken en de voorbeelden *rij maal kolom* en *product in een context* van hoofdstuk 1 rekenden met de gegevens van het vertaalbureau; ze gebruiken nu een eigen context (fruit voor twee scholen). De inleiding van *Rijbewerkingen* (hoofdstuk 2) noemt de Chinese rekenmeesters van het probleem niet meer.
- Secties 1.3, 1.5, 2.2, 2.3, 3.1 en 3.3 beginnen met een vraag. Hoofdstuk 2 heet *Stelsels en Gauss-Jordan*: de lange titel liep in pakket 4 over de rand van de hoofdstukband.
- **Nagerekend:** alle antwoorden en uitwerkingen van de oefeningenbank, de rijherleidingen en de getallen in de hoofdstukken (SymPy en NumPy), geen fout antwoord.
- **Figuren:** de getallen van het rooster in opdracht `h2-o18` (drie stelsels, drie figuren) staan op een witte achtergrond en botsen niet meer; het label *start: 300 warm* stond bij de verkeerde kromme; een rechte bij de drie soorten stelsels liep boven de as uit.
- **Bladspiegel:** de Verken van hoofdstuk 1 brak tussen haar tabellen en haar deelvragen; koppen stonden onderaan een pagina zonder hun kader (*Distributiviteit*, *Een getal in een product*, *De eenheidsmatrix*); *Terug naar het probleem* (deelfietsen na een week) zet het diagram naast de berekening. Logs zonder fouten of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*.
- **Opgelost:** opdracht `h3-koppel-2` van Integralen (Koppel naar Matrices) heeft in pakket 3 een versie met rijherleiden in plaats van de inverse, en staat niet in pakket 2.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas). De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nieuwe context in hoofdstuk 1** (fruit voor twee scholen): na te lezen of de getallen en de context goed werken in de les.
- **Inverse, determinant en rang.** Hoofdstuk 3 van de bron valt weg omdat LPD 25-27 het niet vragen. Wil een school het toch geven, zet dan `\hoofdstuk{3}{03-inverse-determinant-rang}` terug in `handboek.tex`, met Matrixmodellen als hoofdstuk 4; dan moeten ook `\mychapter` van Matrixmodellen en de verwijzing in hoofdstuk 1 weer 4 zijn, en de leerkrachtennota bovenaan hoofdstuk 3 (die er nu alleen voor pakket 4 staat) een versie voor pakket 2 krijgen. `Handboeken/koepels.yaml` vermeldt Matrices voor pakket 2 niet apart (geen `niet:` of `keuze:`), dus daar hoeft niets te veranderen.
- **Bewijzen.** De bewijzen in hoofdstuk 1 en 2 blijven als extra bij LPD 4, zoals in de andere cursussen van pakket 2. Te bekijken of het algemene bewijs van de associativiteit (met dubbele sommen) weg moet, zoals in pakket 1, waar een voorbeeld de plaats inneemt. Ook opdracht `h2-o12` (twee kleine bewijzen met $AX = B$ en $AX = O$, niveau 3) blijft.
- **Opdracht `h2-o25`** (voor welk rechterlid $p$, $q$, $r$ is een stelsel oplosbaar, niveau 3) rekent met letters in het rechterlid, dicht bij het bespreken van een stelsel met een parameter. Ze bleef als uitdaging.
- **Halve pagina:** zonder de parameters eindigt de leerstof van hoofdstuk 2 halfweg een pagina (de Opdrachten beginnen altijd op een nieuwe pagina).
- **Rekentoestel:** de tekst noemt de TI-84 (`rref(`, het matrixmenu). Pas aan als de school een ander toestel gebruikt.

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p2-Matrices-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p2-Matrices-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p2-Matrices-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p2-Matrices-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p2-Matrices-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "2/Algebra/Matrices"
```

## Controle

Gebouwd zonder ongedefinieerde verwijzingen en zonder `??`, in het handboek, de leerkrachten- en zelfstudieversie en de oplossingen; geen overvolle regels van meer dan 2 pt. Pakket 1 en 4 geven dezelfde `gen/`-bestanden als voor de aanpassing (`diff -r`). De nieuwe uitwerking van `h4-o24` b ($v_1 = 0{,}2$, $v_2 = 2{,}2$) is nagerekend met SymPy; de rest van de wiskunde is dezelfde als in de bronversie en daar nagerekend (SymPy, NumPy). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
