# Driehoeksmeting: handboek

Handboek voor pakket 7 (D/A B+S, dubbele finaliteit) van de 2de graad, leerplan II-WisS-da (versie oktober 2024), leerplandoelen 9 en 10, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **de maten zijn verzonnen** (met een gewone grootte voor de sector); normen en standaardmaten staan in de bron bij *Bronnen bij de praktijk*. De omslag is van Paul Cézanne (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Driehoeksmeting/](<../../../cursussen/Driehoeksmeting/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Driehoeksmeting/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. De stelling van Pythagoras | `hoofdstukken/01-pythagoras.tex` | LPD 9 | tweede versie, nog na te lezen |
| 2. Sinus, cosinus en tangens | `hoofdstukken/02-goniometrische-getallen.tex` | LPD 10 | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: de vierkanten op een rooster, de stelling in woorden, een zijde berekenen, diagonalen en hoogtes, de afstand tussen twee punten (H1); de drie verhoudingen, een zijde en een hoek berekenen, de grondformule, hoogtehoek, dieptehoek en helling (H2). Anders dan in pakket 1: geen bewijzen (wel een korte uitleg), geen wortels vereenvoudigen, geen graden, minuten en seconden. Alleen als Extra: de omgekeerde stelling met de 3-4-5-regel en de diagonaal van een balk. Nieuw: afstanden, zijden en hoeken in een rekenblad, met `RADIALEN` en `GRADEN`. Eigen problemen: de kepers van een zadeldak (H1) en de afstand tussen twee rijen zonnepanelen op een plat dak (H2).

**Eigen opdrachten van dit pakket:** twee tandwielen, een multiplexplaat, tegels in diagonaalverband, een bouwput haaks uitzetten, boorgaten in een plaat, water in een buis, een vakwerk, een lessenaarsdak, een trapboom, een kast recht zetten (H1); verstek zagen, een dakhelling, de giek van een kraan, de stijghoek van een schroefdraad, de kop van een zeskantbout, een conus draaien, een bocht in een kabelgoot, een sinusliniaal, het talud van een bouwput, een antenne op een dak (H2). De oefeningen zonder context delen pakket 6 en 7.

**Praktijkopdracht:** het frame van een schuine transportband naar een silo: de lengte en de hoek van de band, de poten met hun verstek, een schoor, de kabel, en een rekenblad om de hoek voor graan en nat zand te kiezen (op een eigen pagina achteraan hoofdstuk 2).

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Driehoeksmeting"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Driehoeksmeting" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Driehoeksmeting" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (75 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met Python-scripts (15 december 2026, zie de README van de bron). Niet getest: de formules in een echt rekenblad, de toetsen op een echte rekenmachine, de afdruk op de schoolkopieerder en het gebruik in de klas.
