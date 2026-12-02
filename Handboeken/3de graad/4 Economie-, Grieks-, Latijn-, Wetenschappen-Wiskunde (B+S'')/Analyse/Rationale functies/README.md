# Rationale functies: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 24-25, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Rationale functies/](<../../../cursussen/Rationale functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Veeltermfuncties | `hoofdstukken/01-veeltermfuncties.tex` | LPD 24-25 (voorbereiding) | tweede versie, na te lezen |
| 2. Rationale functies | `hoofdstukken/02-rationale-functies.tex` | LPD 24-25 | tweede versie, na te lezen |
| 3. Vergelijkingen en ongelijkheden | `hoofdstukken/03-vergelijkingen.tex` | LPD 24-25 | tweede versie, na te lezen |

Of de veeltermfuncties van hogere graad bij deze doelen horen of elders in het leerplan staan, is nog na te kijken met de leerplantekst.

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 2, 3 en 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De tekentabel vanuit een ruwe schets (1 dec 2026) is behouden. Wat veranderde, staat in de [README van de bron](<../../../cursussen/Rationale functies/README.md>); voor dit pakket vooral:

- *De factorstelling*, *De zeven stappen* en *Toepassingen* beginnen met een vraag; in *Valse oplossingen* staat de werkwijze na het voorbeeld en vóór de korte oefeningen.
- **Nagerekend:** alle 411 antwoorden van de oefeningenbank (delingen, ontbindingen, tekentabellen en ketens automatisch met SymPy), geen fout antwoord; drie dubbele opgaven vervangen (`h1-o3` d en e, `h3-o3` a).
- **Figuren:** krommen buiten hun rooster ingekort (o.a. bij het gedrag aan de uiteinden, de schuine asymptoot, de teller van hogere graad, de zeven stappen), getallen op de assen op een witte achtergrond, en de tekentabel vanuit een schets liep 15 pt te breed.
- **Bladspiegel:** de koppen *Schuine asymptoot* en *Twee breuken vergelijken* stonden onderaan een pagina zonder hun kader of voorbeeld, en de opgave van `h2-o11` los van haar deelvragen. Logs zonder fouten of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*. Het handboek telt 55 pagina's, zoals voorheen.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas). De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **Afbakening:** of de veeltermfuncties van hogere graad bij LPD 24-25 horen (zie hierboven).
- In de leerkrachtenversie staat *Fout? Herhaal* van hoofdstuk 1 en 3 alleen op een pagina; de test van hoofdstuk 3 staat in het handboek op een eigen pagina.

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rationale-functies-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rationale-functies-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rationale-functies-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rationale-functies-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Rationale-functies-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "4/Analyse/Rationale functies"
```

## Afbakening

- **Hoofdstuk 1:** euclidische deling, schema van Horner, reststelling (met bewijs) en factorstelling, ontbinden, multipliciteit, de grafiek van een veeltermfunctie schetsen.
- **Hoofdstuk 2:** domein, nulwaarden en perforaties, verticale, horizontale en schuine asymptoten (informeel, met de deling), de grafiek schetsen in zeven stappen, homografische functies als getransformeerde $\frac1x$.
- **Hoofdstuk 3:** rationale vergelijkingen met bestaansvoorwaarden, ongelijkheden met één breuk en een tekentabel, toepassingen (gemiddelde kost, lenzen, weerstanden, concentratie, snelheid).
- Limieten en afgeleiden (toppen berekenen) horen bij Limieten en afgeleiden.

## Eigen macro's

Zoals in Algemene functies: `\R`, `\dom`, `\ber`, `\inv`, `\tekentabel`, `\vol`, `\open`, `\kromme`, `\rooster`.

## Controle

Alle delingen, ontbindingen, asymptoten, tekentabellen, vergelijkingen en ongelijkheden zijn nagerekend met SymPy. Bewijzen en uitlegvragen zijn nagelezen, niet machinaal gecontroleerd. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
