# Vectoren: bron

De bron van het handboek *Vectoren* voor de dubbele finaliteit (D/A), pakket 6, 7 en 8. De hoofdstukken (`hoofdstukken/`), de oefeningen (`oefeningen/*.yaml`) en de eigen macro's (`notatie.tex`) staan hier één keer. De mappen per pakket kiezen de hoofdstukken:

| Pakket | Map | Hoofdstukken | Leerplan |
|---|---|---|---|
| 6 D/A B+S | [6 …/Meetkunde/Vectoren](<../../6 Bouw, Elektro, Auto, ICT e.a. (D-A B+S)/Meetkunde/Vectoren/>) | 1-2 | III-WisS-da, LPD 5 |
| 7 D/A B+S' | [7 …/Meetkunde/Vectoren](<../../7 Crossmedia, Dentaal, Grafimedia, Optiek e.a. (D-A B+S')/Meetkunde/Vectoren/>) | 1-2 | III-WisS'-da, LPD 5 |
| 8 D/A B+S'' | [8 …/Meetkunde/Vectoren](<../../8 Biotechnologische en chemische technieken (D-A B+S'')/Meetkunde/Vectoren/>) | 1-2 | III-WisS''-da, LPD 5 |

Pakket 5 heeft dit onderwerp niet. De 2de graad heeft een eigen handboek *Vectoren* (vectoren tekenen, kop-staartregel, parallellogramregel, veelvoud): dat is voorkennis, en hoofdstuk 1 herhaalt het kort met componenten. Uit die bron is niets overgenomen (andere contexten, andere opgaven, andere figuren).

Status: eerste versie, nog na te lezen door een leerkracht.

## Hoofdstukken

| Hoofdstuk | Secties | Voorbeelden | Oefeningen per pakket (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Rekenen met vectoren (LPD 5, eerste deel) | vectoren met coördinaten (een pijl met twee getallen, van een punt naar een punt); optellen en aftrekken (verplaatsingen na elkaar, de parallellogramregel met componenten, het verschil); een vector vermenigvuldigen met een getal (en combinaties); krachten en snelheden (resultante en evenwicht, snelheden samenstellen, terug naar het probleem) | 11 | 2, 6, 16, 6 |
| 2. Norm en componenten (LPD 5, tweede deel) | de grootte van een vector (de norm, de afstand tussen twee punten); grootte en richting (de richtingshoek in de vier kwadranten); ontbinden in componenten (uit grootte en hoek, met de horizontale of de verticale; krachten op een helling, ook in procent); evenwicht en snelheden (krachten in evenwicht, terug naar het probleem, bijsturen in wind of stroming) | 14 | 2, 7, 18 (met de praktijkopdracht), 6 |

Samen 25 voorbeelden en 63 oefeningen per pakket. Opdrachten: hoofdstuk 1 zes van niveau 1, acht van niveau 2, twee van niveau 3; hoofdstuk 2 vier, twaalf en twee (per pakket, met de drie eigen opdrachten per hoofdstuk en de praktijkopdracht).

Elk hoofdstuk heeft een Probleem dat terugkomt in een voorbeeld *Terug naar het probleem* (een drone die in de wind terug moet naar haar startpunt; een luidsprekercluster aan twee staalkabels met kettingtakels van 250 kg), een Start (Opwarmer en Verken), korte oefeningen na elk stuk leerstof, Opdrachten, Test jezelf met herhaalschema en, in de zelfstudieversie, een opdracht voor een eigen samenvatting. De leerkrachtenversie heeft per hoofdstuk twee noten (de doelen, en de link met de praktijkvakken met een woord over differentiatie) en een noot bij elk Terug naar het probleem en bij de Praktijkopdracht.

## Keuzes

- **Opbouw D/A:** situatie en uitgewerkt voorbeeld eerst, dan de regel in een kader. Geen bewijzen; de formules $\norm{\vect{v}} = \sqrt{v_x^2 + v_y^2}$ en $\abs{v_x} = \norm{\vect{v}}\cos\alpha$ komen uit de rechthoekige driehoek. Elke werkwijze heeft de ICT-stappen: GeoGebra (`Vector(A, B)`, `Lengte(v)`, `Hoek(v)`, `(1800; 240°)`, `x(v)`, `y(v)`), TI-84 (`R▸Pr`, `R▸Pθ`, `P▸Rx`, `P▸Ry`) en Casio (`Pol`, `Rec`), en een rekenblad met een kolom per component. Veel figuren: bijna elk voorbeeld heeft een figuur naast de stappen, en de tekenopdrachten hebben een figuur in de uitwerking.
- **Leerplan:** alleen LPD 5 (vectoren in het vlak met coördinaten: som, veelvoud, norm, ontbinden met sinus en cosinus, grootte en richtingshoek uit de componenten, in contexten met krachten, snelheden en verplaatsingen). Het nummer is in de drie pakketten hetzelfde, dus `\doelen{5}` zonder `\alleenvoor`. Geen scalair product, geen vergelijkingen van rechten, geen bewijzen met vectoren.
- **De richtingshoek:** tussen $0^\circ$ en $360^\circ$, gevonden uit de scherpe hoek $\beta$ met de $x$-as en een schets ($\beta$, $180^\circ - \beta$, $180^\circ + \beta$, $360^\circ - \beta$). De goniometrische cirkel is geen voorkennis: de tekens komen uit de figuur. De rekenmachine en GeoGebra rekenen daarna met de richtingshoek.
- **Ontbinden volgens twee richtingen** doen we alleen waar het licht kan: langs en loodrecht op een helling, en bij twee symmetrische kabels. Twee willekeurige richtingen (twee kabels die niet symmetrisch zijn, een stelsel) staan alleen in een opdracht van niveau 3 (`h2-o13`).
- **Contexten:** gemengd uit de richtingen van de drie pakketten, met echte eenheden en $g = 9{,}81$ N/kg. In alle drie: drone op een bouwwerf, heftruck in een magazijn, transportrobot, sleepboten, paskruisjes op een drukpers, een sprite in een game, hijsring en lamp aan kabels, loopkat van een bovenloopkraan, tui van een mast, kruk, rolcontainer op een laadbrug, bestelwagen op een oprit, werflamp aan een gevel, luidsprekercluster, boorgaten in een plaat, blusmonitor, uithangbord over een straat, weerballon, bridle met werklast. Elk pakket heeft daarnaast drie eigen opdrachten per hoofdstuk (`pakketten:` in de YAML): 6 CNC-frees, paal met leidingen, vliegtuig in de wind, dakkeper, tui van een verlichtingsmast, zijwind bij de landing; 7 etiketten op een drukvel, beugel en elastiekje op een tand, decentratie van brillenglazen, elastiekje op een hoektand, rolstoel op een oprit, bril op de neuspads; 8 pipetteerrobot boven een 96-putjesplaat, meetboei op een rivier, tweedimensionale dunnelaagchromatografie, centrifuge met vaste hoek, staalnamefles in de stroming, vat op een oprijplaat.
- **Praktijkopdracht:** één per pakket, als laatste `\opdrachtsectie` van hoofdstuk 2, op een nieuwe pagina. Ze gebruikt beide hoofdstukken. Pakket 6: een hijsklus met een torenkraan en een kettingsprong met twee parten (`h2-praktijk-6`): de weg van de last, de kracht in een part bij 3,0 m, 3,5 m en de kortste lengte, en een advies. Pakket 7: de sprong van een bal in een 2D-game (`h2-praktijk-7`): positie en snelheid beeld per beeld in een rekenblad, het hoogste punt, de botsing, de bots en een ontwerpvraag. Pakket 8: een staalname op een rivier (`h2-praktijk-8`): oversteken zonder en met bijsturen, een meetboei die afdrijft, en een advies.
- **Notatie:** koppels met een komma, $(4, 3)$; met een decimaal getal een puntkomma, $(0{,}8;\ 0{,}5)$ (`\vc` en `\vcd`). De componenten heten $v_x$ en $v_y$, de grootte van een kracht $F$ of $\norm{\vect{F}}$, de evenwijdige component op een helling $F_{/\!/}$.
- **Macro's (`notatie.tex`):** `\vect`, `\norm`, `\vc`, `\vcd`, `\nulvec`, de omgevingen `stappenvrij` (met een wiskundekolom die niet afbreekt: is ze te smal, dan geeft LaTeX een Overfull) en `\naast`, de TikZ-stijlen `vector`, `vectorb`, `som`, `hulpvector`, `hulplijn`, en `\ruitjes`, `\rooster`, `\punt`, `\hoekboog`, `\rechtehoek`.

## Na te kijken

- **Praktijkgetallen, door een vakleerkracht na te kijken:** de vuistregel van riggers (hoek tussen twee parten liefst onder $90^\circ$, nooit boven $120^\circ$) in `vb:h2-terug`, `h2-o14` en `h2-praktijk-6`; de werklast per part van een kettingsprong (in de opgave staat 1,6 ton bij een rechte trek; echte tabellen geven de werklast per hoek, dat kan een leerkracht erbij nemen); de getallen van de decentratie en de boxing-maat bij brillenglazen (`h1-p7-decentratie`); de orthodontische krachten (1,5 N, hoogstens 0,5 N loodrecht, `h1-p7-tand`, `h2-p7-elastiek`); de RCF van 12 000 $g$ en de hoek van de rotor (`h2-p8-centrifuge`, een vereenvoudigd model); de grens van 20 knopen zijwind (`h2-p6-zijwind`, verschilt per toestel); de steek van 9 mm van een 96-putjesplaat (`h1-p8-wellplaat`); de opstelling van de tweedimensionale DLC (`h1-p8-dlc`); de neuspads van een bril als twee symmetrische steunpunten (`h2-p7-bril`, de oren zijn verwaarloosd).
- **ICT:** de namen van de commando's in GeoGebra (Nederlandse versie: `Vector`, `Lengte`, `Hoek`, `x(v)`, `y(v)`) en op de TI-84 (`2nd ANGLE`, `R▸Pr`, `P▸Rx`) en de Casio (`Pol`, `Rec`) zijn niet op een toestel nagekeken.
- **Bladspiegel:** halve pagina's aan het einde van een sectie of voor een groot voorbeeld; de Praktijkopdracht begint met `\clearpage` op een nieuwe pagina. Eén Overfull van 0,6 pt in het kader van een Probleem (gedeelde opmaak).
- **GO!:** de doelen van GO! zijn voor D/A nog niet gekoppeld: de leerkrachtenversie met `--koepel GO` toont de KOV-nummers met de vermelding dat er geen GO!-doel gevonden is.
- **Niet gedaan:** feedback van axiomath.be is niet opgehaald; de afdruk op de schoolkopieerder en het gebruik in de klas zijn niet getest.

## Controle

Elk getal in de tekst, de antwoorden en de uitwerkingen is nagerekend met een eigen script (sommen, veelvouden, normen, richtingshoeken, componenten, hellingen, evenwichten, de bal in de game beeld per beeld), en de figuren zijn getekend met dezelfde getallen. De drie pakketten zijn gebouwd (handboek, numerieke en uitgewerkte oplossingen, leerkracht, zelfstudie, en de leerkrachtenversie met `--koepel GO`) zonder fouten of ongedefinieerde verwijzingen. De pagina's zijn bekeken als PNG: alle pagina's van pakket 6, steekproeven van pakket 7 en 8, de oplossingen en de leerkrachtenversie.
