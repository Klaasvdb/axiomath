# Afgeleiden: bron voor alle pakketten

De hoofdstukken (`hoofdstukken/`), de oefeningenbank (`oefeningen/`), de oefenbundel (`oefenbundel/`) en `notatie.tex` van de cursus Afgeleiden, voor pakket 1, 2 en 3 van de 3de graad, volgens de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md). Wat maar voor sommige pakketten geldt, staat in `\alleenvoor` en in het veld `pakketten:` (zie "Eén bron per cursus" in [Opmaak/README.md](<../../../../Opmaak/README.md>)). De afstemming op de leerplannen en wat na te kijken is in de handboeken, staat in de README van elk pakket.

**Velden voor online in het handboek** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening in `oefeningen/*.yaml` (ook elke variant per pakket, 274 in totaal) heeft `tags`, met dezelfde labels als de oefenbundel. `sectie` staat alleen in `01-limieten` (50 van de 60 oefeningen): in hoofdstuk 2, 3 en 4 verschilt de nummering van de secties per pakket. 359 van de 817 deelvragen met een antwoord hebben `nakijken`: een getal (een limiet, een afgeleide in een punt, met een tolerantie als het met een tabel benaderd of afgerond is, of met een eenheid), een paar getallen, of een uitdrukking (een afgeleide, ook de tweede, een raaklijn). 353 zijn met een script uit het antwoord van het boek gehaald en nagelezen, 6 met de hand (3 nieuwe: twee parameters, een parameter en een limiet, $g(4)$ en $g'(4)$; 3 verbeterd: het script las $\cos x^2$ als een macht van $\cos x$, en twee benaderingen met een tabel kregen een tolerantie). Zonder `nakijken` blijven de limieten $\pm\infty$ en die niet bestaan, intervallen (stijgen, dalen, hol, bol), extrema en buigpunten, antwoorden in woorden, de bewijzen en wat de opgave zelf zou goedkeuren (zoals $2\sin x\cos x = \sin 2x$). Het boek verandert er niet door: `gen/` van pakket 1, 2 en 3 is na het bouwen byte voor byte gelijk.

## Oefenbundel

Eerste versie (15 dec 2026), nog na te lezen door een leerkracht. 203 eigen oefeningen in `oefenbundel/`, één bestand per hoofdstuk en `gemengd.yaml`. Hoe de bundel gebouwd wordt: *De oefenbundel* in [Opmaak/README.md](<../../../../Opmaak/README.md>).

**Velden voor online** (22 dec 2026, zie *Oefeningenbank voor online* in de [ontwerpregels](../../../../Ontwerp/ontwerpregels.md)): elke oefening heeft `tags`, per thema. Geen `sectie`: in elk hoofdstuk van de bundel verschilt de nummering van de secties per pakket, en `gemengd.yaml` hoort bij geen sectie. 511 van de 838 deelvragen hebben `nakijken` (een getal, een paar getallen, een uitdrukking, meerkeuze of waar of niet waar; een benadering met een tabel met een tolerantie). Die van de eerste versie (317) zijn met een script uit het antwoord gehaald en nagelezen; 190 ervan zijn daarna nog eens uit de opgave herrekend met SymPy (afgeleiden en raaklijnen), en de 9 tweede afgeleiden met de hand. Zonder `nakijken` blijven de antwoorden in woorden, met meerdere getallen of eenheden (zoals de meeste optimaliseringsproblemen), de tekentabellen, intervallen en de bewijzen. De bundel veranderde er toen niet door: `gen/` van pakket 1, 2 en 3 is na het bouwen byte voor byte gelijk.

| Bestand | Pakket 1 | Pakket 2 | Pakket 3 |
|---|---|---|---|
| `02-afgeleide.yaml` (De afgeleide) | hoofdstuk 1: 192 | hoofdstuk 1: 272 | hoofdstuk 1: 270 |
| `03-kettingregel.yaml` (De kettingregel) | niet | hoofdstuk 2: 187 | hoofdstuk 2: 215 |
| `04-toepassingen.yaml` (Toepassingen) | hoofdstuk 2: 138 | hoofdstuk 3: 185 | hoofdstuk 3: 192 |
| `gemengd.yaml` | 38 | 85 | 90 |
| **Totaal** | **368** | **729** | **767** |

De getallen zijn deelvragen, na de keuze per pakket (een drill met `meng:` telt per deelvraag). Per niveau 1/2/3: pakket 1 176/145/47, pakket 2 322/328/79, pakket 3 333/351/83.

Keuzes:

- **Geen bundel voor `01-limieten`:** geen enkel pakket kiest dat hoofdstuk.
- **Per pakket.** Pakket 1 leidt alleen tweedegraadsfuncties exact af (de rest met ICT: een tabel of een grafiek) en krijgt geen tweede afgeleide, hol en bol of kettingregel. Pakket 2 krijgt de elasticiteit en geen goniometrische functies, pakket 3 goniometrische functies, bewijzen en de oefeningen met `pakketten: [3]`. In Gemengd zegt `hoofdstukken:` wat een opgave nodig heeft.
- **Thema's.** Elk hoofdstuk heeft zes tot tien thema's (strook in de gesorteerde versie), van rekenen en aflezen tot contexten, *Fouten en waar of niet waar* en *Denkopgaven*. Drill met dezelfde `meng:`-sleutel gaat door elkaar: `afleiden` (afgeleide berekenen), `extrema` en `tweede` (tweede afgeleide).
- **Contexten** (koffie die afkoelt, een tijdrit, een brouwerij, verbruik van een auto, schepen, een raam, een festival, ...) met verzonnen gegevens. Geen opgave is dezelfde als een opgave uit de oefeningenbank van het handboek (nagekeken met een script: alleen algemene vraagzinnen komen overeen).
- **Extra oefeningen (29 dec 2026):** 15 of 16 per hoofdstuk en per pakket (52 in totaal), voor de oefeningendatabank; de cijfers hierboven tellen ze mee. Overal meer figuren, meerkeuze, omgekeerde vragen, een foute stap die je zoekt en `fouten` met een uitleg. In *Toepassingen*: het voorschrift van $f'$ bij een grafiek van $f$, een tabel van $f'$ uit ICT, foute tekentabellen, een optimum aan de rand of met een geheel getal, het domein van een model, marginale kost en opbrengst op een grafiek, altijd/soms/nooit, en een denkopgave voor pakket 1. Nieuwe contexten daar: een buizerd, een regenput, een rups, een rondvaart, een kwekerij, een kaarsenatelier, een minigolfbaan, een glijbaan, een hondenschool, een drone. Wat er bij *De afgeleide* en *De kettingregel* bij kwam, staat in de pull requests. *Nagerekend* hieronder gaat over de eerste versie; de extra oefeningen zijn apart nagerekend en vergeleken.
- **Antwoorden** kort (eindresultaat met een korte reden), afgerond zoals de vraag zegt.

Nagerekend met SymPy (scripts in de scratchpad, niet in de repo): 593 van de 627 deelvragen automatisch uit de LaTeX van het antwoord (afgeleiden, raaklijnen, nulwaarden, extrema, tekenverloop, hol en bol, grootste en kleinste waarde, getallen in de ketens), de 34 andere (redeneringen, uitleg) met de hand. Een mutatietest (een cijfer veranderen in elk antwoord) vond een gat in de controle, dat gedicht is; de antwoorden die hij niet ving, zijn met de hand nagelezen.

Na te kijken door een leerkracht:

- de antwoorden op *waar of niet waar*, *Waar zit de fout?* en de denkopgaven (vooral de formulering van de reden);
- of de contexten realistisch genoeg zijn, en de gegevens die met ICT afgelezen worden (pakket 1);
- of de verdeling over de niveaus klopt (11 tot 13 % op niveau 3);
- de lengte: met de extra oefeningen heeft elk hoofdstuk veel meer deelvragen dan de richtlijn van 60 tot 100;
- de bladspiegel: soms breekt een lange formule na een "=", en een hoofdstuk kan eindigen met een pagina met één of twee oefeningen.
