# Telproblemen: handboek

Cursus voor pakket 4 (B+S''), leerplandoel 47, met het binomium van Newton en de driehoek van Pascal uit de leerplantabel, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk. De voorkant (de 122 onvolledige open kubussen, naar een idee van Sol LeWitt) komt uit `Ontwerp/voorkanten/`.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Telproblemen/](<../../../cursussen/Telproblemen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. Dezelfde bron geeft een lichtere versie voor pakket 2 en 3 (alleen voor GO!): zie de tabel "Verschillen per pakket" in de [README van de bron](<../../../cursussen/Telproblemen/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Tellen | `hoofdstukken/01-tellen.tex` | LPD 47 (met volgorde) | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 2. Combinaties | `hoofdstukken/02-combinaties.tex` | LPD 47 (zonder volgorde), driehoek van Pascal | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 3. Het binomium van Newton | `hoofdstukken/03-binomium.tex` | binomium, sommatieteken | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Telproblemen-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Telproblemen-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Telproblemen-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Telproblemen-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Telproblemen-zelfstudie.pdf)

## Tweede versie (2 dec 2026)

Herwerkt na een eerste controle (ontwerpregels, figuren, oefeningen nagerekend); wat er veranderde, staat in de [README van de bron](<../../../cursussen/Telproblemen/README.md>). Voor dit pakket: gebouwd (KOV en `--koepel GO`) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies; 50 pagina's (handboek), 56 (leerkrachtenversie); was 54 en 57. *Fout? Herhaal* staat in elk hoofdstuk op de pagina van de test. Logs zonder fouten, `undefined` of Overfull boven 2 pt. Feedback van leerkrachten niet opgehaald (geen sleutel).

## Maken

```
python Opmaak/maak-pdf.py "4/Discrete wiskunde/Telproblemen"
```

## Afbakening

- **Hoofdstuk 1:** som- en productregel, boom- en venndiagram (uit de 2de graad), het tegendeel tellen, herhalingsvariaties, variaties, permutaties en faculteiten. De somregel voor drie verzamelingen staat als opdracht.
- **Hoofdstuk 2:** combinaties, eigenschappen met combinatorisch bewijs, driehoek van Pascal, permutaties met herhaling (ook roosterwegen), combinaties met herhaling (sterretjes en streepjes), en een keuzeschema met de vier gevallen. De Opdrachten mengen bewust met hoofdstuk 1.
- **Hoofdstuk 3:** sommatieteken, binomium met combinatorisch bewijs (geen inductie), algemene term, som van een rij, benaderen.
- **Notatie:** de Vlaamse $V_n^p$, $\overline{V}{}_n^p$, $P_n$, $C_n^p$ en $\overline{C}{}_n^p$, met daarnaast $\binom{n}{p}$ zoals op het rekentoestel. Wijzigen kan in `notatie.tex`.

## Eigen macro's

`\Var`, `\HVar`, `\Perm`, `\Comb`, `\HComb`, `\N`; de TikZ-stijlen `tak`, `blad` (boomdiagram) en `verz` (venndiagram); zoals in Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`.

## Controle

Alle aantallen zijn nagerekend met Python (`math.comb`, `math.perm`), waar het kon ook door alle gevallen op te sommen (zoals de even getallen met vier verschillende cijfers en de getallen deelbaar door 2, 3 of 5); de binomiale uitwerkingen met SymPy. Bewijzen en uitlegvragen zijn niet nagerekend. Tweede versie: 445 antwoorden opnieuw nagerekend, waar het kan door op te sommen (itertools), en 910 gelijkheden in ketens met SymPy; geen fout gevonden. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.

## Na te kijken

- Nalezen door een leerkracht, ook de opgaven die voor de bladspiegel korter geformuleerd zijn (zie de README van de bron).
- Het einde van sectie 2.1, 2.2 en 3.2 laat een halve pagina leeg, omdat elke sectie op een nieuwe pagina begint.
