# Gelijkvormigheid: handboek

Handboek voor pakket 7 (D/A B+S, dubbele finaliteit) van de 2de graad, leerplan II-WisS-da (versie oktober 2024), leerplandoel 8, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit: situatie en voorbeeld eerst, geen bewijzen, ICT in de werkwijzen, geen Koppel, wel een Praktijkopdracht. Alle opgaven zijn eigen werk. De omslag is van Wassily Kandinsky (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`).

**Bron:** de hoofdstukken, oefeningen en `notatie.tex` staan één keer voor alle pakketten (1-7) in [cursussen/Gelijkvormigheid/](<../../../cursussen/Gelijkvormigheid/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` en `pakketten:` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`: de eerste twee van de doorstroom, met eigen D/A-delen (hoofdstuk 3, Constructies, is alleen voor pakket 4 en 5). De keuzes voor D/A en wat nog na te kijken is, staan in de [README van de bron](<../../../cursussen/Gelijkvormigheid/README.md#dubbele-finaliteit-pakket-6-7>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Schaal | `hoofdstukken/01-schaal.tex` | LPD 8 | tweede versie, nog na te lezen |
| 2. Gelijkvormige driehoeken | `hoofdstukken/02-gelijkvormige-driehoeken.tex` | LPD 8 (een mogelijkheid uit de wenken: een school mag het overslaan) | tweede versie, nog na te lezen |

Wat pakket 1 ook heeft: rekenen met een schaal, de maatstok, en het effect van een factor $k$ op oppervlakte ($k^2$) en volume ($k^3$) (H1). Anders dan in pakket 1: geen homothetie, geen kenmerken HH, ZZZ en ZHZ, geen notatie $\sim$, geen bewijzen en geen stelling van Thales; van een volume terug naar een lengte alleen door te proberen in een rekenblad. Hoofdstuk 2 heeft een eigen, korte tekst: zijden berekenen in driehoeken met dezelfde vorm, een driehoek in een driehoek, en hoogtes en afstanden. Extra: een tabel met gebruikelijke schalen, een verhoudingstabel en een rekenblad, een foto in een kader, en kiezen tussen $k$, $k^2$ en $k^3$ (blijft de dikte gelijk?). Eigen problemen: een wielkeg die je op schaal 1 : 4 hebt geprint en op ware grootte wilt printen (H1) en de stijlen onder een hellend dak (H2).

**Eigen opdrachten van dit pakket:** een gevel, een asje op schaal 2 : 1, de kabellengte uit een elektroplan, een logo en zijn resolutie, een keerwand van beton, een bestelwagen in de windtunnel, een yoghurtvat opschalen (H1; ook de opdracht `h1-o9` van de doorstroom staat alleen hier); een steunbeugel, een kast onder de trap, een conus, een koplamp, een graantrechter (H2). De andere contexten delen pakket 6 en 7.

**Praktijkopdracht:** een fietsenstalling met een maquette op schaal 1 : 20: de werkelijke maten, verf voor de zijwanden, het beton van de vloer, de lengte van de stijlen, en een verslag met een variant op schaal 1 : 25 (laatste opdracht van hoofdstuk 2). Alleen vraag d gebruikt hoofdstuk 2: sla ze over als je dat hoofdstuk niet geeft.

**Afdrukken op ware grootte:** in de plattegronden, kaarten en werktekeningen meten de leerlingen. Druk af zonder "aanpassen aan pagina".

## Maken

Vanuit de hoofdmap van de repo:

```
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Gelijkvormigheid"                  alles: handboek, oplossingen, leerkracht, zelfstudie
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Gelijkvormigheid" --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
python -P Opmaak/maak-pdf.py "2de graad/7/Meetkunde/Gelijkvormigheid" --koepel GO      de leerkrachtenversie met de doelen van GO!
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](<../../../../../Opmaak/README.md>). LaTeX leest `gen/`, dus draai dit script ook vóór een gewone `latexmk`. `gen/`, `figuren-cache/` en de PDF's staan niet in git.

## Oefeningen

De oefeningen (65 in het handboek van dit pakket, met de Start, de Test jezelf en de praktijkopdracht) staan in `oefeningen/*.yaml` van de bron, per hoofdstuk. Een oefening die maar in sommige pakketten staat, heeft een veld `pakketten:`. Pas een opgave, antwoord of uitwerking aan in de YAML; het `id` blijft altijd hetzelfde.

## Controle

Nagerekend met een Python-script (15 december 2026, zie de README van de bron). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
