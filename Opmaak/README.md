# Opmaak en werkwijze

Alles wat alle cursussen gemeen hebben, staat hier, op één plaats. **Pas het alleen hier aan en kopieer het nooit naar een cursus.** Een wijziging geldt dan voor alle handboeken. De regels waarom het zo is, staan in de [ontwerpregels](../Ontwerp/ontwerpregels.md).

| Bestand | Inhoud |
|---|---|
| `opmaak.tex` | De opmaak: pagina, lettertypes, kleuren, kaders, voorbeelden, oefeningen, inhoudstafel, de drie versies |
| `boek.tex` | Het documentskelet: voorkant, inhoud, hoofdstukken, antwoorden |
| `zo-werk-je.tex` | De pagina "Zo werk je met dit boek", voor elk boek dezelfde |
| `maak-pdf.py` | Bouwt een cursus: figuren, oefeningen uit de bank, alle PDF's |
| `oefeningenbank.py` | Leest `oefeningen/*.yaml` en maakt er LaTeX van. De velden van een oefening staan bovenaan dit bestand |
| `oefenbundel.py` | De oefenbundel: leest `oefenbundel/*.yaml`, zet de oefeningen per hoofdstuk door elkaar of gesorteerd (zie hieronder) |
| `zo-werk-je-bundel.tex` | De pagina "Zo werk je met deze oefenbundel", vooraan elke oefenbundel |
| `pakketten.py` | Eén bron voor alle pakketten: houdt van een hoofdstuk alleen wat voor één pakket is (`\alleenvoor`, `\pakketnaam`) |
| `doelen.py` | De leerplandoelen per koepel: zet `\doelen{...}` om naar de nummers van KOV of GO! (gegevens in `Ontwerp/doelen/`) |

De voorkant, de motieven, de schilderijen en het logo staan in [Ontwerp/](../Ontwerp/). De opmaak leest ze rechtstreeks.

## Eén bron per cursus

Een cursus staat één keer op schijf, voor alle pakketten. Elk pakket heeft een dunne map die kiest welke hoofdstukken het krijgt:

```
Handboeken/<graad>/cursussen/<cursus>/        de bron, voor alle pakketten
  notatie.tex            eigen macro's en figuren van deze cursus
  hoofdstukken/          de hoofdstukken (NN-naam.tex)
  oefeningen/            de oefeningenbank (NN-naam.yaml), de bron voor PDF's en website
  oefenbundel/           (niet verplicht) de oefenbundel: NN-naam.yaml per hoofdstuk en gemengd.yaml
  afbeeldingen/prenten/  kleine prenten, met hun bron in een README

Handboeken/<graad>/<pakket>/<rubriek>/<cursus>/   per pakket
  handboek.tex           titel en lijst met hoofdstukken, meer niet
  leerkracht.tex         twee regels: de leerkrachtenversie
  zelfstudie.tex         twee regels: de zelfstudieversie
  voorkant-gegevens.tex  gemaakt door Ontwerp/voorkanten/maak-voorkanten.py
  README.md              leerplandoelen, afbakening en status voor dit pakket
  Feedback/              opmerkingen van nalezers
```

Het pakket is het nummer vooraan de map van het pakket, de naam van het pakket staat er tussen haakjes. Wat maar voor sommige pakketten geldt, krijgt in de bron een voorwaarde (zie `pakketten.py`):

```latex
\lkr{\doelen{\alleenvoor{4}{31}\alleenvoor{2,3}{22}}, ...}                   % binnen een regel

\begin{alleenvoor}{4}                                                         % een blok regels
\subsection{Oneigenlijke integralen}
...
\end{alleenvoor}
```

Een oefening die niet in alle pakketten staat, krijgt in de YAML een veld `pakketten: [3, 4]`; in een ander pakket valt `\oef{id}` vanzelf weg. Twee oefeningen mogen hetzelfde `id` hebben als hun pakketten niet overlappen. Een pakket mag een hoofdstuk ook anders nummeren: Matrices van pakket 1 heeft `\hoofdstuk{2}{04-matrixmodellen}`.

`handboek.tex` van een pakket ziet er zo uit:

```latex
\ifdefined\hoofdmap\else\def\hoofdmap{../../../../}\fi
\def\cursustitel{Integralen}
\def\cursushoofdstukken{%
  \hoofdstuk{1}{01-bepaalde-integraal}
  \hoofdstuk{2}{02-hoofdstelling}}
\input{\hoofdmap Opmaak/boek}
```

`\hoofdmap` is het pad van de map van het pakket naar de hoofdmap van de repo. Cursussen staan vijf mappen diep (`Handboeken/<graad>/<pakket>/<rubriek>/<cursus>`), Onderzoekscompetentie vier. Heeft een cursus (nog) geen map in `cursussen/`, dan leest `maak-pdf.py` `hoofdstukken/`, `oefeningen/` en `notatie.tex` uit de map van het pakket zelf.

## Leerplandoelen per koepel

Een noot voor de leerkracht verwijst naar het leerplan met `\doelen`, met de nummers van het KOV-leerplan:

```latex
\lkr{\doelen{31} (dit hoofdstuk: ...)}                         % het KOV-leerplan van het pakket
\lkr{\doelen{\alleenvoor{4}{31}\alleenvoor{3}{23}}, ...}          % per pakket een ander nummer
\lkr{\doelen[Complementair (III-WiCo-d)]{24}, ...}              % een ander leerplan: naam of code
```

De nummers mogen een lijst zijn: `26-30`, `20 en 21`, `24, 25, 26`, `B1`. Schrijf er de omschrijving van het doel in eigen woorden achter, zoals vroeger.

| Koepel | Bouwen | De noot begint met |
|---|---|---|
| KOV (standaard) | `python Opmaak/maak-pdf.py 4/Analyse/Integralen` | Leerplan B+S'': LPD 31 |
| GO! | `python Opmaak/maak-pdf.py 4/Analyse/Integralen --koepel GO` | Leerplan GO!: WD3_06.08.30; KOV B+S'': LPD 31 |

Met `--koepel GO` maakt het script alleen de leerkrachtenversie, in `leerkracht-GO.pdf`: de andere versies tonen geen leerplandoelen. `--hoofdstuk 2 --versie leerkracht --koepel GO` kan ook. De weg van KOV naar GO! gaat over de doelen van de overheid (MD, SMD, CD, DD): `Ontwerp/doelen/kov.yaml` (de concordantietabellen van KOV) en `Ontwerp/doelen/go.yaml` (de nummers in de leerplannen van GO!), allebei gemaakt door `Ontwerp/doelen/lees-leerplannen.py`. `maak-pdf.py` zet per `\doelen{...}` de tekst voor GO! in `gen/doelen.tex`, en meldt wat het niet kan koppelen; in de PDF staat dan "geen GO!-doel gevonden" met de KOV-nummers. Een KOV-doel zonder doel van de overheid (een doel met +, een keuzedoel, Complementair) heeft bij GO! geen tegenhanger, tenzij in het deel `rechtstreeks` van `go.yaml`.

De rest van de noot (de wenken, andere LPD-nummers in de tekst) blijft over het KOV-leerplan gaan. `Ontwerp/doelen/zet-om.py` zette op 1 dec 2026 de oude vorm `Leerplan \pakketnaam: LPD ...` om en somt op wat nog met de hand moet.

## Een PDF bouwen

Vanuit de hoofdmap van de repo:

```
python Opmaak/maak-pdf.py 4/Analyse/Integralen                   alles: handboek, oplossingen, leerkracht, zelfstudie
python Opmaak/maak-pdf.py 4/Analyse/Integralen --hoofdstuk 2     snel: alleen hoofdstuk 2, in snel-h2.pdf
```

De cursus is `<pakketnummer>/<rubriek>/<cursus>`, of het pad naar de map. Zonder cursus bouwt het script de map waar je staat. De PDF's verschijnen in de map van de cursus.

Het script bewaart de grafieken per hoofdstuk in `figuren-cache/` en maakt ze alleen opnieuw als een figuur, `notatie.tex` of `Opmaak/opmaak.tex` verandert. In `gen/` komen kopieën van de hoofdstukken zoals het pakket ze ziet, met de figuren vervangen en de oefeningen uit de bank, samen met `notatie.tex` en `afbeeldingen/`: pas de hoofdstukken dus aan in de bron, nooit in `gen/`. LaTeX leest altijd `gen/`, dus draai het script ook vóór een gewone `latexmk`. Beide mappen en de PDF's staan niet in git.

## De oefenbundel

Per handboek kan er een **oefenbundel** zijn: veel extra opgaven per hoofdstuk, en achteraan een deel *Gemengd* met opgaven uit alle hoofdstukken door elkaar. Ze staan in de bron, in `oefenbundel/`, en gelden voor alle pakketten:

```
cursussen/<cursus>/oefenbundel/01-bepaalde-integraal.yaml   per hoofdstuk, met dezelfde naam als het hoofdstuk
cursussen/<cursus>/oefenbundel/gemengd.yaml                 het deel Gemengd
```

Het formaat is dat van `oefeningen/*.yaml`, met `pakketten:` waar nodig, `soort: bundel` en ids die niet botsen met het handboek (`b1-...`, `b2-...`, `bg-...`; het script controleert het). Daarbij:

- `niveau` (1, 2 of 3) en `thema` zijn verplicht. Het thema is het label in de gesorteerde versie.
- `meng: <sleutel>` (niet verplicht): in de versie door elkaar gaan de deelvragen van alle oefeningen van een hoofdstuk met dezelfde sleutel en hetzelfde niveau op één hoop, door elkaar, verdeeld over oefeningen van hoogstens 12 deelvragen. Zo staan bv. substitutie en partiële integratie echt door elkaar in één reeks "Bereken.". Die oefeningen hebben dezelfde `opgave`, `lijst` en `antwoord_voor`.
- `hoofdstukken: [02-hoofdstelling, 03-integratiemethoden]` (alleen in `gemengd.yaml`): de hoofdstukken die de opgave nodig heeft. Een pakket dat een van die hoofdstukken niet heeft (zie `handboek.tex`), krijgt de opgave niet.
- `alleen_online: true` (niet verplicht): de opgave staat in de bank voor de website, Puntmuts en de toetsen, maar niet in de gedrukte bundel. Extra oefeningen boven op een volledige bundel krijgen dit kenmerk (beslist op 30 dec 2026). Wil je er een toch in de bundel, wis dan die regel.

`maak-pdf.py` bouwt de bundel als de bron een map `oefenbundel/` heeft, na de andere versies (die er niet door veranderen), voor de hoofdstukken die `handboek.tex` van het pakket kiest en met hun nummer:

| PDF | Inhoud |
|---|---|
| `oefenbundel.pdf` | **Door elkaar** (standaard): per hoofdstuk door elkaar, zonder label en zonder balkjes. Eerst niveau 1, dan 2, dan 3, binnen een niveau door elkaar; twee oefeningen met hetzelfde thema staan niet naast elkaar. De volgorde ligt vast (het toeval hangt alleen af van de naam van het hoofdstuk). |
| `oefenbundel - gesorteerd.pdf` | **Gesorteerd en gelabeld**: per hoofdstuk per thema, met een strook en de balkjes van het niveau. |
| `oefenbundel - antwoorden.pdf` | De antwoorden van beide versies, elk met hun eigen nummers. |

```
python Opmaak/maak-pdf.py 4/Analyse/Integralen                              alles, met de oefenbundel
python Opmaak/maak-pdf.py 4/Analyse/Integralen --versie oefenbundel         alleen de oefenbundel
python Opmaak/maak-pdf.py 4/Analyse/Integralen --versie oefenbundel --hoofdstuk 2   snel: hoofdstuk 2, door elkaar
```

Het script meldt het aantal deelvragen per hoofdstuk. Op de website zijn de twee versies publiek, zoals het handboek; de antwoorden alleen met een account (`PUBLIEKE_EDITIES` in `Website/leerkrachten/server/app/lib.php`). Hoe je een bundel schrijft: zie de skill `handboek-hoofdstuk`.

## Een nieuwe cursus beginnen

1. Maak de bron `Handboeken/<graad>/cursussen/<cursus>/` met `notatie.tex` (kopieer die van een bestaande cursus), `hoofdstukken/` en `oefeningen/`.
2. Maak per pakket de map `Handboeken/<graad>/<pakket>/<rubriek>/<cursus>/` en kopieer `handboek.tex`, `leerkracht.tex` en `zelfstudie.tex` van een bestaande cursus. Pas de titel en de hoofdstukken aan.
3. Schrijf de hoofdstukken en de oefeningen in de bron. Verschilt iets per pakket: `\alleenvoor` en `pakketten:` (zie hierboven), geen kopie.
4. Zet de cursus in `voortgang.yaml` en draai `python maak-voortgang.py`.
5. Draai `python Ontwerp/voorkanten/maak-voorkanten.py`: dat maakt `voorkant-gegevens.tex`.
6. Bouw de PDF's en kijk de pagina's na.

Voor de inhoud en de opbouw van een hoofdstuk: zie de [ontwerpregels](../Ontwerp/ontwerpregels.md) en de skill in `.claude/skills/handboek-hoofdstuk/`.

## Bijzonderheden van de opmaak

- `probleem` is het blok waarmee een hoofdstuk begint: een lijn boven en onder, met het label Probleem (ontwerpregel van 16 nov 2026).
- De uitlegkolom van `stappen` is cursief, en `\uitleg` zet de zin over de aanpak bovenaan een voorbeeld.
- `stelling` is een wit kader met de naam op de lijn. `bewijs` eindigt met een vierkantje in de kleur van het hoofdstuk en gebruikt `\bewijsregel` voor formules.
- `theorie` mag over twee pagina's breken, tussen een stelling en haar bewijs.
- `stappenbreed` en `stappenvrij` zijn zoals `stappen`, met andere kolombreedtes.
- De deelvragen van een uitwerking staan onder elkaar met `\par`, zodat een uitwerking op een figuur mag eindigen.
- Macro's die ook in de lijsten met oplossingen voorkomen, staan in de preambule en dus in `notatie.tex`, niet in een hoofdstuk: de oplossingen-PDF's lezen de hoofdstukken niet.
