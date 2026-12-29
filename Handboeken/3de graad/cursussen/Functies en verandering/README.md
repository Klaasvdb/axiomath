# Functies en verandering: bron

De bron van het handboek *Functies en verandering* voor de dubbele finaliteit (D/A), pakket 5 tot 8: het eerste D/A-handboek. De hoofdstukken (`hoofdstukken/`), de oefeningen (`oefeningen/*.yaml`) en de eigen macro's (`notatie.tex`) staan hier één keer. De mappen per pakket kiezen de hoofdstukken:

| Pakket | Map | Hoofdstukken | Leerplan |
|---|---|---|---|
| 5 D/A Basis | [5 …/Analyse/Functies en verandering](<../../5 Handel, Zorg, Horeca, Agro e.a. (D-A Basis)/Analyse/Functies en verandering/>) | 1-2 | III-Wis-da, LPD 5-6 |
| 6 D/A B+S | [6 …/Analyse/Functies en verandering](<../../6 Bouw, Elektro, Auto, ICT e.a. (D-A B+S)/Analyse/Functies en verandering/>) | 1-3 | III-WisS-da, LPD 6, 16-18 |
| 7 D/A B+S' | [7 …/Analyse/Functies en verandering](<../../7 Crossmedia, Dentaal, Grafimedia, Optiek e.a. (D-A B+S')/Analyse/Functies en verandering/>) | 1-2 | III-WisS'-da, LPD 6-7 |
| 8 D/A B+S'' | [8 …/Analyse/Functies en verandering](<../../8 Biotechnologische en chemische technieken (D-A B+S'')/Analyse/Functies en verandering/>) | 1-3 | III-WisS''-da, LPD 6, 16-18 |

Status: tweede versie (23 dec 2026), nog na te lezen door een leerkracht.

**Velden voor online in het handboek** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md); de oefenbundel kwam later, zie *Oefenbundel*): elke oefening in `oefeningen/*.yaml` (ook elke variant per pakket, 103 in totaal) heeft `tags`, met de labels van de bundels van Algemene functies, Exponentiële en logaritmische functies en Afgeleiden en van het handboek Tweedegraadsfuncties waar ze passen (`aflezen`, `domein`, `bereik`, `stijgen en dalen`, `extremum`, `toenemend en afnemend`, `tekentabel`, `asymptoot`, `periode`, `symmetrie`, `buigpunt`, `afgeleide in een punt`, `differentiequotiënt`, `raaklijn`, `context`, `ict`, `waar of niet waar` …) en een paar eigen (`gemiddelde verandering`, `koorde`, `hellingsgrafiek`, `schetsen`, `eenheid`). `sectie` staat bij 49 oefeningen, alleen in hoofdstuk 1 en 3: in hoofdstuk 2 verschilt de nummering van de secties per pakket. 169 van de 308 deelvragen met een antwoord hebben `nakijken`: 38 voorgesteld door een script uit het antwoord van het boek en nagelezen (één tolerantie aangepast), 131 met de hand. Waarden in een context hebben een `eenheid`, aflezingen op een grafiek en schattingen met een raaklijn een ruime tolerantie; meerdere waarden staan als `getallen` in de volgorde van de vraag, nulwaarden en de twee grenzen bij *tussen welke dagen* met `volgorde: vrij`. Alle waarden zijn herrekend in Python, uit de tabellen en uit de voorschriften achter de grafieken. Zonder `nakijken` blijven intervallen (domein, bereik, stijgen en dalen), tekenschema's en verlooptabellen, schetsen, koppelen van grafieken, ja of nee, uitleg in woorden, rangschikkingen, een daling, afkoeling of verbruik waarvan het teken in het antwoord niet vastligt, aantallen in duizendtallen, en twee waarden met een verschillende eenheid samen. Het boek verandert er niet door.

## Hoofdstukken

| Hoofdstuk | Secties | Voorbeelden | Oefeningen per pakket (start, kort, opdrachten, test) |
|---|---|---|---|
| 1. Grafieken lezen in een situatie | aflezen, domein en bereik; nulwaarden en tekenverloop; stijgen, dalen, extrema, steeds sneller of trager; periode, symmetrie, lange termijn; grafiek en situatie | 12 | 2, 10, 11, 6 (elk pakket) |
| 2. Gemiddelde verandering | uit een tabel; op een grafiek (koorde); uit een voorschrift en met een rekenblad; veranderingen vergelijken; in 5 en 7: verkenning van de verandering op één moment | 8, in 5 en 7: 9 | 6 en 8: 2, 4, 13, 5; 5 en 7: 2, 5, 14 (met de praktijkopdracht), 5 |
| 3. De afgeleide (6 en 8) | van gemiddelde naar ogenblikkelijke verandering; de raaklijn; de afgeleide functie (hellingsgrafiek, extra: uit het voorschrift); het verband tussen $f$ en $f'$ | 8 | 2, 8, 16 (met de praktijkopdracht), 6 |

Elk hoofdstuk heeft een Probleem dat terugkomt in een voorbeeld *Terug naar het probleem* (een koelcel na een stroompanne, een helling met een bord *gemiddeld 8 %*, trajectcontrole en flitspaal), een Start (Opwarmer en Verken), korte oefeningen na elk stuk leerstof, Opdrachten, Test jezelf met herhaalschema en, in de zelfstudieversie, een opdracht voor een eigen samenvatting. De leerkrachtenversie heeft per hoofdstuk twee noten: de doelen, en de link met de praktijkvakken met een woord over differentiatie.

## Keuzes

- **Opbouw D/A:** situatie en uitgewerkt voorbeeld eerst, dan de regel in woorden, dan in symbolen. Geen bewijzen. Elke werkwijze heeft de ICT-stappen (GeoGebra, grafische rekenmachine, rekenblad). Opdrachten vooral van niveau 1 en 2, per hoofdstuk één of twee van niveau 3. Veel figuren: bijna elk voorbeeld heeft een grafiek naast de stappen.
- **Contexten:** gemengd uit de richtingen van alle pakketten, met echte eenheden. Elk pakket heeft daarnaast eigen opdrachten (`pakketten:` in de YAML): 5 hotel, melkgift, hartslag, soep in een grootkeuken; 6 condensator, koelvloeistof, energiemeter, oprit, elektrische bestelwagen, download, diepvriescel; 7 fotochromatische glazen, papierrol, steunkous, offsetpers; 8 enzym, titratie (in elk hoofdstuk), bioreactor, tracer, droogoven.
- **Leerplan:** hoofdstuk 1 is LPD 5 in pakket 5 en LPD 6 in de andere; hoofdstuk 2 is LPD 6 (pakket 5), 7 (pakket 7) en 16 (pakket 6 en 8). In `\doelen` met `\alleenvoor`. Pakket 5 en 7 krijgen in hoofdstuk 2 een laatste sectie *Verkenning: verandering op één moment* (steeds kleinere intervallen, de koorde wordt de raaklijn), in `\begin{alleenvoor}{5,7}`: in hun leerplan een extra, en zo aangeduid in de noot voor de leerkracht.
- **Praktijkopdracht:** één per handboek, als laatste `\opdrachtsectie` van het laatste hoofdstuk. Pakket 5 en 7: een promotiefilmpje voor een bakkerij (`h2-praktijk`, in `\begin{alleenvoor}{5,7}` zodat de kop in 6 en 8 niet leeg staat). Pakket 6: een snellader voor bedrijfswagens (`h3-praktijk-6`). Pakket 8: de gisting in een brouwerij (`h3-praktijk`). Hoofdstuk 3 staat alleen in 6 en 8, dus daar is geen `alleenvoor` nodig.
- **Hoofdstuk 3, het Extra:** de afgeleide van een eerste- en tweedegraadsfunctie uit het voorschrift staat als *Extra*, voor wie vlot is. De rest werkt met tabellen van steeds kleinere stappen, raaklijnen en ICT.
- **Macro's (`notatie.tex`):** naast die van de 2de graad Functies: `\assenstelsel` (assen langs de randen, ook als ze niet bij 0 beginnen), `\vlak` en `\glad` (Bézierstukken met een top of dal precies in een gegeven punt), `\koorde`, `\raaklijn`, `\verloop` en `\tekenschema`.

## Oefenbundel

Eerste versie (24 dec 2026), nog na te lezen door een leerkracht. Eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`, in het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags` en `sectie` (of een `sectie` per deelvraag; in Gemengd `hoofdstukken`). Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Pakket 5 | Pakket 6 | Pakket 7 | Pakket 8 |
|---|---|---|---|---|
| `01-grafieken-lezen.yaml` | 230 | 230 | 230 | 227 |
| `02-gemiddelde-verandering.yaml` | 174 | 162 | 174 | 162 |
| `03-de-afgeleide.yaml` | - | 149 | - | 149 |
| `gemengd.yaml` | 84 | 107 | 84 | 107 |
| **Totaal** | **488** | **648** | **488** | **645** |
| Niveau 1/2/3 | 234/216/38 | 295/299/54 | 233/217/38 | 288/303/54 |
| Met `nakijken` | 433 | 572 | 432 | 570 |

De getallen zijn deelvragen, na de keuze per pakket: meer dan de richtwaarde van 60 tot 100 per hoofdstuk, dus een leerkracht kan kiezen. Over alle pakketten samen zijn het 741 deelvragen, waarvan 656 met `nakijken` (346 getallen, 173 lijsten van getallen, 62 meerkeuze, 51 waar of niet waar, 24 voorschriften) en 49 `fouten` met een uitleg (de totale verandering in plaats van de gemiddelde, het teken bij een daling, begin en einde omgewisseld, de eenheid niet omgerekend, een functiewaarde in plaats van de afgeleide). Open blijven intervallen met haakjes, tekenschema's, verlooptabellen, schetsen en uitleg. Waar het antwoord een interval of een zin is, zegt de opgave wat je online geeft (*Online geef je de vier grenzen, eerst die van het domein*).

- **Volgt het handboek:** de verkenning van de verandering op één moment (sectie 5 van hoofdstuk 2) staat alleen in pakket 5 en 7, en het voorschrift van de afgeleide alleen in opgaven met *Extra*.
- **Eigen contexten per pakket:** 5 supermarkt, melkkoeltank, voorraad flessen, kerntemperatuur van vlees, friteuse, gras in een weide, prijs van truien, revalidatie met een rollator; 6 condensator, processor van een server, doorbuiging van een balk, toerental, drogende chape, accu van een step en van een wagen, bandenspanning, opslag en gebruikers van een server, remweg; 7 composietvulling, gipsmodel, polarisatiefilter, inkt, volgers, porseleinoven, accommodatie van het oog, export van een videoclip; 8 bioreactor, absorptiespectrum, yoghurt, reactiesnelheid, koolstofdioxide van gist, celkweek, verdampende ethanol, reagens, warmwaterbad, oplossende tablet.
- **Nagerekend:** elke `nakijken` met een getal is in een script (buiten de repo) naast de waarde gelegd die uit het voorschrift of de tabel van de opgave volgt, of met de hand nagerekend bij wat je van een getekende grafiek afleest. `Opmaak/controleer-bank.py`: 0 fouten. Een script vergeleek formules en reeksen van zeven woorden met deze cursus en met alle andere oefeningen (ruim 17 000). Vervangen zijn onder meer een porseleinoven, een flitspaal en trajectcontrole, een zonnebloem, een ijssalon, een opgegooide bal en een nieuwe auto, die al in het handboek stonden. Wat overblijft, zijn korte functies zoals $\frac{10}{x}$ en vaste vraagzinnen. Alle vier de pakketten zijn gebouwd zonder fouten, ongedefinieerde verwijzingen of `Overfull`; van pakket 6 zijn de versie door elkaar en haar antwoorden bekeken als PNG, van de gesorteerde versie een deel, en van pakket 5, 7 en 8 de pagina's met eigen contexten.
- **Onzeker:** de grafieken en voorschriften zijn eenvoudige modellen. Voor een vakleerkracht: de grens van $80\,^\circ$C per minuut bij het afkoelen van porselein (`b2-p7-oven`, een verzonnen voorschrift van een fabrikant), de accommodatie per leeftijd (`b2-p7-oog`), de verdampende ethanol (`b2-p8-ethanol`), het promillage na een paar glazen (`bg-promille`), en de laadtemperatuur van de accu (`b3-p6-accu`).

## Na te kijken

- **Oefenbundel:** nalezen door een leerkracht, vooral de contexten per pakket (met een vakleerkracht), de uitleg bij de `fouten`, de toleranties bij wat je van een grafiek afleest en de denkopgaven.
- **Pagina *Zo werk je met dit boek*:** sinds 8 dec 2026 voor D/A zonder Koppel en zonder *met hun bewijs*, met een rij Praktijkopdracht (`\ifdubbelefinaliteit` in `Opmaak/boek.tex`). Na te lezen of de tekst past.
- **Afspraken uit de praktijk, door een vakleerkracht na te kijken:** de vuistregel voor het hartslagherstel (meer dan 12 slagen in de eerste minuut, `h2-o12`), de oprit van hoogstens 15 % (`h2-o15`), de steunkous met aan de dij hoogstens de helft van de druk aan de enkel (`h2-o16`), 0,34 kW warmte per °P per dag in de gistingstank (`h3-praktijk`, als gegeven afgerond), de technische marge van een flitspaal boven 100 km/h (noot voor de leerkracht in hoofdstuk 3), de prijs van een reclamebord (`vb:h2-kost`, een model), en het laadmodel van de snellader (`h3-praktijk-6`: een eenvoudige exponentiële curve; echte laadcurves hebben eerst een vlak stuk). Online nagekeken op 23 dec 2026: de koelregel van 60 °C tot onder 10 °C in hoogstens 2 uur (`h2-o13`) staat in de autocontrolegids G-044 van het FAVV, en een vellenpers haalt hoogstens 15 000 tot 21 000 vel per uur (`h2-o17` rekent met 250 per minuut).
- **Modellen:** de getallen komen uit eenvoudige modellen (exponentieel, logistisch, kwadratisch, Bézierkrommen voor metingen). De titratie is wel exact berekend (sterk zuur en sterke base, 0,1 mol/l).
- **Bladspiegel:** halve pagina's aan het einde van een sectie (een sectie begint op een nieuwe pagina). In de praktijkopdracht van pakket 6 begint de tekst iets onder het nummer (de figuur staat ernaast). Eén Overfull van 0,6 pt, in het kader van een Probleem. In de leerkrachten- en de zelfstudieversie staat *Fout? Herhaal* soms alleen op een pagina.
- **Niet gedaan:** de afdruk op de schoolkopieerder, het gebruik in de klas en de stappen op een echte rekenmachine zijn niet getest. Op axiomath.be stond op 23 dec 2026 nog geen feedback over deze cursus.

## Controle

**Tweede versie (23 dec 2026):** elk hoofdstuk nagelopen tegen de ontwerpregels. *Terug naar het probleem* formuleert het probleem in elk hoofdstuk opnieuw volledig, de werkwijzen in hoofdstuk 3 staan na hun voorbeeld, en secties beginnen met een vraag. Contexten met onmogelijke of ongeloofwaardige getallen kregen andere: zie `DONE.md`. Alles is opnieuw nagerekend en gebouwd; de ids van de oefeningen zijn dezelfde gebleven.

**Eerste versie:** Elk getal in de tekst, de antwoorden en de uitwerkingen is nagerekend met een eigen script (waarden, gemiddelde veranderingen, nulwaarden, extrema, de tabellen van steeds kleinere stappen en de punten op de Bézierkrommen), en de grafieken komen uit hetzelfde voorschrift als de antwoorden. Alle pakketten zijn gebouwd (handboek, numerieke en uitgewerkte oplossingen, leerkracht, zelfstudie, en de leerkrachtenversie met de doelen van GO!) zonder fouten of ongedefinieerde verwijzingen. De pagina's zijn bekeken als PNG: alle hoofdstukken van pakket 6, steekproeven van 5, 7 en 8, de leerkrachtenversie en de oplossingen.
