# Statistiek: handboek

Handboek voor pakket 1 (Basis) van de 2de graad, leerplan II-Wis-d, versie oktober 2024, LPD 27-29, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk, alle gegevens zijn verzonnen. De omslag is van Pierre-Auguste Renoir (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten in [cursussen/Statistiek/](../../../cursussen/Statistiek/). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](../../../../../Opmaak/pakketten.py)). Deze map kiest de hoofdstukken in `handboek.tex`. Het statistiekdeel is in alle vijf leerplannen hetzelfde, op de nummers na. Pakket 1 heeft geen stam-en-bladdiagram: het leerplan Basis noemt het niet, en heeft geen extra voor andere voorstellingswijzen. De cumulatieve frequentie blijft als hulpmiddel voor de mediaan. De standaardafwijking berekenen leerlingen met een tabel bij weinig gegevens en met het rekentoestel bij meer, zoals de wenk bij LPD 28 vraagt. Uitschieters herkennen ze op het zicht; opdracht h1-o22 gaat over gegevens met dezelfde boxplot. Spreidingsdiagrammen staan niet in het leerplan Basis. De volledige tabel met verschillen, de afspraken (kwartielen, standaardafwijking), wat het leerplan besliste en wat nog open is, staan in de [README van de bron](../../../cursussen/Statistiek/README.md).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Gegevens voorstellen | `hoofdstukken/01-gegevens-voorstellen.tex` | LPD 27, mediaan en kwartielen uit LPD 28 | tweede versie |
| 2. Centrum- en spreidingsmaten | `hoofdstukken/02-centrum-en-spreiding.tex` | LPD 28 | tweede versie |
| 3. Gegevens analyseren | `hoofdstukken/03-analyseren.tex` | LPD 29 | tweede versie |

## Na te kijken

Tweede versie sinds 1 december 2026: nagekeken op de ontwerpregels, de figuren en de antwoorden; wat veranderde, staat onder *Tweede versie* in de [README van de bron](<../../../cursussen/Statistiek/README.md>). Nog na te lezen door een leerkracht: de tekst en de oefeningen (ook de nieuwe voorbeelden met de hartslag en de basketbalspeelsters), en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald. Open keuzes (kwartielen, rekentoestel) staan in de README van de bron.

## PDF's

De PDF's staan niet in git, en nog niet bij een release.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/1/Data en onzekerheid/Statistiek"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/1/Data en onzekerheid/Statistiek" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`.

## Oefeningen

De oefeningen staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een hoofdstuk bevat alleen `\oef{id}`, en `maak-pdf.py` vult daar de LaTeX in. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Het `id` blijft altijd hetzelfde.

## Controle

De centrum- en spreidingsmaten, kwartielen, frequenties, hoeken en percentages zijn nagerekend met Python, opnieuw op 1 december 2026 (753 controles, ook de figuren). Uitleg- en redeneervragen zijn met de hand nagelezen. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
