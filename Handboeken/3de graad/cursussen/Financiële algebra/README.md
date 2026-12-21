# Financiële algebra: bron

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Financiële algebra, voor pakket 4 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md).

| Hoofdstuk | Bestand |
|---|---|
| Rente en gelijkwaardige rentevoeten | `hoofdstukken/01-rentevoeten.tex` |
| Sparen met vaste stortingen | `hoofdstukken/02-sparen.tex` |
| Leningen aflossen | `hoofdstukken/03-lenen.tex` |

De afstemming op het leerplan, de inhoud en de eigen macro's staan in de README van het pakket: [pakket 4 (B+S'')](<../../4 Economie-, Grieks-, Latijn-, Wetenschappen-Wiskunde (B+S'')/Algebra/Financiële algebra/README.md>).

## Oefenbundel

Eerste versie (21 dec 2026), nog na te lezen door een leerkracht. In het schema voor online (*Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `sectie` en `tags` (in Gemengd `hoofdstukken`), en 296 van de 304 deelvragen hebben `nakijken`. Open blijven de bewijzen en de uitleg. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

| Bestand | Aantal | Niveau 1/2/3 | Thema's |
|---|---|---|---|
| `01-rentevoeten.yaml` | 90 | 44/38/8 | 11 |
| `02-sparen.yaml` | 80 | 39/34/7 | 10 |
| `03-lenen.yaml` | 89 | 43/38/8 | 11 |
| `gemengd.yaml` | 45 | 18/23/4 | 7 |
| **Totaal** | **304** | **144/133/27** | |

- **Soorten:** rentefactor en rentevoet, eindkapitaal en beginwaarde, een bedrag naar een ander tijdstip brengen, looptijd (volle periodes, met de logaritme) en rentevoet (met een wortel), gelijkwaardige rentevoeten tussen jaar, semester, trimester en maand, een niet-gehele looptijd, nominaal, proportioneel en effectief (ook terug van effectief naar nominaal), het JKP, het voordeligste aanbod (meerkeuze), nettorentevoet en roerende voorheffing, prenumerando of postnumerando (meerkeuze), termijnen tellen op een tijdlijn, eindwaarde, termijnbedrag, aantal stortingen en de rente in een eindwaarde, de recursie $S_k = (S_{k-1} + a)\,u$, de rentevoet insluiten met een tabel, welke berekening of formule past (meerkeuze), rekenbladformules met absolute en relatieve verwijzingen (meerkeuze), een tabel van een rekenblad aflezen (rentevoet, beginkapitaal, aflossingstabel), leencapaciteit, termijnbedrag en totale rente, kan de lening ooit afgelost worden, aantal betalingen en de laatste, kleinere betaling, een aflossingstabel invullen, aflossingsdelen met $A_{k+1} = u\,A_k$ (ook de rentevoet terug), restschuld met de formule, vast aflossingsdeel (betalingen en totale rente), vervroegd terugbetalen met een wederbeleggingsvergoeding, leasing met een restwaarde, waar of niet waar, zoek de fout en klassieke fouten (meerkeuze), en denkopgaven met een bewijs. Contexten: een bakker met een nieuwe oven, een jeugdbeweging en een jeugdhuis, een grootmoeder met een termijnrekening, een webwinkel en een louche lener, een scooter, een spaarplan, een renovatielening, een hypotheek, een wagen, een bestelwagen in leasing, een wasmachine op afbetaling, een appartement en een pensioenrekening. Gemengd vraagt de begrippen en formules (meerkeuze), rekent door elkaar, en verbindt sparen en lenen in één opgave.
- **Nagerekend met een script** (scratchpad, niet in de repo), met `decimal` op 50 cijfers en met lussen in plaats van de formules: elke eindwaarde en beginwaarde als som van de afzonderlijke termen, elk termijnbedrag en elke restschuld door het saldo maand per maand te simuleren, looptijden en de laatste betaling door te tellen, rentevoeten door bisectie, de tabellen (aflossingstabel, rekenbladen) rij per rij. Daarna, apart van de antwoordtekst: elk `nakijken` tegen het antwoord met de functies van `Opmaak/controleer-bank.py` (296), 132 bedragen, 47 rentevoeten, 30 aantallen en 5 paren opnieuw uit de opgave, 390 typische foute antwoorden (een periode te veel of te weinig, enkelvoudige in plaats van samengestelde intrest, de proportionele in plaats van de gelijkwaardige rentevoet, prenumerando en postnumerando verwisseld) en de 59 `fouten` die `nakijken` moet weigeren, de getallen van `nakijken` in de antwoordtekst (219), de letter bij elke meerkeuze (43) en waar of niet waar (34). `Opmaak/controleer-bank.py`: 0 fouten.
- **Overlap met het boek:** gecontroleerd met een script op bedragen en rentevoeten (hoofdstukken en `oefeningen/*.yaml`). Vervangen: het insluiten van de rentevoet (het paar 0,2 % en 0,3 % van `h2-o11`), de kolommen van de rekenbladopgave, de gegevens van twee spaarplannen, een termijnbedrag, twee looptijden en twee opgaven in Gemengd. Wat overblijft, zijn losse ronde getallen (€ 1000, 2 %, 3 %) in andere vragen.
- **Onzeker:** de gegevens van de contexten zijn verzonnen, en de Belgische regels (roerende voorheffing, wederbeleggingsvergoeding, JKP) zijn vereenvoudigd tot wat de opgave zegt. Online aanvaardt een bedrag de cent of iets meer (tot 0,10 euro bij grote bedragen, ruimer bij een totaal met een afgerond termijnbedrag); wie de rentevoet per periode tussendoor afrondt op vier beduidende cijfers (zoals in de antwoorden, $i_{12} \approx 0{,}001\,733$), krijgt bij ongeveer de helft van die bedragen *fout*. Een rentevoet geeft de leerling in procent, met het aantal decimalen dat de opgave vraagt.

## Na te kijken

- **Nalezen door een leerkracht**, vooral de uitleg bij *Waar of niet waar*, *Zoek de fout* en de bewijzen: die tekst is niet machinaal gecontroleerd.
- **Tussendoor afronden:** de toleranties volgen de regel van hoofdstuk 1 ("Rond tussenresultaten niet af"): wie de rentevoet per periode afrondt, krijgt online soms *fout*. Na te gaan bij de proef online: is de feedback dan duidelijk genoeg (bijvoorbeeld met `fouten` voor het afgeronde antwoord)?
- **De verdeling over de niveaus:** 9 % is niveau 3.
