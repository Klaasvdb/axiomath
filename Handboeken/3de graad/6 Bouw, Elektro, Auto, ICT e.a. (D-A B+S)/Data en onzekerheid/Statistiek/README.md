# Statistiek: handboek

Cursus voor pakket 6 (D/A B+S, leerplan III-WisS-da), volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven, contexten en data zijn eigen werk. De voorkant komt uit `Ontwerp/voorkanten/`, met hetzelfde motief als in pakket 1-4: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-8) in [cursussen/Statistiek/](<../../../cursussen/Statistiek/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. Hoofdstuk 1 en 2 komen uit de bron van pakket 1-4, met eigen D/A-delen; hoofdstuk 3 (`03-spreidingsdiagrammen.tex`) is alleen voor pakket 6 en 8. Hypothesetoetsen en betrouwbaarheidsintervallen vallen buiten het leerplan D/A. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Statistiek/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Steekproeven en samenhang | `hoofdstukken/01-steekproeven.tex` | LPD 20 en 21 | tweede versie (23 dec 2026), nog na te lezen |
| 2. De normale verdeling | `hoofdstukken/02-normale-verdeling.tex` | LPD 22 en 23 | tweede versie (23 dec 2026), nog na te lezen |
| 3. Extra: spreidingsdiagrammen | `hoofdstukken/03-spreidingsdiagrammen.tex` | Extra (KOV); leerstof voor GO! (STEM-richtingen, WD3_06.03) | tweede versie (23 dec 2026), nog na te lezen |

Hoofdstuk 1: populatie en steekproef, aselect kiezen met een rekenblad, vertekende steekproeven (selectiebias, vrijwilligers, non-respons, vraagstelling), samenhang en causaliteit (verborgen variabele, omgekeerde causaliteit, toeval, experiment met een controlegroep) en reclame kritisch lezen. Hoofdstuk 2: gemiddelde en standaardafwijking met ICT, van histogram naar kromme (kans is oppervlakte), de Gausskromme met top en buigpunten, de vuistregels 68-95-99,7, kansen met een rekenblad, GeoGebra of de TI-84 en of het normale model past. Geen voorschrift, geen bewijzen, geen `invNorm`: een gemiddelde zoeken gebeurt met proberen of de vuistregels. De $z$-score is een Extra aan het einde van 2.3. Hoofdstuk 3 (Extra): het spreidingsdiagram, de correlatiecoëfficiënt, de trendlijn met ICT, interpoleren en extrapoleren (Extra), en lineair, omgekeerd evenredig of kwadratisch verband. Het KOV-leerplan vraagt het niet: kies het als er tijd is, of als de praktijkvakken het nodig hebben. Voor GO! hoort het bij de leerstof van de STEM-richtingen (eigen doelen bij WD3_06.03): de noot voor de leerkracht zegt dat.

**Eigen opdrachten van dit pakket:** de levensduur van ledlampen, de responstijd van een webserver, veiligheidscoördinatoren op werven (hoofdstuk 1); weerstanden met een tolerantie, de garantie op ledlampen, het verbruik van een bestelwagen (hoofdstuk 2); de watercementfactor en de druksterkte van beton, verbruik en snelheid, vermogen en stroom $P = R \cdot I^2$ (hoofdstuk 3). De rest van de contexten komt uit de richtingen van alle D/A-pakketten.

**Praktijkopdracht:** is het beton sterk genoeg? (laatste opdracht van hoofdstuk 2, niet van hoofdstuk 3, omdat dat hoofdstuk een Extra is): een aannemer laat 15 kubussen van een vloer in beton C25/30 drukken, berekent het gemiddelde en de standaardafwijking met ICT, schat met het normale model het aandeel onder 30 N/mm², beoordeelt een tweede levering en zoekt welk gemiddelde de centrale moet halen bij een kleinere spreiding. Met een kort verslag voor de werfleider.

## Maken

Vanuit de hoofdmap van de repo:

```
py -3.13 -P Opmaak/maak-pdf.py "6/Data en onzekerheid/Statistiek"                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py "6/Data en onzekerheid/Statistiek" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
py -3.13 -P Opmaak/maak-pdf.py "6/Data en onzekerheid/Statistiek" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (105 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht; 50 pagina's) staan in `oefeningen/*.yaml` in de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.
