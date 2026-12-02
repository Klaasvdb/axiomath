# Exponentiële en logaritmische functies: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 12-17, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Exponentiële en logaritmische functies/](<../../../cursussen/Exponentiële en logaritmische functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Exponentiële functies | `hoofdstukken/01-exponentiele-functies.tex` | LPD 12-17 | tweede versie, na te lezen |
| 2. Logaritmen | `hoofdstukken/02-logaritmen.tex` | LPD 12-17 | tweede versie, na te lezen |
| 3. Logaritmische functies | `hoofdstukken/03-logaritmische-functies.tex` | LPD 12-17 | tweede versie, na te lezen |

De verdeling van de leerstof over de afzonderlijke doelen 12 tot 17 is nog na te kijken met de leerplantekst.

## Tweede versie

Sinds 2 december 2026: elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Wat veranderde, in de bron en dus in alle pakketten waar het staat:

- **Leerplannoten:** in pakket 1-3 staan alle nummers van H1 en H2 in `\doelen{…}` (`6-10`, `7 en 10`, `7 en 11`), met de omschrijving per doel erachter, zodat ook de GO!-versie alle doelen koppelt; H3 in pakket 1 begint met `\doelen{K1}` (keuzedoel, zonder GO!-doel) in plaats van *Leerplan …* met de hand.
- **Secties beginnen met een vraag:** 2.2 (Rekenregels) en 2.3 (Exponentiële vergelijkingen), en in pakket 4 ook 3.2 (Logaritmische vergelijkingen) en 3.3 (Ongelijkheden).
- **Nieuwe figuren:** de afkoelende soep bij *Uitrekken en verschuiven* (H1, pakket 1-3); de grafiek van de cafeïne bij het voorbeeld met de halveringstijd (H1); de grafieken van $2^{x + 1}$ en $3^x$ bij het voorbeeld $2^{x + 1} = 3^x$ (H2, grafisch vóór algebraïsch; in pakket 1 is dat nu een voorbeeld *grafisch oplossen met ICT*, waar eerst alleen een zin stond). In pakket 4 de grafiek van $2^x$ met de rechten $y = 5$ en $y = -4$ bij *het lukt niet altijd* (H1).
- **Bladspiegel:** de Koppel begint niet meer verplicht op een nieuwe pagina (H1 in pakket 4, H3 in alle pakketten), zodat de test en *Fout? Herhaal* samen staan (pakket 4 had twee pagina's met alleen het schema); in pakket 1 staat geen korte oefening meer alleen op een pagina (H2). Pakket 4: 64 pagina's (was 66).
- **Nagerekend:** 1611 gelijkheden en benaderingen in de opgaven, antwoorden, uitwerkingen en de leerstof automatisch met SymPy (uit de LaTeX gelezen); 148 vergelijkingen ingevuld en op volledigheid gecontroleerd (alle nulpunten met een fijne numerieke scan, ook de valse oplossingen bij logaritmen); 741 antwoorden tegen hun uitwerking; 121 deelvragen met een eigen berekening (domeinen, grafieken, tabellen, contexten). Geen fout antwoord. Verbeterd: de controle bij testvraag `h2-t6` (er stond twee keer $38{,}6$: nu $2^{5{,}269} \approx 38{,}56$ en $5^{2{,}269} \approx 38{,}54$), en in `h2-o25` en `h2-o28` een gelijkheidsteken waar met afgeronde waarden gerekend werd.
- Logs zonder fouten, ongedefinieerde verwijzingen of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas). De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald (geen sleutel): bekijk die eerst met de skill `feedback-verwerken`.
- **De verdeling over de doelen 12 tot 17** (zie hierboven) en of *Toenemend en afnemend* (pakket 1-3) ook in pakket 4 hoort.
- **Witruimte die blijft:** aan het einde van een sectie, want de volgende begint op een nieuwe pagina (bv. na 1.3, 2.1 en 3.1).

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Exponentiele-en-logaritmische-functies-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Exponentiele-en-logaritmische-functies-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Exponentiele-en-logaritmische-functies-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Exponentiele-en-logaritmische-functies-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Exponentiele-en-logaritmische-functies-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "4/Analyse/Exponentiële en logaritmische functies"
```

## Afbakening

- **Hoofdstuk 1:** machten met rationale exponenten en rekenregels, de exponentiële functie (grafiek, asymptoot, transformaties), vergelijkingen met hetzelfde grondtal, groei en verval met groeifactor, groeipercentage en halveringstijd, het getal $\e$ en continue groei.
- **Hoofdstuk 2:** definitie van de logaritme, $\log$ en $\ln$, rekenregels met bewijs, verandering van grondtal, exponentiële vergelijkingen, logaritmische schalen (pH, decibel, magnitude van sterren: het thema van de voorkant).
- **Hoofdstuk 3:** de logaritmische functie als inverse, domein en asymptoot, logaritmische vergelijkingen met bestaansvoorwaarden, ongelijkheden (teken omkeren bij grondtal kleiner dan 1), lineariseren met $\log N$.
- **Notatie:** $\log_a x$, zoals op de rekentoestellen. De Vlaamse ${}^a\!\log x$ staat alleen in een leerkrachtennota.
- Afgeleiden van $\e^x$ en $\ln x$ horen bij Limieten en afgeleiden.

## Eigen macro's

Zoals in Algemene functies: `\R`, `\dom`, `\ber`, `\inv{f}`, `\tekentabel`, `\vol`, `\open`, `\kromme`, `\rooster`; daarnaast `\e`.

## Controle

Alle getallen (groeimodellen, logaritmen, vergelijkingen, ongelijkheden) zijn nagerekend met Python, en op 2 december 2026 opnieuw (zie *Tweede versie*). De figuren zijn uit de voorschriften getekend. Bewijzen en uitlegvragen zijn nagelezen, niet machinaal gecontroleerd. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
