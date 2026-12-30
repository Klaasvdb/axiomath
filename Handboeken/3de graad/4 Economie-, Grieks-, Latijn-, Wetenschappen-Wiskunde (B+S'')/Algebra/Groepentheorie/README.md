# Groepentheorie: handboek

Cursus voor pakket 4 (B+S''), als uitbreiding: bij KOV hoort ze bij het leerplan Complementair (III-WiCo-d, rubriek 4.4.2, LPD 31-32) voor richtingen met meer dan 6 uur wiskunde. Ze is het vervolg op [Algebra/Groepen](../Groepen/README.md), dat deelgroepen, Lagrange en morfismen bewust aan Complementair overlaat. Volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk. De omslag is het *Portret van Luca Pacioli* (1495), toegeschreven aan Jacopo de' Barbari (publiek domein): links hangt een glazen ruitkuboctaëder, rechts staat een regelmatig twaalfvlak, en hun draaiingen vormen groepen. De voorkant komt uit `Ontwerp/voorkanten/` (motief `groepentheorie`: de nevenklassen van {0, 4, 8} in Z₁₂, de stelling van Lagrange als 12 = 4 · 3).

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Groepentheorie/](<../../../cursussen/Groepentheorie/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

Elk hoofdstuk begint met een blok Probleem; de theorie ontstaat uit dat probleem, en een voorbeeld "Terug naar het probleem" lost het op.

| Hoofdstuk | Bestand | Probleem | Leerplan | Status |
|---|---|---|---|---|
| 1. Cyclische groepen | `hoofdstukken/01-cyclische-groepen.tex` | na hoeveel keer perfect schudden ligt een stapel kaarten terug in de beginvolgorde? | LPD 31: orde van elementen, cyclische groep, orde van een groep, het vermoeden dat de orde van een element de orde van de groep deelt | eerste versie, leerkracht moet nalezen |
| 2. Deelgroepen en de stelling van Lagrange | `hoofdstukken/02-deelgroepen-en-lagrange.tex` | hoeveel draaiingen kan een kleinere groep van draaiingen van een tetraëder tellen: 5? 6? | LPD 32: deelgroepen, nagaan of iets een deelgroep is, Lagrange; bewijs van het vermoeden van LPD 31 | eerste versie, leerkracht moet nalezen |
| 3. Groepsmorfismen | `hoofdstukken/03-groepsmorfismen.tex` | waarom vermenigvuldigt een rekenlat, en kan een schaal ook negatieve getallen aan? | LPD 32: groepsmorfismen en isomorfismen, voorbeelden van isomorfe groepen | eerste versie, leerkracht moet nalezen |

## Inhoud

1. Machten met een geheel exponent (additieve en multiplicatieve schrijfwijze), product van machten en macht van een macht (met bewijs), $(ab)^2 \neq a^2b^2$; elk element van een eindige groep heeft een orde, $a^k = e \iff \operatorname{ord}(a) \mid k$, gelijke machten (rekenen met exponenten modulo de orde); $\langle a \rangle$ is een commutatieve groep met $\operatorname{ord}(a)$ elementen; cyclische groep en voortbrenger, cyclisch is commutatief; de orde van $k$ in $\mathbb{Z}_n$ is $n / \operatorname{ggd}(k, n)$ en de voortbrengers (met $\varphi(n)$), de kwintencirkel; het vermoeden (orde van een element deelt de orde van de groep); cykels, ontbinding in disjuncte cykels, de orde van een permutatie als kgv, perfect schudden.
2. Deelgroep en het kenmerk (met bewijs), de kortere versie voor eindige deelverzamelingen, alle deelgroepen van $D_3$ en het deelgroepenschema; elke deelgroep van een cyclische groep is cyclisch, de deelgroepen van $\mathbb{Z}_{12}$; nevenklassen (even groot, overlappen niet), index, de stelling van Lagrange; gevolgen: orde van een element deelt $|G|$, $a^{|G|} = e$, groepen van priemorde; de groep van de eenheden $\mathbb{Z}_n^{\times}$ en de stelling van Euler; deelgroep met index 2 en de tetraëder zonder deelgroep van 6 draaiingen (het omgekeerde van Lagrange geldt niet).
3. Groepsmorfisme (logaritme, rest bij deling, $2^x$, determinant), beeld van het neutraal element, van een inverse en van een macht; kern, kern is een deelgroep, injectief als de kern triviaal is; isomorfisme, inverse van een isomorfisme, $\mathbb{Z}_4 \cong \{1, i, -1, -i\}$; een isomorfisme bewaart de orde en de commutativiteit, groepen die niet isomorf zijn; de rekenlat ($(\mathbb{R}_0, \cdot)$ heeft een element van orde 2, $(\mathbb{R}, +)$ niet); elke cyclische groep is isomorf met $\mathbb{Z}_n$ of $\mathbb{Z}$; product van groepen, de viergroep van Klein; overzicht van alle groepen tot 8 elementen.

## Afbakening

- **Alle wenken van LPD 31 en 32** staan erin: de orde in $\mathbb{Z}_n$ en symmetriegroepen, cyclische groep en orde van een groep, laten ondervinden dat de orde van een element de orde van de groep deelt (hoofdstuk 1, sectie 2.4, en bewezen in hoofdstuk 2), nagaan of een deelverzameling een deelgroep is, de stelling van Lagrange, isomorfismen met voorbeelden van isomorfe groepen. Morfismen staan er ook in het algemeen in, niet alleen isomorfismen.
- **Extra's buiten de wenken:** de cykelnotatie en de orde van een permutatie (hoofdstuk 1, lost het probleem op), deelgroepen van cyclische groepen, nevenklassen (nodig voor het bewijs van Lagrange), de groep $\mathbb{Z}_n^{\times}$ met de stelling van Euler, de deelgroep met index 2, de kern, het product van groepen en het overzicht van de kleine groepen. Het teken van een permutatie (met de vijftienpuzzel), de classificatie van de groepen met 6 elementen en de isomorfismen van $\mathbb{Z}_n$ naar zichzelf staan alleen in opdrachten van niveau 3.
- **Weggelaten:** normaaldelers en factorgroepen (alleen een opdracht over index 2 en $a h a^{-1}$), de isomorfiestellingen (alleen het tellen $|G| = |\ker f| \cdot |f(G)|$ in een opdracht), de stellingen van Sylow (Cauchy alleen vermeld), het bewijs dat er vijf groepen met 8 elementen zijn.
- **Herhaalt niet** wat in Groepen staat (definitie van groep, $\mathbb{Z}_n$, symmetriegroepen, permutaties, de orde van een element en "dezelfde structuur"), maar vertrekt ervan, met dezelfde notatie: $\mathbb{Z}_n$ met $\oplus$ en $\odot$, $r$ en $s_1, s_2, s_3$ voor de driehoek, permutaties in twee rijen.
- **Notatie:** $\operatorname{ord}(a)$, $\langle a \rangle$, $\mathbb{Z}_n^{\times}$ voor de eenheden modulo $n$, $D_n$ voor de symmetriegroep van de regelmatige $n$-hoek (vanaf hoofdstuk 3), cykels als $(1\ 3\ 4)$, $a \ast H$ voor de nevenklasse, $[G : H]$, $\ker f$, $G \cong H$, $G \times H$.

## Oefeningen

De 124 oefeningen staan in `oefeningen/*.yaml`, per hoofdstuk (42, 41 en 41): Start (Opwarmer en Verken), 8, 7 en 7 korte oefeningen, 22 opdrachten op drie niveaus (91, 78 en 75 deelvragen), 3 Koppel-oefeningen per hoofdstuk en 7 testvragen. Koppel: Complexe getallen, Getaltheorie en Telproblemen (hoofdstuk 1); Getaltheorie (Fermat met Lagrange, RSA met Euler) en Matrices (hoofdstuk 2); Exponentiële en logaritmische functies, Complexe getallen en Matrices (hoofdstuk 3). Eén opdracht heeft een kleine prent (dobbelstenen, uit Kansverdelingen; bron in `afbeeldingen/prenten/README.md`). Zie `Opmaak/oefeningenbank.py`.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (109 van de 124). 114 van de 407 deelvragen met een antwoord hebben `nakijken`, zoals in de oefenbundel: een getal (een orde, een macht, een index, een aantal elementen, voortbrengers of morfismen; bij *schrijf in cykels en bepaal de orde* de orde), een rij getallen in de volgorde van de vraag (ordes van de elementen van een groep, machten en inversen), een verzameling met `volgorde: vrij` ($\langle a \rangle$ in $\mathbb{Z}_n$ of $\mathbb{Z}_n^{\times}$, mogelijke ordes volgens Lagrange, voortbrengers), of waar of niet waar. 44 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 70 met de hand, herrekend in Python (SymPy). 1 voorstel is geschrapt: een *controleer* waarvan het script $3^8 = 6561$ als antwoord nam. Zonder `nakijken` blijven *is het een groep, deelgroep, morfisme of isomorfisme* (ja of nee in woorden), cyclisch of niet met een voortbrenger, elementen als $r^2$ of cykels, nevenklassen en lijsten van deelgroepen, kernen als $4\mathbb{Z}$, families met $k \in \mathbb{Z}$, antwoorden met een getal en een uitleg, en de bewijzen. Het boek verandert er niet door.

## Eigen macro's

In `notatie.tex`: die van Groepen (`\Zn`, `\plusn`, `\maaln`, `\perm`, `bewtabel`, `\driehoek`, `\vierkant`, `\rechthoek`, `\klok`, `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`), en voor deze cursus `\ord`, `\vb{a}` (voortgebrachte groep), `\ggd`, `\kgv`, `\cyc{1 & 3 & 4}` (cykel), `\Zs{n}` (eenheden), `\isom`, en voor de figuren `\kring` en `\kpt` (punten van $\mathbb{Z}_n$ op een kring), `\sprongen` (sprongen van $m$ stappen op een kring), `\kaart`, `\tetraeder` en `\logschaal` (de schaal van een rekenlat).

## Maken

```
py -3.13 -P Opmaak/maak-pdf.py 4/Algebra/Groepentheorie
py -3.13 -P Opmaak/maak-pdf.py 4/Algebra/Groepentheorie --hoofdstuk 2
```

## Controle

Op 23 nov 2026 gebouwd (alle versies, zonder fouten, `??` of Overfull boven 2 pt) en pagina per pagina bekeken. De voorbeelden en de antwoorden van de oefeningen zijn nagerekend met Python/SymPy (machten en ordes modulo $n$, voortbrengers en $\varphi$, cykels en de ordes van de schudpermutaties, alle deelgroepen van $\mathbb{Z}_{12}$, $\mathbb{Z}_{15}^{\times}$ en de draaiingen van de tetraëder, de factorisatie van de orde van de groep van de Rubiks kubus, RSA met $n = 33$, de isomorfismen met voortbrengers, de afstanden op de rekenlat en de decibels). Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. De leerkracht moet de opgaven nog nalezen.

## Oefenbundel

Eerste versie (19 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags`, en 403 van de 424 deelvragen hebben `nakijken`. Open blijven de bewijzen. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-cyclische-groepen.yaml` | 142 | 59/67/16 | 9 |
| `02-deelgroepen-en-lagrange.yaml` | 128 | 53/58/17 | 8 |
| `03-groepsmorfismen.yaml` | 124 | 44/64/16 | 10 |
| `gemengd.yaml` | 30 | 15/12/3 | 4 |
| **Totaal** | **424** | **171/201/52** | |

- **Soorten:** machten en ordes in $(\Zn{n}, \plusn)$ en $\Zs{n}$, eindige en oneindige orde, exponenten modulo de orde, voortbrengers, is $\Zs{n}$ cyclisch, de orde van een permutatie (cykels en twee rijen), deelgroepen herkennen en tellen, nevenklassen uitschrijven en tellen, de stelling van Lagrange (waar of niet waar), $\varphi(n)$ en de eenheden, Euler, morfismen herkennen, het beeld van een voortbrenger, de kern, isomorf of niet (via de ordes), producten van cyclische groepen, de kleine groepen, en denkopgaven.
- **Extra oefeningen (29 dec 2026):** 15 per hoofdstuk (45 in totaal, 199 deelvragen), voor de oefeningendatabank; de cijfers hierboven tellen ze mee. Ze brengen figuren en tabellen om af te lezen, opgaven in stappen, een foute stap in een redenering, terugrekenen, meer bewijzen en 120 `fouten` met een uitleg. Hoofdstuk 1: cykels die niet disjunct zijn, rekenen met een tabel van machten, altijd/soms/nooit; contexten: banden wisselen, een fiets zonder vrijloop. Hoofdstuk 2: een deelgroepenschema en een groepstabel lezen, linker- en rechternevenklassen, machten waarbij Euler niet mag; contexten: ingekleurde zeshoeken, een borduurpatroon, wisselluiden. Hoofdstuk 3: vergelijkingen met een kern, groepstabellen vertalen, groepen met 8 elementen, altijd/soms/nooit; contexten: een digitale klok, een speelscherm, bits versturen. Ze zijn apart nagerekend.
- **Lengte:** met de extra oefeningen heeft elk hoofdstuk meer deelvragen (124 tot 142) dan de richtlijn van 60 tot 100, en 12 % is niveau 3.
- **Nagerekend met een script** (scratchpad, niet in de repo): alle ordes, voortbrengers, deelgroepen, nevenklassen, kernen, ordes in producten en de isomorfie (alle ordes vergeleken).
- **Overlap met het boek:** de eerste versie heeft toch opgaven die ook in het boek staan (gevonden op 29 dec 2026, nog te vervangen): `b1-orde` j, k en n, `b1-voortbr` b, d, e en f, `b1-cyclisch` (bijna volledig), `b1-kleinste` a en b, `b1-denk` b, c en d, `b2-isdeel` a, b en c, `b2-aantal` (Z12 en Z16), `b2-nevenkl` a en d, `b2-lagrange` d, `b2-phi` ($\varphi(9)$ en $\varphi(20)$), `b2-eenheden` (behalve Z18), `b2-denk` a en c, `b3-iso` a en g (c, f, h, j en k in een andere vorm), `b3-klein` (behalve 11), `b3-kies` a, c en d, en `b3-denk` c en d. De extra oefeningen zijn met het boek vergeleken.
