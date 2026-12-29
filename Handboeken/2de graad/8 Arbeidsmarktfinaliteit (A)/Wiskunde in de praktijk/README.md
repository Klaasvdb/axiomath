# Wiskunde in de praktijk: handboek

Het enige handboek van pakket 8 (arbeidsmarktfinaliteit, A) van de 2de graad, voor alle A-richtingen, leerplan II-Wis-a (versie januari 2024), LPD 1 tot 6 en het keuzedoel K1, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk en **alle gegevens zijn verzonnen** (met een gewone grootte voor de sector). De omslag is van Claude Monet, *Impressie, zonsopgang* (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan in [cursussen/Wiskunde in de praktijk/](<../../cursussen/Wiskunde in de praktijk/>). Deze map kiest de hoofdstukken in `handboek.tex`. De keuzes en wat een vakleerkracht nog moet nakijken, staan in de [README van de bron](<../../cursussen/Wiskunde in de praktijk/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Geld en procenten | `hoofdstukken/01-geld-en-procenten.tex` | LPD 1, 2, 3 | eerste versie, nog na te lezen |
| 2. Verhoudingen en maten | `hoofdstukken/02-verhoudingen-en-maten.tex` | LPD 1, 2, 3 | eerste versie, nog na te lezen |
| 3. Van 3D naar 2D | `hoofdstukken/03-van-3d-naar-2d.tex` | LPD 1, 2, 4, K1 | eerste versie, nog na te lezen |
| 4. Grafieken, tabellen en formules | `hoofdstukken/04-grafieken-tabellen-formules.tex` | LPD 1, 2, 5 | eerste versie, nog na te lezen |
| 5. Gemiddelde en mediaan | `hoofdstukken/05-gemiddelde-en-mediaan.tex` | LPD 1, 2, 6 | eerste versie, nog na te lezen |

**Praktijkopdracht:** een slaapkamer schilderen, met de leerstof van het hele boek (na de opdrachten van hoofdstuk 5). **Druk op ware grootte af:** in hoofdstuk 3 meten leerlingen op de plannen.

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/8/Wiskunde in de praktijk"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/8/Wiskunde in de praktijk" --hoofdstuk 3    snel: alleen hoofdstuk 3, in snel-h3.pdf
python -P Opmaak/maak-pdf.py "2de graad/8/Wiskunde in de praktijk" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../Opmaak/README.md>). Het documentskelet kent de graad *2de graad arbeidsmarktfinaliteit* en geeft ze dezelfde opbouw als de dubbele finaliteit. LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (139 in het handboek, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Gebouwd en elke pagina van het handboek bekeken, nagerekend met Python-scripts (15 december 2026, zie de README van de bron). Niet getest: de afdruk op de schoolkopieerder, de formules in een echt rekenblad en het gebruik in de klas.
