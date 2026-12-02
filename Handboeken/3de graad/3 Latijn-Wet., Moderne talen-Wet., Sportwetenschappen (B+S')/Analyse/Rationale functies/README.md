# Rationale functies: handboek (pakket 3)

Cursus voor pakket 3 (B+S'), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Rationale functies/](<../../../cursussen/Rationale functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

**Leerplan:** Wiskunde B+S', III-WisS'-d (versie oktober 2024), rubriek Analyse, deelrubriek Veelterm-, rationale en irrationale functies: LPD 18 (het verband tussen de grafiek en de kenmerken van veeltermfuncties, (elementaire) rationale en (elementaire) irrationale functies) en het keuzedoel K1 (eenvoudige veeltermvergelijkingen algebraïsch oplossen), met LPD 6 (vergelijkingen en ongelijkheden grafisch oplossen met ICT) en de bewijzen als bewijsvoering bij LPD 4 (in B+S' een minimumdoel). Het leerplan geeft geen lestijden per rubriek (het hele leerplan is gericht op 8 graaduren). Extrema berekenen met afgeleiden is LPD 22 (cursus Afgeleiden); hier worden ze met ICT afgelezen.

**Afgestemd op B+S'** (24 nov 2026). De versie kwam van pakket 4 (PR #10). Rationale vergelijkingen en ongelijkheden algebraïsch oplossen staat niet in het leerplan: hoofdstuk 3 valt weg (`handboek.tex`). Wat B+S' vraagt en pakket 4 niet had, is toegevoegd met `\alleenvoor{2,3}` en `pakketten: [2, 3]`: extrema en bereik met ICT, de kenmerken van homografische functies, de wortelfuncties (de wenk bij LPD 18 noemt homografische functies en $n$-de machtswortelfuncties) en grafisch oplossen met ICT. Alleen in pakket 3: opdracht h2-o31 over de lenzenformule $b(v) = \frac{5v}{v - 5}$ (asymptoten, dalen, grafisch oplossen), als wetenschappelijke toepassing voor B+S'. Pakket 4 is ongewijzigd.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Veeltermfuncties | `hoofdstukken/01-veeltermfuncties.tex` | LPD 18, K1 | tweede versie, na te lezen |
| 2. Rationale functies en wortelfuncties | `hoofdstukken/02-rationale-functies.tex` | LPD 18, LPD 6 | tweede versie, na te lezen |

### Verschil met pakket 4

| Hoofdstuk | Valt weg in pakket 3 | Herschreven of toegevoegd in pakket 3 |
|---|---|---|
| 1 | niets | Onderdeel 1.3.4 "Toppen en bereik aflezen met ICT" (LPD 18: extrema, stijgen en dalen, bereik) met voorbeeld 13, werkwijze en korte oefening h1-k-toppen; testvraag h1-t7; in "Terug naar het probleem" de top van de heuvel en het diepste punt van de tunnel met ICT; opdracht h1-o7 (doos) met een deelvraag over het grootste volume met ICT; de leerplanverwijzing |
| 2 | niets | Titel "Rationale functies en wortelfuncties". Kenmerken van een homografische functie (bereik, stijgen en dalen, met bewijs) en korte oefening h2-k-homo; sectie 2.4 Wortelfuncties ($\sqrt[n]{x}$ als inverse van $x^n$, kenmerken met bewijs, verschoven wortelfuncties, voorbeeld 14, werkwijze, h2-k-wortel); sectie 2.5 Grafisch oplossen met ICT (LPD 6) met de drone uit hoofdstuk 3 als voorbeeld 15, werkwijze en h2-k-ict; opdrachten h2-o28 (slinger), h2-o29 (tuinslangen), h2-o30 (gemiddelde kost), h2-o32 en h2-o33 (wortelfuncties), h2-o31 (lenzen); testvragen h2-t7 en h2-t8; de leerplanverwijzing |
| 3 | het hele hoofdstuk (rationale vergelijkingen en ongelijkheden, algebraïsch): niet in LPD 18 of K1 | De drone-context en het grafisch oplossen komen in sectie 2.5 |

Aantallen in pakket 3 (start, kort, opdrachten, koppel, test), voor en na: hoofdstuk 1: 2, 14, 27, 2, 6 werd 2, 15, 27, 2, 7; hoofdstuk 2: 2, 13, 26, 3, 6 werd 2, 16, 32, 3, 8; hoofdstuk 3: 2, 10, 25, 2, 6 viel weg. Het handboek telde na het afstemmen 48 pagina's (was 55).

### Wat blijft, anders dan het leerplan strikt vraagt

- **Bewijzen** (euclidische deling, reststelling, factorstelling, aantal nulwaarden, asymptoten, homografische en wortelfuncties): bewijsvoering bij LPD 4 (in B+S' een minimumdoel).
- **Euclidische deling en schuine asymptoten**, ook bij een noemer van graad 2: het leerplan spreekt van "(elementaire) rationale functies", met homografische functies als voorbeeld in de wenk.
- **Secties 1.1 en 1.2** (delen, Horner, rest- en factorstelling, gehele nulwaarden) dienen K1, een keuzedoel (zo staat de cursus ook in `koepels.yaml`: "Rationale functies (K1)").

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 2, 3 en 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De tekentabel vanuit een ruwe schets (1 dec 2026) is behouden. Wat veranderde, staat in de [README van de bron](<../../../cursussen/Rationale functies/README.md>); voor dit pakket vooral:

- **Leerplannoten** met `\doelen{18 en K1}` (hoofdstuk 1) en `\doelen{18 en 6}` (hoofdstuk 2): K1 en LPD 6 stonden met de hand in de tekst; de GO!-versie koppelt nu ook het doel van grafisch oplossen met ICT.
- **Geen formele limieten:** "later precies met limieten" (hoofdstuk 1 en 2) geldt alleen voor pakket 4; hier staat nu dat die woorden informeel gebruikt worden.
- *De factorstelling* en *De zeven stappen* beginnen met een vraag; de kop *Toppen en bereik aflezen met ICT* staat niet meer alleen onderaan een pagina.
- **Nagerekend:** alle 411 antwoorden van de oefeningenbank (delingen, ontbindingen, tekentabellen en ketens automatisch met SymPy), geen fout antwoord; twee dubbele opgaven vervangen (`h1-o3` d en e). Krommen buiten hun rooster ingekort, getallen op de assen op een witte achtergrond.
- **Logs** zonder fouten of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*. Het handboek telt 48 pagina's, zoals voor de tweede versie.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas). De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.

- **Hoe ver "(elementaire) rationale functies" gaat.** De perforaties, de schuine asymptoot, het geval "teller van een veel hogere graad" en de zeven stappen voor een willekeurige rationale functie bleven. Volstaan homografische functies, dan kunnen 2.2 (schuine asymptoot, teller van veel hogere graad) en de bijhorende opdrachten weg.
- **Kiest de school K1 niet**, dan vallen in principe secties 1.1 en 1.2 weg, maar hoofdstuk 2 gebruikt het delen (Horner, euclidische deling) voor de asymptoten. Te bekijken of er dan een korte versie nodig is.
- **Hoofdstuk 3 weggelaten.** Rationale vergelijkingen algebraïsch oplossen is geen doel van III-WisS'-d; de Toepassingen (contexten) lossen leerlingen nu grafisch op. Een school die ze toch wil, kan `\hoofdstuk{3}{03-vergelijkingen}` terugzetten; de leerplanverwijzing daar is dan nog die van vroeger ("LPD 18 en K1"). `koepels.yaml` hoeft niet te veranderen.
- **Wortelfuncties** zijn nieuw en kort (twee onderdelen, één voorbeeld). De cursus Algemene functies behandelt het domein en de tekentabel van wortels al; nagaan of het geheel niet overlapt.
- **ICT:** de tekst noemt de TI-84 (`maximum`, `minimum`, `intersect` in het menu CALC).
- In de leerkrachtenversie staat het herhaalschema van hoofdstuk 1 alleen op een pagina, en in het handboek staan de laatste vier testvragen van hoofdstuk 2 met het schema op een eigen pagina; zie de README van de bron.

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p3-Rationale-functies-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p3-Rationale-functies-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p3-Rationale-functies-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p3-Rationale-functies-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p3-Rationale-functies-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "3/Analyse/Rationale functies"
```

## Controle

Gebouwd zonder ongedefinieerde verwijzingen of `??`; pakket 4 geeft dezelfde `gen/`-bestanden als voor de aanpassing (pakket 1 heeft deze cursus niet). De nieuwe antwoorden zijn nagerekend met SymPy. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
