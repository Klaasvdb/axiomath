"""Doorloop in Edge met Playwright, voor test.py --browser. Schermafbeeldingen komen in test/uit/ (niet in git).
PDF.js komt van cdnjs: deze test heeft internet nodig."""
import re
from datetime import date
from pathlib import Path

from playwright.sync_api import sync_playwright


def go_voorkant(dl):
    """Heeft de gedownloade PDF de voorkant van GO!? (Zonder pymupdf: alleen de bestandsnaam.)"""
    try:
        import pymupdf
    except ImportError:
        return dl.value.suggested_filename.endswith("(GO!).pdf"), dl.value.suggested_filename
    with pymupdf.open(dl.value.path()) as doc:
        tekst = doc[0].get_text()
    return "Richtingen met wiskunde voor economie" in tekst, tekst[-200:]


def klassen(nieuw, l, url, uit, check):
    """Mijn klassen en de klaslink. l: de leerkracht, al aangemeld. De leerling (x) zit op een gsm, zonder account."""
    boeken = l.evaluate("fetch('/api/index.php?r=boeken').then(r => r.json()).then(d => d.boeken.map(b => [b.sleutel, b.titel, b.edities.map(e => e.editie)]))")
    c = next(b for b in boeken if b[0].endswith("2/Analyse/Integralen"))  # de PDF met de voorkant van GO!
    a, b = [x for x in boeken if {"handboek", "oplossingen", "uitwerkingen"} <= set(x[2]) and x != c][:2]
    A, B, C = a[0], b[0], c[0]
    straks = date(date.today().year + 1, 12, 31).isoformat()
    rijen, kaart = l.locator(".rek-lijst > li"), l.locator(".klas-kaart").first
    volgorde = lambda: rijen.evaluate_all("l => l.map(x => x.dataset.sleutel)")
    datum = rijen.nth(0).locator(".rek-editie:has([data-editie=oplossingen]) input[type=date]")
    knop = lambda tekst: kaart.locator(f".klas-acties button:has-text('{tekst}')")
    past = lambda pg: pg.evaluate("document.documentElement.scrollWidth") <= 390
    l.on("dialog", lambda d: d.accept())  # de vragen bij Nieuwe link en Wis

    # een klas maken: naam, koepel en het rek
    l.goto(url + "/#/klassen")
    l.wait_for_selector(".klassen .leeg")
    l.click("a:has-text('Nieuwe klas')")
    l.fill(".klas-form input[type=text]", "5B wiskunde")
    l.select_option(".klas-form label:has-text('Koepel') select", "GO")
    for sleutel in (A, B, C):
        l.select_option("select[aria-label=Handboek]", sleutel)
        l.click(".rek-toevoegen button")
    aan = l.locator(".rek-lijst input[data-editie]:checked").evaluate_all("l => l.map(x => x.dataset.editie)")
    check("browser: een nieuw boek in het rek heeft alleen het handboek aan", aan == ["handboek"] * 3, aan)
    check("browser: de leerkrachtenversie is niet te kiezen", l.locator("[data-editie=leerkracht]").count() == 0)
    greep, doel = rijen.nth(2).locator(".greep").bounding_box(), rijen.nth(0).bounding_box()
    l.mouse.move(greep["x"] + 16, greep["y"] + 16)
    l.mouse.down()
    l.mouse.move(greep["x"] + 16, doel["y"] + 5, steps=10)
    l.mouse.up()
    check("browser: het rek slepen aan de greep", volgorde() == [C, A, B], volgorde())
    rijen.nth(0).locator(".greep").focus()
    l.keyboard.press("ArrowDown")
    check("browser: het rek met de pijltjes", volgorde() == [A, C, B], volgorde())
    rijen.nth(2).locator("button[aria-label='Hoger in het rek']").click()
    check("browser: het rek met de knop omhoog", volgorde() == [A, B, C], volgorde())
    rijen.nth(0).locator("[data-editie=oplossingen]").check()
    datum.fill(straks)
    rijen.nth(1).locator("[data-editie=uitwerkingen]").check()
    l.screenshot(path=uit / "09b-klas-rek.png", full_page=True)
    l.click("button:has-text('Maak de klas')")
    kaart.wait_for()
    link = kaart.locator("input").input_value()
    check("browser: klas gemaakt, actief en met een lange link", "Actief tot 1 sep" in kaart.inner_text()
          and re.fullmatch(re.escape(url) + r"/#/klas/[0-9a-f]{32}", link), (kaart.inner_text(), link))
    l.evaluate("navigator.clipboard.writeText = async (t) => { window.gekopieerd = t; }")  # niet het echte klembord
    kaart.locator(".klas-link button").click()
    check("browser: klaslink kopieren", l.evaluate("window.gekopieerd") == link)

    # de leerling, op een gsm en zonder account
    cx, x = nieuw(negeer="404", viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    x.goto(link)
    x.wait_for_selector(".klas-rek")
    boek, tekst = x.locator(".klas-boek"), x.locator("body").inner_text()
    check("browser: leerling ziet de klas en het rek in volgorde", x.locator("h1").inner_text() == "5B wiskunde"
          and boek.locator("h2").all_inner_texts() == [a[1], b[1], c[1]], tekst[:300])
    check("browser: leerling ziet een editie met een slotje tot de datum", boek.nth(0).locator(".editie.dicht").count() == 1
          and f"opent op 31 december {straks[:4]}" in boek.nth(0).inner_text(), boek.nth(0).inner_text())
    check("browser: leerling ziet niets over de leerkracht en krijgt geen koekjes",
          "An Leerkracht" not in tekst and "voorbeeld.be" not in tekst and cx.cookies() == [], cx.cookies())
    check("browser: klaslink zonder horizontaal scrollen op gsm", past(x))
    x.screenshot(path=uit / "09c-leerling-klas.png", full_page=True)
    open_edities = boek.nth(1).locator(".editie b").all_inner_texts()
    boek.nth(1).locator("a:has-text('Lees')").last.click()
    x.wait_for_selector(".blad canvas.geladen", timeout=30000)
    keuze = x.locator("select[aria-label=Editie] option").all_inner_texts()
    check("browser: leerling leest zonder markeerstift, alleen de open edities", len(open_edities) == 2 and keuze == open_edities
          and x.locator("button.markeer").count() == 0, (open_edities, keuze))
    x.screenshot(path=uit / "09d-leerling-lezer.png")
    x.click("a[aria-label='Terug naar de klas']")
    x.wait_for_selector(".klas-rek")
    with x.expect_download(timeout=90000) as dl:
        boek.nth(2).locator("button[aria-label^=Download]").first.click()
    check("browser: PDF via de klaslink met de voorkant van GO!", *go_voorkant(dl))

    # uitzetten, activeren en een nieuwe link
    def leerling(adres, klasse):
        x.goto("about:blank")
        x.goto(adres)
        x.wait_for_selector(".klas-rek, .klas-weg")
        return x.locator(klasse).count() == 1
    knop("Zet uit").click()
    kaart.locator(".klas-uit").wait_for()
    check("browser: klas uitgezet, de link werkt niet", leerling(link, ".klas-weg"))
    x.screenshot(path=uit / "09e-leerling-uit.png")
    knop("Activeer").click()
    kaart.locator(".klas-aan").wait_for()
    check("browser: klas weer actief", leerling(link, ".klas-rek"))
    knop("Nieuwe link").click()
    l.wait_for_function("oud => document.querySelector('.klas-kaart input').value !== oud", arg=link)
    oud, link = link, kaart.locator("input").input_value()
    check("browser: nieuwe link, de oude werkt niet meer", leerling(oud, ".klas-weg") and leerling(link, ".klas-rek"))

    # bewerken: naam, datum weg en een boek uit het rek
    kaart.locator("a:has-text('Bewerk')").click()
    rijen.nth(2).wait_for()
    check("browser: bewerken toont het rek en de datum", volgorde() == [A, B, C] and datum.input_value() == straks, volgorde())
    l.set_viewport_size({"width": 390, "height": 844})
    check("browser: klas bewerken zonder horizontaal scrollen op gsm", past(l))
    l.screenshot(path=uit / "09f-klas-bewerken-gsm.png", full_page=True)
    l.set_viewport_size({"width": 1400, "height": 900})
    l.fill(".klas-form input[type=text]", "5B gevorderd")
    datum.fill("")
    rijen.nth(2).locator("button[aria-label$='uit het rek halen']").click()
    check("browser: een boek uit het rek is weer te kiezen", l.locator(f"select[aria-label=Handboek] option[value='{C}']").count() == 1)
    l.click("button:has-text('Bewaar')")
    kaart.wait_for()
    check("browser: leerling ziet de wijziging", leerling(link, ".klas-rek") and x.locator("h1").inner_text() == "5B gevorderd"
          and boek.count() == 2 and boek.nth(0).locator(".editie:not(.dicht)").count() == 2, x.locator("body").inner_text()[:300])
    cx.close()

    # een kopie heeft een eigen link; daarna wissen
    knop("Kopieer de klas").click()
    l.wait_for_function("document.querySelectorAll('.klas-kaart').length === 2")
    links = l.locator(".klas-kaart input").evaluate_all("l => l.map(x => x.value)")
    check("browser: kopie van de klas met een eigen link", link in links and len(set(links)) == 2, links)
    l.screenshot(path=uit / "09g-klassen.png", full_page=True)
    knop("Wis").click()
    l.wait_for_function("document.querySelectorAll('.klas-kaart').length === 1")
    check("browser: klas gewist", l.locator(".klas-kaart").count() == 1)


def doorloop(url, startcode, uit: Path):
    uit.mkdir(exist_ok=True)
    fouten = []
    res = []

    def check(naam, ok, uitleg=""):
        res.append((naam, bool(ok), uitleg))

    with sync_playwright() as p:
        br = p.chromium.launch(channel="msedge")

        def nieuw(negeer=None, **kw):
            """negeer: een consolefout die erbij hoort, zoals de 404 van een klaslink die niet meer werkt."""
            c = br.new_context(**{"viewport": {"width": 1400, "height": 900}, **kw})
            pg = c.new_page()
            pg.on("pageerror", lambda e: fouten.append(str(e)))
            pg.on("console", lambda m: m.type == "error" and not (negeer and negeer in m.text) and fouten.append(m.text))
            return c, pg

        # zonder account: de boekenkast en het handboek lezen, geen feedback
        cg, g = nieuw()
        g.goto(url)
        g.wait_for_selector(".kast")
        g.wait_for_function("[...document.querySelectorAll('.boek img')].slice(0, 6).every(i => i.complete && i.naturalWidth > 0)")
        g.screenshot(path=uit / "00-gast-kast.png")
        check("browser: zonder account de boekenkast", g.locator(".boek img").count() > 20)
        g.click("a.boek:has(img) >> nth=0")
        g.wait_for_selector(".boekkop")
        edities = g.locator(".editie b").all_inner_texts()
        check("browser: zonder account alleen het handboek en de oefenbundel", edities[0] == "Handboek"
              and all(e.startswith("Oefenbundel") for e in edities[1:]) and g.locator(".fb, textarea").count() == 0, edities)
        g.screenshot(path=uit / "00-gast-boek.png")
        g.click("a:has-text('Lees') >> nth=0")
        g.wait_for_selector(".blad canvas.geladen", timeout=30000)
        check("browser: zonder account lezen, zonder markeerstift", g.locator("button.markeer").count() == 0)
        g.screenshot(path=uit / "00-gast-lezer.png")
        # de kaders "Verwerkt" (verwerkt.yaml): een boek waarvan de versie er heeft, op de pagina van het eerste
        doel = g.evaluate("""async () => {
          const d = await (await fetch('/api/index.php?r=boeken')).json();
          for (const b of d.boeken) for (const e of b.edities.filter((e) => e.editie === 'handboek')) {
            const v = await (await fetch('/api/index.php?r=versie/' + e.hash)).json();
            if (v.verwerkt && v.verwerkt.length) return [e.hash, v.verwerkt[0].pagina];
          }
          return null; }""")
        if doel:
            g.goto(f"{url}#/lees/{doel[0]}?p={doel[1]}")
            g.wait_for_selector(".verwerkt-kader", timeout=30000)
            g.wait_for_timeout(800)
            g.locator(".verwerkt-kader").first.scroll_into_view_if_needed()
            g.screenshot(path=uit / "00-gast-verwerkt.png")
            g.click("button[aria-label='Paneel met de inhoud']")  # zonder paneel: de kaders naast de pagina
            g.wait_for_timeout(600)
            g.locator(".verwerkt-kader").first.scroll_into_view_if_needed()
            g.screenshot(path=uit / "00-gast-verwerkt-ruim.png")
            check("browser: kaders Verwerkt naast de pagina", g.locator(".vel.ruim").count() == 1)
            check("browser: kaders Verwerkt in de lezer", g.locator(".verwerkt-kader").count() > 0 and g.locator(".verwerkt-lijn").count() > 0)
            g.click("button.verwerkt-knop")
            check("browser: kaders Verwerkt uit te zetten", g.locator(".verwerkt-kader").count() == 0)
            g.click("button.verwerkt-knop")
        g.goto(url + "/#/mijn")
        g.wait_for_selector(".welkom")
        check("browser: zonder account naar aanmelden bij mijn feedback", True)
        g.goto(url + "/#/plannen")
        g.wait_for_selector(".plannen")
        check("browser: plannen met zes voorproefjes", g.locator(".proef").count() == 6)
        g.screenshot(path=uit / "00-gast-plannen.png", full_page=True)
        # koepel en richting: GO! geeft Grieks-Latijn (3de graad) de handboeken van pakket 2 en Telproblemen
        g.goto(url + "/#/")
        g.wait_for_selector(".koepel-rij")
        g.click(".koepel-rij button:has-text('GO!')")
        g.select_option(".richting-keuze", "3|Grieks-Latijn")
        g.wait_for_selector("h2:has-text('Verplichte handboeken')")
        check("browser: GO! Grieks-Latijn met pakket 2 en Telproblemen",
              g.locator("a.boek[href*='2%2FAnalyse%2FIntegralen']").count() == 1 and g.locator("a.boek[href*='Telproblemen']").count() == 1)
        check("browser: per voorgesteld leerjaar", g.locator(".jaar-kop").count() >= 2)
        g.screenshot(path=uit / "00-gast-go-richting.png", full_page=True)
        g.click("a.boek[href*='2%2FAnalyse%2FIntegralen']")
        g.wait_for_selector(".boekkop")
        check("browser: richtingen volgens GO! op het boek", "Grieks-Latijn" in g.locator(".gegevens").inner_text())
        with g.expect_download(timeout=90000) as dl:
            g.click(".editie button:has-text('PDF')")
        check("browser: PDF met de voorkant van GO!", *go_voorkant(dl))
        g.screenshot(path=uit / "00-gast-go-boek.png")
        # dubbele finaliteit en arbeidsmarkt: een D/A-richting (KOV) en het handboek van A
        g.goto(url + "/#/")
        g.wait_for_selector(".koepel-rij")
        g.click(".koepel-rij button:has-text('Katholiek')")
        g.select_option(".richting-keuze", "3|Bouwtechnieken")
        g.wait_for_selector("h2:has-text('Verplichte handboeken')")
        check("browser: D/A Bouwtechnieken met de 7 verplichte handboeken van pakket 6",
              g.locator(".pakket:has(h2:has-text('Verplichte handboeken')) a.boek[href*='6%2F']").count() == 7 and "dubbele finaliteit" in g.locator(".pakket-sub").first.inner_text())
        g.screenshot(path=uit / "00-gast-da-richting.png", full_page=True)
        g.click("button:has-text('Toon weer alles')")
        g.click(".chips button:has-text('2de graad')")
        g.click(".fin-rij button:has-text('Arbeidsmarktfinaliteit')")
        g.wait_for_function("document.querySelectorAll('.pakket').length === 1")
        check("browser: arbeidsmarkt met Wiskunde in de praktijk", [x.split("%2F")[-1] for x in g.locator(".pakket a.boek").evaluate_all(
              "l => l.map(x => x.getAttribute('href'))")] == ["Wiskunde%20in%20de%20praktijk"])
        g.screenshot(path=uit / "00-gast-a.png", full_page=True)
        g.click(".fin-rij button:has-text('Alle finaliteiten')")
        g.click(".chips button:has-text('Alle graden')")
        cg.close()

        # beheerder met de startcode
        cb, b = nieuw()
        b.goto(url + "/#/aanmelden")
        b.wait_for_selector(".welkom")
        b.screenshot(path=uit / "01-welkom.png")
        b.click("button[data-k=uitnodiging]")
        b.fill("input[placeholder='abcd-efgh-jkmn']", startcode)
        b.fill("input[autocomplete=name]", "Team Lid")
        b.fill("input[autocomplete=email]", "team@voorbeeld.be")
        b.fill("input[autocomplete=new-password]", "geheim-wachtwoord")
        b.click("button:has-text('Account maken')")
        # een nieuw account gaat meteen naar de lesopdracht; de beheerder kiest 'Later'
        b.wait_for_selector(".profiel")
        check("browser: nieuw account gaat naar de lesopdracht", "Welkom" in b.locator("h1").inner_text())
        # zonder in te vullen opnieuw naar de site: een bestaand account krijgt de vraag in een venster
        b.goto(url + "/?opnieuw=1#/")
        b.wait_for_selector("dialog[open]:has-text('Waar geef je les?')")
        check("browser: vraag naar de lesopdracht voor een bestaand account", True)
        b.screenshot(path=uit / "01b-vraag-lesopdracht.png")
        b.click("dialog[open] button:has-text('Later')")
        b.wait_for_selector(".kast")
        b.wait_for_function("[...document.querySelectorAll('.boek img')].slice(0, 6).every(i => i.complete && i.naturalWidth > 0)")
        b.screenshot(path=uit / "02-kast.png")
        check("browser: boekenkast met voorkanten", b.locator(".boek img").count() > 20)

        b.goto(url + "/#/beheer/mensen")
        b.wait_for_selector("input[type=number]")
        b.click("button:has-text('Maak codes')")
        b.wait_for_selector(".code code")
        code = b.locator(".code code").first.inner_text()
        check("browser: uitnodigingscode gemaakt", len(code) == 14, code)
        b.fill("input[placeholder^='Voor wie']", "Ingmar")
        b.click("button:has-text('Maak sleutel')")
        b.wait_for_selector("dialog[open] .sleutel-bericht")
        bericht = b.locator("dialog[open] .sleutel-bericht").input_value()
        check("browser: sleutel voor Claude, in een bericht met alle uitleg", bericht.startswith("Dag Ingmar")
              and re.search(r"^axm-[0-9a-f]{48}$", bericht, re.M) and "#/meewerken" in bericht, bericht[:60])
        b.screenshot(path=uit / "02b-sleutel.png")
        b.click("dialog[open] button:has-text('Sluit')")
        b.wait_for_selector("button:has-text('Intrekken')")
        b.screenshot(path=uit / "02c-mensen.png", full_page=True)

        # leerkracht via de link met code
        cl, l = nieuw()
        l.goto(f"{url}/#/?code={code}")
        l.wait_for_selector(".welkom")
        l.fill("input[autocomplete=name]", "An Leerkracht")
        l.fill("input[autocomplete=email]", "an@voorbeeld.be")
        l.fill("input[autocomplete=new-password]", "nog-een-wachtwoord")
        l.click("button:has-text('Account maken')")
        # de lesopdracht: koepel, leerjaren, finaliteit, en dan verschijnen de richtingen
        l.wait_for_selector(".profiel")
        l.click(".profiel .chip:has-text('Katholiek')")
        l.click(".profiel .chip:has-text('5de jaar')")
        l.click(".profiel .chip:has-text('6de jaar')")
        l.click(".profiel .chip:has-text('Doorstroom')")
        l.wait_for_selector(".richting-groep")
        l.locator(".vinkje:has-text('Latijn-Wiskunde') input").check()
        l.screenshot(path=uit / "02d-lesopdracht.png", full_page=True)
        l.click(".profiel button:has-text('Bewaar')")
        l.wait_for_selector(".kast")
        check("browser: lesopdracht bewaard", l.evaluate("fetch('/api/index.php?r=profiel').then(r => r.json()).then(p => p.richtingen.join())") == "3|Latijn-Wiskunde")
        l.click("a.boek >> nth=0")
        l.wait_for_selector(".boekkop")
        l.click(".chip.s-didactiek")
        l.fill(".kaart textarea", "Het tempo in hoofdstuk 2 ligt hoog voor pakket 1.")
        l.click("button:has-text('Verstuur')")
        l.wait_for_selector(".fb")
        check("browser: feedback op het handboek", "tempo" in l.locator(".fb").first.inner_text())
        l.screenshot(path=uit / "03-boek.png")

        # lezer met PDF.js
        l.click("a:has-text('Lees en geef feedback') >> nth=0")
        l.wait_for_selector(".blad canvas.geladen", timeout=30000)
        check("browser: PDF.js tekent de pagina's", l.locator(".blad canvas.geladen").count() >= 1)
        l.locator(".blad").nth(1).scroll_into_view_if_needed()
        l.wait_for_selector(".blad[data-n='2'] canvas.geladen", timeout=15000)
        box = l.locator(".blad").nth(1).bounding_box()
        l.mouse.move(box["x"] + box["width"] * .15, box["y"] + box["height"] * .2)
        l.mouse.down()
        l.mouse.move(box["x"] + box["width"] * .7, box["y"] + box["height"] * .3, steps=8)
        l.mouse.up()
        l.wait_for_selector(".nieuw")
        l.wait_for_function("document.querySelector('.nieuw .citaat') && document.querySelector('.nieuw .citaat').textContent !== '…'")
        citaat = l.locator(".nieuw .citaat").inner_text()
        check("browser: citaat uit de tekstlaag", len(citaat) > 5 and "(geen tekst" not in citaat, citaat)
        l.screenshot(path=uit / "04-nieuw.png")
        l.click(".nieuw .chip.s-taal")
        l.fill(".nieuw textarea", "Spatie te veel in de tweede zin.")
        l.click(".nieuw button:has-text('Bewaar')")
        l.wait_for_selector(".markering")
        l.mouse.click(box["x"] + box["width"] * .5, box["y"] + box["height"] * .6)
        l.wait_for_selector(".nieuw")
        l.click(".nieuw .chip.s-fout")
        l.click(".nieuw .segment button:has-text('Dringend')")
        l.fill(".nieuw textarea", "Hier hoort een min.")
        l.click(".nieuw button:has-text('Bewaar')")
        l.wait_for_function("document.querySelectorAll('.markering').length === 2")
        check("browser: twee markeringen op de pagina", l.locator(".markering").count() == 2)
        l.wait_for_timeout(400)
        l.screenshot(path=uit / "05-lezer.png")
        l.keyboard.press("m")
        l.click("button[aria-label=Groter]")
        l.wait_for_timeout(800)
        l.screenshot(path=uit / "06-zoom.png")
        l.click(".tabs button[data-k=inhoud]")
        l.locator(".inhoud-lijst button").nth(3).click()
        l.wait_for_timeout(800)
        check("browser: inhoudstafel springt naar een pagina", int(l.locator(".paginanr input").input_value()) > 2)

        l.goto(url + "/#/algemeen")
        l.wait_for_selector(".kaart textarea")
        l.fill(".kaart textarea", "Mooi idee, maar voorzie ook digitale toetsen.")
        l.click("button:has-text('Verstuur')")
        l.wait_for_selector(".fb")

        # beheerder antwoordt en exporteert
        b.goto(url + "/#/beheer")
        b.wait_for_selector(".fb")
        check("browser: beheer toont 4 open opmerkingen", b.locator(".fb").count() == 4)
        b.locator(".fb textarea").first.fill("Dank je, we passen het aan.")
        b.locator(".fb button:has-text('Stuur')").first.click()
        b.wait_for_timeout(500)
        b.screenshot(path=uit / "07-beheer.png", full_page=True)
        # goedkeuren en afkeuren met knoppen, en het logboek
        check("browser: elke nieuwe opmerking heeft Goedkeuren en Afkeuren", b.locator(".fb button:has-text('Goedkeuren')").count() == 4
              and b.locator(".fb button:has-text('Afkeuren')").count() == 4)
        b.locator(".fb button:has-text('Goedkeuren')").first.click()
        b.wait_for_timeout(600)
        check("browser: goedgekeurd: knop Zet op verwerkt", b.locator(".fb button:has-text('Zet op verwerkt')").count() == 1
              and b.locator(".fb .st-behandeling:has-text('Goedgekeurd')").count() == 1)
        b.locator(".fb button:has-text('Afkeuren')").first.click()
        b.locator("dialog textarea").fill("Dit laten we zo.")
        b.locator("dialog button:has-text('Afkeuren')").click()
        b.wait_for_timeout(600)
        b.goto(url + "/#/beheer/logboek")
        b.wait_for_selector(".logkaart")
        tekst = b.locator(".lijst").inner_text()
        check("browser: logboek toont goed- en afkeuren", "Nieuw → Goedgekeurd" in tekst and "→ Afgekeurd" in tekst and "Dit laten we zo." in tekst, tekst[:300])
        b.screenshot(path=uit / "07b-logboek.png", full_page=True)
        # het werkplan: de derde TODO naar boven slepen, aan de greep
        b.goto(url + "/#/beheer/werkplan")
        b.wait_for_selector(".werkplan > li")
        b.screenshot(path=uit / "07c-werkplan.png", full_page=True)
        voor = b.eval_on_selector_all(".werkplan > li", "l => l.map(x => x.dataset.sleutel)")
        greep, doel = b.locator(".werkplan > li .greep").nth(2).bounding_box(), b.locator(".werkplan > li").nth(0).bounding_box()
        b.mouse.move(greep["x"] + 16, greep["y"] + 16)
        b.mouse.down()
        for i in range(1, 11):
            b.mouse.move(greep["x"] + 16, greep["y"] + 16 + (doel["y"] + 5 - greep["y"] - 16) * i / 10)
        b.screenshot(path=uit / "07d-werkplan-slepen.png")
        b.mouse.up()
        b.wait_for_timeout(600)
        na = b.evaluate("fetch('/api/index.php?r=beheer/werkplan').then(r => r.json()).then(d => d.items.map(i => i.sleutel))")
        check("browser: werkplan slepen en bewaren", na[:3] == [voor[2], voor[0], voor[1]] and sorted(na) == sorted(voor), (voor[:3], na[:3], len(voor), len(na)))
        b.locator(".werkplan > li .greep").nth(0).focus()
        b.keyboard.press("ArrowDown")
        b.wait_for_timeout(600)
        na = b.evaluate("fetch('/api/index.php?r=beheer/werkplan').then(r => r.json()).then(d => d.items.map(i => i.sleutel))")
        check("browser: werkplan met de pijltjes", na[:2] == [voor[0], voor[2]], na[:3])
        b.locator(".werkplan details").first.evaluate("d => d.open = true")
        b.screenshot(path=uit / "07e-werkplan-open.png", full_page=True)
        # Ingmar omzetten, zelf een TODO schrijven en feedback geven
        knop = b.locator(".werkplan > li").nth(1).locator(".wp-ingmar")
        was = knop.get_attribute("aria-pressed")
        knop.click()
        b.wait_for_timeout(500)
        check("browser: werkplan Ingmar omzetten", b.locator(".werkplan > li").nth(1).locator(".wp-ingmar").get_attribute("aria-pressed") != was)
        b.click("button:has-text('Nieuwe TODO')")
        b.fill(".wp-nieuwe input[type=text]", "Een TODO van de site")
        b.fill(".wp-nieuwe textarea", "- eerst dit\n- dan **dat**")
        b.screenshot(path=uit / "07f-werkplan-nieuw.png")
        b.click(".wp-nieuwe button[type=submit]")
        b.wait_for_timeout(600)
        check("browser: werkplan eigen TODO bovenaan", "Een TODO van de site" in b.locator(".werkplan > li").first.inner_text())
        eerste = b.locator(".werkplan > li").first
        eerste.locator("summary:has-text('Feedback')").click()
        eerste.locator(".reageer textarea").fill("Dit eerst afwerken.")
        eerste.locator(".reageer button").click()
        b.wait_for_timeout(600)
        eerste = b.locator(".werkplan > li").first
        check("browser: werkplan feedback geven", "Feedback (1)" in eerste.inner_text() and "Dit eerst afwerken." in eerste.inner_text(), eerste.inner_text()[:300])
        eerste.locator("summary:has-text('Wat er nog')").click()
        b.screenshot(path=uit / "07g-werkplan-feedback.png")
        b.goto(url + "/#/beheer")
        b.wait_for_selector(".fb")
        md = b.evaluate("fetch('/api/index.php?r=beheer/export&formaat=md').then(r => r.text())")
        (uit / "export.md").write_text(md, encoding="utf-8")
        check("browser: export bevat het citaat", "> " in md and "Spatie te veel" in md, md[:200])
        b.goto(url + "/#/beheer/overzicht")
        b.wait_for_selector("table")
        b.screenshot(path=uit / "08-overzicht.png")
        b.goto(url + "/#/beheer/dekking")
        b.wait_for_selector(".dekking-groep")
        tekst = b.locator(".pagina").inner_text()
        check("browser: dekking toont de richting van de leerkracht", "Latijn-Wiskunde" in tekst and "richtingen met een leerkracht" in tekst, tekst[:300])
        b.screenshot(path=uit / "08b-dekking.png", full_page=True)
        # een bestaand account zonder lesopdracht krijgt de vraag bij een nieuw bezoek (na 'Later' pas na een week)
        b.evaluate("fetch('/api/index.php?r=profiel/later', {method: 'POST', headers: {'X-Axiomath': '1'}})")
        b.reload()
        b.wait_for_selector(".kast, .fb, table")
        check("browser: na 'Later' geen vraag", b.locator("dialog[open]").count() == 0)

        l.goto(url + "/#/mijn")
        l.wait_for_selector(".reactie.team")
        check("browser: leerkracht ziet het antwoord", True)
        klassen(nieuw, l, url, uit, check)
        l.goto(url + "/#/mijn")
        l.wait_for_selector(".reactie.team")
        l.emulate_media(color_scheme="dark")
        l.screenshot(path=uit / "09-mijn-donker.png", full_page=True)

        cm = br.new_context(viewport={"width": 390, "height": 844}, storage_state=cl.storage_state(), is_mobile=True, has_touch=True)
        m = cm.new_page()
        m.on("pageerror", lambda e: fouten.append(str(e)))
        m.goto(url)
        m.wait_for_selector(".kast")
        m.wait_for_timeout(1000)
        m.screenshot(path=uit / "10-gsm-kast.png")
        check("browser: geen horizontaal scrollen op gsm", m.evaluate("document.documentElement.scrollWidth") <= 390)
        m.click("a.boek >> nth=0")
        m.click("a:has-text('Lees en geef feedback') >> nth=0")
        m.wait_for_selector(".blad canvas.geladen", timeout=30000)
        m.wait_for_timeout(500)
        m.screenshot(path=uit / "11-gsm-lezer.png")
        br.close()

    check("browser: geen fouten in de console", not fouten, fouten)
    return res
