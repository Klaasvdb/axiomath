# Reële getallen: handboek

Handboek voor pakket 6 (D/A Basis, dubbele finaliteit) van de 2de graad, leerplan II-Wis-da (versie januari 2024), leerplandoelen 5-7, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Theo van Doesburg (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Reële getallen/](<../../../cursussen/Reële getallen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: dezelfde drie als in pakket 1, met eigen D/A-delen. De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Reële getallen/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Van rationale naar reële getallen | `hoofdstukken/01-reele-getallen.tex` | LPD 5, 6 | eerste versie, nog na te lezen |
| 2. Machten met gehele exponenten | `hoofdstukken/02-machten.tex` | LPD 7 | eerste versie, nog na te lezen |
| 3. Vierkantswortels | `hoofdstukken/03-vierkantswortels.tex` | LPD 7 | eerste versie, nog na te lezen |

Wat pakket 1 ook heeft: decimale vormen van breuken, $\sqrt2$ en de reële getallen, ordenen en de absolute waarde (H1); machten met gehele exponenten, de rekenregels, de wetenschappelijke notatie, grootteorde en afronden (H2); de vierkantswortel, schatten, $x^2 = a$ en de regels voor een product en een quotiënt (H3). Anders dan in pakket 1: geen bewijs (dat $\sqrt2$ geen breuk is, wordt aanschouwelijk), geen omzetting van een repeterend decimaal getal naar een breuk, geen rekenregels met letters in lange uitdrukkingen, niet vereenvoudigen, optellen of de noemer wortelvrij maken. Extra: breuken en afronden in de praktijk, een tolerantie en de afwijking als absolute waarde, voorvoegsels (giga tot nano), de E-notatie op de rekenmachine, afronden naar boven of naar beneden, formules met een wortel, en vergroten en verkleinen.

**Eigen opdrachten van dit pakket:** temperaturen in een grootkeuken, een actie *3 voor 2*, hoogtes op een rondreis, korting op korting (H1); foto's afdrukken, gist en schimmel in de bakkerij, prijzen die elk jaar stijgen (H2); de omheining van een perceel, de lichaamsoppervlakte, een tafelkleed op maat, een grotere taartvorm (H3). De andere contexten (recepten, verf, tegels, bussen, de kopieermachine) delen pakket 6 en 7.

**Praktijkopdracht:** een receptie voor 150 gasten (laatste opdracht van hoofdstuk 3): een recept omrekenen en naar boven afronden bij het inkopen, de registratie van de koelcel met de afwijking, de groei van bacteriën buiten de koeling tegen een norm ($1000 \cdot 2^n$ en $10^5$), de grootte van een vierkante plaattaart, en een nota voor de chef.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Reële getallen"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Reële getallen" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/6/Algebra/Reële getallen" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (111 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Elk nieuw getal is nagerekend met een Python-script (8 december 2026). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
