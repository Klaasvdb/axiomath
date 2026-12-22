# Wiskunde in de praktijk: bron

Bron van het enige handboek van de arbeidsmarktfinaliteit (A) in de 2de graad: pakket 8, alle A-richtingen, leerplan II-Wis-a (Katholiek Onderwijs Vlaanderen, januari 2024, 4 graaduren of 2 uur per week). Het volgt de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md) voor de dubbele finaliteit (situatie en voorbeeld eerst, geen bewijzen, geen Koppel, wel een Praktijkopdracht), met nog eenvoudiger taal. Alle opgaven, teksten en figuren zijn eigen werk. **Alle prijzen, lonen en gegevens zijn verzonnen**, met een gewone grootte voor de sector. Status: eerste versie (15 december 2026), nog na te lezen door een leerkracht van de A-finaliteit.

Er is maar één pakket: geen `\alleenvoor` en geen `pakketten:`. De map van het pakket is [8 Arbeidsmarktfinaliteit (A)/Wiskunde in de praktijk](<../../8 Arbeidsmarktfinaliteit (A)/Wiskunde in de praktijk/>).

| Hoofdstuk | Bestand | Leerplan | Probleem |
|---|---|---|---|
| 1. Geld en procenten | `hoofdstukken/01-geld-en-procenten.tex` | LPD 1, 2, 3 | een regenjas in de solden met een klantenkaart, contant betaald |
| 2. Verhoudingen en maten | `hoofdstukken/02-verhoudingen-en-maten.tex` | LPD 1, 2, 3 | tegels voor een badkamervloer, met snijverlies en volle dozen |
| 3. Van 3D naar 2D | `hoofdstukken/03-van-3d-naar-2d.tex` | LPD 1, 2, 4, K1 | een keukenplan op 1 : 50: past de vaatwasser? |
| 4. Grafieken, tabellen en formules | `hoofdstukken/04-grafieken-tabellen-formules.tex` | LPD 1, 2, 5 | twee verhuurders van een bestelwagen |
| 5. Gemiddelde en mediaan | `hoofdstukken/05-gemiddelde-en-mediaan.tex` | LPD 1, 2, 6 | het gemiddelde loon in een garage met de zaakvoerder erbij |

Inhoud: (1) schatten als controle, zinvol afronden (ook contant op 5 cent en naar boven of beneden volgens de situatie), een deel in procent, korting en verhoging, hoeveel procent, btw van en naar de prijs zonder btw; (2) recht evenredig en de regel van drie, de prijs per kilogram, de mengverhouding, een mengsel maken en dosering, eenheden omzetten, materiaal berekenen met verlies; (3) vooraanzicht, bovenaanzicht en zijaanzicht (blokjes en een tuinhuis), een doos uitvouwen, breukschaal en lijnschaal, zelf een schets op schaal (K1); (4) een tabel lezen, absolute en relatieve frequenties met staaf- en cirkeldiagram, misleidende grafieken, een lijngrafiek aflezen, de periode, recht evenredig als rechte door (0, 0), woordformules; (5) gemiddelde (ook uit een tabel), mediaan, uitschieters en de keuze tussen gemiddelde en mediaan, de variatiebreedte kort.

**Praktijkopdracht** (eigen pagina, na de opdrachten van hoofdstuk 5): een slaapkamer schilderen. Plattegrond op 1 : 50, oppervlakte van muren en plafond, verf en potten kiezen, de offerte van een schilder als woordformule met 6 % btw, gemiddelde en mediaan van vijf offertes, en zelf doen of laten doen.

139 oefeningen in het handboek (Start, korte oefeningen, opdrachten, praktijkopdracht en Test jezelf), in `oefeningen/*.yaml` per hoofdstuk. Eigen macro's in `notatie.tex`: `\naast`, `\figuren`, `metgrafiek`, `stappenbreed`, `stappenvrij`, `\gegevens`, de grafieken (`\roosterleeg`, `\gebroken`, `\lijnstuk`, `\aflezen`), de diagrammen (`\frequentieas`, `\staaf`, `\balk`, `\sector`) uit Statistiek en Functies, en voor hoofdstuk 3 `\blokje` (bouwsel in cavalièreperspectief), `\aanzicht`, `\drieaanzichten`, `\maat` en `\lijnschaal`.

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): alle 139 oefeningen in `oefeningen/*.yaml` hebben `tags`, uit een kleine eigen lijst (de 2de graad heeft geen oefenbundel; `procent`, `gemiddelde`, `afronden` en `schatten` zoals in de 3de graad): `schatten`, `afronden`, `contant betalen`, `procent`, `korting`, `btw`, `loon`, `intrest`, `regel van drie`, `prijs per eenheid`, `mengverhouding`, `verdunnen`, `eenheden`, `materiaal`, `oppervlakte`, `aanzichten`, `ontwikkeling`, `schaal`, `lijnschaal`, `schets`, `meten`, `tabel`, `relatieve frequentie`, `diagram`, `misleidende grafiek`, `grafiek`, `aflezen`, `periode`, `recht evenredig`, `woordformule`, `gemiddelde`, `mediaan`, `uitschieter`, `variatiebreedte`, met `context`, `hoofdrekenen`, `rekentoestel`, `ict`, `fout zoeken` en `voorkennis`; 123 hebben `sectie` (zonder: de start, de praktijkopdracht en opdrachten over meer dan één sectie). 239 van de 309 deelvragen met een antwoord hebben `nakijken`: 49 voorgesteld door een script uit het antwoord van het boek en nagelezen (3 geschrapt: een schaal als $1 : 30$ werd een kommagetal), 190 met de hand (1 verbeterd: een ruimere tolerantie bij *ongeveer 221*; 189 nieuw: bedragen, maten en procenten met een `eenheid`, wisselgeld en btw als `getallen` in de volgorde van de vraag, aantallen na zinvol afronden, gemiddelden en medianen, ja of nee als `waar`; metingen met de lat op een plan niet, want op een scherm klopt de schaal niet), alle herrekend in Python. Zonder `nakijken` blijven schattingen, tekeningen en aanzichten, keuzes (welke winkel, welke fles, gemiddelde of mediaan), antwoorden met een schatting én een uitkomst, tijden (*2 h 48 min*, *om 9.18 uur*) en lijsten waarvan de volgorde niet vastligt. Het boek verandert er niet door.

## Keuzes

- **Vijf hoofdstukken in plaats van vier.** Het voorstel in de README van pakket 8 had één hoofdstuk rekenen. LPD 2 is breed (procenten, btw, verhoudingen, concentratie, grootheden en herleidingen), dus het rekenen staat in twee korte hoofdstukken: geld en procenten, en verhoudingen en maten. Het leerplan legt geen volgorde op; elk hoofdstuk kan apart.
- **Niveau.** Het boek bouwt voort op de B-stroom van de 1ste graad (I-Wis-b): geen letterrekenen, geen bewijzen, formules in woorden (*nieuwe prijs = oude prijs · (100 − korting in procent) : 100*). Het rekentoestel mag altijd; elke werkwijze vraagt een schatting of een controle.
- **Contexten** uit de A-sectoren: kassa en wisselgeld, solden, commissie, loon en overuren, btw (verkoop, horeca); recepten en dosering, haarkleuring, poets- en ontsmettingsmiddel, medicatie per kilogram (voeding, haarzorg, verzorging); tegels, verf, plinten, laminaat, mortel en beton, kabel (bouw, schilderwerk, hout, elektriciteit); werkstukken en een metalen plaat (metaal); tuin- en terrasplannen, een serre (land- en tuinbouw); routes, brandstof, een laadruimte en pakjes (logistiek).
- **Aanzichten.** Voor, boven en *rechts*, met de naam bij elk aanzicht, zonder vaste plaats. De noot voor de leerkracht wijst op de Europese projectiemethode (bovenaanzicht onder het vooraanzicht, linkerzijaanzicht rechts) van technisch tekenen: volg in de les de afspraak van de praktijkleerkracht.
- **Mengverhouding** als *product : wat erbij komt* (1 : 4 is 1 deel product en 4 delen water, samen 5 delen). De tekst waarschuwt dat een etiket *1 op 5* soms als 1 deel in 5 delen mengsel bedoelt.
- **Plannen op ware grootte.** Plannen en kaarten waarop leerlingen meten, staan in echte centimeter (geen `scale=` in die TikZ-figuren); nagemeten in de PDF (de nis in het probleem van hoofdstuk 3 is 1,2 cm, het werkblad 5,2 cm). De noot zegt: afdrukken op 100 %.
- **K1** (zelf een schets maken) is uitgewerkt in 3.3, met de korte oefening, twee opdrachten en een testvraag. De variatiebreedte (uitbreiding bij LPD 6) staat kort in 5.3 en in één opdracht.
- **GO!** De basisvorming van GO! voor de A-finaliteit (2024/2A/BAS, versie 31/01/2025) nummert BV2_06.01 tot 06.06 zoals de minimumdoelen; de koppeling via `kov.yaml` en `go.yaml` geeft daarom het juiste GO!-doel (zie `Ontwerp/doelen/lees-leerplannen.py`). Niet nagegaan: de leerplannen per A-richting van GO! (Bouw, Hout enzovoort), voor zover die wiskunde bevatten.

## Na te kijken door een vakleerkracht

Echte regels die in het boek staan, nagegaan op 15 december 2026 maar nog na te kijken:

- contant betalen in België: het totaal afronden op 5 cent (0,01 en 0,02 naar beneden, 0,03 en 0,04 naar boven, enzovoort); met de kaart het exacte bedrag;
- btw: 21 % en 6 % (voeding); 6 % voor renovatiewerk van een aannemer aan een woning ouder dan 10 jaar, en 21 % voor verf die je zelf in de winkel koopt (opdracht `h1-o13`, `h4-o13`, de praktijkopdracht);
- overuren met 50 % toeslag (`h1-o7`, `h4-o7`);
- de dosis van een koortsremmer (15 mg per kg, siroop van 24 mg per ml, `h2-o9`): als oefening gemarkeerd, met de zin dat het voorschrift van de arts of apotheker geldt;
- afkoelen van soep tot 10 °C binnen 2 uur (`h4-t4`) en de norm van 4 °C voor de koelcel (als afspraak van de zaak gemarkeerd);
- mengverhoudingen (haarkleuring 1 : 1,5 en 1 : 2, mortel 1 : 4, beton 1 : 2 : 3), het rendement van verf (8 tot 10 m² per liter), het verlies bij tegels, plinten en laminaat (5 tot 10 %), de verdeling van afval;
- de inbouwvaatwasser van 59,8 cm in een nis van 60 cm.

## Controle (15 december 2026)

- Gebouwd: handboek, numerieke en uitgewerkte oplossingen, leerkracht (KOV en GO!), zelfstudie. Logs zonder `!`, `undefined` of `??`; alleen de gedeelde `Overfull \hbox` van 0,6 pt op *Zo werk je met dit boek*.
- Alle 54 pagina's van het handboek bekeken als PNG, met steekproeven van de leerkrachtenversies (KOV en GO!), de zelfstudie en beide oplossingen.
- Nagerekend: `reken.py` (924 gelijkheden; de enige melding is een schatting in voorbeeld `vb:h1-procentvan`, *1 % van 685 ≈ 7*, die klopt) en een eigen script voor alle uitkomsten van hoofdstuk 2 tot 5 die geen gewone gelijkheid zijn (afronden naar boven, verlies, procenten, gemiddelden en medianen, de tabel en het snijpunt van de verhuurders). De aanzichten van de bouwsels zijn berekend uit een hoogte per vakje; de grafieken zijn getekend uit de tabellen in de opgaven.
- Niet getest: de afdruk op de schoolkopieerder (ware grootte van de plannen), de formules in een echt rekenblad en het gebruik in de klas.
