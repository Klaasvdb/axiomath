/* Doorloopt de apps van fysica en chemie in Chromium, met schermafbeeldingen in test/uit/. Start eerst de testserver:
     py -3.13 -P test/test.py --open
     CHROME=pad/naar/chrome node test/vakken.js http://127.0.0.1:<poort>      (met puppeteer-core) */
const { launch } = require("puppeteer-core"), path = require("path"), fs = require("fs");
const url = process.argv[2], uit = path.join(__dirname, "uit");
fs.mkdirSync(uit, { recursive: true });
(async () => {
  let mis = 0;
  const eis = (t, ok, u = "") => { console.log(`  ${ok ? "ok  " : "FOUT"} ${t}${ok ? "" : "  " + u}`); if (!ok) mis++; };
  await Promise.all(["fysica", "chemie"].map(async (vak) => {
    // elk vak een eigen browser: zo lopen ze tegelijk zonder elkaar te storen
    const br = await launch({ executablePath: process.env.CHROME, args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"] });
    const p = await br.newPage();
    p.on("pageerror", (e) => eis(`${vak}: ${e.message}`, false));
    p.on("console", (m) => m.type() === "error" && eis(`${vak}: console: ${m.text()}`, false));
    const beeld = (n, o = {}) => p.screenshot({ path: path.join(uit, `${vak}-${n}.png`), ...o });
    const tekst = (s) => p.$eval(s, (e) => e.innerText);
    const klik = (s, t) => p.evaluate((s, t) => { const e = [...document.querySelectorAll(s)].find((x) => x.textContent.trim().startsWith(t)); if (!e) throw new Error(`geen ${s} met ${t}`); e.click(); }, s, t);
    const breed = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await p.setViewport({ width: 1400, height: 900 });
    await p.goto(`${url}/${vak}/`); await p.waitForSelector(".vak-boek");
    eis(`${vak}: acht handboeken in twee leerjaren`, (await p.$$(".vak-boek")).length === 8 && (await p.$$(".vak-jaar")).length === 2);
    await new Promise((r) => setTimeout(r, 700)); await beeld("1-kast");
    await klik(".vak-richting", "Natuurwetenschappen");
    eis(`${vak}: richting met leerplan en deelbare link`, (await tekst(".vak-inhoud")).includes("II-NatS-d") && p.url().endsWith("#/richting/KOV/2/Natuurwetenschappen"), p.url());
    await klik(".vak-richting", "Sportwetenschappen");
    await klik(".segment button", "GO!");
    eis(`${vak}: Sportwetenschappen bij GO! heeft nog geen indeling`, (await tekst(".vak-inhoud")).includes("zochten nog niet uit"));
    await klik(".segment button", "3de graad"); await klik(".segment button", "Dubbele");
    eis(`${vak}: alle 40 richtingen D/A van de 3de graad`, (await p.$$(".vak-richting")).length === 40, String((await p.$$(".vak-richting")).length));
    await beeld("2-3de-graad");
    await p.type(".vak-menu input", "wetensch");
    eis(`${vak}: zoeken over alle graden`, (await tekst(".vak-richtingen")).includes("2de graad") && (await tekst(".vak-richtingen")).includes("3de graad"));
    await p.goto(`${url}/${vak}/#/richting/GO/2/Natuurwetenschappen`); await p.reload(); await p.waitForSelector(".vak-boek");
    eis(`${vak}: een gedeelde link kiest koepel en richting`, (await tekst(".vak-inhoud h2")) === "Natuurwetenschappen" && (await tekst(".vak-inhoud")).includes("GO!"));
    await p.click(".vak-boek:not(.gepland) h4 a"); await p.waitForSelector(".vak-hoofdstukken");
    await beeld("3-boek");
    const proef = await p.$eval(".vak-hoofdstukken a[href^='#/proef/']", (a) => a.getAttribute("href"));
    await p.click(".editie a.knop:not(.licht)"); await p.waitForSelector(".blad canvas.geladen", { timeout: 30000 });
    eis(`${vak}: het handboek in de lezer`, true); await beeld("4-lezer");
    await p.goto(`${url}/${vak}/${proef}`); await p.waitForSelector("iframe");
    const f = await (await p.$("iframe")).contentFrame(); await f.waitForSelector(".proef");
    await new Promise((r) => setTimeout(r, 500));
    eis(`${vak}: de proef in het kader, zonder tweede schuifbalk`, await p.$eval("iframe", (i) => i.contentDocument.documentElement.scrollHeight <= i.clientHeight + 1));
    await beeld("5-proef");
    // licht en donker, en op een gsm
    await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await p.goto(`${url}/${vak}/#/`); await p.reload(); await p.waitForSelector(".vak-menuknop");
    eis(`${vak}: past op een gsm`, await breed());
    eis(`${vak}: de balk staat onderaan`, await p.$eval(".kop nav", (n) => Math.abs(n.getBoundingClientRect().bottom - innerHeight) < 2));
    await beeld("6-gsm"); await p.click(".vak-menuknop"); await beeld("7-gsm-menu");
    eis(`${vak}: het menu past op een gsm`, await breed());
    await p.evaluate(() => { localStorage.setItem("thema", "dark"); }); await p.reload(); await p.waitForSelector(".vak-boek"); await beeld("8-gsm-donker");
    await p.setViewport({ width: 1400, height: 900 }); await beeld("9-donker");
    await p.evaluate(() => localStorage.removeItem("thema"));
    // een eigen app: de service worker van het vak, en wat niet van het vak is, opent bij wiskunde
    eis(`${vak}: eigen service worker`, await p.evaluate(async (v) => (await navigator.serviceWorker.ready).scope.endsWith(`/${v}/`), vak));
    await p.goto(`${url}/${vak}/#/over`); await p.waitForFunction(() => location.pathname === "/", { timeout: 10000 });
    eis(`${vak}: Over opent op de site van wiskunde`, p.url().endsWith("/#/over"), p.url());
    const sleutel = encodeURIComponent(`${vak}/2/${vak === "fysica" ? "Krachten" : "Stoffen en mengsels"}`);
    await p.goto(`${url}/#/boek/${sleutel}`); await p.reload(); await p.waitForFunction((v) => location.pathname === `/${v}/`, { timeout: 10000 }, vak);
    eis(`${vak}: een boek van het vak opent vanaf wiskunde in zijn eigen app`, true);
    await br.close();
  }));
  console.log(mis ? `${mis} FOUT` : "alles ok"); process.exit(mis ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
