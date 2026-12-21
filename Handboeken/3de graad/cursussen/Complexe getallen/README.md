# Complexe getallen: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de afbeeldingen van de cursus Complexe getallen, voor pakket 3 en 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor één pakket geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 3 | Pakket 4 |
|---|---|---|---|
| Rekenen met complexe getallen | `hoofdstukken/01-rekenen-met-complexe-getallen.tex` | hoofdstuk 1 (LPD 29, 30) | hoofdstuk 1 (LPD 38, 39) |
| Vierkantswortels en vergelijkingen | `hoofdstukken/02-vierkantswortels-en-vergelijkingen.tex` | hoofdstuk 2, zonder de rekenregels voor de toegevoegde en de vierkantswortels van een niet-reëel getal (LPD 31) | hoofdstuk 2 (LPD 40, wenk bij LPD 39) |
| De goniometrische vorm | `hoofdstukken/03-goniometrische-vorm.tex` | hoofdstuk 3, met de boogtangens en de somformules herhaald (LPD 32, 33) | hoofdstuk 3 (LPD 41, 42) |
| Machten en wortels | `hoofdstukken/04-machten-en-wortels.tex` | niet | hoofdstuk 4 (LPD 42) |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Algebra/Complexe getallen/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Complexe getallen/README.md>), met de afbakening per hoofdstuk.

Eigen macro's in `notatie.tex`: `\C`, `\R`, `\Re`, `\Im`, `\conj`, `\bgtan`; het vlak van Gauss met `\gauss`, `\gaussstap` en `\gaussleeg`, een punt met `\cpunt`, de TikZ-stijlen `vector` en `hulplijn`; en uit Integralen `\naast`, `\figuren`, `metgrafiek`, `stappenbreed` en `stappenvrij`. De enige prent is `afbeeldingen/prenten/veer.png` (zie de README daar).

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 3 en 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van beide handboeken bekeken (hoofdstuk 1 is in beide pakketten pixel voor pixel gelijk), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** Alle noten beginnen nu met `\doelen{…}`: hoofdstuk 1 `\doelen{38 en 39}` / `\doelen{29 en 30}` en hoofdstuk 3 `\doelen{41 en 42}` / `\doelen{32 en 33}` (het tweede doel stond met de hand in de tekst, zodat de GO!-versie het niet koppelde), hoofdstuk 4 `\doelen{42}` (stond nog als `Leerplan B+S'': het tweede deel van LPD 42`), en in het blok voor pakket 4 van hoofdstuk 2 geen overbodige `\alleenvoor{3}` meer. De GO!-versie koppelt nu alle doelen (geen "geen GO!-doel gevonden").
- **Verwijzingen.** De noten bij het probleem van hoofdstuk 3 verwezen in beide pakketten naar voorbeeld `vb:h3-terug` (omzetten van goniometrisch naar cartesisch) in plaats van naar het voorbeeld met het windpark (`vb:h3-windpark`); *Fout? Herhaal* bij testvraag 3 wijst wel juist naar `vb:h3-terug` (het TODO-punt van de studiewijzers). In de uitwerking van `h1-o25` stond "hoofdstuk 1, machten van $i$" in hoofdstuk 1 zelf: nu een verwijzing naar *Vermenigvuldigen met $i$*.
- **Vraag vooraan.** Negen secties of onderdelen beginnen nu met een vraag: *Het vlak van Gauss*, *De som*, *Het product* en *De toegevoegde* (H1), *De discriminant* en *Toegevoegde oplossingen* (H2, in pakket 3 en 4; in pakket 4 staat de inleiding nu vóór de eerste subsectie), *Van cartesisch naar goniometrisch* en *Het product* (H3), *De $n$-de machtswortels* (H4).
- **Inhoud.** In H4 gaf de tekst bij *Machten op een spiraal* het antwoord op korte oefening `h4-spiraal` a ($1 + i$: acht stappen): die zin is weg. "De rekentoestel" werd "het rekentoestel". `|{-8} - 6i|` en `|{-1} + i\sqrt3|` zonder minteken als bewerking.
- **Figuren.** Bij de modulus van $4 - 2i$ (H1) liep de cirkelboog voorbij de reële as tot $20^\circ$: hij stopt nu op de as. De spiraal van de machten van $1{,}15(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6})$ (H4) liep tot $-3{,}52\,i$, onder het einde van de imaginaire as, terwijl die as tot $3{,}6\,i$ doorliep boven een lege ruimte: de assen volgen nu de spiraal. Bij het draaien van $2\sqrt3 + 2i$ (H3) stond het label $4i$ van het beeld op het getal $4i$ van de as (nu getallen om de 3). In `h1-o23` staat het label $C$ niet meer tegen het getal $2i$ van de as. Alle punten en labels van de figuren nagerekend tegen de tekst (o.a. de 7 punten van `h1-o23`, de 6 van `h3-o15`, de achthoek van `h4-o18`, de parabolen van `h2-o20`, het windpark).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): een eigen LaTeX-naar-SymPy-lezer met $i$ als imaginaire eenheid controleerde 1420 gelijkheden in ketens ($a = b = c$ en $\approx$ met de afronding) in alle uitwerkingen, voorbeelden, bewijzen en de theorie, en 197 antwoorden automatisch uit opgave en antwoord (bewerkingen, toegevoegde, modulus, omgekeerde, argument, vierkantswortels, goniometrische vorm met de afronding van modulus en argument, vergelijkingen door in te vullen en het aantal oplossingen te tellen). De overige 369 deelvragen (contexten, figuren, waar of vals, vergelijkingen van hogere graad, machtswortels, eenheidswortels, rijen) met een eigen berekening per opgave, en de bewijzen nagelezen. Geen fout antwoord gevonden; de 18 "ongelijke" ketens zijn bewust foute uitspraken in opgaven over klassieke fouten of tussenstappen die al afgerond zijn.
- **Bladspiegel.** Geen pagina meer met alleen één korte oefening aan het einde van een sectie: H2 (`h2-hoger3`: `h2-hoger2` in twee kolommen), H3 (`h3-terug`: kortere redenen in de voorbeelden en een werkwijze van één regel) en H4 (`h4-spiraal`). Geen formule meer die over twee regels breekt in voorbeeld 1, de Opwarmers van H2 en H3, de Koppel van H3 en `h4-o12`; het bewijs voor de toegevoegde van een macht staat met `\bewijsregel`. Pakket 4 telt nu 78 pagina's (was 81), pakket 3 59 zoals voorheen. Logs zonder `!`, ongedefinieerde verwijzingen of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.

## Oefenbundel

Eerste versie (15 dec 2026), nog na te lezen door een leerkracht. 142 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort (niet in hoofdstuk 2: daar verschilt de nummering van de secties per pakket); 110 van de 768 deelvragen hebben `nakijken` (een reëel getal, zoals een modulus of een argument, of waar of niet waar). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen. Zonder `nakijken` blijven vooral de complexe getallen zelf: het schema heeft nog geen soort voor $a + bi$ of een goniometrische vorm. Ook de oplossingen in het vlak, de antwoorden in woorden en de bewijzen blijven open. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 3 | Pakket 4 |
|---|---|---|
| `01-rekenen-met-complexe-getallen.yaml` | 166 | 166 |
| `02-vierkantswortels-en-vergelijkingen.yaml` | 149 | 192 |
| `03-goniometrische-vorm.yaml` | 160 | 160 |
| `04-machten-en-wortels.yaml` | niet | 143 |
| `gemengd.yaml` | 89 | 107 |
| **Totaal** | **564** | **768** |
| Niveau 1/2/3 | 269/247/48 | 362/337/69 |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Hoofdstuk 1 heeft 16 thema's, hoofdstuk 2 14 (pakket 3) of 17, hoofdstuk 3 11, hoofdstuk 4 10, Gemengd 8 of 9. In beide pakketten is 8 % niveau 3.

Keuzes:

- **Volgt het handboek per pakket** (`pakketten:`, `hoofdstukken:`). De rekenregels voor de toegevoegde, de stelling over toegevoegde oplossingen van een vergelijking van hogere graad, de vierkantswortels van een niet-reëel getal en vergelijkingen met een complexe hulponbekende staan in hoofdstuk 2 met `pakketten: [4]` (11 oefeningen). In hoofdstuk 2 van pakket 3 komen toegevoegde oplossingen alleen voor bij tweedegraadsvergelijkingen met reële coëfficiënten. `04-machten-en-wortels.yaml` en de gemengde oefeningen met hoofdstuk 4 staan alleen in de bundel van pakket 4.
- **Antwoorden in vaste vormen.** Cartesisch als $a + bi$ met exacte getallen (wortels, breuken), of op drie decimalen waar de opgave dat vraagt. In goniometrische vorm altijd $r(\cos\theta + i\sin\theta)$ met $r > 0$ en $\theta$ de hoofdwaarde in $]-\pi, \pi]$, in radialen. Bij machtswortels en vergelijkingen staan alle oplossingen in het antwoord, ook de toegevoegde en de reële.
- **Drill met `meng:`** (los, bereken, moivre en door) zodat de versie *door elkaar* opgaven van een andere soort naast elkaar zet; Gemengd begint telkens met "Door elkaar".
- **Figuren in het vlak van Gauss** (zes punten aflezen, een driehoek die een kwartslag draait, de oplossingen van een vergelijking, punten met argument en modulus, gebieden met voorwaarden op $|z|$ en $\arg z$, $Q = iP$) komen uit dezelfde coördinaten als het antwoord. Een getal op een as dat onder een punt of een vector zou vallen, staat er niet (alleen de figuur in de bundel; `\gauss` in `notatie.tex` is niet veranderd).
- **Naast de drill**: waar of niet waar, zoek de fout, vergelijkingen opstellen uit oplossingen, parameters, contexten (een drone, een tekenprogramma, een schaakpaard, een bal, een doos, een cirkel en een rechte zonder snijpunt, een radar, een klok, een robotarm, een regelmatige zeshoek, een ring met lampjes, een vijfpuntige ster, de bladstand van een plant, een caleidoscoop) en denkopgaven en bewijzen op niveau 3.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus, of uit de andere oefenbundels: nagekeken met een script op de tekst van elke deelvraag en op elke formule apart, tegen de oefeningenbanken, de hoofdstukken en de bundels van alle cursussen (ook de nog niet gecommitte). Vervangen: onder meer $z^6 - 7z^3 - 8 = 0$ (`h4-o14`), $z^2 = \conj{z}$ (`h1-o17`), "$\frac{1}{z} = \conj{z}$" (`h1-o19`), $z^2 + 2z + 3 = 0$ (`h2-o3`), de vergelijkingen $z^2 - 2z + 5$, $z^2 + 2z + 10$ en $z^2 - 2z + 10$ uit de tekst, `h2-vkv` en Kernvaardigheden, $2(\cos\frac{\pi}{12} + i\sin\frac{\pi}{12})$ en de eenheidswortels uit hoofdstuk 4, $\frac{1}{1 + i}$ uit Kernvaardigheden, en een opgave met vaste punten van een iteratie die al in Iteraties en fractalen stond. Wat blijft, zijn algemene formules als $|zw| = |z| \cdot |w|$, $az^2 + bz + c = 0$ of $\theta \in\, ]-\pi, \pi]$.

**Nagerekend** met eigen scripts (SymPy en mpmath, niet in de repo): 601 van de 768 verschillende deelvragen automatisch uit de LaTeX van opgave en antwoord: bewerkingen, toegevoegde, modulus, omgekeerde, reëel en imaginair deel, kwadrant, argument (de hoofdwaarde en het juiste kwadrant), goniometrische vorm (exact en afgerond), vierkantswortels en $n$-de machtswortels (precies $n$ verschillende, alle met de juiste macht), vergelijkingen (elke oplossing ingevuld, het aantal geteld, ook bij breuken de noemer $\neq 0$), som en product van de oplossingen, ontbindingen, vergelijkingen opstellen uit oplossingen, De Moivre, parameters en elke keten $A = B = C$ in de antwoorden (ook veeltermidentiteiten in $z$). De 167 andere deelvragen (waar of niet waar, uitleg, bewijzen, contexten) zijn met de hand nagekeken. Een mutatietest (één cijfer veranderen, drie keer per antwoord) ving 1707 van de 1776 mutaties (96 %; eerst 94 %, tot de ketens met $z$ erbij kwamen). De gemiste zitten in tussenstappen van uitleg (een ontbinding vóór de oplossingen, een discriminant) en zijn met de hand nagerekend.

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Zoek de fout*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- de contexten: de gegevens zijn verzonnen (de bladstand van een plant met $2{,}4$ radialen is een benadering van de gulden hoek);
- in pakket 3 staat in Gemengd "Toon aan dat $1 + i$ een oplossing is van $z^4 = -4$, en geef nog drie oplossingen": op te lossen met een draaiing over $\frac{\pi}{2}$, zonder machtswortels; past dat bij het niveau van pakket 3?
- de bladspiegel: de antwoorden staan dicht op elkaar in twee kolommen, en lange formules in goniometrische vorm breken daar over twee regels. De logs van de drie bundels van beide pakketten zijn schoon (geen `Overfull`, ook geen `\vbox`).

## Na te kijken

- **Nalezen door een leerkracht**, en de open feedback op axiomath.be (niet opgehaald bij deze versie): bekijk die eerst met de skill `feedback-verwerken`.
- **Halve pagina's die blijven:** pagina 12 (alleen de korte oefening `h1-vectoren` aan het einde van sectie 1.3; ruimte winnen lukte niet zonder voorbeelden te schrappen), pagina 27 (de laatste testvraag van H1 met *Fout? Herhaal*) en *Fout? Herhaal* van H3 alleen op een pagina (pakket 3 pagina 59, pakket 4 pagina 64). Verder alleen het einde van een sectie, want elke sectie begint op een nieuwe pagina.
- **Klassieke fout bij delen:** de tekst van H1 toont $\frac{10 + 4i}{2 + 2i}$, opdracht `h1-o26` $\frac{6 + 4i}{2 + 2i}$: dezelfde fout met dezelfde noemer. Bewust (eerst zien, dan zelf doen), maar een andere noemer in de opdracht kan.
- De punten onder "Na te kijken" in de README's van de pakketten blijven open.
