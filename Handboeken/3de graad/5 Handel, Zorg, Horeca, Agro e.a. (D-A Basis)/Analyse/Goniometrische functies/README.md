# Goniometrische functies: handboek

Cursus voor pakket 5 (D/A Basis, leerplan III-Wis-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De voorkant komt uit `Ontwerp/voorkanten/`, met hetzelfde motief als in pakket 1-4: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Keuze in pakket 5.** Goniometrie is in het leerplan van D/A Basis een keuzedoel (K1-K2): de school beslist of ze dit handboek gebruikt. De noten voor de leerkracht zeggen dat ook. Pakket 5 krijgt de Extra over $\sin(ax + b) = c$ zonder grafiek (sectie 3.4 in pakket 6-8) niet.

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Goniometrische functies/](<../../../cursussen/Goniometrische functies/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`; de goniometrische formules (`02-formules.tex`) vallen buiten het leerplan D/A. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Goniometrische functies/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. De eenheidscirkel | `hoofdstukken/01-eenheidscirkel.tex` | K1 | eerste versie, nog na te lezen |
| 2. Goniometrische functies | `hoofdstukken/03-grafieken.tex` | K1-K2 | eerste versie, nog na te lezen |
| 3. Werken met sinusmodellen | `hoofdstukken/04-vergelijkingen.tex` | K2 | eerste versie, nog na te lezen |

De sinus staat centraal; de cosinus komt mee als uitbreiding (de grafiek, en een model met een cosinus dat je ook met een sinus kunt schrijven). Vergelijkingen los je grafisch met ICT op, in een context.

**Eigen opdrachten van dit pakket:** een draaiend restaurant, het wiel van een rolstoel (hoofdstuk 1); de longinhoud bij het ademen, de temperatuur in een badplaats over het jaar (hoofdstuk 2); een wandeling naar een zandbank bij laagwater, de ramen van een serre (hoofdstuk 3). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** een dag aan zee plannen (laatste opdracht van hoofdstuk 3): uit een getijtabel een sinusmodel voor de waterhoogte, en met ICT wanneer de strandbar stoelen kan zetten, wanneer de wandeling naar de zandbank kan en wanneer zwemmen het veiligst is, tot een dagplanning voor de groep.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "5/Analyse/Goniometrische functies"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "5/Analyse/Goniometrische functies" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "5/Analyse/Goniometrische functies" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (99 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
