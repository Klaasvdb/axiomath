# Kansrekenen: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Kansrekenen, voor pakket 1-4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1, 2, 3 | Pakket 4 |
|---|---|---|---|
| Kans | `hoofdstukken/01-kans.tex` | hoofdstuk 1, zonder combinaties, met een simulatie op een rekenblad (LPD 17, 29, 35); pakket 3 met het bewijs van de algemene somregel | hoofdstuk 1 (LPD 48) |
| Voorwaardelijke kans | `hoofdstukken/02-voorwaardelijke-kans.tex` | hoofdstuk 2, zonder de kanswetten als theorie | hoofdstuk 2 (LPD 48) |
| Toevalsvariabelen | `hoofdstukken/03-toevalsvariabelen.tex` | niet | hoofdstuk 3 (wenken bij LPD 49) |
| De binomiale verdeling | `hoofdstukken/04-binomiale-verdeling.tex` | niet | hoofdstuk 4 (LPD 49) |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 1 (Basis)](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Data en onzekerheid/Kansrekenen/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Data en onzekerheid/Kansrekenen/README.md>) en [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Data en onzekerheid/Kansrekenen/README.md>), die pakket 1 volgen;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Data en onzekerheid/Kansrekenen/README.md>), met de afbakening per hoofdstuk.

Eigen macro's in `notatie.tex`: `\compl`, `\gegeven`, `\E`, `\Var`, `\R`, `\N`, `\Comb`, `\km`, `\staaf`; de TikZ-stijlen `tak`, `blad`, `kanslabel` en `verz`; en uit Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed` en `stappenvrij`. Geen prenten.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 3 en 4 bekeken (pakket 2 is op tekst gelijk aan pakket 1, op de voorkant na; pakket 3 verschilt op vier pagina's), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Het voorbeeld met het complement (vijf worpen, 1 dec 2026) is behouden. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Hoofdstuk 3 stond nog als `Leerplan \pakketnaam: de wenken bij LPD ...`: nu `\doelen{49}` (in pakket 1-3 `17`, `29`, `35`), zodat de GO!-versie ook WD3_06.08.35 toont. In hoofdstuk 1 (pakket 4) stond `\doelen[B+S'']{48}`, alsof het een ander leerplan was: nu `\doelen{48}`.
- **Vraag vooraan.** Negen secties of onderdelen beginnen nu met een vraag: *Even waarschijnlijke uitkomsten*, *Een kans schatten* en *Rekenregels* (H1), *De productregel* en *Onafhankelijke gebeurtenissen* (H2), *Toevalsvariabelen* en *De cumulatieve verdelingsfunctie* (H3), *Een rekenregel voor $\binom{n}{k}$* en *Vorm van de verdeling* (H4). *De formules* (H4) begon met een kader: nu eerst een zin over wat de kapiteinsregel oplevert.
- **Inhoud.** In voorbeeld 4 van H4 stond $0{,}980 - 0{,}526 = 0{,}455$ (met die afgeronde waarden is het $0{,}454$): nu $0{,}9803 - 0{,}5256 \approx 0{,}455$. De noot bij de Koppel van H3 zei dat `h3-koppel-2` een meetkundige reeks gebruikt; de oefening is een recursieve redenering. Deelvraag d van de Opwarmer van H3 (een formule met puntjes, die in twee kolommen over drie regels brak) staat nu in woorden.
- **Figuren.** De mintekens bij de spelen A en B (H3) waren koppeltekens. In de uitgewerkte oplossingen van `h3-verdeling-2` b en `h3-o21` c stond de figuur boven de letter van de deelvraag: nu eerst een zin. Alle staafhoogtes en krommen nagerekend (de binomiale verdelingen $B(5;\,0{,}3)$, $B(15;\,0{,}3)$, $B(40;\,0{,}3)$, $B(10;\,0{,}25)$, $B(10;\,0{,}5)$, $B(6;\,p)$, de normale krommen, de trappen van $F$, de simulatie, de punten bij de Méré en de stippen bij de sneltest).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): alle 526 antwoorden van de oefeningenbank nagelopen. 187 kansen exact met breuken, waar het kan door alle uitkomsten op te sommen (twee en drie dobbelstenen, kaarten, trekkingen zonder teruglegging, rangschikkingen, enveloppen) en twee met een simulatie (de drie deuren, wachten op een zes); 161 binomiale kansen en staafhoogtes met een eigen berekening, ook de getallen in de leerstof (het risico van 11~\% en 0,1~\% bij de standen van H3); 866 gelijkheden in ketens ($a = b = c$ en $\approx$ met de afronding) automatisch met een LaTeX-naar-SymPy-lezer. Geen fout antwoord; de enige fout zat in de leerstof (zie Inhoud).
- **Bladspiegel.** Pagina 7 bevatte alleen de korte oefening `h1-gebeurtenis` (in alle pakketten; sectie 1.1 past nu op twee pagina's: voorbeeld 2 compacter, twee opgaven korter); in pakket 4 stond *Fout? Herhaal* van H1 alleen op een pagina (de Koppel begint niet meer verplicht op een nieuwe pagina) en `h3-cumulatief-2` staat niet alleen op een pagina (voorbeeld 9 van H3 compacter). Pakket 1-3 tellen nu 37 pagina's (was 38), pakket 4 69 (was 71). In de werkwijze van H4 breken de formules niet meer over twee regels. Logs zonder `!`, ongedefinieerde verwijzingen of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Na te kijken

- **Nalezen door een leerkracht**, en de open feedback op axiomath.be (niet opgehaald bij deze versie): bekijk die eerst met de skill `feedback-verwerken`.
- **Terug naar het probleem in H2** staat aan het begin van sectie 2.4 en voert daar de methode met de tabel van 10\,000 personen in; de wet van de totale kans en Bayes rekenen daarna verder met de getallen van de sneltest. Het probleem is daar volledig opgelost, dus het verkapt niets, maar de theorie ontstaat zo uit het probleem en niet uit een eigen klein voorbeeld.
- **Eén voorbeeld, één opgave:** enkele voorbeelden stellen twee of drie vragen bij dezelfde situatie (som 7 en som minstens 10, voorbeeld *frequentie*, het kiemen van zaadjes in H4). Splitsen kost telkens een halve pagina.
- **Halve pagina's die blijven:** het einde van een hoofdstuk (de laatste testvragen met *Fout? Herhaal*: H1 in pakket 1-3, H2 in pakket 4) en ruimte boven een voorbeeld dat niet breekt (bv. H2, *Onafhankelijke gebeurtenissen*).
- De punten onder "Na te kijken" in de README's van de pakketten blijven open.
