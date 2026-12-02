# Integratiemethodes: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), `notatie.tex` en de prenten (`afbeeldingen/prenten/`) van de cursus Integratiemethodes van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Voorlopig gebruikt alleen pakket 4 (B+S'') de cursus, als uitbreiding: zie de [README van pakket 4](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Analyse/Integratiemethodes/README.md>) voor de leerplandoelen (KOV Complementair III-WiCo-d, LPD 17-20), de inhoud en de afbakening. Komt er een ander pakket bij, dan staan de verschillen hier in `\alleenvoor` en `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). Alle opgaven, contexten en figuren zijn eigen werk. Status: tweede versie (2 december 2026), nog na te lezen door een leerkracht.

| Hoofdstuk | Bestand | Probleem | Leerplannoot |
|---|---|---|---|
| 1. Rationale functies integreren | `hoofdstukken/01-rationale-functies.tex` | na hoeveel seconden valt een parachutist 45 m/s, als de luchtweerstand zijn versnelling afremt? | `\doelen[Complementair (III-WiCo-d)]{17}` |
| 2. Goniometrische substituties | `hoofdstukken/02-goniometrische-substituties.tex` | hoeveel liter olie zit er in een liggende tank als de peilstok een kwart van de hoogte aanwijst? | `{18}` |
| 3. Lengte, oppervlakte en volume | `hoofdstukken/03-lengte-oppervlakte-volume.tex` | welke weg legt een steentje in een fietsband af terwijl de fiets 1 km rijdt? | `{19 en 20}` |

Aantallen in het boek (Start, korte oefeningen, opdrachten, Koppel, test): H1 2, 8, 21, 4, 8; H2 2, 7, 20, 3, 7; H3 2, 7, 21, 3, 7. Samen 122.

Eigen macro's in `notatie.tex`: zie de README van pakket 4. Vier prenten (ton, hangbrug, vaas, fiets), met de bron in `afbeeldingen/prenten/README.md`.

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
