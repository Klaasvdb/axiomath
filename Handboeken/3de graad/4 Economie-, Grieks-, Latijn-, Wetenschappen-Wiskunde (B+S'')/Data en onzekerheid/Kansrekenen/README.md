# Kansrekenen: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 48 en 49, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk; de simulatie in hoofdstuk 1 is een eigen computerrun. De voorkant (Caravaggio) komt uit `Ontwerp/voorkanten/`.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Kansrekenen/](<../../../cursussen/Kansrekenen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Kans | `hoofdstukken/01-kans.tex` | LPD 48 (Laplace, relatieve frequentie) | tweede versie, nog na te lezen |
| 2. Voorwaardelijke kans | `hoofdstukken/02-voorwaardelijke-kans.tex` | LPD 48 (kruistabellen, boomdiagrammen, Bayes) | tweede versie, nog na te lezen |
| 3. Toevalsvariabelen | `hoofdstukken/03-toevalsvariabelen.tex` | wenken bij LPD 49 | tweede versie, nog na te lezen |
| 4. De binomiale verdeling | `hoofdstukken/04-binomiale-verdeling.tex` | LPD 49 | tweede versie, nog na te lezen |

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Kansrekenen-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Kansrekenen-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Kansrekenen-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Kansrekenen-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Kansrekenen-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "4/Data en onzekerheid/Kansrekenen"
```

## Afbakening

- **Hoofdstuk 1:** uitkomstenverzameling, gebeurtenissen, wet van Laplace (met rooster en telformules), relatieve frequentie en wet van de grote aantallen (met een simulatie), rekenregels met bewijs voor het Laplace-geval.
- **Hoofdstuk 2:** voorwaardelijke kans in kruistabellen, productregel en boomdiagrammen, onafhankelijkheid (en het verschil met onverenigbaar), totale kans en Bayes. Bayes wordt eerst met een tabel van 10\,000 personen uitgelegd, dan met de formule.
- **Hoofdstuk 3:** toevalsvariabele, kansverdeling, verwachtingswaarde, variantie en standaardafwijking (rekenformule met bewijs), cumulatieve verdelingsfunctie. Continue variabelen alleen vermeld; ze komen in Statistiek.
- **Hoofdstuk 4:** binomiale verdeling met bewijs van de formule, rekentoestel (`binompdf`, `binomcdf`), $\E(X) = np$ en $\sigma = \sqrt{np(1-p)}$ (met bewijs via $k\binom{n}{k} = n\binom{n-1}{k-1}$), grafisch verband met de normale verdeling, en beoordelen of een uitkomst verrassend is (voorbereiding op hypothesetoetsen in Statistiek).
- **Rekentoestel:** de leerkrachtenversie noemt de TI-84.

## Eigen macro's

`\compl{A}` (complement), `\gegeven` (de streep in $P(A \gegeven B)$), `\E`, `\Var`, `\R`, `\N`, `\Comb`, `\km`, `\staaf`; de TikZ-stijlen `tak`, `blad`, `kanslabel` (boomdiagram) en `verz` (venndiagram); zoals in Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`.

## Na te kijken

- **Tweede versie (2 dec 2026)**: wat er veranderde en wat nog na te kijken is, staat in de README van de [bron](<../../../cursussen/Kansrekenen/README.md>): o.a. *Terug naar het probleem* aan het begin van sectie 2.4, enkele voorbeelden met meer dan één vraag, en de laatste testvragen van H2 met *Fout? Herhaal* op een eigen pagina. De feedback van leerkrachten op axiomath.be is niet opgehaald.
- **Koppel:** `h1-koppel-2` en `h2-koppel-1` gebruiken Telproblemen, `h3-koppel-2` een recursieve redenering zoals bij Rijen (6de jaar): kijk na of die leerstof al gezien is.

## Controle

Tweede versie (2 dec 2026): alle antwoorden opnieuw nagerekend, exact met breuken en waar het kan door alle uitkomsten op te sommen of te simuleren, de binomiale kansen en alle staafhoogtes met een eigen berekening (zie de README van de bron). Het handboek telt 69 pagina's (was 71). Bewijzen en uitlegvragen zijn nagelezen, niet nagerekend. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
