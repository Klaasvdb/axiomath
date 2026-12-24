# Ontwerpregels fysica

Vastgelegd op 24 december 2026, eerst voor Natuurwetenschappen, 2de graad. Alle [ontwerpregels van wiskunde](../Ontwerp/ontwerpregels.md) gelden ook hier, met het deel 2de graad. Hieronder staat alleen wat verschilt of erbij komt.

## Een begrip begint met een waarneming

1. **Voorspel.** De leerling ziet een opstelling en kiest wat er zal gebeuren.
2. **Kijk.** De proef in de klas, de tekening in het boek of de proef online.
3. **Verklaar.** Pas dan komen het begrip, het kader en de formule.

- **Verken** in de Start is altijd zo'n voorspelling, liefst over een bekende denkfout. De uitkomst staat niet naast de vraag.
- **Denkfouten komen aan bod waar ze ontstaan**, in een opgave of in de uitleg. De noot voor de leerkracht zegt wat leerlingen vaak denken en welke vraag je dan terug stelt.
- **Elk hoofdstuk heeft een interactieve proef** met dezelfde tekeningen, in vaste stappen: voorspel, doe, vergelijk, pas toe. Ze is voor thuis of op het bord; het boek werkt ook zonder.

## Vaste stappen voor een vraagstuk

1. **Schets** met de krachten of de grootheden erop.
2. **Gegeven en gevraagd**, met symbolen en eenheden.
3. **Formule**, eerst met letters, en omgevormd als dat nodig is.
4. **Invullen**, met eenheden.
5. **Antwoord en controle:** kan dit? Klopt de grootteorde en de zin?

Een kort vraagstuk toont niet alle vijf de stappen, maar slaat de schets en de controle nooit over.

## Notatie

- **Vectoren** krijgen een pijl, zoals in het handboek Vectoren: $\vec{F}$. De **grootte** schrijf je zonder pijl: $F$. In wiskunde is dat $\lVert\vec{F}\rVert$; de tekst zegt dat één keer.
- **Richting en zin** zijn twee dingen, zoals in wiskunde. Een kracht heeft ook een **aangrijpingspunt**.
- **Index** zegt welke kracht het is: $F_z$ zwaartekracht, $F_n$ normaalkracht, $F_v$ veerkracht, $F_w$ wrijvingskracht, $F_{res}$ resulterende kracht.
- **Eenheden** staan rechtop, met een vaste spatie: `\eh{12}{N}`. Reken in SI-eenheden, en zet eerst om.
- **Beduidende cijfers:** een antwoord heeft er evenveel als het minst nauwkeurige gegeven. Bij optellen telt het aantal cijfers na de komma. In uitwerkingen rond je pas op het einde af.
- **g = 9,81 N/kg**, tenzij de opgave iets anders zegt.

## Tekeningen

- **Tekeningen** van voorwerpen en opstellingen: dunne donkere lijnen en zachte kleuren, altijd eigen werk uit `Studiemateriaal/proeven/teken.js`. Geen beeldgenerator. Zo is de tekening in het boek dezelfde als online.
- **Schema's op schaal** (krachten op ruitjes, grafieken) zijn TikZ, zoals bij wiskunde.
- **Krachten zijn rood**, de resulterende kracht is donker en dikker. Zo zie je het verschil ook in zwart-wit. Pijlen staan op schaal, en de schaal staat erbij.
- **Een tekening klopt.** Een veerunster wijst aan wat er echt staat, een veer rekt uit volgens haar veerconstante.

## Proeven en waarden

- Berekende waarden heten **berekend**, niet gemeten. Echte meetwaarden krijgen een bron.
- Waarden uit de werkelijkheid zijn realistisch. Een waarde die iemand kan opzoeken (een recordgewicht, een snelheid), krijgt een bron.
- Bij elke proef in de klas staan het materiaal, de stappen en de **veiligheid**, in de noot voor de leerkracht. Een leerkracht fysica kijkt ze na voor het boek online komt.

## Bestanden

- `Fysica/<graad>/<handboek>/` is één map met de bron én het boek: `hoofdstukken/`, `oefeningen/`, `notatie.tex`, `afbeeldingen/`, `handboek.tex`. Komt er een tweede pakket bij, dan splitsen we zoals bij wiskunde.
- `tekeningen/` maakt de afbeeldingen (`node maak.js`), `online/` bevat de interactieve proeven. De PNG's staan in git: zo bouwt iedereen het boek zonder Chrome.
- Bouwen: `python Opmaak/maak-pdf.py "Fysica/2de graad/Krachten"`.
- Voorkant: **nog niet beslist**. Medewerkers doen voorstellen (taakje `voorkant-fysica-chemie`). Tot dan heeft een boek een voorlopige voorkant.

## Wat de gedeelde bestanden nog missen

- `Opmaak/doelen.py` kent alleen de leerplannen wiskunde: de leerkrachtenversie voor GO! toont voorlopig de nummers van KOV.
- `Opmaak/controleer-bank.py` kijkt eenheden niet na. Een antwoord van 50 cm waar 0,50 m staat, telt online nu als fout.
- De leerkrachtensite en `voortgang.yaml` kennen alleen `Handboeken/`.
