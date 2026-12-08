# Kansrekenen: handboek

Cursus voor pakket 6 (D/A B+S, leerplan III-WisS-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De voorkant komt uit `Ontwerp/voorkanten/`, met hetzelfde motief als in pakket 1-4: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Kansrekenen/](<../../../cursussen/Kansrekenen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: hoofdstuk 1 is de cursus *Kans* van pakket 1-4 met eigen D/A-delen, hoofdstuk 2 (`02-boomdiagrammen.tex`) is alleen voor D/A. De voorwaardelijke kans, toevalsvariabelen en de binomiale verdeling vallen buiten het leerplan D/A. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Kansrekenen/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Kans | `hoofdstukken/01-kans.tex` | LPD 19 | eerste versie, nog na te lezen |
| 2. Boomdiagrammen | `hoofdstukken/02-boomdiagrammen.tex` | LPD 19 | eerste versie, nog na te lezen |

Kansen komen uit even waarschijnlijke uitkomsten (Laplace, met een rooster of een tabel), uit relatieve frequenties (met de wet van de grote aantallen en een simulatie op een rekenblad of in GeoGebra) en uit een boomdiagram (productregel, somregel voor paden, rekenen met aantallen, *minstens één*, in serie en parallel). De rekenregels staan in woorden, zonder bewijs; geen combinaties, geen formele voorwaardelijke kans. Sectie 2.3 is een Extra voor GO!: tellen zonder herhaling ($n \cdot (n-1) \cdots$ en $n!$) en kansen uit een kruistabel (doel A van WD3_06.03, voor de STEM-richtingen van pakket 6). Niet in het KOV-leerplan: de noot voor de leerkracht zegt dat. Ook de opdrachten `hb-o26` en `hb-o27` en de testvragen `hb-t6` en `hb-t7` horen erbij.

**Eigen opdrachten van dit pakket:** zekeringen in een doos, een alarmcode, foutcodes in een logbestand (hoofdstuk 1); een productielijn met drie machines, beton storten op een werf, de uitval van een server (hoofdstuk 2). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** hoe betrouwbaar is de webshop? (laatste opdracht van hoofdstuk 2): verbinding, router en server in serie, het aantal storingsdagen per jaar, een reserveserver of een reserveverbinding (parallel), wat elke keuze oplevert, en een simulatie van een jaar op een rekenblad.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "6/Data en onzekerheid/Kansrekenen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "6/Data en onzekerheid/Kansrekenen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "6/Data en onzekerheid/Kansrekenen" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (77 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
