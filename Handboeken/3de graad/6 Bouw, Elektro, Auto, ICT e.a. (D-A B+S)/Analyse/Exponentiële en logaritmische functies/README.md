# Exponentiële en logaritmische functies: handboek

Cursus voor pakket 6 (D/A B+S, leerplan III-WisS-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Van Gogh (publiek domein), dezelfde als in pakket 1-4. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Exponentiële en logaritmische functies/](<../../../cursussen/Exponentiële en logaritmische functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Exponentiële en logaritmische functies/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Exponentiële functies | `hoofdstukken/01-exponentiele-functies.tex` | LPD 7-9 | eerste versie, nog na te lezen |
| 2. Logaritmen | `hoofdstukken/02-logaritmen.tex` | LPD 7 en 9 | eerste versie, nog na te lezen |
| 3. Logaritmische schalen | `hoofdstukken/04-logaritmische-schaal.tex` | LPD 7 en 10 | eerste versie, nog na te lezen |

**Eigen opdrachten van dit pakket:** het ontladen van een condensator, de wet van Moore (hoofdstuk 1); de zelfontlading van een loodaccu, de lichtstroom en levensduur van een led (L70) (hoofdstuk 2); de demping van een kabel in dB, de carbonatatie van beton, geluid en afstand (hoofdstuk 3). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** geluid in een werkplaats (laatste opdracht van hoofdstuk 3): drie machines samen in dB, de toegelaten blootstellingstijd als exponentieel model, een stiller zaagblad, oorkappen, en een advies voor de preventieadviseur.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "6/Analyse/Exponentiële en logaritmische functies"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "6/Analyse/Exponentiële en logaritmische functies" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "6/Analyse/Exponentiële en logaritmische functies" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (100 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
