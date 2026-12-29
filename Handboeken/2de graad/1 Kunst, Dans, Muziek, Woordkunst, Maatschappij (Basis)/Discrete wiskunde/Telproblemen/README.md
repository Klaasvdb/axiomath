# Telproblemen: handboek

Handboek voor pakket 1 (Basis) van de 2de graad, leerplan II-Wis-d, versie oktober 2024: LPD 25, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk. De omslag is van Pieter Bruegel de Oude, *De volkstelling te Bethlehem* (publiek domein), met als motief een boomdiagram $2 \cdot 2 \cdot 2 = 8$. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten in [cursussen/Telproblemen/](<../../../cursussen/Telproblemen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. Zonder wegendiagram en tabel (die noemt het leerplan Basis niet), zonder de faculteit, zonder drie verzamelingen en zonder drie opdrachten van niveau 3. De volledige tabel met verschillen, wat het leerplan besliste en wat open blijft, staat in de [README van de bron](<../../../cursussen/Telproblemen/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Boomdiagrammen en de productregel | `hoofdstukken/01-productregel.tex` | LPD 25 | tweede versie |
| 2. Venndiagrammen en de somregel | `hoofdstukken/02-somregel.tex` | LPD 25 | tweede versie |

## Na te kijken

Tweede versie sinds 2 december 2026: nagekeken op de ontwerpregels, de figuren en de antwoorden; wat veranderde, staat onder *Tweede versie* in de [README van de bron](<../../../cursussen/Telproblemen/README.md>). Nog na te lezen door een leerkracht: de tekst en de oefeningen, de nieuwe (kortere) titel van hoofdstuk 2, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald.

## PDF's

De PDF's staan niet in git, en nog niet bij een release.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/1/Discrete wiskunde/Telproblemen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/1/Discrete wiskunde/Telproblemen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`.

## Oefeningen

De oefeningen staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een hoofdstuk bevat alleen `\oef{id}`, en `maak-pdf.py` vult daar de LaTeX in. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Het `id` blijft altijd hetzelfde.

## Controle

Alle aantallen zijn nagerekend met een Python-script, met brute force waar dat kan (opnieuw op 2 december 2026, 275 controles). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
