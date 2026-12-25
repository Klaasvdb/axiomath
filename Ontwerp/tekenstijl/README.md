# Tekenstijl voor Fysica en Chemie

Zachte, ingekleurde lijntekeningen die deels echt lijken, maar vooral getekend zijn. Hier staan de stijlregels, tien voorbeelden (zes voor fysica, vier voor chemie) en de uitleg bij elk onderdeel. Eerste versie, 24 december 2026. **Het team keurt de stijl goed vóór er hoofdstukken komen.** Alles is eigen werk.

De onderdelen zelf (een katrol, een buret ...) staan in [`Studiemateriaal/proeven/teken.js`](../../Studiemateriaal/proeven/teken.js), samen met die van de eerste proeven. Zo is er één bibliotheek, voor papier en voor het scherm. Maak er geen kopie van.

| Bestand | Inhoud |
|---|---|
| `voorbeelden.js` | De tien voorbeelden, elk met de berekening in commentaar: de helling, de katrollen en de veer uit de proeven, en zeven nieuwe. Ook de kaders *Pijlen en lijnen* en *Kleuren* |
| `overzicht.tex` | Het overzichtsblad: alles op ware grootte op een A3 |
| `klein.tex` | Dezelfde tekeningen op 6 cm breed, op een A4 om te kopiëren |
| `blad.tex` | De preambule van die twee bladen, met de opmaak van de handboeken |
| `maak-tekenstijl.py` | Bouwt alles |

## Bouwen

Vanuit de hoofdmap, met Python 3.13 (`pymupdf` en `pillow`), TeX Live, node met `puppeteer-core`, en Chrome:

```
CHROME=... python Ontwerp/tekenstijl/maak-tekenstijl.py
```

De PDF's komen in `pdf/`, en dezelfde bladen als PNG in `beelden/`: in kleur, en in grijs zoals op een schoolkopie (wat waziger, met lichte tinten die wegvallen). Die mappen en `bouw/` staan niet in git.

## De stijl

1. **Getekend, maar meteen herkenbaar.** Laat weg wat niet helpt om de leerstof te zien. Een witte achtergrond, en geen schaduw op de pagina.
2. **Dunne, donkere lijnen** (`INKT`, 1,5 px) die een beetje trillen, alsof ze met de hand getekend zijn. Dat doet `hand`.
3. **Zachte kleuren voor de voorwerpen,** met een licht verloop dat volume geeft. Het licht komt van linksboven. Muur, vloer en plafond zijn een lijn met een beige rand.
4. **Felle kleuren alleen voor de pijlen en voor wat je afleest,** zoals de wijzer van een veerunster.
5. **Kleur is nooit de enige aanduiding.** Een kracht en een component krijgen een letter, een resultante is ook dikker, en een snelheid heeft een open punt. Een vloeistof heeft vooraan een donkere lijn. Is een kleur zelf belangrijk, schrijf ze er dan bij (*lichtroze*).
6. **Letters:** 16 px, dat is 9 pt op papier. Grootheden staan schuin (*m*, Δ*l*), eenheden en woorden recht (4 N). Een komma in een kommagetal.
7. **De natuur klopt.** Een kracht vertrekt in haar aangrijpingspunt, en alle krachten in één tekening staan op dezelfde schaal. Een meetinstrument wijst aan wat uit de berekening volgt. Zet die berekening boven de tekening, en laat de code de pijlen en de schalen eruit afleiden.
8. **Deeltekeningen** krijgen (a), (b), (c) eronder, in 17 px.
9. **Grootte:** 50 px is 1 cm op papier. Maak een tekening hoogstens 430 px breed (8,6 cm): dan zijn de letters ook op 6 cm breed nog 6 pt groot, en een index bijna 5 pt.
10. **Eigen werk.** Teken geen figuur na uit een handboek en gebruik geen beeldgenerator.

## Een tekening maken

Een tekening is `[breedte, hoogte, svg]`. Elk onderdeel is een functie die haar maten krijgt en SVG teruggeeft, met x naar rechts en y naar onder:

```js
const T = require('../../Studiemateriaal/proeven/teken.js'), { sub } = require('../../Studiemateriaal/proeven/tonelen.js');
/* Een bol van 3 N aan een veerunster tot 5 N. De bol hangt stil. De pijl: 20 px per newton */
const F = 3, y = 51 + T.haakpunt(F, 5), midden = y + 15 + 24;  // y = het haakje van de bol
module.exports = {
  bol: [160, 340, T.hand(T.plafond(20, 34, 120) + T.haak(80, 34) + T.veerunster(80, 51, F, 5) + T.kogel(80, y, 24, 'rood')) +
    T.pijl(80, midden, 80, midden + 20 * F, 'F' + sub('z'), { stip: 1 })],
};
```

```
CHROME=... node Studiemateriaal/proeven/figuren.js pad/naar/tekeningen.js pad/naar/map
```

Dat maakt `fig-bol.png`, scherp genoeg om af te drukken (381 dpi).

- **Voorwerpen staan in `hand(...)`,** letters, pijlen en dunne lijnen erbuiten: die moeten scherp en recht blijven. `maatcilinder` en `buret` doen dat zelf, want hun getallen staan erbuiten. Zet ze dus niet nog eens in `hand`.
- **Wat later komt, ligt erboven.** Teken iets in een glas vóór het glas, met een doorzichtiger vloeistof (`{ dek: .5 }`), zoals in voorbeeld 6 en 8.
- **Draaien of verplaatsen:** `g(onderdeel, 'translate(100 50) rotate(-25)')`.
- **Een index** maak je met `sub('z')`, een kommagetal met `KM(2.5)`, allebei uit `tonelen.js`.

## Onderdelen voor fysica

| Onderdeel | Plaats en maten |
|---|---|
| `plafond(x, y, b)`, `vloer(x, y, b)` | De lijn begint in (x, y) en is b lang |
| `muur(x, y, h, kant)` | De lijn loopt van (x, y) naar onder. De muur zit rechts ervan, of links met kant −1 |
| `haak(x, y)` | Een haakje aan (x, y). Iets hangt eraan op y + 17 |
| `blok(x, y, b, h, t)` | (x, y) is het midden van de bovenkant, t de tekst erop |
| `bol(x, y, r, k)` | Middelpunt (x, y). De kleur k is `rood`, `blauw`, `schijf` (metaal), `wit` of `grijs` |
| `kogel(x, y, r, k)` | Een bol aan een haakje op (x, y). Het middelpunt ligt op y + 15 + r |
| `gewicht(x, y, b, h, t)` | Een messing gewicht aan een haakje op (x, y), met de massa t erop |
| `veer(x, y1, y2, n, r)` | Van y1 tot y2, met n windingen en straal r. Rekt ze uit, hou n dan gelijk |
| `veerunster(x, y, F, max, tr)` | Het oog hangt op (x, y). Ze wijst F aan op een schaal tot max, en haar haakje zit op y + `haakpunt(F, max)`. Met tr (een SVG-transform) hangt ze schuin of omgekeerd |
| `katrol(x, y, r, draai)` | De as zit op (x, y). `beugel(x, y, tot)` houdt ze vast, tot op hoogte `tot` |
| `touw(d)` | Volgt een SVG-pad. Langs een katrol gaat het door x − r en x + r, met een boog met straal r |
| `helling(x, y, l, h)` | De scherpe hoek ligt op (x, y), de plank is l lang en h hoog. Geeft `{ s, a, b }`: de tekening, de hoek in radialen en de basis |
| `kar(tr, t)` | `translate(x y)` is het punt op de grond tussen de wielen. Het haakje zit 42 verder en 26 hoger |
| `lat(x, y, cm, pxcm)` | Een meetlat met de nul op y |

## Onderdelen voor chemie

| Onderdeel | Plaats en maten |
|---|---|
| `beker(x, y, b, h, vol, kleur, o)` | (x, y) linksonder, vol van 0 tot 1. Voor water is er de kleur `WATER` |
| `erlenmeyer(x, y, b, h, vol, kleur, o)` | Zoals een beker. Vol is 1 tot aan de hals, en de streepjes volgen het volume van een kegel |
| `maatcilinder(x, y, b, h, ml, max, kleur, o)` | (x, y) midden onderaan. De schaal telt van onder naar boven |
| `buret(x, y, h, ml, max, kleur, o)` | (x, y) midden bovenaan, de punt op y + h. De schaal telt van boven naar onder: ml is wat er al uitgelopen is. Met `{ open: 1 }` staat de kraan open |
| `statief(x, y, h, xk, yk, b)` | De voet op (x, y), h hoog. De klem houdt iets met breedte b vast op (xk, yk) |
| `brander(x, y, h, vlam, o)` | (x, y) midden onderaan, vlam is haar lengte (0 is uit). Blauw en heet met de luchtring open, geel met `{ dicht: 1 }` |
| `driepoot(x, y, b, h)` | Met een gaasje. Wat erop staat, staat op y − h |
| `buis(x, y, h, kleur)`, `pipet(x, y, kleur)`, `druppel(x, y, kleur)` | (x, y) is het midden bovenaan, de punt en het midden |
| `deeltjes(x, y, b, h, toestand, k)` | Een potje met (x, y) linksonder. De toestand is `'vast'`, `'vloeibaar'` of `'gas'`, of een eigen lijst zoals in `TOESTAND`: zo beweegt het op een pagina |
| `molecule.water(x, y, s)` | Ook `hydronium`, `hydroxide` en `co2`. O is rood, H wit, C grijs |
| `loep(x, y, r, inhoud)` | De inhoud wordt afgesneden op de cirkel |

De meniscus van water is hol: je leest af op het laagste punt. Een maatcilinder en een buret nemen ook `stap` (tussen de getallen) en `delen` (streepjes per stap) in hun opties.

## Pijlen en lijnen

`pijl(x1, y1, x2, y2, t, o)` loopt tot in (x2, y2), met de letter t bij de punt. Met `stip: 1` staat er een punt in het aangrijpingspunt; `dx`, `dy` en `anker` verplaatsen de letter.

| `soort` | Kleur | Vorm |
|---|---|---|
| geen: een kracht | rood | volle lijn, dichte punt |
| `'component'` | blauw | zoals een kracht |
| `'resultante'` | rood | dik |
| `'snelheid'` | groen | open punt |

| Lijn | Waarvoor |
|---|---|
| `hulp(d)` | Een gestreepte hulplijn langs een SVG-pad |
| `hoek(x, y, r, van, tot, t)` | Een hoek in graden, vanaf rechts en tegen de wijzers van de klok in |
| `naam(x, y, t, px, py)` | Een naam bij (x, y), met een lijn naar (px, py). Een lijst geeft meer regels |

## In een handboek en online

- **Op papier:** zet de tekeningen van een hoofdstuk in één bestand zoals `voorbeelden.js`, en neem de PNG op met `\includegraphics[width=8.4cm]{fig-helling}`. De breedte is het aantal px gedeeld door 50. In `Opmaak/` moet daar niets voor veranderen, maar wie het handboek bouwt, heeft dan ook node en Chrome nodig.
- **Op een pagina:** laad `teken.js` en teken bij elke stand opnieuw, zoals `Studiemateriaal/proeven/fysica.js`. Verander alleen de maten: de veer wordt langer, het water stijgt, de deeltjes bewegen.
- **Een nieuw onderdeel** komt in `teken.js`: een functie met haar plaats en maten als argumenten, met `INKT` en de verlopen uit `defs`. Laat daarna ook de proeven lopen (`maak-proeven.py` en `test-proeven.js`), want die gebruiken dezelfde onderdelen.

Kijk elke tekening na op het beeld zelf, van dichtbij, op 6 cm breed en in grijs. Volgen de pijlen en de schalen de berekening, hangt alles echt aan zijn haakje, en loopt er geen lijn door een letter?

## Nog te beslissen

- **Vectoren.** In de handboeken wiskunde staat er een pijl boven de letter. Hier staat de letter schuin en vet zonder pijl, zoals in de proeven.
- **De zwaartekracht** heet hier *F*<sub>z</sub>, zoals in de proeven. In Vectoren (2de graad) is dat *G*.
- **De versnelling** heeft nog geen eigen soort pijl.
- **De component** is een volle blauwe pijl, zoals in de proeven. In grijs zie je het verschil met een kracht dus alleen aan de letter. Gestreept kan al, met `streep: 1`.
- **De pijlen bij de katrollen** (voorbeeld 2, uit de proeven) tonen alleen de richting. Bij (b) trek je half zo hard als bij (a), maar de pijl is bijna even lang. Dat past niet bij regel 7.
- **Griekse letters en kleine cijfers** (α, θ, Δ, ₀, ⁺) zitten niet in `source-sans-3.woff2`. De browser neemt dan een ander lettertype, en welk, dat hangt af van de computer. Een index kan met `sub('0')`. De α en de θ staan wel in `axiomath-wiskunde-cursief.woff2`, de Δ niet.
