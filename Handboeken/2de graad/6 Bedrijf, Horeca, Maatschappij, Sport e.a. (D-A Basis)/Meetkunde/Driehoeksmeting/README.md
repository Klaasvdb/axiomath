# Driehoeksmeting: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoelen 9 en 10, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **de maten zijn verzonnen** (met een gewone grootte voor de sector); normen en standaardmaten staan in de bron bij *Bronnen bij de praktijk*. De omslag is van Paul Cézanne (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Driehoeksmeting/](<../../../cursussen/Driehoeksmeting/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Driehoeksmeting/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. De stelling van Pythagoras | `hoofdstukken/01-pythagoras.tex` | LPD 9 | tweede versie, nog na te lezen |
| 2. Sinus, cosinus en tangens | `hoofdstukken/02-goniometrische-getallen.tex` | LPD 10 | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: de vierkanten op een rooster, de stelling in woorden, een zijde berekenen, diagonalen en hoogtes, de afstand tussen twee punten (H1); de drie verhoudingen, een zijde en een hoek berekenen, de grondformule, hoogtehoek, dieptehoek en helling (H2). Anders dan in pakket 1: geen bewijzen (wel een korte uitleg), geen wortels vereenvoudigen, geen graden, minuten en seconden. Alleen als Extra: de omgekeerde stelling met de 3-4-5-regel en de diagonaal van een balk. Nieuw: afstanden, zijden en hoeken in een rekenblad, met `RADIALEN` en `GRADEN`. Eigen problemen: een voorraadkast die liggend in een kelder komt en daar recht moet (H1) en de schaduw van een luifel boven een terras, in juni en in september (H2).

**Eigen opdrachten van dit pakket:** een honkbalveld, biaisband, een buffetbak op een ronde tafel, een ziekenhuisbed in een gang, een beeldsensor, een grote boom met touwen, een training op een veld, het dichtste hotel, tentdoek, een lichtsnoer met een lamp (H1); een worst schuin snijden, een kabelbaan, op doel trappen, een rokpatroon, een klim op een fietsroute, een oprijplaat voor een rolstoel, een redder op zijn uitkijkpost, een taart verdelen, de beeldhoek van een lens, een vijver gezien door een drone (H2). De oefeningen zonder context delen pakket 6 en 7.

**Praktijkopdracht:** een podium waar iedereen op kan: de helling voor een rolstoel, de platen, een lichtmast met staalkabels en een ladder, en een rekenblad om de hoogte van het podium te kiezen (op een eigen pagina achteraan hoofdstuk 2).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Meetkunde/Driehoeksmeting"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Meetkunde/Driehoeksmeting" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Meetkunde/Driehoeksmeting" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (75 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met Python-scripts (15 december 2026, zie de README van de bron). Niet getest: de formules in een echt rekenblad, de toetsen op een echte rekenmachine, de afdruk op de schoolkopieerder en het gebruik in de klas.
