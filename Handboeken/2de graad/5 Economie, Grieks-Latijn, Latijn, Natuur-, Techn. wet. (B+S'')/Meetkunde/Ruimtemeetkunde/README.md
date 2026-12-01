# Ruimtemeetkunde: handboek

Handboek voor pakket 5 (B+S'') van de 2de graad, leerplan II-WisS''-d (KOV, versie oktober 2024), met het servicedocument voor 5 uur wiskunde: LPD 12, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk. De omslag is van Pieter Saenredam (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten in [cursussen/Ruimtemeetkunde/](<../../../cursussen/Ruimtemeetkunde/>) (de 2de graad; de cursus Ruimtemeetkunde van de 3de graad is een andere). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. Zoals pakket 4, met de hoek tussen twee rechten (servicedocument voor 5 uur), de paragraaf Doorsneden (extra bij LPD 12 in dit leerplan: kubus en balk, met de piramide als uitbreiding) en bewijzen (B1): de manieren om een vlak te bepalen, het kenmerk van kruisende rechten (uit het ongerijmde, eigen subsectie), en de kenmerken van een rechte evenwijdig met een vlak en van evenwijdige vlakken. Drie opdrachten vragen een bewijs. De volledige tabel met verschillen, de toetsing aan het leerplan en wat open blijft, staan in de [README van de bron](<../../../cursussen/Ruimtemeetkunde/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Onderlinge ligging van twee rechten | `hoofdstukken/01-twee-rechten.tex` | LPD 12 | tweede versie |
| 2. Onderlinge ligging van vlakken | `hoofdstukken/02-vlakken.tex` | LPD 12 | tweede versie |

De verdeling van de leerplandoelen over de hoofdstukken is getoetst aan het leerplan (24 november 2026): beide hoofdstukken horen bij LPD 12.

## Na te kijken

Tweede versie sinds 1 december 2026: nagekeken op de ontwerpregels, de figuren en de antwoorden; wat veranderde en wat na te kijken blijft, staat onder *Tweede versie* en *Na te kijken* in de [README van de bron](<../../../cursussen/Ruimtemeetkunde/README.md>). Nog na te lezen door een leerkracht: de tekst en de oefeningen, en het gebruik in de klas. De feedback van leerkrachten op axiomath.be is daarbij niet opgehaald.

## PDF's

De PDF's staan niet in git, en nog niet bij een release.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/5/Meetkunde/Ruimtemeetkunde"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/5/Meetkunde/Ruimtemeetkunde" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`.

## Oefeningen

De oefeningen staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een hoofdstuk bevat alleen `\oef{id}`, en `maak-pdf.py` vult daar de LaTeX in. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Het `id` blijft altijd hetzelfde.

## Controle

De liggingen, snijpunten, doorsneden, loodrechte standen en hoeken zijn nagerekend met coördinaten in Python (SymPy), opnieuw op 1 december 2026 (348 controles). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
