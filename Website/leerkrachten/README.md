# Axiomath voor leerkrachten

Een site waarop leerkrachten de handboeken lezen en feedback geven: **https://axiomath.be**. Accounts zijn voor leerkrachten, op uitnodiging. De site draait op de hosting van Vimexx (PHP en SQLite), dezelfde als Puntmuts.

## Zonder account

Iedereen ziet de boekenkast en kan van elk handboek de editie **Handboek** lezen in de lezer of als PDF downloaden, en ook de **Oefenbundel** (door elkaar en gesorteerd) als de cursus er een heeft (`PUBLIEKE_EDITIES` in `lib.php`). De andere edities (leerkrachtenversie, zelfstudie, oplossingen, uitgewerkte oplossingen, de antwoorden van de oefenbundel, de studiewijzer) en alle feedback zijn alleen voor wie aangemeld is: de server weigert ze zonder account (`versie()` en `boeken()` in `lib.php`). De enige uitzondering is een klaslink (zie *Klassen*): die toont wat de leerkracht voor zijn klas openzette, nooit de leerkrachtenversie. Aanmelden staat op `#/aanmelden`; een uitnodigingslink (`#/?code=…`) opent meteen het formulier.

**Privacy.** De privacyverklaring staat op `#/privacy` (`toonPrivacy()` in `app.js`), voor iedereen, met een link op het aanmeldscherm, bij Uitnodiging en in Over. Ze moet kloppen met wat `lib.php` bewaart: pas ze mee aan. De naam van de verantwoordelijke en het contactadres komen uit `config.php` (`verantwoordelijke`, `contact`), niet uit de repo.

**Wachtwoord vergeten?** Onder het aanmeldformulier vraagt een leerkracht zelf een herstellink aan. De server mailt ze vanaf `noreply@axiomath.be` (`herstel_vraag()` en `stuur_mail()` in `lib.php`, via `mail()` en de mailserver van DirectAdmin). De link (`#/aanmelden?herstel=…`) werkt een uur en één keer, en een nieuwe aanvraag maakt de vorige ongeldig. Het antwoord is altijd hetzelfde, of er nu een account is of niet. Er is een rem: 10 aanvragen per kwartier per IP-adres, en hoogstens één mail per twee minuten per account. Wie geen mail krijgt, krijgt van een beheerder nog altijd een herstelcode (*Beheer → Leerkrachten*). In de testreeks komt de mail als bestand in een map (`mailmap` in `config.php`).

## Wat een leerkracht kan

- **Boekenkast**: alle handboeken per pakket (ook zonder account, zie hierboven), met de voorkant, de status uit `voortgang.yaml` en het aantal open opmerkingen.
- **Koepel, graad, finaliteit en richting**: je kiest de leerplannen van je school (KOV of GO!; bij "OVSG of POV?" staat wat je dan kiest), de graad, de finaliteit (doorstroom, dubbele finaliteit, arbeidsmarkt) en je richting. Het handboek van de arbeidsmarktfinaliteit is op aanvraag: de site vraagt wie interesse heeft (`interesse()` in `app.js`, bij een pakket met `op_aanvraag`). Dan zie je eerst de verplichte handboeken, gegroepeerd per voorgesteld leerjaar (een voorstel: de school kiest), en daarachter apart de keuzes en de uitbreidingen. De gegevens komen uit `Handboeken/koepels.yaml` (`maak.py` zet ze in `boeken.json`).
- **Voorkant van je koepel**: bij GO! toont de kast de GO!-voorkanten, en een PDF downloaden legt de GO!-laag over de eerste pagina (`downloadMetVoorkant` in `app.js`, met pdf-lib uit `public_html/lib/`). Een kleine melding onderaan zegt dat het handboek wordt samengesteld. De lagen staan in `public_html/omslagen/go-laag-*.pdf` (zie `koepel_omslagen` in `maak.py`).
- **Studiewijzer** (alleen met account): bij elk handboek de editie *Studiewijzer*, met per hoofdstuk de lessen, les per les (secties, voorbeelden, korte oefeningen, Opdrachten per niveau, Test jezelf, de toets). De PDF is `studiewijzer.pdf` naast `handboek.pdf`, van `Studiewijzers/maak-studiewijzers.py --per-boek`; `maak.py` neemt ze op als elke editie. Niet in een klas (`KLAS_EDITIES`) en zonder voorkant van een andere koepel (`ZONDER_VOORKANT` in `maak.py`).
- **Lezer**: elke editie (handboek, leerkrachtenversie, zelfstudie, oplossingen, uitgewerkte oplossingen), getekend in de browser met PDF.js. Met de **markeerstift** (toets M) trek je een kader rond een stuk tekst, een oefening of een figuur, of klik je op één plek. De site bewaart de pagina, de plaats en de tekst onder het kader (het citaat, uit de tekstlaag van de PDF), en zoekt op in welk hoofdstuk en welke sectie dat staat.
- **Verwerkt**: wat het team uit de feedback verwerkte, staat in de lezer bij de plek zelf: een stippellijn naar rechts en een kader *Verwerkt: …* met wat er veranderd is (en wanneer). De knop met het vinkje in de balk zet de kaders aan of uit. Ook zonder account. De bron is `verwerkt.yaml` in de cursus (zie de skill `feedback-verwerken`); `maak.py` zoekt de plek in elke PDF en schrijft `app/verwerkt.json`.
- **Extra**: de bundels kernvaardigheden en de handboeken met uitbreidende leerstof in pakket 4 (KOV Complementair, `UITBREIDEND`) staan in de kast achteraan bij hun pakket met het label *Extra*, en bij een richting in een eigen blok *Extra*: geen verplichte leerstof (`is_extra` in `maak-voorkanten.py`).
- **Feedback op drie niveaus**: op een plek in het boek, over een heel handboek, of algemeen (de premisse van Axiomath, deze website).
- **Elke opmerking krijgt een soort** uit een vast menu (fout in de wiskunde, tikfout, oefening of oplossing, uitleg onduidelijk, figuur, leerplan, didactisch voorstel, pluim, vraag, andere) en een **ernst** (klein, belangrijk, dringend).
- Collega's zien elkaars opmerkingen en kunnen ze **steunen** ("Ik ook"). Zo komen er minder dubbele opmerkingen, en zie je wat veel leerkrachten storend vinden.
- **Als app**: op een gsm of tablet zet je axiomath.be op het beginscherm (Android: *App installeren*; iPhone: deelknop → *Zet op beginscherm*). Dan opent de site schermvullend, zoals een app.
- **Mijn lesopdracht** (`#/profiel`, ook via het accountmenu): koepel (KOV, GO!, OVSG, POV, volwassenenonderwijs, een andere school, of geen school: bijles, gepensioneerd, sympathisant), de leerjaren, de finaliteit en de richtingen waarin je lesgeeft, en een vrije opmerking. Bij volwassenenonderwijs en geen school zijn leerjaren, finaliteit en richtingen niet verplicht (`PROFIEL_VRIJ` in `lib.php`); bij volwassenenonderwijs vraagt de site dan welke opleiding of modules. Geen schoolnaam, en collega's zien het niet. Een nieuw account komt na *Account maken* meteen op deze pagina. Een bestaand account zonder lesopdracht krijgt de vraag in een venster bij een nieuw bezoek; *Later* stelt ze een week uit (`profiel_stand()` in `lib.php`).
- **Mijn feedback**: alles wat je gaf, met de status en de antwoorden van het team. Zolang het team een opmerking nog niet oppakte, kan je ze bewerken of verwijderen.
- **Mijn klassen** (`#/klassen`, via het accountmenu): klassen maken en een klaslink delen met je leerlingen. Zie hieronder.

## Fysica en chemie: eigen apps

**https://axiomath.be/fysica** en **https://axiomath.be/chemie** zijn elk een eigen webapp, met een eigen naam, icoon, kleur, manifest en service worker: je zet ze apart op je beginscherm. Ze draaien op dezelfde server en dezelfde code als de site van wiskunde: één account, dezelfde lezer, dezelfde feedback. Alleen het menu, de boekenkast en de proeven zijn anders.

- **Het menu** (`vak.js`): kies de leerplannen (KOV of GO!), de graad, de finaliteit en je richting. Alle richtingen uit `Handboeken/koepels.yaml` staan erin. Is voor een richting nog niet uitgezocht welke handboeken ze nodig heeft, dan zegt de site dat. Elke richting heeft een link om te delen (`#/richting/KOV/2/Natuurwetenschappen`).
- **De gegevens** staan in `Fysica/indeling.yaml` en `Chemie/indeling.yaml`: de handboeken, hun hoofdstukken, en welke richting ze volgt. Welke hoofdstukken al geschreven zijn, leest `vakken.py` uit `handboek.tex`.
- **Bouwen:** `py -3.13 -P vakken.py` bouwt alleen de vakken (snel); `maak.py` doet het mee. Het schrijft `app/vakken.json` en `public_html/<vak>/` (niet in git). Bouw de PDF's eerst met `Opmaak/maak-pdf.py`.
- **Proeven:** de pagina's in `online/` van een handboek gaan mee naar `public_html/<vak>/proeven/`, voor iedereen. In de app staan ze op `#/proeven`.
- **Een handboek van een ander vak** opent vanzelf in zijn eigen app (`andereApp()` in `app.js`), en Over, Mijn klassen, Mijn lesopdracht en Beheer openen op de site van wiskunde.
- **Nog niet:** handboeken fysica en chemie in een klas (Mijn klassen), voorkanten per koepel, en een link vanaf de site van wiskunde.
- **Let op bij installeren:** `/fysica/` ligt binnen het bereik van de app van wiskunde (`/`). Wie die al installeerde, krijgt van de browser misschien geen vraag om ook Fysica te installeren. Een eigen subdomein (fysica.axiomath.be) lost dat op, maar vraagt een eigen aanmelding of een gedeeld koekje.
- **Testen in de browser:** `test/vakken.js` (Chromium, met puppeteer-core).

## Klassen

Trap 1 van de klasomgeving (`TODO.md`, "Klasomgeving en leerlinggegevens"): een klaslink, zonder accounts voor leerlingen.

- **Een klas** (`#/klassen`, `#/klassen/nieuw`, `#/klassen/<id>`): een naam (bv. "5B wiskunde"; het scherm waarschuwt dat er geen namen van leerlingen in horen, en de school hoeft er niet in), de koepel (de voorkant die de leerlingen zien en downloaden) en het **rek**: de handboeken in de volgorde van het schooljaar, te slepen aan de greep (of met de pijltjes op de greep, zoals het Werkplan) of met de knoppen omhoog en omlaag. Per handboek kies je de edities voor de leerlingen: handboek, zelfstudie, oplossingen, uitgewerkte oplossingen. Een nieuw handboek in het rek heeft alleen het handboek aan.
- **Datums**: elke editie kan een datum *open vanaf* krijgen (bv. de oplossingen na de toets). Tot dan ziet de leerling ze met een slotje en "opent op …"; de server levert ze pas vanaf die dag (Brusselse tijd, vanaf middernacht).
- **Edities voor leerlingen**: de leerkracht beslist. Ook de uitgewerkte oplossingen mogen (standaard uit, eventueel met een datum). **De leerkrachtenversie nooit**: de server weigert ze bij het bewaren (`klas_rek()`) en bij het lezen via een klaslink (`klas_versie()`), ook als iemand de link aanpast.
- **De klaslink** (`#/klas/<token>`): een token van 128 bits (32 hexadecimale tekens). *Nieuwe link* maakt een nieuw token: de oude link werkt meteen niet meer. *Zet uit* en *Activeer*. *Kopieer de klas* maakt een nieuwe klas met hetzelfde rek en een eigen link (bv. voor een parallelklas of het volgende schooljaar). *Wis* wist de klas. Een leerkracht ziet en wijzigt alleen zijn eigen klassen: een andere krijgt 404, ook het team ziet ze niet op de site. Delen met collega's kan (nog) niet. Hoogstens 50 klassen per leerkracht en 60 handboeken per rek.
- **De leerling** opent de link zonder account: de naam van de klas en het rek in de volgorde van de leerkracht, met de voorkanten, per handboek de edities die open zijn (*Lees* in de lezer, of de PDF) en wat later opengaat. De lezer (`#/klas/<token>/lees/<versie>`) is dezelfde als zonder account: geen markeerstift, geen feedback, geen kaders *Verwerkt*, en de keuze van de editie toont alleen wat de klas open heeft. Het scherm heeft een eigen, eenvoudige kop (logo, thema), geen menu. De naam en het e-mailadres van de leerkracht komen er niet in.
- **Bewaartermijn**: een klas is actief tot 1 september na het schooljaar (gemaakt of opnieuw geactiveerd in juli of augustus: tot 1 september van het jaar erna, `schooljaar_einde()`). Daarna werkt de link niet meer; de leerkracht ziet *Schooljaar voorbij* en kan ze opnieuw activeren of kopiëren. Een klas die een vol schooljaar niet meer actief was (op 1 september een jaar later), wordt automatisch gewist (`klassen_opruimen()`, bij elke vraag naar klassen). Een geblokkeerd account: zijn klaslinks werken niet meer. Wis je een account met de hand in de databank, wis dan ook zijn rijen in `klassen`.
- **Wat we bewaren**: alleen wat de leerkracht invult (tabel `klassen`: naam, koepel, rek als JSON, token, actief en tot wanneer, datums van aanmaak en wijziging). Het token staat leesbaar in de databank, want de leerkracht moet de link altijd opnieuw kunnen kopiëren. **Niets over leerlingen**: geen account, geen koekjes, geen teller per klas of per leerling. De gewone bezoekersteller telt hen zoals elke bezoeker (per dag, en per handboek en editie, met een hash die de volgende dag weg is; `POST bezoek/lees` met `klas` telt nooit de klas). Een ongeldige klaslink remt per hash van het IP-adres (100 per kwartier: een hele school zit soms achter één adres), een kwartier lang. Het token staat in de URL van de API-vragen (`api/index.php?r=klas/<token>/…`), dus ook in de logbestanden van de hosting, zoals elk adres.
- **API**: `GET klassen`, `POST klassen` `{naam, koepel, rek}`, `GET`/`PATCH`/`DELETE klassen/<id>`, `POST klassen/<id>/kopie`, `POST klassen/<id>/link`, `POST klassen/<id>/actief` `{actief}`; het rek is een lijst `[{sleutel, edities: {handboek: null, oplossingen: "2027-01-20"}}]`. Voor leerlingen, zonder account: `GET klas/<token>`, `klas/<token>/versie/<h>`, `klas/<token>/pdf/<h>`.
- **Privacy**: de privacyverklaring (`#/privacy`) heeft een deel *Klassen en klaslinks* en de bewaartermijn; pas ze mee aan als `klassen` iets anders gaat bewaren.

## Bereik

`#/bereik` (en een blok op *Over*) toont hoeveel leerlingen een handboek hebben: per leerjaar, pakket, koepel en richting, met de inschrijvingen van Onderwijs Vlaanderen (telling van 1 februari). `bereik.py` haalt ze op via het [onderwijs-API-portaal](https://onderwijs-api-portaal.vlaanderen.be) (Inschrijvingsaantal SO, Structuuronderdelen, Instelling), koppelt de afgekorte namen van de administratieve groepen aan de richtingen, en die aan de pakketten in `Handboeken/koepels.yaml`. Het schrijft alleen totalen naar `server/public_html/bereik.json`; `uitrol.py` zet dat bestand online. De API-sleutel staat in `~/.onderwijs-sleutel`, nooit in de repo. Eén keer per jaar, als het nieuwe schooljaar er is (rond eind augustus):

```
py -3.13 -P bereik.py          # nieuwe cijfers ophalen (een paar minuten)
py -3.13 -P bereik.py --cache  # alleen opnieuw rekenen, bv. na een wijziging in koepels.yaml
```

## Wat het team kan (rol beheerder)

Feedback die het team zelf geeft, is meteen goedgekeurd (`feedback_nieuw` in `lib.php`); de sleutel voor Claude mag teamfeedback die nog op *Nieuw* staat ook goedkeuren.

- **Feedback**: filter op pakket, handboek, niveau, soort, ernst, status en tekst. Standaard staan ze in de volgorde om te verwerken: per handboek, per editie, op paginavolgorde. Elke opmerking heeft duidelijke knoppen: **✓ Goedkeuren** (komt in het handboek) en **✗ Afkeuren** (met een uitleg die de leerkracht als antwoord van het team ziet). Een goedgekeurde opmerking krijgt **Zet op verwerkt** als ze in de bron staat, en kan altijd terug naar nieuw. Statussen: nieuw → goedgekeurd of afgekeurd → verwerkt. Een antwoord geven verandert de status niet. Bij elke opmerking staat een interne notitie.
- **Botsingen**: staan er andere opmerkingen op dezelfde plek (zelfde hoofdstuk en sectie, of dezelfde pagina), dan toont de kaart ze in een oranje kader, en goedkeuren vraagt bevestiging als daar al iets goedgekeurd of verwerkt is. Zo maakt een tweede leerkracht niet ongemerkt ongedaan wat een eerste vroeg.
- **Logboek** (*Beheer → Logboek*): één lijst met elke stap van elke opmerking, nooit gewist (ook niet als de opmerking verwijderd wordt): ingediend, bewerkt, goed- of afgekeurd, verwerkt, antwoorden, notities, met wie, wanneer en waarom. Filter op handboek, soort stap en tekst; exporteer als Markdown. Per opmerking staat een inklapbaar *Logboek van deze opmerking*. Een leerkracht ziet het niet.
- **Export**: de selectie als **Markdown zonder namen** (per handboek, hoofdstuk en pagina, met citaat en afvinkvakjes, klaar om naast de cursus te leggen of aan Claude te geven) of als **CSV** voor Excel (met namen).
- **Werkplan** (*Beheer → Werkplan*): de grote TODO's uit `TODO.md` (elke `###`, en elke `##` zonder `###`), met de uitleg eronder om open te klappen. Sleep ze aan de greep (of met de pijltjes op de greep) in de volgorde van prioriteit; de site bewaart die meteen, voor het hele team. De inhoud blijft in `TODO.md`: `maak.py` schrijft ze naar `app/werkplan.json`, de server bewaart alleen de volgorde. Een nieuwe TODO komt achteraan met het label *nieuw*; een andere titel geldt als een nieuwe TODO. Per TODO zet de knop *Ingmar* of hij voor Ingmar is (zonder keuze geldt `[Ingmar]` in `TODO.md`), en onder *Feedback* schrijft het team wat het erover denkt. Met *Nieuwe TODO* schrijf je zelf een TODO op de site (label *eigen*, bovenaan, te bewerken en te verwijderen); die staat alleen in de databank, niet in `TODO.md`. Met de sleutel voor Claude leest `GET werkplan` alles (volgorde, Ingmar, eigen TODO's en feedback), zonder namen, maar wijzigen kan niet.
- **Nieuw studiemateriaal** (*Beheer → Nieuw studiemateriaal*, alleen beheerders): het voorbeeldmateriaal uit `Studiemateriaal/`, met per stuk een oordeel (goed, aanpassen, niet doen) en opmerkingen per pagina; *Kopieer alles voor Claude* geeft ze als tekst zonder namen. `studiemateriaal.py` zet de PDF's en de oefenpagina klaar in `app/studiemateriaal/` (`maak.py` doet dat mee). Er zit een toets met verbetersleutel bij: de bestanden staan buiten `public_html`, en de server geeft ze alleen aan een beheerder.
- **Taakjes** (onder elk punt van het Werkplan, en voor medewerkers op `#/meewerken`): het werk, klein genoeg voor één pull request. Ze staan in `taken.yaml` in de hoofdmap; `taken.py` schrijft ze uit per cursus of per hoofdstuk naar `app/taken.json` (`maak.py` doet dat mee), en een cursus die in `voortgang.yaml` verder gaat, verliest vanzelf de taakjes van haar vorige stadium. Het team kan er ook op de site bijschrijven (tabel `taken_eigen`). Een medewerker neemt een taakje met zijn sleutel: het staat dan drie dagen op slot (`TAAKDUUR` in `lib.php`), opnieuw nemen verlengt, en de server laat nooit twee mensen hetzelfde nemen. Na het indienen blijft het dicht tot het team *Klaar* of *Zet weer open* kiest. Een sleutel intrekken maakt de taakjes waaraan die persoon werkt weer vrij.
- **Meldingen** (*Beheer → Meldingen*): dient een medewerker een pull request in (`feedback.py indienen` of *Meewerken*), dan staat dat hier, met een teller in de kop. Er gaat geen mail uit (sinds 30 dec 2026), en de teller komt hoogstens één keer per 24 uur: wie nieuwe meldingen bekeek, ziet pas een dag later weer een teller, met alles wat intussen binnenkwam (`meldingen_nieuw()`). De lijst zelf is altijd volledig. Een pull request die alleen op GitHub gemaakt is en niet gemeld wordt, staat er niet bij: daarvan mailt GitHub zelf.
- **Per handboek**: een tabel met de open feedback per handboek en per soort.
- **Dekking**: wat leerkrachten bij *Mijn lesopdracht* invulden, zonder namen: hoeveel accounts het invulden, balken per koepel, finaliteit en leerjaar, en per graad en finaliteit een tabel met elke richting tegen de koepels. Ook de richtingen zonder leerkracht staan erin (filter *Alleen zonder leerkracht*): daar zoeken we nog collega's.
- **Leerkrachten**: uitnodigingscodes maken (met een uitnodigingstekst om door te sturen), accounts blokkeren, rollen wijzigen, een herstelcode maken als de mail met de herstellink niet aankomt. En een **sleutel voor Claude** geven (zie hieronder), met een volledig bericht om door te sturen: klaarzetten, een taakje kiezen, indienen en de afspraken (`sleutelBericht` in `app.js`).

## Feedback verwerken met Claude Code

Wie feedback verwerkt, heeft geen account nodig. Een beheerder maakt bij *Beheer → Leerkrachten* een geheime **sleutel voor Claude**, met een naam (voor wie), en deelt die langs een veilige weg. Daarmee kan je de feedback en het logboek ophalen (zonder namen), een goedgekeurde opmerking op *verwerkt* zetten, een interne notitie zetten en de leerkracht antwoorden als team. **Goed- of afkeuren kan niet met een sleutel**: dat doet het team op de site. Accounts beheren, namen zien of feedback verwijderen kan er niet mee. Je ziet de sleutel één keer: bewaar hem in `~/.axiomath-sleutel`. Op de server staat alleen zijn hash. Antwoorden komen bij de leerkracht als antwoord van het team, met de naam van de sleutel. Intrekken kan in dezelfde tab.

```
py -3.13 -P feedback.py haal Integralen        # de goedgekeurde opmerkingen, naar feedback/open.md en open.json (in .gitignore)
py -3.13 -P feedback.py logboek Integralen     # wat er al beslist en verwerkt is, naar feedback/logboek.md
py -3.13 -P feedback.py zet 12 verwerkt --antwoord "Aangepast, dank je!" --notitie "PR #57"
```

**Met meer medewerkers.** Elke medewerker krijgt een eigen sleutel (met zijn naam) en werkt met zijn eigen Claude. `feedback.py haal <handboek>` legt dat handboek 4 uur vast (tabel `claims`, `POST claim` in `lib.php`): een andere sleutel die hetzelfde handboek wil verwerken, krijgt te horen door wie en tot wanneer, en `haal` stopt. `feedback.py bezig` toont wie waaraan werkt (ook voor een beheerder: `GET beheer/claims`), `feedback.py vrij <handboek>` geeft het vrij. Een claim vervalt vanzelf.

**Taakjes.** `feedback.py taken [zoek]` toont wat vrij is, `neem <id>` zet het op slot, `laat <id>` geeft het vrij en `indienen <id> --pr <nr>` meldt de pull request aan het team. De skill `taak-doen` doet het van begin tot eind. Bij de sleutel van een medewerker zegt de hook SessionStart dat Claude met taakjes werkt; bij die van Klaas of Ingmar toont hij het Werkplan.

**Het Werkplan voor Claude.** `feedback.py werkplan` toont het Werkplan van Beheer in de volgorde van het team (met de TODO's die alleen op de site staan) en schrijft `feedback/werkplan.md`. De hook SessionStart in `.claude/settings.json` draait `feedback.py werkplan --start` bij elke nieuwe sessie, zodat Claude bij "werk verder" het bovenste punt neemt en niet de volgorde van `TODO.md` (zie `CLAUDE.md`).

In Claude Code doet de skill `feedback-verwerken` (`.claude/skills/`) dat voor je: `/feedback-verwerken Integralen`. Ze haalt de goedgekeurde feedback en het logboek op, zoekt elke opmerking in de bron, legt voor wat ze wil aanpassen en antwoorden, en zet pas daarna de status op de site (alleen *verwerkt*).

## Werkwijze

Vanuit deze map, in PowerShell:

```
py -3.13 -P maak.py          # bouwt server/: nieuwe PDF's als versie, voorkanten, lijst met handboeken
py -3.13 -P maak.py --graden 2,3   # idem, met de 2de graad erbij (lokaal kijken; online via GRADEN_OP_SITE in maak.py)
py -3.13 -P test/test.py     # de testreeks (PHP lokaal, lege databank); --browser voor een doorloop in Edge
py -3.13 -P uitrol.py        # draait de testreeks en zet alles online; faalt er iets, dan gaat er niets online
```

Alleen de site gewijzigd? `py -3.13 -P uitrol.py --zonder-boeken` laat de handboeken en de feedback ongemoeid.

Een handboek opnieuw gebouwd met `Opmaak/maak-pdf.py`? Draai `maak.py` en `uitrol.py`: alleen de nieuwe versies gaan online.

Zelf kijken zonder uit te rollen: `py -3.13 -P test/test.py --open` start de echte server lokaal met een lege databank (de startcode staat in de uitvoer).

## Versies van de PDF's

`maak.py` bewaart elke PDF als een vaste **versie** (`server/app/versies/<h>.pdf`, met `<h>.json` ernaast: pagina's, paginamaten, inhoudstafel). Leerkrachten lezen altijd de jongste versie (`laatste.json`).

**Open feedback verhuist mee.** Na elke uitrol draait `uitrol.py` ook `herplaats.py`: elke opmerking die nog open is (nieuw of goedgekeurd) en op een oudere versie staat, komt op de jongste versie van dezelfde editie. Het script zoekt de woorden in en rond het oude kader terug in de nieuwe PDF en schuift het kader mee. Staat de tekst in het kader er niet meer letterlijk, of vindt het alleen nog de sectie of het hoofdstuk, dan is de plek **bij benadering**: de lezer toont het kader dan gestippeld, en de kaart zegt het. De oude plek blijft bewaard (`feedback.oorspronkelijk`), met een uitsnede van het oude kader (`public_html/uitsneden/f<id>.png`, "Zo stond het er toen"). Elke verplaatsing staat in het logboek, en het verslag in `feedback/herplaatst.md`. Verwerkte en afgekeurde opmerkingen blijven op hun versie; wat verwerkt is, toont de nieuwe versie met een kader *Verwerkt* (`verwerkt.yaml`). Los draaien kan ook: `py -3.13 -P herplaats.py --droog` toont wat er zou gebeuren. Online wordt een versie nooit overschreven. De hosting heeft maar 2000 MB en een nieuwe bouw van alle handboeken is zo'n 1 GB: wis daarom af en toe de oudere versies met `py -3.13 -P uitrol.py --opruimen --alleen` (eerst `--opruimen --droog` om te zien wat weg zou gaan). Dat wist online elke versie die niet de jongste van een editie is en geen feedback heeft; een versie met feedback blijft staan, want daar hangt het kader van de leerkracht aan. Het controleert dat met de sleutel voor Claude (`~/.axiomath-sleutel`) en wist niets zonder. Doe dit vóór een grote uitrol.

## Eerste keer online

1. Voeg `axiomath.be` toe als domein in DirectAdmin (Vimexx) en zet er een certificaat op (Let's Encrypt). Laat de DNS van axiomath.be naar die hosting wijzen.
2. `py -3.13 -P maak.py` en `py -3.13 -P uitrol.py`. De eerste keer maakt `uitrol.py` `server/app/config.php` met een **startcode** en toont die.
3. Ga naar https://axiomath.be, kies *Uitnodiging* en maak met de startcode je beheerdersaccount. Daarna werkt de startcode niet meer.
4. Maak bij *Beheer → Leerkrachten* codes voor collega's en stuur de uitnodigingstekst door.

De inloggegevens van DirectAdmin komen uit `~/.netrc_vimmex`, zoals bij Puntmuts. De eerste uitrol zet ongeveer 370 MB aan PDF's online.

## Moet de repo privé?

Nee. De handboeken zijn vrij (CC BY-NC-SA). Wat privé moet blijven, staat niet in de repo: accounts, namen, e-mailadressen en feedback zitten in de databank op de server, en `config.php` staat in `.gitignore`. De Markdown-export bevat geen namen, dus die mag je wel in een issue of naast een cursus zetten.

## Bestanden

| Bestand | Wat |
|---|---|
| `server/app/lib.php` | de hele server: accounts (wachtwoorden met `password_hash`, sessies in een HttpOnly-koekje, snelheidsrem), feedback, beheer, export. Het menu met soorten staat bovenaan (`SOORTEN`). |
| `server/public_html/api/index.php` | de enige ingang: `api/index.php?r=<pad>`. Wijzigen gaat met POST en de kop `X-Axiomath` (tegen CSRF); PATCH en DELETE reizen mee als `X-Methode`. |
| `server/public_html/index.html`, `app.css`, `app.js` | de app in één pagina, routering via de hash (`#/boek/<sleutel>`, `#/lees/<versie>?p=12&f=34`, `#/mijn`, `#/algemeen`, `#/beheer/<tab>`, `#/klassen`, `#/klas/<token>`). PDF.js 3.11.174 en pdf-lib staan zelf gehost in `public_html/lib/` (zie de README daar). |
| `server/public_html/manifest.webmanifest`, `sw.js` | de site als **app op het beginscherm** van een gsm of tablet. Het manifest geeft naam, kleuren en iconen (`icoon-*.png`, die maakt `maak.py`); de service worker haalt altijd eerst het net en valt zonder verbinding terug op de app in de cache, met de melding dat ze offline is. De API en de PDF's gaan nooit door de cache. Wijzig je de lijst `SCHIL` in `sw.js`, verhoog dan `CACHE`. Op een gsm toont de boekenkast een kaartje *Axiomath als app* (wegklikbaar), en *Over* legt uit hoe het werkt: Android en Chrome/Edge vragen het zelf, op een iPhone gaat het met de deelknop van Safari. |
| `server/public_html/vak.js`, `vak.css` | het menu, de boekenkast en de proeven van de apps fysica en chemie, en hun kleuren. `vak.js` laadt vóór `app.js`. |
| `vakken.py` | bouwt die apps uit `Fysica/indeling.yaml` en `Chemie/indeling.yaml` |
| `server/public_html/plannen.js` | de pagina **Plannen** (`#/plannen`, ook zonder account): toekomstige plannen met van elk een werkend voorproefje (differentiërend oefenen, interactieve theorie, automatisch nakijken met Fout? Herhaal, toetsen in versie A en B, het handboek als webpagina, de open oefeningenbank). De opgaven zijn eigen voorbeelden met willekeurige getallen. Laadt vóór `app.js` en gebruikt er `h()` en `scherm()` uit. |
| `server/public_html/voorbeeld/integralen/` | een kopie van de voorbeeldcursus in `Website/` (niet in git; `maak.py` kopieert ze, `uitrol.py` zet ze telkens helemaal online). Pas ze aan in `Website/`. |
| `server/public_html/.htaccess` | altijd `https://axiomath.be` zonder www, geen mapoverzichten |
| `maak.py` | bouwt `boeken.json`, `laatste.json`, `versies/`, `omslagen/`, en kopieert lettertype, logo en schilderij |
| `uitrol.py` | zet alles online via de DirectAdmin-API |
| `feedback.py` | de feedback ophalen en verwerken met een sleutel voor Claude (alleen lokaal, niet online) |
| `studiemateriaal.py` | zet `Studiemateriaal/` klaar in `app/studiemateriaal/` (alleen voor beheerders) |
| `taken.py` | schrijft `taken.yaml` uit naar `app/taken.json` |
| `test/test.py`, `test/browser.py` | de testreeks |

De lijst met handboeken komt uit `Ontwerp/voorkanten/maak-voorkanten.py`, de status uit `voortgang.yaml`, het lettertype uit `../assets/fonts/`, het schilderij op de aanmeldpagina uit `Ontwerp/omslagen/` (Rafaël, *De school van Athene*, publiek domein). De hand die op *Over* boeken uit de plank neemt (`public_html/hand.webp`) is *Hand Grab Down* van j4p4n, publiek domein ([Openclipart](https://openclipart.org/detail/318760/hand-grab-down)), met de binnenkant wit ingekleurd.
