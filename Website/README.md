# Website: voorbeeld met Integralen, hoofdstuk 1

Open `index.html` met een dubbelklik: de site werkt zonder server en zonder internet. Ze gebruikt geen login, en de voortgang blijft alleen in de browser van de leerling staan.

## Wat waarvandaan komt

| Inhoud | Bron | Aanpassen |
|---|---|---|
| Oefeningen, antwoorden, uitwerkingen, nakijken, figuren bij de opgaven, nummers, schema Fout? Herhaal | `oefeningen/01-*.yaml` en `hoofdstukken/01-*.tex` van de bron (`Handboeken/3de graad/cursussen/Integralen/`), `figuren-cache/` van de map van pakket 4 | In de cursus, daarna `py -3.13 -P maak-site.py` (na een nieuwe figuur eerst `maak-pdf.py` van de cursus) |
| Lopende tekst, theoriekaders, werkwijzen | Overgenomen uit `hoofdstukken/01-*.tex` | `assets/h1/inhoud.js`: **staat dubbel met het boek**, een wijziging in het boek loopt hier niet vanzelf door |
| Voorbeelden, stap per stap | Overgenomen uit het boek, met eigen figuren per stap | `assets/h1/voorbeelden.js`: **staat ook dubbel** |
| Nu jij | Overgenomen uit `\nujij` in het boek | `assets/h1/voorbeelden.js`: staat ook dubbel |
| Labs | Eigen aan de website | `assets/h1/labs.js` |

## Nakijken

Het automatisch nakijken komt uit de velden `nakijken` en `fouten` van de bank (zie *Oefeningenbank voor online* in `Ontwerp/ontwerpregels.md`), niet meer uit het antwoord van het boek. Een oefening of deelvraag zonder `nakijken` kijkt de leerling zelf na, met het antwoord en de uitwerking: bewijzen, antwoorden in woorden, en wat de bank bewust open laat (zoals meerdere benoemde waarden, of positief/negatief/nul). `maak-site.py` meldt welke dat zijn. `sectie` en `tags` gaan mee in `oefeningen.js`, maar de pagina gebruikt ze nog niet.

| `nakijken` | Op de pagina (`controle` in `oefeningen.js`, nagekeken in `assets/oefen.js`) |
|---|---|
| `getal` | één veld, met `tol` en `eenheid`. Is de uitkomst in het boek exact (π, een breuk, een wortel, ln of e) en `tol` groter dan 0, dan krijgt een decimaal getal binnen `tol` de opmerking "geef ook de exacte waarde". |
| `getallen` | een veld per getal ("1e waarde", ...); bij `volgorde: vrij` in eender welke volgorde |
| `uitdr` | één veld voor een uitdrukking, vergeleken met `nakijken` in vaste willekeurige punten tussen 0,3 en 2,7 (en de gehele getallen 1 tot 12, voor rijen) |
| `keuze`, `waar` | knoppen (de opties, of waar en niet waar) |
| `fouten` | een gekend fout antwoord (een getal, een lijst getallen, een uitdrukking of het nummer van een keuze) geeft zijn uitleg |

**De rekenaar** (`lees` in `oefen.js`) leest zowel `nakijken.uitdr` als wat de leerling typt, met dezelfde namen en betekenis als de rekenaar van `Opmaak/controleer-bank.py`: `sin cos tan asin acos atan sinh cosh tanh exp log ln sqrt abs pi e`, `^` voor een macht, en in de bank is **`log` de natuurlijke logaritme**, zoals `ln` (zo schrijft elke `uitdr` het). Wat de leerling typt, leest het zoals op school: **`log` en `log10(…)` hebben grondtal 10**, `ln` is de natuurlijke logaritme, en `log_2(x)`, `log_{2} x` en `log2(x)` hebben grondtal 2. Een leerling mag ook `2x`, `xe^x`, `sin 2x` (= sin(2x)), `ln x^2` (= ln(x²)), `sin x cos x`, `sin^2 x`, `|x|`, `π`, `√`, `²`, een decimale komma en `x = ...` typen; `1/2x` en `e^2x` zijn dubbelzinnig en vragen om haakjes. Een negatief grondtal met een exponent p/q, q oneven, geeft de reële wortel (`x^(1/3)` voor x < 0); de rekenaar van controleer-bank slaat zo'n punt over.

**Niet nagekeken:** de `vorm` van een `uitdr` (ontbonden, uitgewerkt ...): de waarde wordt nagekeken, en een juist antwoord krijgt de opmerking dat de leerling de vorm zelf nakijkt. Een fout antwoord met een ander aantal getallen dan `nakijken` wordt niet herkend.

**Testen:** `py -3.13 -P test-nakijken.py` (met node) legt de rekenaar van `oefen.js` naast die van controleer-bank voor elke `uitdr` van de hele bank, en kijkt voor elke controle van de bank (en die van `assets/h1/oefeningen.js`) na dat het juiste antwoord goed is, een fout antwoord fout, en een gekend fout antwoord zijn uitleg krijgt.

## Bestanden

- `index.html`: de pagina. De navigatie loopt via de hash (`#h1-ondersom`, `#naar-h1-o3` voor oefening `h1-o3`, `#naar-vb-h1-limiet` voor een voorbeeld).
- `assets/stijl.css`: de opmaak. Alle kleuren zijn tokens; `data-h` zet het kleurenpaar van het hoofdstuk uit `Opmaak/opmaak.tex` (donker = uitleg, fel = opdrachten).
- `assets/kern.js`: formules, navigatie, voortgang en overgangen. De lijst met hoofdstukken staat bovenaan.
- `assets/graf.js`: de grafiekmotor (assen, krommen, gebieden, verende rechthoeken, versleepbare punten).
- `assets/geluid.js`: alle geluiden, opgewekt in de browser. Er zijn dus geen geluidsbestanden.
- `assets/oefen.js`: de speler voor voorbeelden, oefenkaarten, het nakijken (met de rekenaar) en Fout? Herhaal.
- `test-nakijken.py`: de test van het nakijken (zie *Nakijken*).
- `assets/katex/` (MIT) en `assets/fonts/` (Source Sans, SIL Open Font License): lokale kopieën.

## Een volgend hoofdstuk toevoegen

Maak `assets/h2/` met `inhoud.js`, `voorbeelden.js` en `labs.js`, zet `online: true` in de lijst in `kern.js`, en laad de scripts in `index.html`. `maak-site.py` en `kern.js` gaan nu nog uit van één hoofdstuk (`NUMMER`, `registreer`): die moeten dan per hoofdstuk leren werken.

## Testen

Getest in Edge met Playwright: alle views en alle voorbeelden, elk automatisch nakijkbaar antwoord (juist en fout), de labs, licht en donker, en telefoonbreedte. Het geluid is niet beluisterd. Het nakijken uit `nakijken` (22 dec 2026) is getest met `test-nakijken.py` en in een headless Chromium (zonder Playwright), niet opnieuw met de hele Playwright-ronde.
