# Goniometrische functies: handboek

Cursus voor pakket 8 (D/A B+S'', leerplan III-WisS''-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De voorkant komt uit `Ontwerp/voorkanten/`, met hetzelfde motief als in pakket 1-4: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Goniometrische functies/](<../../../cursussen/Goniometrische functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`; de goniometrische formules (`02-formules.tex`) vallen buiten het leerplan D/A. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Goniometrische functies/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. De eenheidscirkel | `hoofdstukken/01-eenheidscirkel.tex` | LPD 11 | eerste versie, nog na te lezen |
| 2. Goniometrische functies | `hoofdstukken/03-grafieken.tex` | LPD 11-12 | eerste versie, nog na te lezen |
| 3. Werken met sinusmodellen | `hoofdstukken/04-vergelijkingen.tex` | LPD 12 | eerste versie, nog na te lezen |

De sinus staat centraal; de cosinus komt mee als uitbreiding (de grafiek, en een model met een cosinus dat je ook met een sinus kunt schrijven). Vergelijkingen los je grafisch met ICT op, in een context. Sectie 3.4 is een Extra ($\sin(ax + b) = c$ zonder grafiek): niet in het KOV-leerplan, wel in dat van GO!.

**Eigen opdrachten van dit pakket:** de relatieve centrifugaalkracht in een labocentrifuge, een orbitale schudplaat (hoofdstuk 1); de lichaamstemperatuur over een dag, de beweging van een schudplaat als sinus (hoofdstuk 2); de temperatuur in een kweekkast voor een enzym, een verhoogde lichaamstemperatuur (hoofdstuk 3). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** een kweekkamer programmeren (laatste opdracht van hoofdstuk 3): een sinusmodel uit het programma, vergelijken met metingen, de ventilatie, een nieuwe plantensoort die 14 uur boven 21 °C nodig heeft, en een advies voor wie het labo beheert.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "8/Analyse/Goniometrische functies"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "8/Analyse/Goniometrische functies" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "8/Analyse/Goniometrische functies" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (101 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
