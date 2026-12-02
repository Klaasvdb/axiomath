# Rijen: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Rijen, voor pakket 1, 2, 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1 (LPD 16) | Pakket 2 (LPD 28) en 3 (LPD 34) | Pakket 4 (LPD 44-46) |
|---|---|---|---|---|
| Rijen: begrippen | `hoofdstukken/01-rijen-begrippen.tex` | hoofdstuk 1, zonder het omzetten van expliciet naar recursief | idem | hoofdstuk 1 |
| Rekenkundige en meetkundige rijen | `hoofdstukken/02-rekenkundige-en-meetkundige-rijen.tex` | hoofdstuk 2, zonder midden en zonder meetkundige rij uit twee termen | hoofdstuk 2, zonder midden | hoofdstuk 2 |
| Somformules | `hoofdstukken/03-somformules.tex` | hoofdstuk 3, zonder somteken | hoofdstuk 3, zonder *De som als rij* | hoofdstuk 3 |
| Limiet van een rij | `hoofdstukken/04-limiet-van-een-rij.tex` | niet | niet | hoofdstuk 4 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket: [pakket 1](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Discrete wiskunde/Rijen/README.md>), [pakket 2](<../../2 Economie-Moderne talen (B+S)/Discrete wiskunde/Rijen/README.md>), [pakket 3](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Discrete wiskunde/Rijen/README.md>) en [pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Discrete wiskunde/Rijen/README.md>).

Eigen macro's in `notatie.tex`: `\minigrafiek` (kleine grafiek van een rij), `\naast`, `\figuren`, de omgeving `metgrafiek` en `stappenvrij`.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 3 en 4 bekeken; van pakket 2 de pagina's die niet woord voor woord gelijk zijn aan die van pakket 3 (vanaf de Opdrachten van hoofdstuk 1 en vanaf hoofdstuk 3), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Het probleem niet tussendoor (hoofdstuk 1).** De Verken telde dezelfde trappen als het probleem en vond al de formule voor trap $n$ (de rechthoek uit twee trappen), zodat het probleem half opgelost was vóór *Terug naar het probleem*. De Verken legt nu rechthoeken met tegels (figuur $n$ is $n$ op $n + 1$; `h1-verken`, id ongewijzigd), met dezelfde vragen: de volgende figuur uit de vorige (recursief) en figuur 100 rechtstreeks (expliciet). De teksten die naar de Verken verwijzen (1.1, 1.3, de noot bij *Expliciet of recursief?*) en *Terug naar het probleem* zijn aangepast; daar komt de rechthoek uit twee trappen nu zelf. `h1-o6` d was dezelfde rij $2, 6, 12, 20$ en is nu $3, 8, 15, 24$.
- **Eén keer *Terug naar het probleem* (hoofdstuk 4).** Er stonden twee voorbeelden *Terug naar het probleem* (het zwembad) vlak na elkaar in dezelfde sectie. Voorbeeld `vb:h4-dyn` heeft nu een eigen context (een bibliotheek die naar 7500 boeken gaat, van onder), en één *Terug naar het probleem* beantwoordt de drie vragen van het probleem. Opdracht `h1-o14` gebruikte hetzelfde zwembad met dezelfde getallen (400 g, 20 %, 50 g), zodat pakket 4 het evenwicht al in hoofdstuk 1 uitrekende: nu een bos (4000 bomen, 10 % gekapt, 300 geplant, evenwicht 3000).
- **Secties beginnen met een vraag:** 1.1, 1.2, 1.3, 1.4, 2.1, 2.3, 3.1, 3.2, 3.3 (somteken), 3.4 (sparen), 4.1, 4.3 en 4.5 (nummers van pakket 4).
- **Leerplannoten:** hoofdstuk 4 begint met `\doelen{45 en 46}` (LPD 46 stond er met de hand), hoofdstuk 3 in pakket 3 met `\doelen{34 en 4}` (LPD 4, bewijsvoering, stond met de hand), en in hoofdstuk 3 staat overal `\doelen{…}` zonder de naam van het leerplan erbij. De GO!-versie koppelt nu ook LPD 46 en LPD 4.
- **Notatie:** in `h2-o52` stond $u_n = pn + q$, met $q$ als constante in een hoofdstuk waar $q$ het quotiënt is; nu $u_n = an + b$. Een onzichtbaar teken (BOM) vóór `\mychapter` in hoofdstuk 4 is weg.
- **Formuletabel met raster:** de formules voor enkelvoudige en samengestelde intrest (hoofdstuk 2) staan in een tabel met raster, gecentreerd.
- **Volledige inductie:** `h4-o14` b vroeg een bewijs *met volledige inductie*, terwijl Logica en bewijzen in de planning na Rijen komt (`steunt_op` in `Studiewijzers/lestijden.yaml`). De vraag laat nu de stap zelf tonen en noemt de redenering daarna volledige inductie.
- **Opdrachten door elkaar:** opgaven met dezelfde vraag stonden naast elkaar en zijn van plaats gewisseld (ids ongewijzigd): `h2-o22`/`h2-o23` (pakket 4), `h3-o12`/`h3-o13` (pakket 4), `h3-o1`/`h3-o2` (fouten zoeken, pakket 1), `h3-rrsom`/`h3-mrsom` (pakket 1) en `h1-expl`/`h1-recterm` (alle pakketten).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 102 afgeronde getallen uit de hoofdstukken en de oefeningenbank met een eigen script (intrest, groei, logaritmen, de waarden in de figuren), en 245 groepen exacte antwoorden met SymPy (termen van recursieve en expliciete rijen door ze uit te rekenen, sommen door op te tellen, vergelijkingen, voorschriften, limieten, reeksen, matrices, complexe getallen, kansen). Geen fout antwoord gevonden; de bewijzen zijn met de hand nagelezen.
- **Figuren:** in de grafiek $q = -\tfrac12$ (hoofdstuk 2) bedekten de punten bij $n = 4$ en $n = 6$ de getallen op de as (de even volgnummers staan nu boven de as); in de figuur bij de definitie van de limiet stonden $L + \varepsilon$ en $L - \varepsilon$ naast de rand van de band; de figuur bij de vierkanten (`h2-koppel-5`) staat nu rechts van de opgave.
- **Bladspiegel:** *Terug naar het probleem* van hoofdstuk 3 is compacter en past nu onder de leerstof (een halflege pagina minder in elk pakket); korte oefening `h3-k7` stond in pakket 4 alleen op een pagina; *Expliciet of recursief?* stond in pakket 1-3 alleen op een pagina; de kop *De rij vinden uit twee termen* (meetkundig) stond onderaan een pagina zonder haar kader. Handboeken: pakket 1 43 pagina's (was 44), pakket 2 47 (was 48), pakket 3 48 (was 49), pakket 4 72 (was 74).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Nieuwe contexten:** de tegelrechthoeken in de Verken van hoofdstuk 1, het bos (`h1-o14`) en de bibliotheek (voorbeeld in 4.5): na te lezen of ze werken in de les.
- **Lestijden:** zie de README's van de pakketten.
- De punten "Na te kijken" in de README's van de pakketten blijven open.
