# Rationale functies: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Rationale functies, voor pakket 2, 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 2 en 3 | Pakket 4 |
|---|---|---|---|
| Veeltermfuncties | `hoofdstukken/01-veeltermfuncties.tex` | hoofdstuk 1, met toppen en bereik met ICT | hoofdstuk 1 |
| Rationale functies (en wortelfuncties) | `hoofdstukken/02-rationale-functies.tex` | hoofdstuk 2, met wortelfuncties en grafisch oplossen met ICT | hoofdstuk 2 |
| Vergelijkingen en ongelijkheden | `hoofdstukken/03-vergelijkingen.tex` | niet | hoofdstuk 3 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Analyse/Rationale functies/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Analyse/Rationale functies/README.md>): zoals pakket 2, met de lenzenformule (`h2-o31`) en Complexe getallen in de Koppel;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Rationale functies/README.md>).

Eigen macro's in `notatie.tex`: `\rooster` en `\roosterleeg` (assenstelsel met rooster; de getallen van `\rooster` staan sinds de tweede versie op een witte achtergrond in een voorgrondlaag, zodat een kromme ze niet doorkruist), `\kromme`, `\vol`, `\open`, `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`, `\tekentabel`, `\R`, `\dom`, `\ber`, `\inv`.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 2, 3 en 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 3 en 4 bekeken (het handboek van pakket 2 verschilt van dat van pakket 3 alleen op de voorkant en op vijf pagina's aan het einde van hoofdstuk 2, die ook bekeken zijn), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De tekentabel vanuit een ruwe schets in hoofdstuk 1 (1 dec 2026) is behouden. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Alle noten beginnen met `\doelen{…}`. In pakket 2 en 3 stonden het keuzedoel K1 (hoofdstuk 1) en LPD 6 (hoofdstuk 2, grafisch oplossen met ICT) met de hand in de tekst: nu `\doelen{17 en K1}` / `\doelen{18 en K1}` en `\doelen{17 en 6}` / `\doelen{18 en 6}`, zodat de GO!-versie ook het doel van ICT koppelt (BV3_06.11; K1 heeft geen GO!-doel, en dat zegt de noot ook). Hoofdstuk 3: `\doelen{… en K1}` in het blok voor pakket 2 en 3 (het hoofdstuk staat daar nu niet in).
- **Opbouw en bindtekst.** *De factorstelling* begon met een kader: nu met een vraag (geeft elke nulwaarde een deler, en omgekeerd?) die teruggrijpt op de Verken. *De zeven stappen* (sectie 2.3) en *Toepassingen* (sectie 3.3) beginnen met een vraag. In *Valse oplossingen* staat de werkwijze nu na het voorbeeld en vóór de korte oefeningen (stond tussen `h3-vals` en `h3-vergelijking`).
- **Pakket 2 en 3 zonder formele limieten.** Hoofdstuk 1 en 2 zeiden dat *willekeurig klein* en *onbeperkt groot* "later precies met limieten" komen; dat geldt alleen voor pakket 4 (Limieten en afgeleiden). Pakket 2 en 3 krijgen nu: "gebruiken we hier informeel".
- **Dubbele opgaven.** `h1-o3` e was dezelfde veelterm als korte oefening `h1-schets2` (nu $x^3 - 3x^2 - 9x - 5$), `h1-o3` d dezelfde als testvraag `h1-t7` en korte oefening `h1-schets` (nu $x^3 - 4x^2 + 4x$), en `h3-o3` a dezelfde ongelijkheid als korte oefening `h3-tweebreuken` a (nu $\frac{3}{x + 2} \leqslant \frac{1}{x - 2}$). Ids ongewijzigd.
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 411 antwoorden in de oefeningenbank allemaal nagekeken, waarvan automatisch met SymPy: 119 delingen (quotiënt en rest), ontbindingen, tekentabellen en Horner-rijen, en 466 gelijkheden in de ketens van uitwerkingen, voorbeelden en bewijzen; de rest (asymptoten, domeinen, perforaties, ongelijkheden, contexten, parameters) met de hand en een script; de afgeronde getallen strikt (o.a. de toppen van de achtbaan $(4{,}39;\ 4{,}24)$ en $(7{,}86;\ -7{,}28)$, de doos, de slinger, de sirene). Geen fout antwoord gevonden. Kleine verbeteringen: de notatie van een interval in `h3-o2` b, en twee citaten in een *Waar zit de fout?* die over twee regels braken (`h2-o12` b, `h3-o19` b).
- **Figuren.** 111 krommen nagekeken tegen hun rooster: in 14 figuren liepen er krommen buiten (in de leerstof: $(x + 1)(2 - x)^3$ bij het gedrag aan de uiteinden, $2 + \frac{3}{x^2 - 1}$, $x + 2 + \frac{1}{x - 1}$, $x^2 - \frac2x$ met de gestippelde parabool, $\frac{x - 1}{x^2 - 4}$, $\frac{x(x - 1)}{x - 2}$, de grijze $\frac1x$ bij de homografische functie; in de oefeningen `h1-schets`, `h1-schets2`, `h1-o17`, `h1-o6`, `h1-t4`, `h1-t7`, `h2-o5`). De getallen op de assen staan nu op een witte achtergrond boven de kromme. Bij de tekentabel vanuit een schets (voorbeeld *Stel de tekentabel op van $(x + 2)^3(x - 1)^2(x - 3)$*) liep de kolom met uitleg 15 pt te breed en stond het label $-2$ op de kromme.
- **Bladspiegel.** Koppen onderaan een pagina zonder hun kader of voorbeeld: *Schuine asymptoot* (pakket 4), *Twee breuken vergelijken* (pakket 4), *Toppen en bereik aflezen met ICT* (pakket 2 en 3); de opgave van `h2-o11` stond los van haar deelvragen (korter geformuleerd).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*. Handboeken: pakket 2 en 3: 48 pagina's, pakket 4: 55 (zoals voorheen); leerkracht 51, 52, 62; zelfstudie 53, 53, 62.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Fout? Herhaal alleen op een pagina:** in het handboek van pakket 2 (hoofdstuk 2, pagina 48) en de zelfstudieversie van pakket 2, en in de leerkrachtenversie van pakket 3 en 4 (hoofdstuk 1, en in pakket 4 ook hoofdstuk 3). In pakket 3 staan de laatste vier testvragen van hoofdstuk 2 met het schema op een eigen pagina. Oplossen vraagt een kortere Koppel of test, of een schema in twee kolommen in `Opmaak/`.
- **Witruimte die blijft:** voor elke nieuwe sectie en voor de Opdrachten (onder meer na voorbeeld 4 in 1.1, na de *Terug naar het probleem* van hoofdstuk 1 en voor voorbeeld 11 in 2.3), omdat een voorbeeld niet breekt.
- De punten "Na te kijken" in de README's van de pakketten blijven open.
