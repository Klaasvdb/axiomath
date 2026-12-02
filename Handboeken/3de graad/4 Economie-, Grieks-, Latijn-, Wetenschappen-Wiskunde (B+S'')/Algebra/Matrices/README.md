# Matrices (pakket 4, B+S''): handboek

Cursus voor pakket 4 (Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde), leerplandoelen 34-37, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk. De voorkant (Mondriaan) komt uit `Ontwerp/voorkanten/`: pas ze daar aan. De herkomst van de prenten staat in `afbeeldingen/prenten/README.md`.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Matrices/](<../../../cursussen/Matrices/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Rekenen met matrices | `hoofdstukken/01-rekenen-met-matrices.tex` | LPD 34 | tweede versie, na te lezen |
| 2. Stelsels en Gauss-Jordan | `hoofdstukken/02-stelsels.tex` | LPD 37 | tweede versie, na te lezen |
| 3. Inverse, determinant en rang | `hoofdstukken/03-inverse-determinant-rang.tex` | LPD 36 | tweede versie, na te lezen |
| 4. Matrixmodellen | `hoofdstukken/04-matrixmodellen.tex` | LPD 35 | tweede versie, na te lezen |

## Herkomst

Hoofdstuk 1 en 4 zijn de twee hoofdstukken van [Matrices in pakket 1](<../../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Algebra/Matrices/README.md>), met dezelfde oefeningen (in hoofdstuk 4 met nieuwe nummers `h4-`). Aangepast: de leerplanverwijzingen, de verwijzingen tussen hoofdstukken, en het evenwicht bij drie toestanden in hoofdstuk 4, dat nu exact berekend wordt met Gauss-Jordan in plaats van alleen met een hoge macht. Hoofdstuk 2 en 3 zijn nieuw. Een verbetering in hoofdstuk 1 of 4 moet dus ook in pakket 1 gebeuren.

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Wat veranderde, staat in de [README van de bron](<../../../cursussen/Matrices/README.md>); voor dit pakket vooral:

- **Het probleem niet tussendoor:** de Verken en de voorbeelden *rij maal kolom* en *product in een context* van hoofdstuk 1 rekenden met de gegevens van het vertaalbureau; ze gebruiken nu een eigen context (fruit voor twee scholen). De inleiding van *Rijbewerkingen* (hoofdstuk 2) noemt de Chinese rekenmeesters van het probleem niet meer.
- Secties 1.3, 1.5, 2.2, 2.3, 3.2, 3.3, 4.1 en 4.3 beginnen met een vraag. Hoofdstuk 2 heet *Stelsels en Gauss-Jordan*: de lange titel liep over de rand van de hoofdstukband.
- **Hoofdstuk 3:** het voorbeeld bij $(AB)^{-1}$ in 3.1 gebruikte de determinant ("beide determinanten zijn 1") vóór die in 3.2 aan bod komt; nu met $[A \,|\, I]$ en een controle.
- **Nagerekend:** alle antwoorden en uitwerkingen van de oefeningenbank (ook inversen, determinanten, rangen en stelsels met een parameter), de rijherleidingen en de getallen in de hoofdstukken (SymPy en NumPy), geen fout antwoord. Het antwoord van `h2-o13` geeft nu ook de oplossing van het bepaalde stelsel, zoals de opgave vraagt.
- **Figuren:** de getallen van het rooster in `h2-o18` staan op een witte achtergrond en botsen niet meer; het label *start: 300 warm* stond bij de verkeerde kromme; een rechte bij de drie soorten stelsels liep boven de as uit.
- **Bladspiegel:** de Verken van hoofdstuk 1 brak tussen haar tabellen en haar deelvragen; koppen stonden onderaan een pagina zonder hun kader (*Distributiviteit*, *Een getal in een product*, *De eenheidsmatrix*, *Rekenregels voor de inverse*, *Rang en stelsels*, *Vierkante matrices*). Logs zonder fouten of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*. Het handboek telt 99 pagina's (was 101), de leerkrachtenversie 107, de zelfstudieversie 112.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas). De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Nieuwe context in hoofdstuk 1** (fruit voor twee scholen): na te lezen of de getallen en de context goed werken in de les.
- **Witruimte die blijft:** voor elke nieuwe sectie en voor de Opdrachten, en waar een kop nu bij zijn kader op de volgende pagina staat (onder meer voor *Vierkante matrices* in 3.3).

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Matrices-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Matrices-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Matrices-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Matrices-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Matrices-zelfstudie.pdf)

## Maken

Vanuit de hoofdmap van de repo:

```
python Opmaak/maak-pdf.py 4/Algebra/Matrices                  alles: handboek, oplossingen, leerkracht, zelfstudie
python Opmaak/maak-pdf.py 4/Algebra/Matrices --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
```

## Afbakening

- **Volgorde:** stelsels (LPD 37) komen voor de inverse (LPD 36), omdat de inverse en de rang met rijherleiden berekend worden. Matrixmodellen (LPD 35) staan achteraan, zodat het evenwicht met een stelsel kan.
- **Hoofdstuk 2:** uitgebreide matrix, elementaire rijbewerkingen (met bewijs dat ze de oplossingen niet veranderen), rijgereduceerde vorm (uniciteit niet bewezen), bepaald, onbepaald en strijdig, stelsels met één parameter. Minstens een stelsel met drie onbekenden, zoals het leerplan vraagt; ook één met vier onbekenden als opdracht.
- **Hoofdstuk 3:** inverse (uniek, met bewijs), matrixvergelijkingen, inverse met $[A \,|\, I]$, determinant van een $2 \times 2$-matrix (via de inverse, met bewijs) en van een $3 \times 3$-matrix (ontwikkelen en Sarrus), eigenschappen van de determinant (elk apart, bewezen voor $2 \times 2$ en $3 \times 3$), de regel van Cramer, de rang en het verband tussen rang, determinant, inverse en stelsels.
- **Niet opgenomen:** determinanten van $4 \times 4$-matrices met de hand, de adjunctmatrix in het algemeen.
- **Rekentoestel:** de leerkrachtenversie noemt `rref(` op de TI-84.

## Eigen macro's

Zoals in pakket 1 (`\tr`, `\km`, `mat`, `knoop`, `boog`, `getallen`, `\markeer`, ...), plus `\um{kolommen}{...}` voor een uitgebreide matrix met een streep, `\rb{...}` voor een rijbewerking naast een matrix, en `\R`.

## Controle

De uitkomsten van hoofdstuk 2 en 3 (stelsels, inversen, determinanten, rangen) zijn nagerekend met SymPy, ook de tussenstappen van de uitgewerkte rijherleidingen die in de voorbeelden staan. Hoofdstuk 1 en 4 zijn nagerekend in pakket 1 (numpy); het nieuwe evenwicht in hoofdstuk 4 met SymPy. Bewijzen en uitlegvragen zijn niet nagerekend. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
