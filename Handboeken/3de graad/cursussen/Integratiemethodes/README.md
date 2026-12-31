# Integratiemethodes: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Integratiemethodes van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Voorlopig gebruikt alleen pakket 4 (B+S'') de cursus, als uitbreiding: zie de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Integratiemethodes/README.md>) voor de leerplandoelen (KOV Complementair III-WiCo-d, LPD 17-20), de inhoud en de afbakening. Komt er een ander pakket bij, dan staan de verschillen hier in `\alleenvoor` en `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Probleem | Leerplannoot |
|---|---|---|---|
| 1. Rationale functies integreren | `hoofdstukken/01-rationale-functies.tex` | na hoeveel seconden valt een parachutist 45 m/s, als de luchtweerstand zijn versnelling afremt? | `\doelen[Complementair (III-WiCo-d)]{17}` |
| 2. Goniometrische substituties | `hoofdstukken/02-goniometrische-substituties.tex` | hoeveel liter olie zit er in een liggende tank als de peilstok een kwart van de hoogte aanwijst? | `{18}` |
| 3. Lengte, oppervlakte en volume | `hoofdstukken/03-lengte-oppervlakte-volume.tex` | welke weg legt een steentje in een fietsband af terwijl de fiets 1 km rijdt? | `{19 en 20}` |

Aantallen in het boek (Start, korte oefeningen, opdrachten, Koppel, test): H1 2, 8, 21, 4, 8; H2 2, 7, 20, 3, 7; H3 2, 7, 21, 3, 7. Samen 122.

Eigen macro's in `notatie.tex`: zie de README van pakket 4. Vier prenten (ton, hangbrug, vaas, fiets), met de bron in `afbeeldingen/prenten/README.md`.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, met dezelfde labels als de oefenbundel, en `sectie` als ze bij één sectie hoort (102 van de 122). 145 van de 355 deelvragen met een antwoord hebben `nakijken`: een getal (exact, afgerond met een tolerantie of met een eenheid), een paar getallen, een uitdrukking (een ontbinding met `vorm: ontbonden`, een afgeleide, een functie met een beginvoorwaarde of met een parameter). 137 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 8 met de hand. Zonder `nakijken` blijven de primitieven en onbepaalde integralen (op een constante na), het splitsen in partieelbreuken, op gelijke noemer zetten en het kwadraat afsplitsen (de opgave zelf zou ook goed zijn), antwoorden met twee soorten waarden (zoals een lengte en hoeveel langer), de antwoorden in woorden en de bewijzen. Het boek verandert er niet door.

## Tweede versie (2 dec 2026)

Elk hoofdstuk nagelopen tegen de ontwerpregels en de skill `handboek-hoofdstuk`, pakket 4 gebouwd (ook de leerkrachtenversie voor GO!) en elke pagina van het handboek bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. De feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel). Bestaande ids zijn ongewijzigd.

- ***Terug naar het probleem*** (nalezing van PR #54). In elk hoofdstuk stond het voorbeeld onder een eigen onderdeelkop *Terug naar het probleem* (1.2.2, 2.2.2, 3.1.2); die kop is weg, er staat nu een overgangszin. In H1 brak in voorbeeld 6 de regel met de partieelbreuken lelijk in de smalle kolom naast de figuur: de stappen staan nu over de volle breedte, de figuur naast de slottekst (met de asymptoot verder doorgetrokken).
- **Leerplannoot H3.** `\doelen[...]{19}` met "en LPD 20" met de hand; nu `\doelen[Complementair (III-WiCo-d)]{19 en 20}`.
- **Tekst.** Voorbeeld 9 van H1 verwees naar "de werkwijze", die pas erna komt. Voorbeeld 6 van H2 zei vaag dat het in hoofdstuk 1 "alleen met een omweg" lukte; nu met de verwijzing naar die opdracht (`h1-o21`) en waarom splitsen niet helpt. Sectie 2.4 begint met een vraag. In de Opdrachten van H2 stonden twee bundels "Bereken" naast elkaar (`h2-o1`, `h2-o2`): `h2-o3` staat nu ertussen.
- **Feiten en jaartallen** nagekeken (Wikipedia): d'Alembert 1746, Argand 1806 en Gauss (1799, 1816), Leibniz 1702 en Euler 1742 (nu met het jaartal), de secansintegraal (Wright, Bond, Gregory en Barrow in de 17de eeuw), Galilei 1599 met uitgesneden metaal, Wren 1658, Torricelli 1643. In Frankrijk heet de hoofdstelling meestal de stelling van d'Alembert-Gauss; de tekst zegt dat nu. Uit het geheugen en niet online nagekeken, maar algemeen bekend: Mercator 1569, Agnesi 1748, Archimedes met 96-hoeken, de diameter van een euromunt (23,25 mm), Brussel op 50,85°, de afstanden aarde-zon (147,1 en 152,1 miljoen km).
- **Figuren.** In de drie grafieken bij *Een noemer van de tweede graad* liep de middelste tak van $\tfrac{1}{x^2 - 1}$ onder het rooster door het onderschrift, en stonden de onderschriften niet op één lijn; in voorbeeld 3 van H1 liepen twee takken ver buiten het rooster. In H3 stond het label $r\,\Delta\theta$ op de kromme. Alle coördinaten van de figuren nagerekend (parachutist, sector en driehoek, lens, hyperboolsector, cycloïde met wiel, afgeknotte kegels, bol).
- **Bladspiegel.** Korte oefening 7 van H1 en korte oefening 3 van H2 stonden elk alleen op een pagina: sectie 1.3 past nu op twee pagina's (minder wit tussen de stappen, kortere uitleg), en `h2-andere` staat in twee kolommen. In H1 stond het schema *Fout? Herhaal* alleen op een pagina; nu samen met de test. In voorbeeld 12 van H3 brak de formule voor de bol. Handboek 60 pagina's (was 62), leerkrachtenversie 66 (was 67), zelfstudie 73. Logs zonder `!`, `undefined`, `??` of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*.
- **Nagerekend** (scripts in de scratchpad, niet in de repo): 491 controles met SymPy. Elke primitieve door afleiden (ook die in de theorie, de voorbeelden en de Nu jij), elke bepaalde en oneigenlijke integraal, de splitsingen en ontbindingen als identiteit, de lengtes, oppervlaktes, volumes en manteloppervlaktes met een parameter en in poolcoördinaten numeriek, en alle afgeronde getallen (parachutist, tank en peilstok, kabel, Mercator, alcohol, chemische reactie, grammofoonplaat, lampenkap, Simpson, Kepler, schotel). Eén fout: bij `h2-o10` b is $\varphi = 0{,}8875$ rad afgerond $0{,}887$, niet $0{,}888$.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de opdrachten van niveau 3 en de contexten; open feedback op axiomath.be eerst bekijken met de skill `feedback-verwerken`.
- **Pagina's met veel wit** zijn alleen nog het einde van een sectie (handboek pagina 6, 15, 18, 29-30, 34) of een Koppel op een eigen pagina vóór de test (24, 42, 59), omdat elke sectie op een nieuwe pagina begint.
- De prent bij `h3-o14` (lampenkap) is een vaas: ze past bij de voorkant, niet bij de opgave. Te beslissen of ze blijft.

## Oefenbundel

Eerste versie (15 dec 2026), aangevuld met 45 extra oefeningen (29 en 30 dec 2026), nog na te lezen door een leerkracht. 164 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (21 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, en `sectie` als ze bij één sectie hoort; 318 van de 766 deelvragen hebben `nakijken` (een getal, een uitdrukking, een ontbinding met `vorm: ontbonden`, een keuze, of waar of niet waar; een afgerond antwoord met een tolerantie). Van de 581 oude deelvragen zijn het er 158, met een script uit het antwoord van het boek gehaald; 42 ervan zijn daarna nog eens uit de opgave herrekend met SymPy, de rest is nagelezen. Zonder `nakijken` blijven vooral de primitieven (het schema kan nog niet nakijken op een constante na), het splitsen in partieelbreuken (de opgave zelf zou ook goed zijn), de antwoorden in woorden en de bewijzen. Het boek en de bundel veranderen er niet door.

| Bestand | Pakket 4 | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-rationale-functies.yaml` (Rationale functies integreren) | hoofdstuk 1: 248 | 99/122/27 | 16 |
| `02-goniometrische-substituties.yaml` (Goniometrische substituties) | hoofdstuk 2: 216 | 91/99/26 | 19 |
| `03-lengte-oppervlakte-volume.yaml` (Lengte, oppervlakte en volume) | hoofdstuk 3: 201 | 91/86/24 | 18 |
| `gemengd.yaml` | 101 | 40/52/9 | 12 |
| **Totaal** | **766** | **321/359/86** | |

De getallen zijn deelvragen (een drill met `meng:` telt per deelvraag).

Keuzes:

- **Bouwt op Integralen.** De bundel van Integralen oefent al substitutie en partiële integratie; die opgaven komen hier niet terug. Gemengd vraagt wel integralen waarbij de leerling eerst kiest tussen de methodes van beide cursussen (*Kies de methode*, *Eerst substitueren*, *Partieel integreren en verder*, *Welke methode?*, *Twee wegen*).
- **Drill per methode.** Hoofdstuk 1 per soort noemer (*Twee nulwaarden*, *Dubbele nulwaarde*, *Geen nulwaarden*, *Noemers van hogere graad*, *Eerst delen*), hoofdstuk 2 per soort wortel (*Wortel van $a^2 - x^2$*, ...) en de t-formules, hoofdstuk 3 per formule (lengte, oppervlakte en volume met een parameter, in poolcoördinaten, manteloppervlakte). Zo toont de gesorteerde versie welke techniek je oefent. Drill met dezelfde `meng:`-sleutel gaat door elkaar: `onbepaald` en `bepaald` (hoofdstuk 1, 2 en Gemengd), `lengte` en `oppervlakte` (hoofdstuk 3), `opp`, `lengte` en `volume` (Gemengd).
- **Begrip naast rekenen:** splitsen zonder te integreren, de substitutie kiezen zonder te rekenen, terug naar $x$ met een driehoek, de grenzen meteen omzetten, een parameterkromme maar één keer doorlopen, de formules opbouwen en bewijzen (kegel, bolkap, ellips), oneigenlijke integralen en convergentie.
- **Contexten** met verzonnen gegevens: een bal die omhoog wordt geschoten en een die wordt weggetrapt, een motorboot die uitbolt, een parfumflesje, een boogbrug, een camera naast een fietspad, een tl-buis boven een tafel, een pizza in drie stroken, een tuinsproeier, een glas, een bloembed, een gedraaide kaars en een deeltje op een rechte.
- **Denkopgaven** (niveau 3): onder meer $\int_0^{+\infty} \frac{1}{(1 + x^2)(1 + x^k)}\,\mathrm{d}x = \frac{\pi}{4}$ voor elke $k$, een rij integralen naar $\ln 2$, de nefroïde, het blad van Descartes, een spiraal en een parabool met dezelfde lengte, de oppervlakte van een ellips in poolcoördinaten, de lengte van de grafiek van $\ln x$, en $\sqrt{1 - x^2}$ en $\frac{1}{1 + x^2}$ met dezelfde integraal op $[0, 1]$.
- **Antwoorden** kort: de primitieve of het getal, met de methode of een tussenstap waar dat helpt; afgerond zoals de vraag zegt.
- **Extra oefeningen (29 en 30 dec 2026):** 15 per hoofdstuk, samen 185 deelvragen, waarvan 160 met `nakijken`, voor de databank. Ze voegen toe wat ontbrak: figuren en tabellen om af te lezen, meerkeuze, een foute stap zoeken, *altijd, soms of nooit*, genoeg gegevens of niet, van de primitieve terug naar de functie, schaal en uitrekking, en uitleg bij een fout antwoord (`fouten`). Nieuwe contexten, met verzonnen gegevens: een bak met filterdoek als bodem, een elektrische motorfiets, een geluidsmeter naast een spoor, een wagentje aan een veer, een eendje aan een touw, een verkeerskegel, een bootje op een meer, een nokschijf, een kippenei en een pad rond een vijver. Een hoofdstuk is daarmee veel langer dan de richtlijn van 60 tot 100 deelvragen: de extra oefeningen hebben `alleen_online: true` (beslist op 30 dec 2026) en staan niet in de gedrukte bundel.

**Eigen werk.** Geen opgave is dezelfde als een opgave uit de oefeningenbank of de hoofdstukken van deze cursus of van Integralen, of uit de oefenbundel van Integralen. Nagekeken met scripts: op de tekst, op elke integraal in de hoofdstukken en, met een numerieke vingerafdruk van de integrand, op de 822 integralen in die bronnen. Wat overblijft, zijn standaardvormen in *Waar of niet waar* en in de formules die je bewijst ($\frac{1}{x^2 \pm 1}$, $\frac{1}{\sqrt{a^2 - x^2}}$) en korte zinnen als *Bereken de oppervlakte.* Opgaven die te dicht bij het handboek of bij Integralen lagen (een logistisch model, een liggende tank, een hangbrug, een logaritmische spiraal, een kettinglijn, een oneindige hoorn, een reductieformule), zijn vervangen.

Nagerekend met SymPy en mpmath (scripts in de scratchpad, niet in de repo): 473 van de 581 deelvragen van de eerste versie automatisch uit de LaTeX van opgave en antwoord. Elke primitieve door af te leiden (ook die in de uitleg van een antwoord), elke bepaalde en oneigenlijke integraal, de splitsingen als identiteit, en de lengtes, oppervlaktes en volumes numeriek. De 108 andere (bewijzen, uitleg, waar of niet waar, zoek de fout) zijn met de hand nagekeken, de getallen erin met een eigen controle. Een mutatietest (één cijfer veranderen in elk antwoord) ving 407 van de 471 mutaties. Hij vond twee gaten, die nu dicht zijn: een waarde als $\ln 0$ of een deling door 0 gaf geen fout, en een integraal in de uitleg van een antwoord werd niet nagerekend. De gemiste mutaties zitten in de uitleg bij een antwoord dat wel nagekeken is.

Na te kijken door een leerkracht:

- de uitleg bij *Waar of niet waar*, *Klassieke fouten*, de bewijzen en de denkopgaven: die tekst is niet machinaal gecontroleerd;
- of de contexten realistisch genoeg zijn (vooral de motorboot, de tl-buis en de kaars);
- de verdeling over de niveaus: 86 van de 766 deelvragen op niveau 3, iets meer dan een op tien;
- enkele oude opgaven liggen dicht bij het boek (gezien op 30 dec 2026, niet systematisch vergeleken): `b1-bep1` c, d en g, `b1-bep2` e, `b1-geen1` a, `b1-onei` b en c, `b2-formule` a en b, `b2-cos3` c, `b3-snelheid` c, `b3-opbouw` a, `b3-herken` c, `b3-apool2` en `b3-fout` b;
- de ellips komt twee keer voor (hoofdstuk 3 met een parameter, Gemengd in poolcoördinaten): bewust, maar te schrappen als het te veel is;
- de bladspiegel: de door-elkaar-versie eindigt met een pagina met één oefening, en de antwoorden staan dicht op elkaar in drie kolommen.
