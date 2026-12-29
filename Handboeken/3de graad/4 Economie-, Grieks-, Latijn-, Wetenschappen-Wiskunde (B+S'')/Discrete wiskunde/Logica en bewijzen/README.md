# Logica en bewijzen: handboek

Cursus voor pakket 4 (B+S''), leerplandoel 4 (bewijstechnieken), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Logica en bewijzen/](<../../../cursussen/Logica en bewijzen/>), met een eigen [README](<../../../cursussen/Logica en bewijzen/README.md>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Uitspraken | `hoofdstukken/01-uitspraken.tex` | LPD 4 (taal: connectieven, kwantoren) | tweede versie, na te lezen |
| 2. Bewijstechnieken | `hoofdstukken/02-bewijstechnieken.tex` | LPD 4 (rechtstreeks, contrapositie, ongerijmde, tegenvoorbeeld) | tweede versie, na te lezen |
| 3. Volledige inductie | `hoofdstukken/03-inductie.tex` | LPD 4 (volledige inductie) | tweede versie, na te lezen |

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, gebouwd (ook de leerkrachtenversie voor GO!), elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Alle antwoorden nagerekend (waarheidstabellen door opsomming, somformules, deelbaarheden en ongelijkheden met SymPy, voor kleine $n$ en symbolisch), geen fout gevonden; de bewijzen met de hand nagelezen. Wat veranderde, staat in de [README van de bron](<../../../cursussen/Logica en bewijzen/README.md>): vooral het probleem niet meer tussendoor (1.1 en 3.1, waar de toren van Hanoi nu na het principe komt), secties die met een vraag beginnen, de werkwijze na het voorbeeld in 2.1.2, `\doelen` in hoofdstuk 3, twee figuren en *Fout? Herhaal* van hoofdstuk 1 niet meer alleen op een pagina. Het handboek telt 50 pagina's (was 51).

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht, met de feedback op axiomath.be erbij (niet opgehaald).
- **W/V of W/O:** deze cursus schrijft W en V, Logica in de 2de graad W en O; nog te beslissen (`TODO.md`).
- **Halflege pagina's** door secties die op een nieuwe pagina beginnen: zie de README van de bron.

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Logica-en-bewijzen-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Logica-en-bewijzen-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Logica-en-bewijzen-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Logica-en-bewijzen-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Logica-en-bewijzen-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "4/Discrete wiskunde/Logica en bewijzen"
```

## Afbakening

- **Hoofdstuk 1:** uitspraken en connectieven, De Morgan, implicatie met omgekeerde en contrapositie (met een eulerdiagram), equivalentie, kwantoren en hun ontkenning. Waarheidstabellen zijn een hulpmiddel, geen doel.
- **Hoofdstuk 2:** eerst bewijzen lezen met zelfuitleg (vier vaste vragen), dan zelf bewijzen: rechtstreeks, via de contrapositie, uit het ongerijmde ($\sqrt2$ irrationaal, oneindig veel priemgetallen) en ontkrachten met een tegenvoorbeeld. Alles over gehele getallen en deelbaarheid, zodat de algebra eenvoudig blijft.
- **Hoofdstuk 3:** het principe met dominostenen, somformules, deelbaarheid, ongelijkheden (ook Bernoulli). Een foute inductie (de paarden) als opdracht. Koppels naar Rijen, Complexe getallen en Telproblemen.

## Eigen macro's

`\N`, `\Z`, `\Q`, `\R`, de connectieven `\en`, `\of`, `\niet`, `\dan`, `\asa`, `\deelt`; de TikZ-stijl `verz` (eulerdiagram); zoals in Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`.

## Controle

De somformules, deelbaarheden en ongelijkheden zijn nagerekend met SymPy (voor kleine $n$ en symbolisch, met de inductiestap) en door alle gevallen tot een grens te controleren; de waarheidstabellen door opsomming (opnieuw op 2 dec 2026, zie de bron). De hoeken van de dominostenen zijn zo berekend dat elke steen op de volgende rust. Bewijzen en uitlegvragen zijn nagelezen, niet machinaal gecontroleerd. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
