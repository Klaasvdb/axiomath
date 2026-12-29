# Rijen: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 44-46, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk. De omslag is van Monet (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). De herkomst van de prenten staat in `afbeeldingen/prenten/README.md`.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Rijen/](<../../../cursussen/Rijen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Rijen: begrippen | `hoofdstukken/01-rijen-begrippen.tex` | LPD 44 | tweede versie, na te lezen |
| 2. Rekenkundige en meetkundige rijen | `hoofdstukken/02-rekenkundige-en-meetkundige-rijen.tex` | LPD 44 | tweede versie, na te lezen |
| 3. Somformules | `hoofdstukken/03-somformules.tex` | LPD 44 | tweede versie, na te lezen |
| 4. Limiet van een rij | `hoofdstukken/04-limiet-van-een-rij.tex` | LPD 45 en 46 | tweede versie, na te lezen |

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en de pagina's van dit handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Alle antwoorden nagerekend, geen fout gevonden. Wat veranderde, staat in de [README van de bron](<../../../cursussen/Rijen/README.md>); voor dit pakket vooral:

- **Hoofdstuk 1:** de Verken gebruikt geen trappen meer (die waren het probleem, half opgelost vóór *Terug naar het probleem*) maar rechthoeken met tegels; opdracht `h1-o14` gaat over een bos in plaats van een zwembad.
- **Secties beginnen met een vraag**, leerplannoten met `\doelen`, de intrestformules in een tabel met raster, de grafiek $q = -\tfrac12$ zonder punten op de getallen van de as, opgaven met dezelfde vraag niet meer naast elkaar.
- **Pakket 4:** twee voorbeelden *Terug naar het probleem* in hoofdstuk 4 werden er één, met een nieuw voorbeeld (de bibliotheek) ervoor; korte oefening `h3-k7` stond alleen op een pagina. Het handboek telt 72 pagina's (was 74). Het schema *Fout? Herhaal* van hoofdstuk 2 staat nog alleen op een pagina (p. 41): er ontbreekt ongeveer 1 cm onder de test.

**Lestijden (nagekeken op 2 dec 2026).** Volgens `Studiewijzers/lestijden.yaml` (geschat uit de bladzijden, voorbeelden en opdrachten) krijgt Rijen in pakket 4 **21 lestijden** (5, 6, 5 en 5, telkens met een les voor Test jezelf); pakket 1 krijgt er 18, 2 16 en 3 15. Zie de README van pakket 1 voor de verschillen tussen de pakketten.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht, met de feedback op axiomath.be erbij (niet opgehaald).
- **Lestijden:** zie hierboven; de vier pakketten samen te bekijken.
- **Fout? Herhaal** van hoofdstuk 2 alleen op een pagina (zie hierboven).

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rijen-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rijen-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rijen-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rijen-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rijen-zelfstudie.pdf)

## Maken

Vanuit de hoofdmap van de repo, in PowerShell:

```
py -3.13 -P Opmaak/maak-pdf.py "4/Discrete wiskunde/Rijen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "4/Discrete wiskunde/Rijen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). LaTeX leest altijd `gen/`, dus draai dit script ook vóór een gewone `latexmk -pdf handboek.tex`. De PDF's staan niet in git.

## Oefeningen

De 262 oefeningen staan in `oefeningen/*.yaml`, per hoofdstuk: de bron voor de PDF's en voor de online versie. Een hoofdstuk bevat alleen `\oef{id}` op de plaats waar de oefening komt. Pas een opgave, antwoord of uitwerking dus aan in de YAML. De velden staan bovenaan `Opmaak/oefeningenbank.py`. Het `id` blijft altijd hetzelfde, ook als een oefening verhuist.

## Afbakening

- **Bewust opgenomen:** sparen met vaste stortingen (past vooral bij Economie-Wiskunde; het leerplan noemt enkel samengestelde intrest), discrete dynamische processen en de meetkundige reeks (suggesties in het leerplan, ze hebben de limiet nodig).
- **Zonder bewijs:** de stelling dat een stijgende, naar boven begrensde rij convergeert. Het bewijs steunt op de volledigheid van de reële getallen.

## Eigen macro's

Wat eigen is aan deze cursus staat in `notatie.tex`: `\minigrafiek` (kleine grafiek van een rij), `\naast`, `\figuren`, de omgeving `metgrafiek` en `stappenvrij`.

## Controle

De afgeronde getallen in de leerstof zijn nagerekend met een script. Sinds de tweede versie (2 dec 2026) zijn ook alle antwoorden van de oefeningenbank nagerekend (zie *Tweede versie*). Nog te doen: nalezen door andere leerkrachten. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
