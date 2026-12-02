# Kernvaardigheden 4de jaar: bron

Bron van de bundel kernvaardigheden voor het 4de jaar van de 2de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) (de delen "2de graad" en "Kernvaardigheden"). Eén bron voor zeven handboeken: de doorstroom (pakket 1-5) en de dubbele finaliteit (pakket 6-7). Pakket 5 (B+S'') is de volle bundel; de andere pakketten krijgen een lichtere bundel, met `\alleenvoor` in de hoofdstukken en `pakketten:` in de oefeningen (zie "Eén bron per cursus" in `Opmaak/README.md`). Alle opgaven, teksten en figuren zijn eigen werk. Status: eerste versie, nog na te lezen.

Een bundel kernvaardigheden is vooral drill: per hoofdstuk één pagina *Wat je moet kennen* (theoriekader, klassieke fouten, een of twee korte voorbeelden), daarna grote *Oefenbundels* en *Test jezelf*.

| Hoofdstuk | Bestand | Herhaalt |
|---|---|---|
| 1. Machten en wortels | `hoofdstukken/01-machten-en-wortels.tex` | Reële getallen |
| 2. Merkwaardige producten | `hoofdstukken/02-merkwaardige-producten.tex` | 1ste graad, kwadraat afsplitsen |
| 3. Ontbinden in factoren | `hoofdstukken/03-ontbinden.tex` | 1ste graad, Tweedegraadsfuncties, Veeltermen |
| 4. Breuken | `hoofdstukken/04-breuken.tex` | 1ste graad, rationale vormen |
| 5. Vergelijkingen | `hoofdstukken/05-vergelijkingen.tex` | Eerstegraadsvergelijkingen, Tweedegraadsfuncties |
| 6. Goniometrische getallen | `hoofdstukken/06-goniometrische-getallen.tex` | Driehoeksmeting, Goniometrie |
| 7. Stelsels | `hoofdstukken/07-stelsels.tex` | Stelsels |

De oefeningen staan in `oefeningen/*.yaml` (zie `Opmaak/oefeningenbank.py`), de macro's in `notatie.tex` (die van Goniometrie, met `\horner` uit Veeltermen en `\stelsel` uit Stelsels).

## Per pakket

Een bundel drilt alleen wat het pakket zelf ziet: in een handboek van de 2de graad van dat pakket, of in de 1ste graad. Afgetoetst aan `handboek.tex` (welke hoofdstukken) en aan `\alleenvoor` en `pakketten:` in de bronnen van Reële getallen, Eerstegraadsvergelijkingen, Tweedegraadsfuncties, Veeltermen, Driehoeksmeting, Goniometrie en Stelsels. Alle zeven hoofdstukken staan in elk pakket.

Verschilt een bundel voor een lichter pakket, dan staat er in de bank een **variant met hetzelfde id** (bv. `h1-o5` met `pakketten: [5]` en `h1-o5` met `pakketten: [1, 2, 3, 4, 6, 7]`). Zo staat een bundel in elk pakket op dezelfde plaats, en wijzen de voorbeelden en *Fout? Herhaal* naar een oefening die in dat pakket bestaat. Wat een pakket niet ziet, valt weg; waar te weinig drill overbleef, kwamen er eenvoudigere bundels bij.

| Hoofdstuk | 5 B+S'' | 4 B+S | 2 B+ en 3 B+S' | 1 Basis, 6 D/A Basis, 7 D/A B+S |
|---|---|---|---|---|
| 1. Machten en wortels | volledig | zonder de toegevoegde en letters in de exponent | ook zonder $\sqrt{a^2} = \abs{a}$ | ook zonder merkwaardige producten met wortels |
| 2. Merkwaardige producten | volledig | volledig | zonder kwadraat afsplitsen | ook zonder wortels in merkwaardige producten |
| 3. Ontbinden | volledig | zonder groeperen en Horner | ook zonder de discriminant | alleen afzonderen en merkwaardige producten |
| 4. Breuken | volledig | zonder bestaansvoorwaarden, kgv van veeltermen en dubbele breuken | idem, en zonder ontbinden met $a \neq 1$ | getallen, eentermen en cijfernoemers |
| 5. Vergelijkingen | volledig | zonder onbekende in de noemer en hogere graad | idem | eerste graad en $x^2 = a$ |
| 6. Goniometrische getallen | volledig | volledig | rechthoekige driehoek, zonder cirkel en exacte waarden | idem |
| 7. Stelsels | volledig | zonder drie onbekenden en parameter | idem | idem, zonder breuken met een som in de teller |
| **Opgaven** (deelvragen) | 1027 | 991 | 918 | 830 |
| **Oefeningen**, waarvan test | 102, 32 | 97, 32 | 94, 32 | 89, 32 |
| **Pagina's** handboek | 35 | 34 | 34 | 32 |

Een opgave zonder deelvragen telt als één (daarom 1027 en niet de 1023 die hier eerder stond; pakket 5 is niet veranderd). Per hoofdstuk: pakket 1, 6 en 7 182, 153, 99, 98, 118, 100 en 80 opgaven; pakket 2 en 3 182, 153, 119, 134, 150, 100, 80; pakket 4 182, 163, 143, 134, 150, 139, 80.

### Waarom, per hoofdstuk

1. **Machten en wortels.** Reële getallen staat in elk pakket (ook D/A: LPD 5-7). Daar is de noemer wortelvrij maken met de toegevoegde alleen voor pakket 5, $\sqrt{a^2} = \abs{a}$ voor 4-5, merkwaardige producten met wortels voor 2-5 en letters in de exponent voor 5. Varianten: `h1-o5` (alleen een wortel in de noemer), `h1-o7` en `h1-t4` (zonder de toegevoegde), `h1-o8` (zonder $n$ in de exponent), `h1-o10` (andere denkopgaven), `h1-o9` (zonder $\abs{a}$, pakket 1-3, 6, 7), en voor 1, 6, 7 `h1-o6` (vermenigvuldigen en haakjes, zonder merkwaardig product) en `h1-t3`. Voorbeeld 2b is in pakket 1-4, 6, 7 $\frac{15}{2\sqrt5}$.
2. **Merkwaardige producten.** Leerstof van de 1ste graad, dus in elk pakket. Kwadraat afsplitsen (`h2-o8`) staat in Tweedegraadsfuncties alleen voor 4-5. In 1, 6, 7 heeft `h2-o7` alleen breuken en kommagetallen, en `h2-o3` geen wortel.
3. **Ontbinden.** Afzonderen en ontbinden met een merkwaardig product zijn 1ste graad (alle pakketten). De som-productmethode staat in Tweedegraadsfuncties, hoofdstuk 3, en dat hoofdstuk staat alleen in pakket 2-5: pakket 1 heeft alleen $f(x) = ax^2$, D/A heeft geen tweedegraadsfuncties. Ontbinden met de discriminant, $a(x - x_1)(x - x_2)$, is daar `\alleenvoor{4,5}`; groeperen en Horner zijn Veeltermen (pakket 5). Nieuw voor 1-4, 6, 7: `h3-o11` (een merkwaardig product herkennen, of zeggen dat het niet kan). Varianten: `h3-o7` (2-3 zonder $a \neq 1$, 1, 6, 7 zonder som-product), `h3-o9`, `h3-o10`, `h3-t2` en `h3-t3`. Voorbeeld 1b verschilt per groep: Horner (5), de discriminant (4), som-product (2-3), een volkomen kwadraat (1, 6, 7).
4. **Breuken.** Rationale vormen (vereenvoudigen, bestaansvoorwaarden, optellen met veeltermnoemers, dubbele breuken) staan alleen in Veeltermen, hoofdstuk 3, dus pakket 5; geen ander handboek van de 2de graad noemt bestaansvoorwaarden. Pakket 2-4 houden wat met ontbinden en de rekenregels lukt: vereenvoudigen door te ontbinden (`h4-o3`, in 2-3 zonder $a \neq 1$), vermenigvuldigen en delen (`h4-o6`), optellen waarbij je de noemers niet moet ontbinden (variant `h4-o5`). Pakket 1, 6, 7 houden breuken met getallen, eentermen en cijfernoemers, zoals in Eerstegraadsvergelijkingen en bij formules omvormen (variant `h4-o5`, `h4-o9`, `h4-o10`). Nieuw voor 1-4, 6, 7: `h4-o11` (breuken met negatieve getallen en machten). In 1-4, 6, 7 is testvraag 3 een waar-of-fout in plaats van bestaansvoorwaarden.
5. **Vergelijkingen.** Eerstegraadsvergelijkingen, -ongelijkheden en formules omvormen staan in elk pakket. Tweedegraadsvergelijkingen (product-nulregel, discriminant) staan in Tweedegraadsfuncties voor 2-5; pakket 1 en D/A hebben alleen $x^2 = a$ (Reële getallen), dus een variant `h5-o4` met alleen die vorm en een nieuwe bundel `h5-o13` (eerstegraadsvergelijkingen gemengd). De onbekende in de noemer (`h5-o8`) is rationale vormen, vergelijkingen van hogere graad (`h5-o11`) en een parameter bij de discriminant zijn pakket 5. Varianten: `h5-o5` (zonder Horner), `h5-o9` (zonder de lenzenformule, die in Eerstegraadsvergelijkingen alleen in 5 staat), `h5-o10`, `h5-o12` (contexten), `h5-t3` en `h5-t4`.
6. **Goniometrische getallen.** Driehoeksmeting staat in elk pakket (in D/A in het 4de jaar). De exacte waarden voor $30^\circ$, $45^\circ$ en $60^\circ$ staan daar alleen voor 4-5, de goniometrische cirkel, het teken per kwadrant en de verwante hoeken alleen in Goniometrie (4-5). Pakket 4 krijgt dus de volle bundel. Pakket 1-3, 6, 7 krijgen een eigen kader (rechthoekige driehoek, grondformule, Pythagoras, met een figuur) en een eigen voorbeeld (`vb:h6-driehoek`), en vier nieuwe bundels: `h6-o13` (getallen uit de zijden), `h6-o12` (de scherpe hoek bij een getal), `h6-o11` (een rechthoekige driehoek volledig oplossen) en `h6-o14` (hoogtes en afstanden). Varianten: `h6-o2` (alleen scherpe hoeken), `h6-o7` (grondformule voor een scherpe hoek), `h6-o10`, `h6-t1`, `h6-t4` en `h6-t5`.
7. **Stelsels.** Stelsels staat in elk pakket, met twee onbekenden. Drie onbekenden en een parameter zitten in geen leerplan van de 2de graad (zie de README van Stelsels): `h7-o6` en `h7-o7` alleen in 5, met voor de andere een variant `h7-o7` en een nieuwe bundel `h7-o8` (kies de handigste methode). Breuken met een som in de teller zijn in Stelsels voor 2-5, dus in 1, 6, 7 een variant van `h7-o3`.

## Na te kijken

- **De verdeling per pakket** volgt het voorstel in de TODO (lichter dan pakket 5, zonder Horner en groeperen, de goniometrische cirkel alleen in 4-5, minder breuken met letters), getoetst aan de handboeken. Ze is nog niet met een leerkracht besproken.
- **Breuken in pakket 4.** Het voorstel gaf pakket 4 meer breuken met letters dan 1-3, maar rationale vormen staan alleen in Veeltermen (pakket 5). Pakket 4 krijgt daarom dezelfde breuken als 2-3, plus de ontbindingen met $a \neq 1$. Wil je de volle bundel in pakket 4, zet dan `pakketten: [4, 5]` bij `h4-o4`, `h4-o5`, `h4-o7`, `h4-o8` en `h4-t3`, en haal 4 uit hun varianten en uit `\alleenvoor` in `04-breuken.tex`.
- **Ontbinden in pakket 1 en D/A.** Afzonderen en ontbinden met een merkwaardig product staan erin als leerstof van de 1ste graad (zoals de lkr van pakket 5 al zei); geen handboek van de 2de graad van deze pakketten gebruikt het. Na te gaan in het leerplan van de 1ste graad; staat het er niet in, haal dan hoofdstuk 3 uit `handboek.tex` van pakket 1, 6 en 7 (en de breuken die erop steunen zijn er in die pakketten al niet).
- **D/A.** De handboeken van pakket 6 en 7 bestaan nog niet; de afbakening volgt de README van de graad (de leerstof van Basis zonder tweedegraadsfuncties, met $c/x$ en vectoren in 7). Pakket 6 en 7 krijgen dezelfde bundel als pakket 1. Eerstegraadsongelijkheden zitten erin; Eerstegraadsvergelijkingen heeft in II-Wis-da maar twee doelen (LPD 12-13), dus na te kijken of ongelijkheden erbij horen (anders `h5-o3` en `h5-t2` uit 6 en 7). Het leerplan vraagt contexten uit de richting: de bundel heeft er weinig.
- **Pakket 2 en 3** krijgen dezelfde bundel. B+S' heeft meer leerstof dan B+ ($c/x$ en de tweedegraadsongelijkheden verplicht), maar die zit niet in deze bundel.
- **Voorkennis per bundel.** In pakket 5: hoofdstuk 3, bundel 5 (groeperen) en 6 (Horner) en hoofdstuk 5, bundel 11 veronderstellen Veeltermen; hoofdstuk 6, bundel 5-8 veronderstellen Goniometrie (ook in pakket 4). Dat staat in de leerkrachtenversie.
- **Drie onbekenden in pakket 5.** De vroegere lkr zei dat Stelsels ze als opdracht had; dat is niet meer zo. De lkr is aangepast; blijft `h7-o6` in pakket 5?
- **Voorkant.** Het motief van de reeks toont $\sin 30^\circ = \tfrac12$, een exacte waarde die pakket 1-3 en D/A niet zien.
- **Uitwerkingen.** De drillbundels hebben bij elke deelvraag een antwoord, maar alleen een uitwerking waar een stap niet vanzelf spreekt. De uitgewerkte oplossingen zijn dus vooral antwoorden.
- **Notatie.** Oplossingen van vergelijkingen als "$-4$ of $4$" en "$1 \pm \sqrt3$", ongelijkheden als "$x \geqslant -2$", bestaansvoorwaarden als "$x \neq 3$". Na te kijken of de school $V = \{\ldots\}$ verkiest.
- **Contexten met eigen gekozen getallen** (hoofdstuk 1, 4, 5, 6, 7): de bloedcel, de fietser, de ladder, de toren, het vliegtuig, de vlieger, de glijbaan, de klif, de kabelbaan, de kippen en konijnen.

## Controle

De antwoorden zijn met SymPy berekend en nagerekend. Voor de nieuwe opgaven en varianten (1 december 2026): uitdrukkingen door opgave en antwoord als LaTeX in te lezen en het verschil te vereenvoudigen, ontbindingen door het antwoord uit te werken (en "kan niet" met `factor`), vergelijkingen met `solveset`, stelsels met `solve`; de afgeronde goniometrische waarden met de rekenmachinewaarden (half naar boven afgerond). Met de hand nagerekend: de waar-of-fout-opgaven en de denkopgaven. Pakket 5 is voor en na vergeleken: dezelfde oefeningen en dezelfde tekst, op een verbeterde lkr bij Stelsels na. Alle zeven handboeken bouwen zonder fouten, zonder `??`, en elk schema *Fout? Herhaal* wijst naar oefeningen van dat pakket. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
