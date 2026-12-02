# Goniometrische functies: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Goniometrische functies, voor pakket 1 tot 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1 en 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|---|
| De eenheidscirkel | `hoofdstukken/01-eenheidscirkel.tex` | hoofdstuk 1 | hoofdstuk 1 | hoofdstuk 1 |
| Goniometrische formules | `hoofdstukken/02-formules.tex` | niet | hoofdstuk 2 | hoofdstuk 2 |
| Goniometrische functies | `hoofdstukken/03-grafieken.tex` | hoofdstuk 2 | hoofdstuk 3 | hoofdstuk 3 |
| Goniometrische vergelijkingen | `hoofdstukken/04-vergelijkingen.tex` | hoofdstuk 3 | hoofdstuk 4 | hoofdstuk 4 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 1 (Basis)](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Analyse/Goniometrische functies/README.md>), met de tabel van alle verschillen met pakket 4;
- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Analyse/Goniometrische functies/README.md>): hetzelfde boek als pakket 1, op de leerkrachtennota's na;
- [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Analyse/Goniometrische functies/README.md>);
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Goniometrische functies/README.md>).

Eigen macro's in `notatie.tex`: `\rooster` en `\roosterleeg` (assenstelsel met rooster; de getallen van `\rooster` staan sinds de tweede versie op een witte achtergrond in een voorgrondlaag, zodat een kromme ze niet doorkruist), `\kromme`, `\vol`, `\open`, `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`, `\tekentabel`, `\bgsin`, `\bgcos`, `\bgtan`, `\Z` en `\eenheidscirkel`.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, alle vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 3 en 4 bekeken (het handboek van pakket 2 is pixel voor pixel dat van pakket 1, op de voorkant na), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel); wat in `verwerkt.yaml` staat, is behouden.

- **Leerplannoten.** Alle noten voor de leerkracht beginnen nu met `\doelen{…}`. Hoofdstuk 2 in pakket 3 noemde LPD 33 met de hand (nu `\doelen{33}`, bij GO! gekoppeld); hoofdstuk 4 in pakket 1 en 2 had "Leerplan \pakketnaam: K2 / LPD 16 … en LPD 13 / 15" met de hand (nu `\doelen{K2 en 13}` en `\doelen{16 en 15}`, zodat de GO!-versie ook het doel van de context krijgt: BV3_06.10, K2 heeft geen GO!-doel).
- **Het probleem tussendoor.** In pakket 3 en 4 rekende sectie 4.1 en 4.2 halverwege verder met het getij van het probleem ("om $h(t) = 3$ op te lossen, zoek je een hoek met cosinus $\frac{0{,}4}{2{,}2}$", "het water gaat twee keer per getij door 3 m"). Nu met een eigen vergelijking ($\cos x = 0{,}2$) en een algemene vraag; het getij komt pas terug in *Terug naar het probleem*.
- **Secties beginnen met een vraag of met tekst:** 1.3 (Verwante hoeken: hoe bepaal je $\sin\frac{5\pi}{6}$ zonder rekentoestel?), 2.1 (Som- en verschilformules), 4.1 in pakket 1 en 2, 4.3 (Herleidbare vergelijkingen) en de sectie Vergelijkingen in een context. De onderdelen *De sinus van de dubbele hoek* en *De tangens van de dubbele hoek* begonnen met een kader: nu met een zin.
- **Werkwijze na het voorbeeld.** In pakket 1 en 2 stond de werkwijze met ICT vóór *Terug naar het probleem* van het laatste hoofdstuk; ze staat nu in de werkwijze erna.
- **"Volle toer"** stond nog twee keer in de leerstof (inleiding hoofdstuk 1 en de grafiek van de sinus), ondanks feedback #5: nu "volledige omwenteling" (en "kwart omwenteling"). "Toer" blijft in de contexten (toeren per minuut).
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 1280 gelijkheden in de uitwerkingen en antwoorden van de oefeningenbank en 199 in de voorbeelden en bewijzen van de hoofdstukken, numeriek met SymPy (identiteiten op willekeurige punten); 154 vergelijkingen volledig (alle oplossingen in het interval of van de algemene oplossing vergeleken met alle nulpunten die een fijne numerieke zoektocht vindt); 223 afgeronde getallen strikt op hun laatste decimaal; de rest (contexten, figuren, tekentabellen, aantallen oplossingen, de daglengte, de getijden, de London Eye) met de hand en een rekenmachine. Fouten: in de Verken van hoofdstuk 2 was $\cos 0{,}5 - \cos 0{,}3 \approx -0{,}0778$ (stond $-0{,}0777$, uit afgeronde tussenwaarden), en de uitwerking van `h3-periode` b stopte één stap te vroeg. Verder klopten alle antwoorden.
- **Figuren.** In de grafiek van sinus en cosinus bovenaan hoofdstuk 3 (2 in pakket 1 en 2) liepen de krommen door de getallen op de $x$-as, net als in de figuren met `\rooster` (opdrachten over een grafiek aflezen, test, uitwerkingen), in `h3-o2` en in `h3-o24`: de getallen staan nu op een witte achtergrond bovenop de kromme. De figuur van `h3-o24` is smaller, zodat de voorschriften niet meer over twee regels breken.
- **Opmaak.** Een formule die in een kolom brak (voorbeeld *Een voorschrift uit de grafiek*), en reeksen die formules braken: `h3-o12` (nu 3 kolommen), `h4-nulwaarden` (2 kolommen), `h3-o31` c (het voorschrift nu vooraan). Koppen onderaan een pagina zonder hun kader: *Identiteiten bewijzen* (pakket 4) en *Bijzondere waarden* (pakket 1 en 2). `\needspace` vóór een opdracht die een pakket niet heeft, gold toch in dat pakket (een halflege pagina in de opdrachten van pakket 1 en 2): de `\needspace` vóór zulke opdrachten staat nu in `\alleenvoor`. In pakket 3 stond *Fout? Herhaal* van hoofdstuk 1 alleen op een pagina: de Koppel begint nu onderaan de laatste opdrachtenpagina als daar plaats is (71 pagina's, was 72).
- **Logs** zonder `!`, `undefined` of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*. Handboeken: pakket 1 en 2: 48 pagina's, pakket 3: 71, pakket 4: 86; leerkracht 51, 51, 78, 92; zelfstudie 55, 55, 79, 95.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht (de tekst, de oefeningen en het gebruik in de klas), met de feedback op axiomath.be erbij (niet opgehaald).
- **Pagina's met veel wit**, telkens omdat elke sectie op een nieuwe pagina begint en een voorbeeld of kader niet breekt: de laatste korte oefening voor de Opdrachten staat alleen op een pagina (*Periodieke verschijnselen* en *Vergelijkingen in een context*, in alle pakketten; in pakket 4 ook de laatste korte oefening van *Een voorschrift uit de grafiek*), en *Fout? Herhaal* staat alleen op een pagina na de test van hoofdstuk 1 (pakket 4) en hoofdstuk 3 (pakket 3). Oplossen vraagt kortere voorbeelden of een andere volgorde; de pagina's staan per pakket in de README.
- **Dubbele opgaven:** testvraag `h1-t3` ($\frac{3\pi}{4}$) overlapt met deel b van korte oefening `h1-waarden` (pakket 3 en 4), en `h2-t7` is voorbeeld `vb:h2-tansom` met andere getallen. Voor een test is dat aanvaardbaar, maar een leerkracht kan andere getallen willen.
- De punten "Na te kijken" in de README's van de pakketten (cosinus in Basis, K2 als keuzedoel, GeoGebra-instructies niet in de software getest, moeilijke opdrachten, Afgeleiden en Integralen in pakket 3) blijven open.
