# Kernvaardigheden 3de jaar: bron

Bron van de bundel kernvaardigheden voor het 3de jaar van de 2de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (de delen "2de graad" en "Kernvaardigheden"). Eén bron voor zeven handboeken: de doorstroom (pakket 1-5) en de dubbele finaliteit (pakket 6-7). Wat per pakket verschilt, staat erin met `\alleenvoor` in de hoofdstukken en `pakketten:` in de oefeningen (zie "Eén bron per cursus" in `Opmaak/README.md`). Alle opgaven, teksten en figuren zijn eigen werk: nieuwe opgaven, ook waar een vaardigheid al in de bundel van het 4de jaar staat. Status: eerste versie, nog na te lezen.

Een bundel kernvaardigheden is vooral drill: per hoofdstuk één pagina *Wat je moet kennen* (theoriekader, klassieke fouten, een of twee korte voorbeelden), daarna grote *Oefenbundels* (eerst per soort, dan gemengd, klassieke fouten en denkopgaven) en *Test jezelf* met *Fout? Herhaal*.

| Hoofdstuk | Bestand | Herhaalt | Pakketten |
|---|---|---|---|
| 1. Breuken en negatieve getallen | `hoofdstukken/01-breuken-en-negatieve-getallen.tex` | 1ste graad, Reële getallen H1 (decimale vormen) | 1-7 |
| 2. Machten en wetenschappelijke notatie | `hoofdstukken/02-machten.tex` | Reële getallen H2 | 1-7 |
| 3. Vierkantswortels | `hoofdstukken/03-vierkantswortels.tex` | Reële getallen H3 | 1-7 |
| 4. Rekenen met letters | `hoofdstukken/04-rekenen-met-letters.tex` | 1ste graad (veeltermen, merkwaardige producten) | 1-7 |
| 5. Vergelijkingen en formules | `hoofdstukken/05-vergelijkingen.tex` | Eerstegraadsvergelijkingen | 1-7 |
| 6. Verhoudingen en gelijkvormigheid | `hoofdstukken/06-gelijkvormigheid.tex` | 1ste graad (verhoudingen), Gelijkvormigheid | 1-7 |
| 7. Pythagoras en driehoeksmeting | `hoofdstukken/07-driehoeksmeting.tex` | Driehoeksmeting | 1-5 |
| 8. Stelsels | `hoofdstukken/08-stelsels.tex` | Stelsels | 1-5 |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de macro's in `notatie.tex` (die van de bundel van het 4de jaar, zonder de goniometrische cirkel en Horner).

## Hoofdstukindeling

Het voorstel in de TODO had acht vaardigheden; elk is een hoofdstuk geworden (een cursus had toen hoogstens acht kleuren). Twee aanpassingen:

- **De volgorde.** Gelijkvormigheid staat vóór Pythagoras en driehoeksmeting, en Stelsels achteraan. Zo volgt driehoeksmeting op gelijkvormigheid (zoals in de README van de graad), en zijn hoofdstuk 7 en 8 net de hoofdstukken die D/A in het 3de jaar niet ziet: pakket 6 en 7 krijgen hoofdstuk 1-6 met dezelfde nummers en kleuren, zonder hernummering.
- **Titels.** "Rekenen met letters" (met de merkwaardige producten erin) en "Vergelijkingen en formules" (met de ongelijkheden erbij), omdat de volledige titels niet op de hoofdstukband passen.

## Per pakket

Een bundel drilt alleen wat het pakket ziet: in een handboek van het 3de jaar van dat pakket (Reële getallen, Eerstegraadsvergelijkingen, Functies, Stelsels, Gelijkvormigheid, Driehoeksmeting, ...) of in de 1ste graad. Afgetoetst aan `handboek.tex` (welke hoofdstukken), de README van de graad (het jaar per finaliteit) en `\alleenvoor` en `pakketten:` in de bronnen van Reële getallen, Eerstegraadsvergelijkingen, Gelijkvormigheid, Driehoeksmeting en Stelsels. Verschilt een bundel, dan staat er in de bank een **variant met hetzelfde id** (bv. `h2-o3` voor 2-5 en voor 1, 6, 7), zodat de voorbeelden en *Fout? Herhaal* in elk pakket naar een bestaande oefening wijzen.

| Hoofdstuk | 5 B+S'' | 4 B+S | 2 B+ en 3 B+S' | 1 Basis | 6 D/A Basis, 7 D/A B+S |
|---|---|---|---|---|---|
| 1. Breuken en negatieve getallen | volledig | volledig | volledig | volledig | volledig, met contexten uit de richting |
| 2. Machten | met letters in de exponent | zonder letters in de exponent | idem | lichtere bundel regels met letters | als 1, met contexten uit de richting |
| 3. Vierkantswortels | met de toegevoegde en derdemachtswortels | met $\sqrt{a^2} = \lvert a\rvert$ | met merkwaardige producten met wortels | wortels vergelijken in plaats van merkwaardige producten | als 1 |
| 4. Rekenen met letters | volledig | volledig | volledig | volledig | volledig |
| 5. Vergelijkingen en formules | met derde macht, stelsel van ongelijkheden en lenzenformule | met parameter, dubbele ongelijkheden, letter twee keer | zonder die uitbreidingen | als 2-3 | als 2-3, met formules uit de richting |
| 6. Verhoudingen en gelijkvormigheid | met metrische betrekkingen | met homothetie ($k < 0$) | gelijkvormige driehoeken | als 2-3 | alleen verhoudingen, schaal en factor $k$ (LPD 8), met contexten |
| 7. Pythagoras en driehoeksmeting | met exacte waarden | met exacte waarden en complementaire hoeken | met Pythagoras exact (wortels) | zonder exacte wortels | – (4de jaar) |
| 8. Stelsels | met parameter | volledig | volledig | zonder breuken met een som in de teller | – (4de jaar) |
| **Opgaven** (deelvragen) | 1328 | 1273 | 1217 | 1207 | 957 |
| **Oefeningen**, waarvan test | 156, 39 | 149, 39 | 142, 38 | 141, 38 | 105, 29 |
| **Pagina's** handboek | 49 | 48 | 45 | 46 | 35 |

Een opgave zonder deelvragen telt als één. Per hoofdstuk: pakket 5 182, 165, 170, 174, 206, 142, 163, 126; pakket 4 182, 153, 152, 174, 195, 134, 163, 120; pakket 2 en 3 182, 153, 142, 174, 171, 126, 149, 120; pakket 1 182, 150, 144, 174, 171, 126, 140, 120; pakket 6 en 7 190, 158, 144, 174, 179, 112.

### Waarom, per hoofdstuk

1. **Breuken en negatieve getallen.** Leerstof van de 1ste graad (rekenen met rationale getallen) en van Reële getallen hoofdstuk 1 (decimale vormen en repeterende decimalen omzetten, LPD 5-6), in elk pakket gelijk. Pakket 6-7 krijgen er een contextbundel uit de richting bij (`h1-o13`: recept, plank zagen, koelcel, bout in duim), omdat het leerplan D/A veel contexten uit de richting vraagt.
2. **Machten en wetenschappelijke notatie.** Reële getallen hoofdstuk 2 (LPD 7) staat in elk pakket, ook D/A. Daar heeft pakket 2-5 een zwaardere drill met de rekenregels en pakket 5 letters in de exponent: `h2-o3` heeft een lichtere variant voor 1, 6, 7 (met de testvraag `h2-t2`), `h2-o8` staat alleen in 5. Contexten uit de richting voor 6-7: `h2-o13`. De grootteorde is de macht van 10 in de wetenschappelijke notatie, zoals in Reële getallen.
3. **Vierkantswortels.** Reële getallen hoofdstuk 3 (LPD 7). In elk pakket: uit het hoofd, schatten zonder en benaderen met ICT, vereenvoudigen, rekenregels, optellen, de noemer wortelvrij met één term. Merkwaardige producten met wortels (`h3-o9`) in 2-5, $\sqrt{a^2} = \lvert a\rvert$ (`h3-o10`) in 4-5, de toegevoegde (`h3-o11`, voorbeeld 2b) en derdemachtswortels (`h3-o12`, extra bij LPD 7) alleen in 5. Pakket 1, 6, 7 krijgen een bundel wortels vergelijken (`h3-o16`). Testvraag `h3-t4` heeft twee varianten, `h3-t5` staat alleen in 4 en 5 (verschillend). Contexten zonder Pythagoras, want D/A ziet die pas in het 4de jaar.
4. **Rekenen met letters.** Leerstof van de 1ste graad, nodig in Eerstegraadsvergelijkingen, Functies en Stelsels: in elk pakket dezelfde bundels. Geen ontbinden in factoren: dat staat in de bundel van het 4de jaar.
5. **Vergelijkingen en formules.** Eerstegraadsvergelijkingen staat in elk pakket in het 3de jaar. De verschillen volgen de README daarvan: parameter (`h5-o12`), dubbele ongelijkheden (`h5-o13`) en de letter twee keer (`h5-o14`) in 4-5; de derde macht, de lenzenformule en een stelsel van ongelijkheden (`h5-o15`, `h5-o16`) alleen in 5. Formules uit de richting (`h5-o17`: btw, cateraar, Ohm, vermogen, beton) voor 6-7.
6. **Verhoudingen en gelijkvormigheid.** Verhoudingen en evenredigheden zijn 1ste graad; schaal en de factor $k$ voor lengte, oppervlakte en volume zijn LPD 8 in elk pakket. Gelijkvormige driehoeken (LPD 9: kenmerken, de evenwijdige, de zandloper, hoogtes met schaduwen) alleen in 1-5, want D/A heeft in Gelijkvormigheid alleen LPD 8. De homothetie met een negatieve factor (`h6-o13`) in 4-5, de metrische betrekkingen (`h6-o14`) in 5. Pakket 6-7 krijgen in de plaats twee contextbundels (`h6-o11`, `h6-o16`), een eigen voorbeeld 2 (een bouwplan) en eigen varianten van `h6-o17` en `h6-t4`.
7. **Pythagoras en driehoeksmeting.** Driehoeksmeting staat in de doorstroom in het 3de jaar, in D/A in het 4de: dit hoofdstuk staat alleen in 1-5. Pythagoras exact met vereenvoudigde wortels (`h7-o3`) in 2-5, zoals de opdracht in Driehoeksmeting; de exacte waarden voor $30^\circ$, $45^\circ$, $60^\circ$ en de complementaire hoeken (`h7-o11`, en een tabel in het kader) alleen in 4-5.
8. **Stelsels.** In de doorstroom 3de jaar, in D/A 4de jaar: alleen 1-5. Breuken met een som in de teller in 2-5 (pakket 1 een variant van `h8-o7` en `h8-t2` met eenvoudige breuken), een parameter (`h8-o10`) alleen in 5, zoals in Stelsels.

## Na te kijken

- **De verdeling per pakket** volgt het voorstel in de TODO, getoetst aan de handboeken van het 3de jaar. Ze is nog niet met een leerkracht besproken.
- **Aantal opgaven.** Meer dan de richtwaarde van 800-1000 in de doorstroom (1207 tot 1328, door acht hoofdstukken in plaats van zeven en grote bundels in hoofdstuk 1, 4 en 5), al zijn de grootste bundels na de eerste bouw al ingekort (71 deelvragen minder). D/A zit met 957 binnen de richtwaarde. Verder inkorten kan zonder gaten in *Fout? Herhaal* door de bundels van 15-20 deelvragen te verkleinen.
- **D/A.** De handboeken van pakket 6 en 7 bestaan nog niet; de afbakening volgt de README van de graad (3de jaar: Reële getallen, Eerstegraadsvergelijkingen, Functies, Gelijkvormigheid met alleen LPD 8, Statistiek). Eerstegraadsongelijkheden staan erin (`h5-o5`, `h5-o6`, `h5-t3`), zoals in de bundel van het 4de jaar, maar Eerstegraadsvergelijkingen heeft in D/A maar twee doelen: horen ongelijkheden erbij? Zo niet, zet `pakketten: [1, 2, 3, 4, 5]` bij `h5-o5` en `h5-o6` en geef D/A een andere testvraag 3. Zien pakket 6-7 schaal bij oppervlakte en volume (`h6-o11`)? LPD 8 noemt het effect op oppervlakte en volume, dus waarschijnlijk wel.
- **Didactische keuzes zonder leerplaneis.** Letters in de exponent (5), de lichtere bundel met letters (1, 6, 7), wortels vergelijken (1, 6, 7), merkwaardige producten met wortels (2-5): ze volgen de keuzes in Reële getallen, niet het leerplan. `h4-o8` p is $(x + 2)^3$, een stap verder dan de merkwaardige producten van de 1ste graad.
- **Exacte antwoorden in pakket 1.** In hoofdstuk 7 hebben een paar opgaven van de grondformule en de denkopgaven een exact antwoord met een wortel ($\tfrac{2\sqrt2}{3}$, $5\sqrt2$). Pakket 1 kent het vereenvoudigen van wortels uit Reële getallen, maar niet de opdracht met Pythagoras exact: na te kijken.
- **Het aantal oplossingen met de rico's** (`h8-o8`) gebruikt Functies. Na te kijken als een school Stelsels vóór Functies geeft.
- **Notatie.** Oplossingen als "$x = 3$", "geen oplossing", "elk getal"; ongelijkheden als "$x > 5$" en intervallen in de Vlaamse notatie ($]3, +\infty[$); stelsels als koppel $(2, -1)$ of in woorden "geen oplossing (strijdig)". Het handboek gebruikt ook $V = \ldots$. Zijden op $0{,}01$, hoeken op $0{,}1^\circ$ (decimale graden), graden-minuten-seconden alleen in `h7-o12`. Verhoudingen als $2 : 3$.
- **Contexten met eigen gekozen getallen**: temperaturen, saldo, pizza, duiker (hoofdstuk 1); lichtsnelheid, stofkorrel, bacteriën, harde schijf, koperdraad (2); vierkanten en tegels (3); tuinpad, balk (4); taxi, jas met korting, fietsverhuur, btw, Ohm (5); foto's, betonmengsel 1 : 2 : 3, maquettes, bouwplan, schaduwen, A4-blad (6); ladder van 4,5 m onder $70^\circ$, weg die 48 m stijgt over 600 m, toren, klif, rolstoelhelling van hoogstens 5 % (een vuistregel), vlieger (7); snoepwinkel, fietsen en driewielers, koffiebrander, taxitarieven (8). Alle getallen zijn verzonnen of afgerond.
- **Uitwerkingen.** Elke deelvraag heeft een antwoord, maar alleen een uitwerking waar een stap niet vanzelf spreekt.
- **Voorkant.** Eigen motief `g2-kernvaardigheden-3` (zelfde schilderij als het 4de jaar): $\tfrac23 - \tfrac34 = -\tfrac1{12}$, $(-2)^3 = -8$ en $\sqrt{18} = 3\sqrt2$, leerstof die elk pakket (1-7) in het 3de jaar ziet.

## Controle

Alle antwoorden zijn met SymPy berekend of opgegeven en nagerekend, met een script per hoofdstuk (niet in de repo): de opgave wordt als LaTeX ingelezen en uitgerekend (waarde, uitwerken, vergelijking met `solve`, ongelijkheid, stelsel), het antwoord in LaTeX gezet en opnieuw ingelezen en vergeleken; omvormingen met `solve`; contexten, decimale vormen en verhoudingen met exacte breuken; afgeronde zijden en hoeken met de rekenmachinewaarden (half naar boven afgerond). Met de hand nagekeken: een tiental uitlegvragen in de waar-of-fout- en denkbundels. Alle zeven handboeken bouwen zonder fouten en zonder `??`; elk schema *Fout? Herhaal* wijst naar oefeningen van dat pakket. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
