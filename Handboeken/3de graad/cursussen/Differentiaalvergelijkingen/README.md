# Differentiaalvergelijkingen: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Differentiaalvergelijkingen van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Voorlopig gebruikt alleen pakket 4 (B+S'') de cursus, als uitbreiding: zie de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Differentiaalvergelijkingen/README.md>) voor de leerplandoelen (KOV Complementair III-WiCo-d, LPD 21-23), de inhoud en de afbakening. Komt er een ander pakket bij, dan staan de verschillen hier in `\alleenvoor` en `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Probleem | Leerplannoot |
|---|---|---|---|
| 1. Discrete veranderingsprocessen | `hoofdstukken/01-discrete-processen.tex` | na hoeveel maanden is een lening afgelost, en waarom raakt wie te veel leent nooit van zijn schuld af? | `\doelen[Complementair (III-WiCo-d)]{21}` |
| 2. Continue veranderingsprocessen | `hoofdstukken/02-continue-processen.tex` | wanneer is thee van 90 °C afgekoeld tot 55 °C? | `{22 en 23}` |
| 3. Vergelijkingen van de eerste orde | `hoofdstukken/03-eerste-orde.tex` | komt een kogel in een balk ooit tot stilstand, en hoe diep dringt hij in? | `{23}` |
| 4. Vergelijkingen van de tweede orde | `hoofdstukken/04-tweede-orde.tex` | hoe sterk moet een schokdemper zijn opdat een auto niet nawipt? | `{23}` |

Aantallen in het boek (Start, korte oefeningen, opdrachten, Koppel, test): H1 2, 7, 21, 3, 6; H2 2, 7, 21, 3, 7; H3 2, 7, 21, 3, 7; H4 2, 8, 21, 3, 6. Samen 159.

Eigen macro's in `notatie.tex`: zie de README van pakket 4. Zes prenten (bever, koffie, ton, trechter, veer, auto), met de bron in `afbeeldingen/prenten/README.md`.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel). Bestaande ids zijn ongewijzigd.

- **Leerplannoten.** Alle vier begonnen al met `\doelen[Complementair]`; nu `\doelen[Complementair (III-WiCo-d)]`, zoals de andere modules van Complementair. In H2 stond "en de begrippen van LPD 23" met de hand: nu `{22 en 23}`, zonder tekstverlies.
- **Probleem en *Terug naar het probleem*.** De figuur bij het probleem van H1 toonde de hele aflossing, met de schuld die na 55 maanden 0 wordt: het antwoord. Ze toont nu alleen het eerste jaar; *Terug naar het probleem* (voorbeeld 8) heeft nu de volledige figuur, met het onstabiele evenwicht van 50 000 euro. In H3 stond *Terug naar het probleem* onder een eigen onderdeelkop (*Terug naar de kogel*, nalezing van PR #54): nu een overgangszin.
- **Opbouw.** Zes secties en onderdelen begonnen zonder vraag (1.4.1, 3.2.1, 3.4.1, 4.2.1, 4.3.1) of meteen met een kader (4.2.2 *Twee reële wortels*, met de kop alleen onderaan een pagina): nu met een vraag, en 4.2.2 met een eigen klein voorbeeld ($y'' + y' - 2y = 0$). Het *singulier punt* (LPD 23, wenk) stond alleen cursief in de tekst: nu een definitie in een theoriekader, met $y' = \tfrac yt$ en $y' = 2\sqrt y$ als voorbeeld. In het bewijs van de logistische groei staat nu dat je met $M$ vermenigvuldigt. "Sectie 3.3" staat nu met `\ref`.
- **Oefeningen.** Testvraag `h3-t6` was letterlijk opdracht `h3-o2` f: nu $y' - \tfrac{2y}{t} = t$ (met $\ln t$ in de oplossing). Het antwoord van `h2-o17` c zei dat de derde kromme ook daalt (ze stijgt naar 0), dat van `h3-o9` c gaf 0,19 kg per liter waar de uitwerking 0,183 geeft (55 kg in 300 liter). In H4 brak het verschil tussen de zwakke en de kritische demper fout af: de uitwijking blijft pas na ongeveer 1,1 s (niet 1,3 s) onder 1 mm.
- **Figuren.** In voorbeeld 2 van H4 liep de grafiek ver boven en onder het rooster ($2\,\e^{3t} - \e^{-2t}$ tot 7,6 en $-2{,}3$, rooster van $-1$ tot 5); de getallen op de tijdas van *Terug naar het probleem* in H4 stonden op de krommen; in `h4-o6` raakte de letter A de kromme. Alle coördinaten van de figuren nagerekend (rijen en spinnenwebben, de logistische en afkoelingskrommen, richtingsvelden, de drie dempers).
- **Bladspiegel.** Korte oefening 4 van H2 (`h2-particulier`), 9 van H2 (`h2-euler`) en 3 van H4 (`h4-trilling`) stonden elk alleen op een pagina; in H1 en H2 waren telkens drie halflege pagina's rond *Terug naar het probleem* (1.3 en 2.3); `h4-o6` (grafieken kiezen) brak tussen de figuren en de deelvragen (staat nu vóór `h4-o5`); in vier reeksen braken formules (`h1-evenwicht`, `h2-o1`, de opwarmer van H4). Handboek 67 pagina's (was 72), leerkrachtenversie 74 (was 78), zelfstudie 82 (was 83). Logs zonder `!`, `undefined`, `??` of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*.
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 765 controles met SymPy. Elke oplossing van een differentiaalvergelijking ingevuld in de vergelijking en de beginvoorwaarden, en waar het kan vergeleken met `dsolve`; elke recursievergelijking met exacte breuken tegen haar expliciete voorschrift; alle tabellen van de methode van Euler; alle afgeronde getallen (lening, geneesmiddel, herten, app, koolstof-14, thee, parachutist, logistische groei, kogel, mengvat, schokdemper, slinger, Lotka-Volterra); de krommen in de figuren. Fouten: de drie hierboven (`h2-o17`, `h3-o9`, de 1,3 s in H4).
- **Feiten en jaartallen** nagekeken (Wikipedia): Verhulst, Belgisch, 1838; Euler beschreef de methode in *Institutiones calculi integralis* (1768-1770); Newton publiceerde de afkoelingswet in 1701. Uit het geheugen en niet online nagekeken, maar algemeen bekend: de halveringstijden van koolstof-14 (5730 jaar), jodium-131 (8 dagen), cesium-137 (30 jaar) en polonium-210 (138 dagen), de wet van Lambert, de wet van Torricelli.

## Oefenbundel

Eerste versie (21 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en 388 van de 411 deelvragen hebben `nakijken`. Open blijven de bewijzen en de uitleg. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-discrete-processen.yaml` | 92 | 46/38/8 | 16 |
| `02-continue-processen.yaml` | 96 | 49/40/7 | 16 |
| `03-eerste-orde.yaml` | 87 | 39/41/7 | 12 |
| `04-tweede-orde.yaml` | 89 | 46/36/7 | 18 |
| `gemengd.yaml` | 47 | 25/19/3 | 9 |
| **Totaal** | **411** | **205/174/32** | |

- **Soorten:** termen en expliciete voorschriften van recursievergelijkingen (door elkaar, met de letter $n$), evenwicht en stabiliteit (meerkeuze), spinnenwebdiagrammen lezen, differentievergelijkingen, oplossingen controleren, beginwaardeproblemen door elkaar (primitieve, exponentieel, naar een evenwicht, scheiden, integrerende factor, tweede orde met reële, dubbele en complexe wortels, niet-homogeen), halveringstijd en verdubbelingstijd, opstellen (meerkeuze), richtingsvelden en grafieken koppelen aan een vergelijking, de methode van Euler, logistische groei, constante en singuliere oplossingen, mengvaten, de karakteristieke vergelijking, particuliere oplossingen, de vorm van de algemene oplossing en de soort demping (meerkeuze), parameters, contexten met eenheden (afkoeling, verval, parachutist, slib, vis, zonnepanelen, gist, CO$_2$ in een klaslokaal, veer, boei, deurdranger, meetnaald, rente, vijver), klassieke fouten, waar of niet waar en denkopgaven. Gemengd koppelt discreet en continu (Euler als recursievergelijking, jaarlijkse en continue rente, hetzelfde proces in beide modellen) en laat de methode kiezen.
- **Nagerekend met een script** (scratchpad, niet in de repo): elke oplossing met SymPy ingevuld in de vergelijking en de beginvoorwaarden, elke recursievergelijking exact doorgerekend en vergeleken met het voorschrift, de tabellen van Euler met exacte breuken, alle afgeronde getallen en waar/niet waar met een controle, en elk `nakijken` tegen het antwoord met de functies van `Opmaak/controleer-bank.py` (1741 controles).
- **Overlap met het boek:** gecontroleerd met een script op formules (hoofdstukken en `oefeningen/*.yaml`); vergelijkingen die er toch in stonden, zijn vervangen. Wat overblijft, is notatie en algemene vormen ($t_n = a\,t_{n-1} + b$, $y' = k\,(y - A)$, de drie vormen van de algemene oplossing).
- **Onzeker:** de halveringstijd van technetium-99m (6 uur) komt uit het geheugen; de constanten van de gist, de zonnebloem, het CO$_2$ in het klaslokaal, de deurdranger en de meetnaald zijn bedacht.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de opdrachten van niveau 3 en de contexten; open feedback op axiomath.be eerst bekijken met de skill `feedback-verwerken`.
- **Pagina's met veel wit** zijn alleen nog het einde van een sectie (handboek pagina 6, 9, 29, 46), de Koppel op een eigen pagina vóór de test (19, 51), en twee pagina's vóór een voorbeeld dat er niet meer op past: 45 (voorbeeld 9 van H3, het mengvat) en 59 (*Terug naar het probleem* van H4, de schokdemper). De Koppel mee op de vorige pagina zetten scheidt de test van het schema *Fout? Herhaal*: geprobeerd en teruggedraaid.
- De constanten van de contexten (de rem $20\,000\sqrt v$ van de kogel, de dempers van een auto, de vis- en beverpopulaties) zijn bedacht om mooie getallen te geven: realistisch van grootteorde, maar niet gemeten.
