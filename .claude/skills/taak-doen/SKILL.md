---
name: taak-doen
description: Kies, neem en maak een taakje van het Axiomath-Werkplan, en dien het in met een pull request. Gebruik dit altijd als een medewerker vraagt wat er te doen is, een taakje wil kiezen of nemen, "doe taakje …", "werk verder" of "dien het in" zegt, of /taak-doen typt.
---

# Een taakje van het Werkplan doen

Medewerkers werken met hun eigen Claude en een persoonlijke sleutel (`~/.axiomath-sleutel`, van het team). Een taakje dat iemand neemt, staat drie dagen op slot voor de anderen. Zonder sleutel: zeg dat en stop.

Alle opdrachten vanuit de hoofdmap, met `py -3.13 -P Website/leerkrachten/feedback.py …` (op Mac en Linux `python3 -P …`).

1. **Kiezen.** `taken` toont wat vrij is, `taken stelsels` zoekt op een cursus. Toon een handvol en laat de gebruiker kiezen. Heeft de gebruiker al een taakje, stel voor om dat eerst af te werken.
2. **Nemen, vóór je iets wijzigt.** `neem <id>`. Zegt de server dat iemand anders het heeft, stop dan en kies een ander: werk er nooit toch aan. De opdracht toont de volledige tekst van het taakje.
3. **Een eigen branch**, van de jongste `main` van het project:
   ```
   git fetch upstream && git switch -c taak/<id> upstream/main
   ```
   (Wie rechtstreeks in de repo werkt en geen fork heeft: `origin` in plaats van `upstream`.)
4. **Werken.** Volg de tekst van het taakje, `CLAUDE.md`, `Ontwerp/ontwerpregels.md` en de skill `handboek-hoofdstuk`. Wijzig alleen de bestanden van het taakje: anderen werken tegelijk aan de andere hoofdstukken. Botst het met iets buiten het taakje, beschrijf dat in de pull request.
5. **Nakijken.** Reken elk antwoord na, draai `Opmaak/controleer-bank.py "<cursus>"`, bouw de PDF en bekijk de pagina's. Kan je iets niet doen (bv. geen TeX Live), zeg dat dan eerlijk, ook in de pull request.
6. **Tonen.** Laat de gebruiker zien wat er veranderde en waar je twijfelt. Commit, push en pull request pas als de gebruiker ja zegt.
7. **Indienen.**
   ```
   git push -u origin taak/<id>
   gh pr create --repo Klaasvdb/axiomath --title "<titel van het taakje>" --body "…"
   ```
   In de tekst: `Taakje: <id>`, wat er veranderde, wat je nakeek en hoe, wat het team moet beslissen. Meld de pull request daarna op axiomath.be, anders weet het team het niet:
   ```
   feedback.py indienen <id> --pr <nummer> --tekst "één of twee zinnen voor het team"
   ```
   Het taakje blijft dicht tot het team beslist. Na opmerkingen van het team werk je verder op dezelfde branch.

Duurt het langer dan drie dagen, neem het taakje dan opnieuw: dat verlengt het slot. Stopt de gebruiker ermee: `laat <id>`.

Een idee dat geen taakje is, bouw je niet: stel het voor aan het team. Zet nooit de sleutel, een naam van een leerkracht of een schoolnaam in een commit of pull request.
