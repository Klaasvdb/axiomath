# Ruimtemeetkunde: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 5-8, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Ruimtemeetkunde/](<../../../cursussen/Ruimtemeetkunde/README.md>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Vectoren in de ruimte | `hoofdstukken/01-vectoren.tex` | LPD 5-8 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 2. Rechten en vlakken | `hoofdstukken/02-rechten-vlakken.tex` | LPD 5-8 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 3. Onderlinge ligging | `hoofdstukken/03-ligging.tex` | LPD 5-8 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 4. Hoeken en afstanden | `hoofdstukken/04-scalair-product.tex` | LPD 5-8 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |

De verdeling van de leerstof over de afzonderlijke doelen 5 tot 8 is nog na te kijken met de leerplantekst.

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Ruimtemeetkunde-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Ruimtemeetkunde-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Ruimtemeetkunde-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Ruimtemeetkunde-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Ruimtemeetkunde-zelfstudie.pdf)

## Tweede versie (2 dec 2026)

Herwerkt na een eerste controle (ontwerpregels, figuren, oefeningen nagerekend); wat er veranderde, staat in de [README van de bron](<../../../cursussen/Ruimtemeetkunde/README.md>). Kort: de leerplannoten met `\doelen{5-8}` (de GO!-versie toont nu WD3_06.08.07-10), 21 secties en onderdelen beginnen met een vraag, de uitleg bij het scalair product verwees naar "methaan" (het probleem) in plaats van naar het eigen voorbeeld, de Koppel-noot van hoofdstuk 1 noemde Complexe getallen in plaats van Logica en bewijzen, twee nieuwe figuren (de snijlijn van twee vlakken, het loodvlak bij de afstand tot een rechte) en één verbeterde (de vectorvergelijking van een vlak), drie niveaus aangepast (`h1-o7`, `h1-o8`, `h2-o8`). Gebouwd (KOV en `--koepel GO`) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies: geen pagina meer met alleen één oefening, geen onderdeelkop meer met twee regels onderaan een pagina (ook in de leerkrachten- en zelfstudieversie), geen formule meer die breekt in een bewijs. Handboek 69 pagina's, leerkrachtenversie 75, zelfstudie 77 (zoals voorheen). 533 controles met SymPy: geen fout antwoord. Logs zonder fouten, `undefined`, `??` of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*. Feedback van leerkrachten niet opgehaald (geen sleutel).

## Maken

```
python Opmaak/maak-pdf.py "4/Meetkunde/Ruimtemeetkunde"
```

## Afbakening

- **Hoofdstuk 1:** coördinaten in de ruimte, afstand en midden, vectoren, norm, collineaire en coplanaire vectoren.
- **Hoofdstuk 2:** vector- en parametervergelijkingen van rechten en vlakken, cartesiaanse vergelijking van een vlak (ook de asafsnedenvergelijking), een rechte als snijlijn van twee vlakken.
- **Hoofdstuk 3:** onderlinge ligging van twee rechten (ook kruisend), van een rechte en een vlak, van twee en drie vlakken (stelsels, zoals in Matrices).
- **Hoofdstuk 4:** scalair product met bewijs via de cosinusregel, hoeken, normaalvector, loodrechte stand, afstand van een punt tot een vlak (met bewijs, en een tweede bewijs als opdracht) en tot een rechte.
- Het vectorieel product staat er niet in.

## Figuren

De ruimtelijke figuren gebruiken de TikZ-stijl `ruimte` (schuine projectie: $x$ schuin naar voren, $y$ naar rechts, $z$ omhoog) en `\assendrie{lengte}` voor de assen, beide in `notatie.tex`.

## Eigen macro's

`\vc{a}{b}{c}` (kolomvector), `\vcr{a}{b}{c}` (vector op één regel), `\norm`, `\R`; zoals in Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`.

## Controle

Alle afstanden, hoeken, vergelijkingen, snijpunten en stelsels zijn nagerekend met Python (NumPy). Tweede versie: 533 controles met SymPy (alle antwoorden en uitwerkingen en de getallen in de voorbeelden en de theorie, met een eigen berekening per opgave; de coördinaten van de figuren nagekeken tegen de tekst), geen fout gevonden. Bewijzen en uitlegvragen zijn nagelezen, niet machinaal gecontroleerd. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.

## Na te kijken

- Nalezen door een leerkracht; open feedback op axiomath.be is bij de tweede versie niet opgehaald (geen sleutel).
- De verdeling van de leerstof over de afzonderlijke doelen 5 tot 8 (zie hierboven).
- Pagina's met veel wit zijn alleen nog het einde van een sectie (24, 30, 42, 44, 57) of van een hoofdstuk (37, 64), omdat elke sectie op een nieuwe pagina begint.
