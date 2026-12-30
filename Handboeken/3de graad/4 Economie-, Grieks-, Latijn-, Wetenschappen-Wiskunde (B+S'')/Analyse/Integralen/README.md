# Integralen: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 31-33, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk. De omslag is van Seurat (publiek domein). De voorkant komt uit `Ontwerp/voorkanten/`: pas ze daar aan (`voorkant-gegevens.tex` maakt `maak-voorkanten.py`). De herkomst van de prenten staat in `afbeeldingen/prenten/README.md`.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Integralen/](<../../../cursussen/Integralen/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. De bepaalde integraal | `hoofdstukken/01-bepaalde-integraal.tex` | LPD 31 | tweede versie, nog na te lezen |
| 2. Hoofdstelling en primitieve functies | `hoofdstukken/02-hoofdstelling.tex` | LPD 32 | tweede versie, nog na te lezen |
| 3. Integratiemethoden | `hoofdstukken/03-integratiemethoden.tex` | LPD 33 | tweede versie, nog na te lezen |
| 4. Toepassingen van integralen | `hoofdstukken/04-toepassingen.tex` | wenken bij LPD 31 en 33 | tweede versie, nog na te lezen |

## Tweede versie (2 dec 2026)

Herwerkt na een eerste controle, voor pakket 2, 3 en 4 samen in de bron (`cursussen/Integralen/`), zonder iets van de verwerkte feedback (`verwerkt.yaml`) ongedaan te maken:

- **Ontwerpregels:** tien secties beginnen nu met een vraag (1.1-1.3, 2.2-2.4, 3.1, 3.2, 3.4, 4.3). Nieuwe voorbeelden en oefeningen waar een onderdeel er een miste: een figuur bij het voorbeeld dat een limiet van een som als integraal herkent (de bovensom van $x^3$ op $[2, 3]$), in hoofdstuk Integratiemethoden een voorbeeld voor een oneven macht ($\int \cos^5 x\dx$, de werkwijze *Welke methode?* noemde die aanpak zonder voorbeeld), en in Toepassingen twee korte oefeningen (`h4-weg`, `h4-energie`): *Verplaatsing en afgelegde weg* en *Energie* hadden er geen. De noten voor de leerkracht van hoofdstuk 2 noemen in pakket 2 en 3 beide doelen in `\doelen{…}` (`23 en 24`, `24 en 25`), zodat ook de GO!-versie beide toont.
- **Nagerekend:** elk antwoord en elke uitwerking van de 4 hoofdstukken (alle pakketten): 359 integralen en primitieven automatisch met SymPy (waarde, of afgeleide van het antwoord), 521 tussenstappen ($a = b = c$) numeriek, de rest (contexten, figuren, afgeronde getallen, ongeveer 450 deelvragen) met een eigen berekening. Geen fout antwoord. Verbeterd: de rechthoek bij de middelwaardestelling had hoogte 2,26 in plaats van de echte gemiddelde waarde 2,34; in pakket 2 vroegen `h4-vert` en testvraag `h4-t4` een primitieve van $y^{2/3}$ (geen veelterm: pakket 2 krijgt nu $y = 2x^2$, de test is voor alle pakketten $y = x^2 + 1$, die ook niet meer dezelfde kromme is als `h4-vert`); in pakket 3 sprak een uitwerking van `h3-d6` nog van *Carnot*; `h2-o10` herhaalde letterlijk de integraal uit de tekst (nu $\int_{-1}^{2}$).
- **Bladspiegel en figuren:** alle pagina's van de drie handboeken bekeken, met steekproeven van de leerkrachten-, zelfstudie- en oplossingenversies. Geen pagina meer met één oefening (pakket 4: hoofdstuk 2 en 4, pakket 3: hoofdstuk 3), geen opgave los van haar deelvragen, geen formule die over twee regels breekt (`h2-t2`, `h2-d1` in pakket 2, `h3-o23`, `h3-o27`), geen `\needspace` meer van een oefening die pakket 2 niet heeft (dat gaf een lege halve pagina). Bij de buis staan het rotatiepijltje en de 3 niet meer op de as en de ring. Logs zonder fouten, ongedefinieerde verwijzingen of Overfull boven 2 pt (vijf zijn er weggewerkt). Wat nog half leeg is, staat aan het einde van een sectie, die op een nieuwe pagina begint.
- Feedback van leerkrachten kon niet opgehaald worden (geen sleutel): open opmerkingen op axiomath.be zijn dus niet meegenomen.

## Na te kijken

- **Oneigenlijke integralen** (`je kan` in het leerplan) en de exacte booglengtes blijven volledig; de Koppel-oefeningen over Telproblemen, Statistiek en Rijen steunen erop.
- **Twee oefeningen bij één figuur:** `h1-ol` en `h1-ograf1` (feedback #26) lijken sterk op elkaar (een lijnstuk van $(2, 2)$ naar beneden); te bekijken of één ervan een andere grafiek moet krijgen.
- **Nieuw voorbeeld voor een oneven macht** ($\cos^5 x$) en de korte oefeningen `h4-weg` en `h4-energie`: eigen keuze, na te lezen.
- **Halve pagina's** aan het einde van sectie 1.1 en 1.2 (een sectie begint op een nieuwe pagina).
- Nog niet nagelezen door een leerkracht; open feedback op axiomath.be is niet opgehaald.

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Integralen-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Integralen-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Integralen-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Integralen-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Integralen-zelfstudie.pdf)

## Maken

Vanuit de hoofdmap van de repo, in PowerShell:

```
py -3.13 -P Opmaak/maak-pdf.py 4/Analyse/Integralen                  alles: handboek, oplossingen, leerkracht, zelfstudie
py -3.13 -P Opmaak/maak-pdf.py 4/Analyse/Integralen --hoofdstuk 2    snel: alleen hoofdstuk 2, in snel-h2.pdf
```

De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md).

Het script bewaart de grafieken per hoofdstuk in `figuren-cache/`, en maakt ze alleen opnieuw als een figuur, `notatie.tex` of `Opmaak/opmaak.tex` verandert. In `gen/` komen kopieën van de hoofdstukken die naar die grafieken verwijzen: pas de hoofdstukken dus aan in `hoofdstukken/`. Beide mappen en de PDF's staan niet in git. LaTeX leest altijd `gen/`, dus draai dit script ook vóór een gewone `latexmk -pdf handboek.tex`.

## Oefeningen

De oefeningen (190 in het handboek van dit pakket) staan in `oefeningen/*.yaml`, per hoofdstuk: de bron voor de PDF's en voor de online versie. Een hoofdstuk bevat alleen `\oef{id}` op de plaats waar de oefening komt, en `maak-pdf.py` vult daar de LaTeX in. Pas een opgave, antwoord of uitwerking dus aan in de YAML. De velden staan bovenaan `oefeningenbank.py`. Het `id` blijft altijd hetzelfde, ook als een oefening verhuist: de online voortgang en het label `oef:id` hangen eraan.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` heeft `tags`, en `sectie` als ze bij één sectie hoort (alleen in hoofdstuk 1 en 3: in hoofdstuk 2 en 4 verschilt de nummering van de secties per pakket). 361 van de 698 deelvragen met een antwoord (alle pakketten samen) hebben `nakijken`: een getal (exact, afgerond met een tolerantie of met een eenheid) of een uitdrukking (een afgeleide, een functie met een beginvoorwaarde). Die zijn met een script uit het antwoord van het boek gehaald en nagelezen. Zonder `nakijken` blijven de primitieven en onbepaalde integralen (op een constante na), antwoorden met twee waarden (zoals $O_4$ en $B_4$, of verplaatsing en afgelegde weg), positief, negatief of nul en ja of nee (een `keuze` zou het boek veranderen), de antwoorden in woorden en de bewijzen. De oefenbundel (`oefenbundel/*.yaml`) heeft dezelfde velden en dezelfde tags. Het boek verandert er niet door.

**Extra oefeningen in de oefenbundel (29 en 30 dec 2026):** 73 nieuwe oefeningen in `oefenbundel/*.yaml`, voor de databank: 15 bij de bepaalde integraal, 20 bij de hoofdstelling, 17 bij de integratiemethoden en 21 bij de toepassingen (niet elke oefening is voor elk pakket). Ze voegen toe wat ontbrak: figuren en tabellen om af te lezen, meerkeuze, *waar of niet waar*, een foute stap zoeken en uitleg bij een fout antwoord (`fouten`). De contexten zijn verzonnen. De bundel in deelvragen, met tussen haakjes hoeveel er vroeger waren:

| Hoofdstuk | Pakket 2 | Pakket 3 | Pakket 4 |
|---|---|---|---|
| Bepaalde integraal | 166 (102) | 166 (102) | 166 (102) |
| Hoofdstelling | 146 (85) | 172 (108) | 184 (116) |
| Integratiemethoden | – | 151 (89) | 173 (102) |
| Toepassingen | 125 (62) | 140 (76) | 161 (90) |
| Gemengd | 51 | 51 | 54 |
| Totaal | 488 (300) | 680 (426) | 738 (464) |
| Niveau 1 / 2 / 3 | 204 / 220 / 64 | 285 / 309 / 86 | 304 / 342 / 92 |
| Met `nakijken` | 359 (183) | 471 (231) | 511 (252) |

Een hoofdstuk is daarmee langer dan de richtlijn van 60 tot 100 deelvragen: of alles in de PDF van de bundel komt of een deel alleen online, beslist het team nog.

## Afbakening

- **Weggelaten:** splitsen in partieelbreuken en differentiaalvergelijkingen (in het leerplan alleen bij het complementair gedeelte), manteloppervlakte (niet in het leerplan).
- **Bewust opgenomen:** oneigenlijke integralen (het leerplan zegt *je kan*) en booglengte met exacte voorbeelden (het leerplan vraagt enkel *aangeven*, eventueel met ICT).
- **Notatie:** `bgsin` en `bgtan`, de Vlaamse notatie voor de inverse goniometrische functies. Wijzigen kan op één plaats, in `notatie.tex`.

## Eigen macro's

De opmaak is gedeeld met alle cursussen: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Wat eigen is aan deze cursus staat in `notatie.tex`, in de preambule: de lijsten met oplossingen gebruiken die macro's ook, en die uitvoer leest de hoofdstukken niet.

- `\dx`, `\dt`, `\du`, `\e`, `\ig`, `\grens`, `\bgsin`, `\bgtan`;
- grafieken met `\rooster` (met getallen), `\roosterleeg`, `\assen`, `\kromme`, `\gebied`, `\gebiedtussen` en `\riemann`;
- `\naast{links}{figuur}` en `\figuren{...}` voor figuren in de tekst, en de omgeving `metgrafiek` voor een opgave met een grafiek rechts;
- `stappenbreed` en `stappenvrij`: zoals `stappen`, met andere kolombreedtes.

## Controle

De uitkomsten zijn nagerekend met SymPy: bepaalde integralen en limieten rechtstreeks, primitieven door af te leiden, en de afgeronde getallen numeriek. Oefeningen zonder eindantwoord, zoals bewijzen en uitlegvragen, zijn niet nagerekend. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas.
