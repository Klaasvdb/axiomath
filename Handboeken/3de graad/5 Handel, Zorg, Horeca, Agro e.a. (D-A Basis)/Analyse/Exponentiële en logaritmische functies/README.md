# Exponentiële en logaritmische functies: handboek

Cursus voor pakket 5 (D/A Basis, leerplan III-Wis-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Van Gogh (publiek domein), dezelfde als in pakket 1-4. De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Exponentiële en logaritmische functies/](<../../../cursussen/Exponentiële en logaritmische functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Exponentiële en logaritmische functies/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Exponentiële functies | `hoofdstukken/01-exponentiele-functies.tex` | LPD 7-9 | eerste versie, nog na te lezen |
| 2. Logaritmen | `hoofdstukken/02-logaritmen.tex` | LPD 7 en 9 | eerste versie, nog na te lezen |

**Eigen opdrachten van dit pakket:** lactaat in het bloed na een inspanning, de menuprijs in een restaurant (hoofdstuk 1); sparen voor een foodtruck, het alcoholgehalte in het bloed (lineair, als tegenvoorbeeld) (hoofdstuk 2). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** een koelwagen voor een traiteur (laatste opdracht van hoofdstuk 2): lineair en exponentieel afschrijven, de halveringstijd van de waarde, een tweedehandsprijs, een lening en sparen vergelijken, en een advies.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "5/Analyse/Exponentiële en logaritmische functies"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "5/Analyse/Exponentiële en logaritmische functies" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "5/Analyse/Exponentiële en logaritmische functies" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (77 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
