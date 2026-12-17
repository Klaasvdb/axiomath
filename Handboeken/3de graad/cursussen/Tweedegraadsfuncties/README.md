# Tweedegraadsfuncties: bron

De bron van het handboek *Tweedegraadsfuncties* voor de dubbele finaliteit (D/A), pakket 6 en 8. De hoofdstukken (`hoofdstukken/`), de oefeningen (`oefeningen/*.yaml`) en de eigen macro's (`notatie.tex`) staan hier één keer. De mappen per pakket kiezen de hoofdstukken:

| Pakket | Map | Hoofdstukken | Leerplan |
|---|---|---|---|
| 6 D/A B+S | [6 …/Analyse/Tweedegraadsfuncties](<../../6 Bouw, Elektro, Auto, ICT e.a. (D-A B+S)/Analyse/Tweedegraadsfuncties/>) | 1-2 | III-WisS-da, LPD 13-15 |
| 8 D/A B+S'' | [8 …/Analyse/Tweedegraadsfuncties](<../../8 Biotechnologische en chemische technieken (D-A B+S'')/Analyse/Tweedegraadsfuncties/>) | 1-2 | III-WisS''-da, LPD 13-15 |

Pakket 5 en 7 hebben dit onderwerp niet. De 2de graad heeft een eigen handboek *Tweedegraadsfuncties*: dat is voorkennis, maar uit die bron is niets overgenomen (andere contexten, andere opgaven, andere figuren).

Status: eerste versie, nog na te lezen door een leerkracht.

## Hoofdstukken

| Hoofdstuk | Secties | Voorbeelden | Oefeningen per pakket (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. De parabool in topvorm (LPD 13) | de parabool $y = ax^2$ (remweg, horizontale worp, het getal $a$); de topvorm (verschuiven, tekenen vanuit de top, remmen als parabool in de tijd); het voorschrift bij een grafiek (top en één punt, in een situatie); van topvorm naar veelterm | 10 | 2, 8, 15, 6 |
| 2. Kenmerken en vergelijkingen (LPD 14 en 15) | kenmerken uit de topvorm, het aantal nulwaarden, kenmerken met ICT; de vergelijking $a(x - p)^2 + q = 0$, in een situatie, $f(x) = c$, grafisch oplossen; problemen (een optimum, terug naar het probleem); Extra: de vorm $ax^2 + bx + c$ (symmetrieas $x = -\frac{b}{2a}$, discriminant) | 14 | 2, 10, 15 (met de praktijkopdracht), 7 |

Samen 24 voorbeelden en 65 oefeningen per pakket. Opdrachten: hoofdstuk 1 acht van niveau 1, acht van niveau 2, twee van niveau 3; hoofdstuk 2 zes, elf en twee (telkens over beide pakketten samen; elk pakket ziet er drie eigen per hoofdstuk).

Elk hoofdstuk heeft een Probleem dat terugkomt in een voorbeeld *Terug naar het probleem* (een kabel boven een rijweg met een kraan; een paraboolvlucht voor gewichtloosheid), een Start (Opwarmer en Verken), korte oefeningen na elk stuk leerstof, Opdrachten, Test jezelf met herhaalschema en, in de zelfstudieversie, een opdracht voor een eigen samenvatting. De leerkrachtenversie heeft per hoofdstuk twee noten: de doelen, en de link met de praktijkvakken met een woord over differentiatie.

## Keuzes

- **Opbouw D/A:** situatie en uitgewerkt voorbeeld eerst, dan de regel. Geen bewijzen: de formule voor de symmetrieas komt uit twee punten op dezelfde hoogte, de discriminant staat er zonder afleiding. Elke werkwijze heeft de ICT-stappen (GeoGebra, TI en Casio). Veel figuren: bijna elk voorbeeld heeft een grafiek naast de stappen, en de tekenopdrachten hebben een figuur in de uitwerking.
- **Leerplan:** LPD 13 (topvorm, grafiek en voorschrift in beide richtingen, invloed van $a$, $p$ en $q$) in hoofdstuk 1; LPD 14 (kenmerken, bij de algemene vorm grafisch met ICT) en LPD 15 ($a(x - p)^2 + q = 0$ algebraïsch) in hoofdstuk 2. De nummers zijn in beide pakketten dezelfde, dus `\doelen` zonder `\alleenvoor`.
- **Extra en GO!:** de algemene vorm met de formule voor de symmetrieas en de discriminant is in het KOV-leerplan een extra. Het staat als sectie 4 *Extra* in hoofdstuk 2, met eigen korte oefeningen (`h2-topformule`, `h2-discr`) en één testvraag (`h2-t7`), allemaal met *Extra* in de opgave. Bij GO! hoort het wel bij de leerstof (een eigen doel bij 06.10), net als het grafisch oplossen (sectie 2.4, voor beide koepels leerstof); de noten voor de leerkracht zeggen dat. Het uitwerken van de topvorm tot een veelterm (1.4) staat wel in de gewone leerstof: het is kort, en het verklaart de formules uit de praktijkvakken.
- **Contexten:** gemengd uit de richtingen van beide pakketten, met echte eenheden. In beide: remweg en stopafstand, transportband, sproeier en kabel op een werf, loods met stalen spanten, bestelwagen en tram die remmen, balk met buigmoment, vermogen van een bron, blusmonitor, fotometer met kalibratiecurve, enzym en pH, zonnepaneel, vrachtwagen en verbruik, paraboolvlucht. Elk pakket heeft daarnaast eigen opdrachten (`pakketten:` in de YAML): 6 spiegel van een schijnwerper, kabel in de zomer, sprong in een game, verwarmingselement van een boiler, balk van 5 m, verkeersdrempel; 8 centrifuge, tweede-ordereactie, valbuis, tank die leegloopt, enzym en pH, stroming in een buis.
- **Praktijkopdracht:** één per pakket, als laatste `\opdrachtsectie` van hoofdstuk 2. Pakket 6: een centrifugaalpomp voor koelwater (`h2-praktijk-6`): pompcurve, leidingcurve, werkpunt, rendement, een smoorklep, en een advies. Pakket 8: de beste temperatuur voor een melkzuurfermentatie (`h2-praktijk-8`): metingen, een model uit top en punt, grenzen, nauwkeurigheid van de thermostaat, nulwaarden buiten de metingen, extra: kwadratische regressie, en een advies.
- **Afronden:** grenzen in een situatie worden *naar binnen* (veilig) afgerond, en dat staat er telkens bij. Koppels met een decimaal getal krijgen een puntkomma: $(2;\ 4{,}5)$.
- **Macro's (`notatie.tex`):** die van *Functies en verandering*, plus `\parabool` (een parabool in topvorm), `\symas` (de symmetrieas), `\toppunt` (de top met een label) en `\stapjes` (de stappen 1 opzij $a$ omhoog, 2 opzij $4a$ omhoog vanuit de top).

## Na te kijken

- **Modellen en praktijkgetallen, door een vakleerkracht na te kijken:** de remweg $0{,}0055v^2$ (vertraging 7 m/s²) en de natte weg $0{,}0085v^2$; de kabel als parabool in plaats van kettinglijn (verschil kleiner dan 2 mm bij deze doorhang); de vuistregels voor een gat in een balk (`vb:h2-boren`, `h2-o8`: alleen het buigmoment, geen andere bouwregels); het rendement en de curven van de pomp (`h2-praktijk-6`: een eenvoudig model, en de vraag of een smoorklep echt zuiniger is, staat als vraag voor de praktijkles); de getallen van de fermentatie (`h2-praktijk-8`) en het enzymmodel (rond het optimum, met de nulwaarden als kritische vraag); het rendement van een zonnepaneel per hellingshoek (`h2-optimum`); de stroming in een buis (`h2-o13`: het parabolische profiel van een laminaire stroming).
- **De paraboolvlucht:** de getallen ($-4{,}9(t - 11)^2 + 8500$, 7800 m) liggen in de buurt van echte vluchten, maar zijn niet van één bepaalde vlucht.
- **Bladspiegel:** halve pagina's aan het einde van een sectie. In hoofdstuk 1 staat de laatste korte oefening alleen op een pagina voor de Opdrachten. Opdrachten met een figuur naast de tekst beginnen iets onder het nummer. Twee Overfull van minder dan 2 pt (0,6 pt in het kader van een Probleem, 1,8 pt in hoofdstuk 1).
- **GO!:** de doelen van GO! zijn voor D/A B+S nog niet gekoppeld: de leerkrachtenversie met `--koepel GO` toont de KOV-nummers met de vermelding dat er geen GO!-doel gevonden is.
- **Niet gedaan:** feedback van axiomath.be is niet opgehaald; de afdruk op de schoolkopieerder en het gebruik in de klas zijn niet getest.

## Controle

Elk getal in de tekst, de antwoorden en de uitwerkingen is nagerekend met een eigen script (tabellen, toppen, nulwaarden, oplossingen van vergelijkingen, discriminanten, werkpunten, de regressie), en de grafieken komen uit hetzelfde voorschrift als de antwoorden. Beide pakketten zijn gebouwd (handboek, numerieke en uitgewerkte oplossingen, leerkracht, zelfstudie, en de leerkrachtenversie met `--koepel GO`) zonder fouten of ongedefinieerde verwijzingen. De pagina's zijn bekeken als PNG: alle pagina's van pakket 6, steekproeven van pakket 8, de oplossingen en de leerkrachtenversie.
