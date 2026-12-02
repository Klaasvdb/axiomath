# Onderzoekscompetentie: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Onderzoekscompetentie, voor pakket 2-4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk; de meetgegevens zijn voorbeeldgegevens, behalve de afstanden en omlooptijden van planeten en manen (afgeronde, algemeen bekende waarden). Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht. Pakket 1 heeft deze cursus niet.

| Hoofdstuk | Bestand | Pakket 2 (B+S) | Pakket 3 (B+S') | Pakket 4 (B+S'') |
|---|---|---|---|---|
| Van vraag tot onderzoek | `hoofdstukken/01-onderzoeksvraag.tex` | LPD 35, verklaringen in plaats van de bewijzen in 1.2.2 | LPD 41 | LPD 55, met binomiaalcoëfficiënten |
| Modelleren met data | `hoofdstukken/02-modelleren.tex` | LPD 35, rechte en $r$ met ICT | LPD 41, rechte en $r$ met ICT | LPD 55, formules en bewijzen |
| Rapporteren | `hoofdstukken/03-rapporteren.tex` | LPD 35, verklaringen in plaats van de bewijzen in 3.2.3 | LPD 41 | LPD 55 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Onderzoekscompetentie/README.md>) en [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Onderzoekscompetentie/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Onderzoekscompetentie/README.md>), met de afbakening per hoofdstuk.

Eigen macro's in `notatie.tex`: die van Algemene functies (`\R`, `\kromme`, `\rooster`, ...), `\xbar`, `\ybar`, `\norm`, `\e`, en `stappenbreed` en `stappenvrij` voor stappen met andere kolombreedtes. Geen prenten. Wat uit de feedback van leerkrachten verwerkt is (#44-#47, 25 nov 2026), staat in `verwerkt.yaml`.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de drie pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 2 en 4 bekeken, van pakket 3 de pagina's die verschillen van pakket 2 (de bewijzen in 1.2.2 en 3.2.3, opdracht `h2-o22`), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De verwerkte feedback (#44-#47: de verschillentabel als heuristiek, het schema van onderuit) is gebleven. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoot.** De tweede noot van H2 in pakket 2 en 3 (bij *De kleinste-kwadratenrechte met ICT*) noemde het leerplan met de hand (`Leerplan \pakketnaam: ... LPD 41 vraagt niet meer`); nu begint ze met `\doelen{...}` (GO!: WD3_01.01.01), zonder tekstverlies. Geen noot van deze cursus staat nog met de hand (`Ontwerp/doelen/zet-om.py`).
- **Vraag vooraan.** 22 secties en onderdelen beginnen nu met een vraag (o.a. *Deelvragen*, sectie 1.2, *Een vermoeden opstellen*, dat met een kader begon, *Een vermoeden weerleggen*, *Meten*, *Residuen*, de drie onderdelen van 2.3, sectie 2.4 en drie van zijn onderdelen, *Besluit en reflectie*, *Bronnen*, *Symbolen*, *Een goede figuur*, *Tabellen*, *Presenteren*).
- **Het probleem niet verklappen.** Voorbeeld 4 van H3 (een tekst uit een verslag verbeteren) rekende met de slinger van het probleem ($L = 1$ m, $T = 2{,}01$ s) en besloot al $g \approx 9{,}8$ m/s$^2$, het antwoord van groep B. Nu met een eigen slinger ($L = 0{,}50$ m, $T = 1{,}42$ s; $g = 9{,}8031$ bij $T = 1{,}419$).
- **Opdracht `h2-o19`** (pakket 2-4, id ongewijzigd) was dezelfde berekening als *Terug naar het probleem* van H2, met vijf in plaats van zes planeten. Nu de vier grote manen van Jupiter: dezelfde exponent $1{,}5$, een andere constante (Newton: $T^2 = \frac{4\pi^2}{GM}a^3$), en een extrapolatie naar Amalthea die klopt ($0{,}498$ dag).
- **Getallen.** `h2-o20` c: $1001 \cdot 1{,}080^{10}$ is $2161$, niet $2159$ (nu $\approx 2160$; het model zonder afronden geeft $2159$). `h2-o16` b: $r = 0{,}99997$, niet $0{,}9999$. De rest klopt (zie Nagerekend).
- **Bladspiegel.** In H3 staat *Terug naar het probleem* nu vóór de twee korte oefeningen van 3.2.3 (de pagina ervoor bleef half leeg, de pagina erna ook), met een smallere rekenkolom; de tabel van `h3-tabel` staat rechts van de opgave, en 3.3 is iets compacter, zodat korte oefening 13 niet meer alleen op een pagina staat. In H2 staat *Fout? Herhaal* niet meer alleen op een pagina: de opdrachten met de manen en de woonwijk staan per pakket in een andere volgorde (`\alleenvoor`), en de Koppel hoeft niet meer met 20 regels ruimte te beginnen. Een regel die brak in voorbeeld 5 van H1 (de lucifers). Handboek pakket 2 en 3: 50 pagina's (was 52 en 53), pakket 4: 54 (was 57). Logs zonder `!`, ongedefinieerde verwijzingen of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.
- **Nagerekend** (scripts in de scratchpad, niet in de repo): alle regressies, correlaties, residuen, logaritmen, terugrekeningen en voorspellingen van H2 met NumPy (de voorbeelden, de korte oefeningen, de opdrachten, de test en de Koppel, per pakket), ook de correlaties van de vier spreidingsdiagrammen van `h2-o8` en de punten in de figuren (residuplots, kroos, slinger, Kepler, zonnebloem, logaritmische as). Voor H1 en H3 64 controles met eigen code (tellingen door opsomming: torens, acht dames, stukken van een cirkel met de snijpunten van de getekende koorden, routes, delers; priemgetallen; foutenrekening en afronding). Fouten: zie Getallen.

## Na te kijken

- **Nalezen door een leerkracht**, en de open feedback op axiomath.be (niet opgehaald bij deze versie): bekijk die eerst met de skill `feedback-verwerken`.
- **De manen van Jupiter** (`h2-o19`): afstanden en omlooptijden uit het geheugen (Io $421{,}7$ duizend km en $1{,}769$ dagen, Europa $671{,}0$ en $3{,}551$, Ganymedes $1070{,}4$ en $7{,}155$, Callisto $1882{,}7$ en $16{,}689$, Amalthea $181{,}4$ en $0{,}498$); ze voldoen onderling aan $T^2/a^3$ = constant op $0{,}03$ % na.
- **Halve pagina's die blijven:** in pakket 4 staat *Fout? Herhaal* van H1 alleen op een pagina (de Koppel heeft daar twee oefeningen meer), en de eerste pagina van een hoofdstuk of van 3.2 blijft soms half leeg omdat een kader niet onderaan begint.
- De punten onder "Na te kijken" in de README's van de pakketten blijven open.
