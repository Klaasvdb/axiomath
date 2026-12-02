# Algemene functies: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 9-11, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Algemene functies/](<../../../cursussen/Algemene functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Functies en hun eigenschappen | `hoofdstukken/01-eigenschappen.tex` | LPD 9-11 | tweede versie |
| 2. Transformaties van grafieken | `hoofdstukken/02-transformaties.tex` | LPD 9-11 | tweede versie |
| 3. Samenstellen en inverse functies | `hoofdstukken/03-samenstellen-inverse.tex` | LPD 9-11 | tweede versie |

De verdeling van de leerstof over de afzonderlijke doelen 9, 10 en 11 is nog na te kijken met de leerplantekst.

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels, alle vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. *Grafisch vóór algebraïsch* (1 dec 2026) is behouden. Wat veranderde, in de bron en dus in alle pakketten waar het staat:

- **Leerplannoten:** de noot voor de leerkracht van H1, H2 en H3 begint met `\doelen{…}` in plaats van *Leerplan … LPD …* met de hand (pakket 1, H3: `\doelen{K1}`, het keuzedoel, zonder GO!-doel).
- **H1:** sectie 1.5 (even en oneven) begint met een vraag; *vóór* $t = 0$ (stond *voor*); *zodat je ze kunt aantonen* alleen nog in pakket 3 en 4 (met de definitie); het antwoord van de Nu jij bij het verloop noemde *absoluut* vóór dat begrip en vergat het minimum op de rand; de werkwijze en het voorbeeld bij het bereik berekenen korter, zodat in pakket 4 geen pagina met één oefening overblijft (59 pagina's, was 60); in opdracht *een functie ontwerpen* verwees d naar een opdracht die pakket 2 niet heeft; tekenreeks $-2, 0, 2$ met een gewoon minteken.
- **H2:** sectie 2.1 begint met een vraag; de tabel met de basisfuncties heeft een raster; twee deelvragen van de drill *transformatie herkennen* waren hetzelfde als een voorbeeld of een korte oefening (nu $\frac1x - 4$ en $\sqrt{x - 5} + 1$).
- **H3:** de korte oefening *heeft de functie een inverse?* stond onderaan een pagina zonder haar figuren; het antwoord van *injectief bewijzen* c verwees naar *de vorige opdracht*.
- **Figuren:** krommen die boven of onder het rooster uitliepen (voorbeeld $f(2x)$ en voorbeeld *voorschrift* in H2, de opgave met $\frac14x^4 - 2x^2$, een verschoven $x^3$, de uitwerking van *absolute waarde buiten en binnen*), en de getallen op de tijdas die op de kromme stonden (Verken H1, Probleem H2).
- **Nagerekend:** 257 controles met SymPy (domeinen, bereiken, nulwaarden, tekentabellen, extrema, inverses, samenstellingen, kwadraat afsplitsen, de getallen in voorbeelden en contexten) en 10 numerieke (de ICT-opgaven): geen rekenfout in de antwoorden. Logs zonder fouten, ongedefinieerde verwijzingen of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas). De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald (geen sleutel).
- **Bijna lege pagina** voor sectie 1.3: alleen de werkwijze en een korte oefening bij een functie met een noemer (elke sectie begint op een nieuwe pagina).

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Algemene-functies-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Algemene-functies-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Algemene-functies-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Algemene-functies-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Algemene-functies-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "4/Analyse/Algemene functies"
```

## Afbakening

- **Hoofdstuk 1:** functie, domein en bereik (berekenen en aflezen), nulwaarden en tekentabel (ook met een noemer), stijgen, dalen en extrema (aflezen, met een verlooptabel), even en oneven functies. Extrema worden afgelezen, niet berekend: afgeleiden komen in Limieten en afgeleiden.
- **Hoofdstuk 2:** vijf basisfuncties ($x^2$, $x^3$, $\sqrt{x}$, $|x|$, $\frac1x$), verschuiven, uitrekken, spiegelen, en combineren in de vorm $a \cdot f\bigl(b(x - c)\bigr) + d$; een voorschrift uit een grafiek halen.
- **Hoofdstuk 3:** samenstelling met domein, ontbinden (voorbereiding op de kettingregel), injectief, inverse functie met domein en bereik, spiegelen om $y = x$, domein beperken.
- Veeltermfuncties van hogere graad en rationale functies horen bij de cursus Rationale functies.

## Eigen macro's

`\R`, `\dom`, `\ber`, `\inv{f}`, `\tekentabel{kolommen}{x-rij}{f-rij}`, `\vol` en `\open` (vol en open bolletje), `\kromme`, `\rooster`, `\roosterleeg`; zoals in Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`.

## Controle

Domeinen, tekentabellen, extrema, inverses en samenstellingen zijn nagerekend met SymPy; de getallen in de contexten (doos, worp, Fahrenheit) ook. Bewijzen en uitlegvragen zijn nagelezen, niet machinaal gecontroleerd. Op 2 december 2026 alle antwoorden opnieuw nagerekend (257 controles met SymPy, 10 numerieke). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
