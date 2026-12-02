# Statistiek: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`) en `notatie.tex` van de cursus Statistiek, voor pakket 1-4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` van de oefeningen (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten, data en figuren zijn eigen werk; de simulaties zijn eigen computerruns. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Pakket 1 (Basis) | Pakket 2 en 3 (B+S, B+S') | Pakket 4 (B+S'') |
|---|---|---|---|---|
| Steekproeven en samenhang | `hoofdstukken/01-steekproeven.tex` | LPD 18, 19, met een korte invoering van het spreidingsdiagram | LPD 30, 31 / 36, 37 | LPD 50, 51 |
| De normale verdeling | `hoofdstukken/02-normale-verdeling.tex` | LPD 20, 21, zonder voorschrift en bewijzen | LPD 32, 33 / 38, 39 | LPD 52, 53 |
| Hypothesetoetsen | `hoofdstukken/03-hypothesetoetsen.tex` | keuzedoel K5, met de normale benadering van $\hat p$ | LPD 34 / 40, versie van pakket 1 | LPD 54, exact met de binomiale verdeling |
| Betrouwbaarheidsintervallen | `hoofdstukken/04-betrouwbaarheidsintervallen.tex` | uitbreiding | uitbreiding | keuzedoel K1 |

De afstemming op de leerplannen en de verschillen per pakket staan in de README van elk pakket:

- [pakket 1 (Basis)](<../../1 Grieks-Latijn, Humane, Latijn-Moderne, Moderne talen (Basis)/Data en onzekerheid/Statistiek/README.md>), met de tabel van de verschillen met pakket 4;
- [pakket 2 (B+S)](<../../2 Economie-Moderne talen (B+S)/Data en onzekerheid/Statistiek/README.md>) en [pakket 3 (B+S')](<../../3 Latijn-Wet., Moderne talen-Wet., Sportwetenschappen (B+S')/Data en onzekerheid/Statistiek/README.md>);
- [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Data en onzekerheid/Statistiek/README.md>), met de afbakening per hoofdstuk.

Afspraken met de 2de graad: de standaardafwijking $s$ van data deelt door $n$ ($\sigma_x$ op de TI-84; noot in 2.4). Kwartielen komen alleen voor bij de normale verdeling ($Q_1$ en $Q_3$ van $Z$ in een opdracht van H2), dus de keuze van de methode speelt hier niet. Eigen macro's in `notatie.tex`: die van Kansrekenen (`\E`, `\Var`, `\staaf`, ...), `\xbar` en de TikZ-functie `gauss(x, mu, sigma)`. Geen prenten.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, de vier pakketten gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van de handboeken van pakket 1, 2 en 4 bekeken (pakket 3 is op de LPD-nummers en de voorkant na gelijk aan pakket 2), met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De inleiding van H3 rekent de kans niet uit (1 dec 2026) en is zo gebleven. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).

- **Leerplannoten.** H1 en H2 noemden het tweede doel met de hand (`en LPD 51 (...)`): nu `\doelen{50 en 51}` en `\doelen{52 en 53}` (per pakket), zodat de GO!-versie beide doelen toont. De keuzedoelen staan nu als `\doelen{K5}` (H3, pakket 1) en `\doelen{K1}` (H4, pakket 4); GO! heeft er geen tegenhanger voor (`maak-pdf.py` meldt dat). Met de hand blijven de noten van H4 in pakket 1-3: dat hoofdstuk hoort daar bij geen doel, er is dus geen nummer om om te zetten.
- **Vraag vooraan.** 23 secties of onderdelen beginnen nu met een vraag (o.a. *Parameter en steekproefgrootheid*, *Steekproefvariabiliteit*, de drie oorzaken van samenhang, *De Gausskromme*, *Is het model goed?*, *Een gemiddelde*, *De centrale limietstelling*, *Nulhypothese*, *Eenzijdig en tweezijdig*, *De foutenmarge beïnvloeden*).
- **Simulaties.** De wolk met $n = 200$ in voorbeeld 6 van H1 had stippen bij 0,30 en 0,525, 2,9 en 3,6 standaardafwijkingen van $p = 0{,}4$: bij 40 steekproeven zo goed als onmogelijk. De grafiek Q van `h1-o14` ($n = 25$, $p = 0{,}3$) had geen enkele stip bij 0,40 en 8 van de 50 bij 0,44 of meer (verwacht: ongeveer 10 %). Beide zijn nu een echte run (vast zaadje): $n = 200$ ligt tussen 0,35 en 0,45, Q heeft 5 van de 50 bij 0,44 of meer. Aangepast: de tekst van voorbeeld 6, *Terug naar het probleem* (binnen 0,05 van $p$, was 0,12), `h1-variabiliteit` a (bij $n = 200$ geen) en `h1-o14` c en d. De andere simulaties (de 40 steekproeven met $n = 20$, de 1000 reeksen van 60 worpen, de intervallen in H4) zijn nagegaan en aannemelijk.
- **Inhoud.** In pakket 1 stond bij het derde spreidingsdiagram $r \approx -0{,}10$ (is $-0{,}094$). `h3-fouten-n` (pakket 1-3) rekende met de afgeronde grens 797,5 en schreef 0,15 (dat geeft 0,16; met 797,53 is het 0,15). In `h3-o21` (pakket 4) stond $2 \cdot 0{,}011 = 0{,}023$ en in `h3-o11` $2 \cdot 0{,}058 \approx 0{,}115$: nu met vier decimalen. In 3.4.2 noemde de tekst voor pakket 1-3 $T \geqslant c$, terwijl $T$ daar niet gedefinieerd is. `h3-o3`: *het* grensgeval.
- **Figuren.** De labels $\mu - 2\sigma$ en $\mu - \sigma$ onder de Gausskromme met top en buigpunten raakten elkaar (nu alleen $\mu$ en $\mu \pm \sigma$); in de figuur bij standaardiseren stonden $\mu$ en $\mu + a\sigma$ op elkaar ($a$ en $b$ verder uit elkaar). Alle krommen, staven, stippen en intervallen nagerekend.
- **Bladspiegel.** De Koppel begint niet meer verplicht op een nieuwe pagina, en drie `\needspace` voor oefeningen die alleen in pakket 4 (of 2-4) staan, golden ook in de andere pakketten en lieten daar een halve pagina open: nu in `\alleenvoor`. Pakket 1 telt 71 pagina's (was 73), pakket 2 en 3 73 (was 74), pakket 4 72 (was 75). Logs zonder `!`, ongedefinieerde verwijzingen of `??`, geen `Overfull \hbox` boven 2 pt, geen 0 in *Fout? Herhaal*.
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 640 controles met eigen code (normale verdeling met `statistics.NormalDist`, exacte binomiale kansen, correlatie en regressie), voor alle 599 antwoorden van de bank waar iets te rekenen valt en voor de getallen in de leerstof en de figuren (de histogrammen, de krommen van de centrale limietstelling, elk betrouwbaarheidsinterval in de simulaties: midden, breedte en of het $p$ bevat). Daarnaast 353 gelijkheden in ketens automatisch met een LaTeX-naar-SymPy-lezer. Fouten: zie Inhoud en Simulaties.

## Na te kijken

- **Nalezen door een leerkracht**, en de open feedback op axiomath.be (niet opgehaald bij deze versie): bekijk die eerst met de skill `feedback-verwerken`.
- **Halve pagina's die blijven:** *Fout? Herhaal* alleen op de laatste pagina van H1 (pakket 2-4) en H2 (pakket 2 en 3), en de laatste testvraag met *Fout? Herhaal* in H3 (pakket 1-3); de test, de Koppel en het schema passen net niet op één pagina, en het schema zit in de gedeelde opmaak. In H2 schuift *Terug naar het probleem* naar een eigen pagina (het voorbeeld past op een paar punt na niet onder 2.3.3), en een sectie die op een nieuwe pagina begint, laat de vorige soms half leeg.
- **Simulaties als figuur:** de stippen en staven zijn vaste getallen in de bron. Wie ze opnieuw wil trekken, moet de antwoorden die ze tellen mee aanpassen (`h1-variabiliteit`, `h1-o14`, `h3-verken`, `h3-simulatie`, `h4-interpretatie`, `h4-o16`).
- De punten onder "Na te kijken" in de README's van de pakketten blijven open.
