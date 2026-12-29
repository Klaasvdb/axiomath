<?php
/* Axiomath voor leerkrachten: accounts op uitnodiging, de handboeken lezen en feedback geven.

   Deze map (app/) staat naast public_html, niet erin: de databank, de configuratie en de PDF's zijn dus
   niet rechtstreeks via het web op te vragen. De enige ingang is public_html/api/index.php.

   Wat maak.py hier zet (en uitrol.py online):
     boeken.json        de pakketten, de handboeken en hun status (uit maak-voorkanten.py en voortgang.yaml)
     vakken.json        de handboeken en richtingen van fysica en chemie (vakken.py), voor /fysica/ en /chemie/
     laatste.json       per handboek en per editie de jongste versie
     versies/<h>.pdf    elke PDF als vaste versie (h = begin van de SHA-256), met versies/<h>.json ernaast
                        (aantal pagina's, paginamaten, inhoudstafel). Een versie wordt nooit overschreven:
                        een opmerking blijft zo altijd bij de pagina waarop ze gemaakt is.
   Wat alleen hier op de server staat: config.php en de databank (accounts en feedback). */

const SOORTEN = [
  'fout' => 'Fout in de wiskunde', 'taal' => 'Tikfout of taal', 'oefening' => 'Oefening of oplossing',
  'uitleg' => 'Uitleg onduidelijk', 'figuur' => 'Figuur of opmaak', 'leerplan' => 'Leerplan of leerstof',
  'didactiek' => 'Didactisch voorstel', 'pluim' => 'Pluim', 'vraag' => 'Vraag', 'andere' => 'Andere',
];
const SOORTEN_ALGEMEEN = ['premisse' => 'De premisse van Axiomath', 'website' => 'Deze website'] + SOORTEN;
const ERNST = ['klein' => 'Klein', 'belangrijk' => 'Belangrijk', 'dringend' => 'Dringend'];
/* De stappen van een opmerking: nieuw -> het team keurt goed ('behandeling') of af ('afgewezen') -> verwerkt in de bron.
   Alleen goedgekeurde opmerkingen worden verwerkt, zodat niemand het werk van een collega ongedaan maakt. De sleutels
   blijven die van de eerste versie; alleen de namen veranderden. */
const STATUSSEN = ['nieuw' => 'Nieuw', 'behandeling' => 'Goedgekeurd', 'verwerkt' => 'Verwerkt', 'afgewezen' => 'Afgekeurd'];
const ACTIES = ['ingediend' => 'Ingediend', 'bewerkt' => 'Bewerkt', 'status' => 'Status', 'reactie' => 'Antwoord', 'notitie' => 'Notitie', 'verwijderd' => 'Verwijderd', 'verplaatst' => 'Verplaatst'];
const EDITIES = ['handboek' => 'Handboek', 'leerkracht' => 'Leerkrachtenversie', 'zelfstudie' => 'Zelfstudie',
                 'oplossingen' => 'Oplossingen', 'uitwerkingen' => 'Uitgewerkte oplossingen',
                 'oefenbundel' => 'Oefenbundel', 'oefenbundel-gesorteerd' => 'Oefenbundel, gesorteerd',
                 'oefenbundel-antwoorden' => 'Oefenbundel: antwoorden',
                 'studiewijzer' => 'Studiewijzer'];  // alleen met account, niet voor een klas (zie hieronder)
/* Zonder account: het handboek en de oefenbundel (beide versies). De antwoorden van de bundel, zoals de oplossingen,
   alleen met een account. */
const PUBLIEKE_EDITIES = ['handboek', 'oefenbundel', 'oefenbundel-gesorteerd'];
date_default_timezone_set('Europe/Brussels');
const SESSIEDUUR = 30 * 86400;
const CODEDUUR = 30 * 86400;
const HERSTELDUUR = 3600;  // een herstellink per mail werkt een uur

/* config.php: ['databank' => pad, 'startcode' => code voor de eerste beheerder, 'contact' => e-mailadres voor een aanvraag om uitnodiging,
   'verantwoordelijke' => naam van de verantwoordelijke in de privacyverklaring (#/privacy; leeg = 'het Axiomath-team'),
   'afzender' => adres waarvan de site mailt (standaard noreply@<domein>), 'mailmap' => map waarin mails als bestand komen in plaats
   van verstuurd te worden (de testreeks)]. De testreeks wijst met AXIOMATH_CONFIG naar een eigen configuratie met een lege databank. */
function cfg() {
  static $c = null;
  if ($c === null) {
    $pad = getenv('AXIOMATH_CONFIG') ?: __DIR__ . '/config.php';
    $c = is_file($pad) ? require $pad : [];
  }
  return $c;
}

function db() {
  static $pdo = null;
  if ($pdo) return $pdo;
  $pdo = new PDO('sqlite:' . (cfg()['databank'] ?? __DIR__ . '/axiomath.sqlite'), null, null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $pdo->exec('PRAGMA journal_mode = WAL');
  $pdo->exec('PRAGMA busy_timeout = 5000');
  $pdo->exec("
    CREATE TABLE IF NOT EXISTS gebruikers(
      id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, naam TEXT NOT NULL, wachtwoord TEXT NOT NULL,
      rol TEXT NOT NULL DEFAULT 'leerkracht', actief INTEGER NOT NULL DEFAULT 1, aangemaakt INTEGER, gezien INTEGER);
    CREATE TABLE IF NOT EXISTS codes(
      code TEXT PRIMARY KEY, soort TEXT NOT NULL, rol TEXT, gebruiker INTEGER, notitie TEXT,
      aangemaakt INTEGER, vervalt INTEGER, gebruikt INTEGER, gebruikt_door INTEGER);
    CREATE TABLE IF NOT EXISTS sessies(token TEXT PRIMARY KEY, gebruiker INTEGER NOT NULL, vervalt INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS feedback(
      id INTEGER PRIMARY KEY, gebruiker INTEGER NOT NULL, niveau TEXT NOT NULL, sleutel TEXT, versie TEXT, editie TEXT,
      pagina INTEGER, x0 REAL, y0 REAL, x1 REAL, y1 REAL, citaat TEXT, hoofdstuk TEXT, sectie TEXT,
      soort TEXT NOT NULL, ernst TEXT NOT NULL DEFAULT 'klein', tekst TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'nieuw', notitie TEXT, aangemaakt INTEGER, bijgewerkt INTEGER);
    CREATE INDEX IF NOT EXISTS feedback_sleutel ON feedback(sleutel);
    CREATE INDEX IF NOT EXISTS feedback_versie ON feedback(versie);
    CREATE TABLE IF NOT EXISTS reacties(
      id INTEGER PRIMARY KEY, feedback INTEGER NOT NULL, gebruiker INTEGER NOT NULL, tekst TEXT NOT NULL, aangemaakt INTEGER);
    CREATE TABLE IF NOT EXISTS steun(feedback INTEGER NOT NULL, gebruiker INTEGER NOT NULL, PRIMARY KEY (feedback, gebruiker));
    CREATE TABLE IF NOT EXISTS pogingen(sleutel TEXT PRIMARY KEY, n INTEGER NOT NULL, tot INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS sleutels(id INTEGER PRIMARY KEY, hash TEXT UNIQUE NOT NULL, gebruiker INTEGER NOT NULL DEFAULT 0,
      aangemaakt INTEGER, gebruikt INTEGER);
    CREATE TABLE IF NOT EXISTS instellingen(k TEXT PRIMARY KEY, v TEXT);
    CREATE TABLE IF NOT EXISTS bezoeken(dag TEXT NOT NULL, id TEXT NOT NULL, PRIMARY KEY (dag, id));
    CREATE TABLE IF NOT EXISTS boekdagen(dag TEXT NOT NULL, sleutel TEXT NOT NULL, editie TEXT NOT NULL,
      lezers INTEGER NOT NULL DEFAULT 0, weergaven INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dag, sleutel, editie));
    CREATE TABLE IF NOT EXISTS logboek(
      id INTEGER PRIMARY KEY, tijd INTEGER NOT NULL, feedback INTEGER NOT NULL, sleutel TEXT, actie TEXT NOT NULL,
      wie INTEGER NOT NULL DEFAULT 0, team INTEGER NOT NULL DEFAULT 0, wie_naam TEXT, van TEXT, naar TEXT, tekst TEXT, samenvatting TEXT);
    CREATE INDEX IF NOT EXISTS logboek_feedback ON logboek(feedback);
    CREATE INDEX IF NOT EXISTS logboek_tijd ON logboek(tijd);
    CREATE TABLE IF NOT EXISTS bezoekdagen(dag TEXT PRIMARY KEY, bezoekers INTEGER NOT NULL DEFAULT 0, weergaven INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS profielen(gebruiker INTEGER PRIMARY KEY, koepel TEXT, finaliteiten TEXT, jaren TEXT, richtingen TEXT,
      opmerking TEXT, ingevuld INTEGER, uitgesteld INTEGER);
    CREATE TABLE IF NOT EXISTS claims(boek TEXT PRIMARY KEY, sleutel_id INTEGER NOT NULL, naam TEXT NOT NULL, tot INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS werkplan(sleutel TEXT PRIMARY KEY, plaats INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS werkplan_ingmar(sleutel TEXT PRIMARY KEY, ingmar INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS werkplan_eigen(id INTEGER PRIMARY KEY, titel TEXT NOT NULL, tekst TEXT, door INTEGER NOT NULL,
      door_naam TEXT, aangemaakt INTEGER, bijgewerkt INTEGER);
    CREATE TABLE IF NOT EXISTS werkplan_reacties(id INTEGER PRIMARY KEY, sleutel TEXT NOT NULL, tekst TEXT NOT NULL,
      wie INTEGER NOT NULL, wie_naam TEXT, tijd INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS taken(id TEXT PRIMARY KEY, status TEXT NOT NULL, sleutel_id INTEGER NOT NULL DEFAULT 0, naam TEXT,
      tot INTEGER, pr TEXT, bijgewerkt INTEGER);
    CREATE TABLE IF NOT EXISTS taken_eigen(id INTEGER PRIMARY KEY AUTOINCREMENT, plan TEXT NOT NULL, titel TEXT NOT NULL, tekst TEXT, aangemaakt INTEGER);
    CREATE TABLE IF NOT EXISTS meldingen(id INTEGER PRIMARY KEY AUTOINCREMENT, tijd INTEGER NOT NULL, naam TEXT NOT NULL, pr TEXT NOT NULL,
      taak TEXT, titel TEXT, tekst TEXT);
    CREATE TABLE IF NOT EXISTS studiemateriaal(stuk TEXT NOT NULL, gebruiker INTEGER NOT NULL, naam TEXT NOT NULL, oordeel TEXT NOT NULL,
      tijd INTEGER NOT NULL, PRIMARY KEY(stuk, gebruiker));
    CREATE TABLE IF NOT EXISTS studiemateriaal_opmerkingen(id INTEGER PRIMARY KEY AUTOINCREMENT, stuk TEXT NOT NULL, deel TEXT, pagina INTEGER,
      tekst TEXT NOT NULL, gebruiker INTEGER NOT NULL, naam TEXT NOT NULL, tijd INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS klassen(id INTEGER PRIMARY KEY, gebruiker INTEGER NOT NULL, naam TEXT NOT NULL, token TEXT UNIQUE NOT NULL,
      koepel TEXT NOT NULL DEFAULT 'KOV', rek TEXT NOT NULL DEFAULT '[]', actief INTEGER NOT NULL DEFAULT 1, actief_tot INTEGER NOT NULL,
      aangemaakt INTEGER, bijgewerkt INTEGER);
    CREATE INDEX IF NOT EXISTS klassen_gebruiker ON klassen(gebruiker);
  ");
  // Kolommen die later kwamen. reacties.team: een antwoord van het team, ook met een sleutel. reacties.naam: wie
  // antwoordde met een sleutel (zonder account, gebruiker 0). sleutels.naam: voor wie de sleutel is.
  // feedback.oorspronkelijk: waar een opmerking eerst stond (JSON met versie, pagina, rect, hoofdstuk, sectie), sinds herplaats.py
  // ze naar een nieuwe versie verplaatste. gebruikers.melding_gezien: de laatste melding (Beheer → Meldingen) die een beheerder zag. feedback.benaderd: 1 als die nieuwe plek bij benadering is (het citaat stond er niet meer).
  foreach (['reacties' => ['team' => 'INTEGER', 'naam' => 'TEXT'], 'sleutels' => ['naam' => 'TEXT'],
            'feedback' => ['oorspronkelijk' => 'TEXT', 'benaderd' => 'INTEGER'],
            'gebruikers' => ['melding_gezien' => 'INTEGER']] as $tabel => $kolommen) {
    $er = array_column($pdo->query("PRAGMA table_info($tabel)")->fetchAll(), 'name');
    foreach ($kolommen as $k => $type) if (!in_array($k, $er, true)) $pdo->exec("ALTER TABLE $tabel ADD COLUMN $k $type");
  }
  return $pdo;
}

function q($sql, $params = []) { $s = db()->prepare($sql); $s->execute($params); return $s; }
function rij($sql, $params = []) { return q($sql, $params)->fetch() ?: null; }
function iso($t) { return $t ? date('c', (int)$t) : null; }

// --- antwoorden ----------------------------------------------------------------------------------

function antwoord($data, $code = 200, $type = 'application/json; charset=utf-8', $kop = []) {
  http_response_code($code);
  header("Content-Type: $type");
  header('X-Content-Type-Options: nosniff');
  header('Referrer-Policy: same-origin');
  header('X-Frame-Options: DENY');
  header('Cache-Control: ' . ($kop['Cache-Control'] ?? 'no-store'));
  unset($kop['Cache-Control']);
  foreach ($kop as $k => $v) header("$k: $v");
  echo str_contains($type, 'json') ? json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : $data;
  exit;
}
function fout($boodschap, $code = 400) { antwoord(['fout' => $boodschap], $code); }

function body() {
  $raw = file_get_contents('php://input');
  if (strlen($raw) > 200000) fout('Te groot.', 413);
  if ($raw === '') return [];
  $d = json_decode($raw, true);
  if (!is_array($d)) fout('Ongeldige JSON.');
  return $d;
}

function lengte($s) { return function_exists('mb_strlen') ? mb_strlen($s) : strlen($s); }
function tekstveld($d, $naam, $max = 5000, $verplicht = true) {
  $w = is_string($d[$naam] ?? null) ? trim($d[$naam]) : '';
  if ($verplicht && $w === '') fout("Vul '$naam' in.");
  if (lengte($w) > $max) fout("'$naam' is te lang (max. $max tekens).");
  return $w;
}

// --- accounts ------------------------------------------------------------------------------------

function is_https() {
  return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
}
function koekje($token, $duur) {
  setcookie('axiomath', $token, ['expires' => $duur ? time() + $duur : time() - 3600, 'path' => '/',
                                 'httponly' => true, 'samesite' => 'Lax', 'secure' => is_https()]);
}
function start_sessie($gid) {
  $token = bin2hex(random_bytes(32));
  q('INSERT INTO sessies(token, gebruiker, vervalt) VALUES (?,?,?)', [hash('sha256', $token), $gid, time() + SESSIEDUUR]);
  q('DELETE FROM sessies WHERE vervalt < ?', [time()]);
  koekje($token, SESSIEDUUR);
}
function ik() {
  $token = $_COOKIE['axiomath'] ?? '';
  if (!is_string($token) || $token === '') return null;
  $r = rij('SELECT g.* FROM sessies s JOIN gebruikers g ON g.id = s.gebruiker WHERE s.token = ? AND s.vervalt > ? AND g.actief = 1',
           [hash('sha256', $token), time()]);
  if ($r && (int)$r['gezien'] < time() - 300) q('UPDATE gebruikers SET gezien = ? WHERE id = ?', [time(), $r['id']]);
  return $r;
}

/* Hoogstens 10 mislukte aanmeldingen per kwartier per IP-adres ($max: een andere grens, zoals bij de klaslink). */
function rem_check($sleutel, $max = 10) {
  $r = rij('SELECT * FROM pogingen WHERE sleutel = ?', [$sleutel]);
  if ($r && $r['tot'] > time() && $r['n'] >= $max) fout('Te veel pogingen. Probeer het over een kwartier opnieuw.', 429);
}
function rem_mislukt($sleutel) {
  $r = rij('SELECT * FROM pogingen WHERE sleutel = ?', [$sleutel]);
  if ($r && $r['tot'] > time()) q('UPDATE pogingen SET n = n + 1 WHERE sleutel = ?', [$sleutel]);
  else q('INSERT OR REPLACE INTO pogingen(sleutel, n, tot) VALUES (?, 1, ?)', [$sleutel, time() + 900]);
}

function maak_code($soort, $rol = null, $gebruiker = null, $notitie = null, $duur = CODEDUUR) {
  $abc = 'abcdefghjkmnpqrstuvwxyz23456789';  // geen 0/O, 1/l/I
  $delen = [];
  for ($i = 0; $i < 3; $i++) {
    $s = '';
    for ($j = 0; $j < 4; $j++) $s .= $abc[random_int(0, strlen($abc) - 1)];
    $delen[] = $s;
  }
  $code = implode('-', $delen);
  q('INSERT INTO codes(code, soort, rol, gebruiker, notitie, aangemaakt, vervalt) VALUES (?,?,?,?,?,?,?)',
    [$code, $soort, $rol, $gebruiker, $notitie, time(), time() + $duur]);
  return $code;
}
function code_rij($code, $soort) {
  $r = rij('SELECT * FROM codes WHERE code = ? AND soort = ?', [strtolower(trim((string)$code)), $soort]);
  if (!$r || $r['gebruikt'] || $r['vervalt'] < time()) fout($soort === 'herstel' ? 'Deze code is ongeldig, al gebruikt of vervallen. Vraag een nieuwe link aan via Wachtwoord vergeten.'
                                                                 : 'Deze code is ongeldig, al gebruikt of vervallen. Vraag een nieuwe aan het team.');
  return $r;
}

/* Een mail versturen, als platte tekst in UTF-8. Op de hosting gaat dat via mail() en de mailserver van DirectAdmin (exim), die
   ondertekent met DKIM; het envelopadres (-f) is de afzender zelf, zodat SPF en DMARC kloppen. Met 'mailmap' in config.php komt de
   mail als bestand in die map (de testreeks). */
function site_url() {
  $host = preg_replace('/[^a-z0-9.:-]/i', '', $_SERVER['HTTP_HOST'] ?? '') ?: 'axiomath.be';
  return (is_https() ? 'https' : 'http') . '://' . $host;
}
function stuur_mail($aan, $onderwerp, $tekst) {
  $domein = preg_replace('/^www\./', '', explode(':', parse_url(site_url(), PHP_URL_HOST) ?: 'axiomath.be')[0]);
  $van = cfg()['afzender'] ?? "noreply@$domein";
  $kop = ['From' => '=?UTF-8?B?' . base64_encode('Axiomath') . "?= <$van>", 'MIME-Version' => '1.0',
          'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => '8bit',
          'Message-ID' => '<' . bin2hex(random_bytes(12)) . "@$domein>", 'Date' => date('r'), 'Auto-Submitted' => 'auto-generated'];
  if (!empty(cfg()['contact'])) $kop['Reply-To'] = cfg()['contact'];
  $onderwerp = '=?UTF-8?B?' . base64_encode($onderwerp) . '?=';
  $tekst = str_replace("\n", "\r\n", str_replace("\r\n", "\n", $tekst));
  if (!empty(cfg()['mailmap'])) {
    $regels = "To: $aan\r\nSubject: $onderwerp\r\n";
    foreach ($kop as $k => $v) $regels .= "$k: $v\r\n";
    return file_put_contents(cfg()['mailmap'] . '/' . microtime(true) . '-' . bin2hex(random_bytes(3)) . '.eml', "$regels\r\n$tekst") !== false;
  }
  return mail($aan, $onderwerp, $tekst, $kop, '-f' . $van);
}

// --- handboeken en versies -----------------------------------------------------------------------

function json_bestand($naam) {
  $pad = __DIR__ . '/' . $naam;
  return is_file($pad) ? json_decode(file_get_contents($pad), true) : null;
}
function boekdata() {
  static $b = null;
  if ($b === null) $b = json_bestand('boeken.json') ?? fout('De site is nog niet gebouwd: boeken.json ontbreekt (maak.py).', 500);
  return $b;
}
/* De handboeken fysica en chemie (vakken.py), voor /fysica/ en /chemie/: {vak: zoals boeken.json}. Apart van boeken.json,
   zodat de kast, de klassen en de cijfers van wiskunde alleen wiskunde tellen. */
function vakdata() {
  static $v = null;
  if ($v === null) $v = json_bestand('vakken.json') ?? [];
  return $v;
}
function boek($sleutel) {
  foreach (boekdata()['boeken'] as $b) if ($b['sleutel'] === $sleutel) return $b;
  foreach (vakdata() as $v) foreach ($v['boeken'] as $b) if ($b['sleutel'] === $sleutel) return $b;
  return null;
}
function laatste() {
  static $l = null;
  if ($l === null) $l = json_bestand('laatste.json') ?? [];
  return $l;
}
/* $ik: wie het vraagt. Zonder account (null) alleen de publieke edities (PUBLIEKE_EDITIES). Bij het maken van feedback is er
   altijd een account, dus daar mag $ik wegblijven. */
function versie($h, $ik = true) {
  if (!is_string($h) || !preg_match('/^[0-9a-f]{20}$/', $h)) fout('Onbekende versie.', 404);
  $v = json_bestand("versies/$h.json") ?? fout('Onbekende versie.', 404);
  if (!$ik && !in_array($v['editie'], PUBLIEKE_EDITIES, true)) fout('Meld je aan om deze editie te lezen.', 401);
  return $v;
}
function plaats_in_boek($inhoud, $pagina) {
  $hfst = $sectie = null;
  foreach ($inhoud as [$niveau, $titel, $p]) {
    if ($p > $pagina) break;
    if ($niveau == 1) { $hfst = $titel; $sectie = null; }
    elseif ($niveau == 2) $sectie = $titel;
  }
  return [$hfst, $sectie];
}
function nette_citaat($t) {
  $t = preg_replace('/(?:\s*\.){3,}/u', ' … ', (string)$t);  // puntjeslijnen van de inhoudstafel
  $t = trim(preg_replace('/\s+/u', ' ', $t));
  return function_exists('mb_substr') ? mb_substr($t, 0, 600) : substr($t, 0, 600);
}

// --- feedback ------------------------------------------------------------------------------------

/* Het team: de beheerders, en wie met een sleutel werkt (zie met_sleutel). */
function is_team($ik) { return ($ik['rol'] ?? '') === 'beheerder' || !empty($ik['sleutel_id']); }

/* Het logboek: elke stap van elke opmerking, nooit gewist (ook niet als de opmerking verwijderd wordt). Zo zie je wie
   wanneer wat besliste, en waarom. De samenvatting (plaats en begin van de tekst) blijft staan als de opmerking weg is. */
function log_stap($ik, $r, $actie, $van = null, $naar = null, $tekst = null) {
  $plaats = ($r['pagina'] ?? null) ? 'p. ' . $r['pagina'] . (($r['sectie'] ?? '') ? ', ' . $r['sectie'] : '') : (($r['niveau'] ?? '') === 'handboek' ? 'hele handboek' : 'algemeen');
  $kort = preg_replace('/\s+/u', ' ', trim((string)($r['tekst'] ?? '')));
  $kort = function_exists('mb_substr') ? mb_substr($kort, 0, 160) : substr($kort, 0, 160);
  q('INSERT INTO logboek(tijd, feedback, sleutel, actie, wie, team, wie_naam, van, naar, tekst, samenvatting) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
    [time(), $r['id'], $r['sleutel'] ?? null, $actie, (int)$ik['id'], is_team($ik) ? 1 : 0, $ik['naam'] ?? null, $van, $naar, $tekst, "$plaats · $kort"]);
}

/* Andere opmerkingen op dezelfde plek (zelfde hoofdstuk en sectie, of dezelfde pagina van dezelfde versie).
   Het team ziet ze bij de opmerking, zodat een tweede leerkracht niet ongemerkt ongedaan maakt wat een eerste vroeg. */
function botsingen($r) {
  if (($r['niveau'] ?? '') !== 'plek' || empty($r['sleutel'])) return [];
  $a = q("SELECT id, status, soort, tekst, pagina FROM feedback WHERE id != ? AND niveau = 'plek' AND sleutel = ?
            AND ((? != '' AND hoofdstuk = ? AND sectie = ?) OR (versie = ? AND pagina = ?)) ORDER BY id",
         [$r['id'], $r['sleutel'], (string)($r['sectie'] ?? ''), $r['hoofdstuk'], $r['sectie'], $r['versie'], $r['pagina']])->fetchAll();
  return array_map(fn($x) => ['id' => (int)$x['id'], 'status' => $x['status'], 'soort' => $x['soort'], 'pagina' => (int)$x['pagina'],
    'tekst' => function_exists('mb_substr') ? mb_substr($x['tekst'], 0, 140) : substr($x['tekst'], 0, 140)], $a);
}

function feedback_rijen($ik, $waar = '1=1', $params = [], $met_namen = true) {
  if (!empty($ik['sleutel_id'])) $met_namen = false;  // een sleutel ziet nooit namen
  $rijen = q("SELECT f.*, g.naam AS auteur,
                (SELECT COUNT(*) FROM steun s WHERE s.feedback = f.id) AS steun,
                (SELECT COUNT(*) FROM steun s WHERE s.feedback = f.id AND s.gebruiker = ?) AS gesteund
              FROM feedback f JOIN gebruikers g ON g.id = f.gebruiker WHERE $waar ORDER BY f.aangemaakt DESC, f.id DESC",
             array_merge([$ik['id']], $params))->fetchAll();
  $reacties = [];
  if ($rijen) {
    $ids = array_column($rijen, 'id');
    $s = q('SELECT r.*, g.naam AS gnaam, g.rol FROM reacties r LEFT JOIN gebruikers g ON g.id = r.gebruiker
            WHERE r.feedback IN (' . implode(',', array_fill(0, count($ids), '?')) . ') ORDER BY r.aangemaakt, r.id', $ids);
    foreach ($s as $r) $reacties[$r['feedback']][] = ['id' => (int)$r['id'], 'tekst' => $r['tekst'], 'naam' => $met_namen ? ($r['gnaam'] ?? $r['naam'] ?? 'Axiomath') : null,
      'team' => $r['team'] === null ? $r['rol'] === 'beheerder' : (bool)$r['team'], 'op' => iso($r['aangemaakt'])];
  }
  $uit = [];
  foreach ($rijen as $r) {
    $d = [
      'id' => (int)$r['id'], 'niveau' => $r['niveau'], 'sleutel' => $r['sleutel'], 'versie' => $r['versie'], 'editie' => $r['editie'],
      'pagina' => $r['pagina'] === null ? null : (int)$r['pagina'], 'citaat' => $r['citaat'], 'hoofdstuk' => $r['hoofdstuk'],
      'sectie' => $r['sectie'], 'soort' => $r['soort'], 'ernst' => $r['ernst'], 'tekst' => $r['tekst'], 'status' => $r['status'],
      'steun' => (int)$r['steun'], 'gesteund' => (bool)$r['gesteund'], 'van_mij' => (int)$r['gebruiker'] === (int)$ik['id'],
      'rect' => $r['x0'] === null ? null : [(float)$r['x0'], (float)$r['y0'], (float)$r['x1'], (float)$r['y1']],
      'auteur' => $met_namen ? $r['auteur'] : null, 'aangemaakt' => iso($r['aangemaakt']), 'bijgewerkt' => iso($r['bijgewerkt']),
      'reacties' => $reacties[$r['id']] ?? [],
      'oorspronkelijk' => oorspronkelijk($r), 'benaderd' => !empty($r['benaderd']),
    ];
    if (is_team($ik)) { $d['notitie'] = $r['notitie']; $d['botsingen'] = botsingen($r); }
    $uit[] = $d;
  }
  return $uit;
}
function een_feedback($ik, $id) { return feedback_rijen($ik, 'f.id = ?', [$id])[0]; }

/* Waar een verplaatste opmerking eerst stond, met de uitsnede van het oude kader (public_html/uitsneden/f<id>.png,
   gemaakt door herplaats.py) als die er is. Zo blijft te zien waar de leerkracht het over had, ook als de oude PDF weg is. */
function oorspronkelijk($r) {
  $o = json_decode((string)($r['oorspronkelijk'] ?? ''), true);
  if (!is_array($o)) return null;
  $png = "/uitsneden/f{$r['id']}.png";
  $o['uitsnede'] = is_file(__DIR__ . "/../public_html$png") ? $png : null;
  return $o;
}

/* herplaats.py (met de sleutel): hang een open opmerking aan de nieuwe versie van dezelfde editie. De oude plek blijft
   bewaard in `oorspronkelijk` (alleen de eerste keer: daar had de leerkracht het over). Hoofdstuk en sectie komen uit
   de inhoudstafel van de nieuwe versie, zodat botsingen en de volgorde in het overzicht kloppen. */
function feedback_plek($ik, $id) {
  $r = rij('SELECT * FROM feedback WHERE id = ?', [$id]) ?? fout('Deze feedback bestaat niet meer.', 404);
  if ($r['niveau'] !== 'plek' || !$r['versie']) fout('Deze feedback hoort niet bij een plek in een PDF.');
  if (!in_array($r['status'], ['nieuw', 'behandeling'], true)) fout('Alleen open feedback (nieuw of goedgekeurd) wordt verplaatst.', 403);
  $d = body();
  $v = versie($d['versie'] ?? '');
  if ($v['sleutel'] !== $r['sleutel'] || $v['editie'] !== $r['editie']) fout('De nieuwe versie hoort niet bij hetzelfde handboek en dezelfde editie.');
  if ($v['hash'] === $r['versie']) fout('De opmerking staat al op deze versie.');
  $n = (int)($d['pagina'] ?? 0);
  if ($n < 1 || $n > $v['paginas']) fout('Die pagina bestaat niet.');
  $rc = $d['rect'] ?? null;
  if (!is_array($rc) || count($rc) !== 4) fout('Ongeldige plaats.');
  $rc = array_map(fn($x) => min(max((float)$x, 0.0), 1.0), array_values($rc));
  [$hfst, $sectie] = plaats_in_boek($v['inhoud'], $n);
  $oud = $r['oorspronkelijk'] ?: json_encode(['versie' => $r['versie'], 'pagina' => (int)$r['pagina'],
    'rect' => [(float)$r['x0'], (float)$r['y0'], (float)$r['x1'], (float)$r['y1']], 'hoofdstuk' => $r['hoofdstuk'], 'sectie' => $r['sectie']],
    JSON_UNESCAPED_UNICODE);
  $benaderd = !empty($d['benaderd']) ? 1 : 0;
  q('UPDATE feedback SET versie = ?, pagina = ?, x0 = ?, y0 = ?, x1 = ?, y1 = ?, hoofdstuk = ?, sectie = ?, oorspronkelijk = ?, benaderd = ? WHERE id = ?',
    [$v['hash'], $n, min($rc[0], $rc[2]), min($rc[1], $rc[3]), max($rc[0], $rc[2]), max($rc[1], $rc[3]), $hfst, $sectie, $oud, $benaderd, $id]);
  log_stap($ik, ['pagina' => $n, 'sectie' => $sectie] + $r, 'verplaatst', "p. {$r['pagina']}", "p. $n",
           'naar de nieuwe versie' . ($benaderd ? ', bij benadering' : ''));
  antwoord(een_feedback($ik, $id));
}

function filter_sql($f) {
  $waar = ['1=1']; $p = [];
  foreach (['sleutel', 'soort', 'ernst', 'niveau', 'editie'] as $veld) {
    if (!empty($f[$veld])) { $waar[] = "f.$veld = ?"; $p[] = $f[$veld]; }
  }
  $st = $f['status'] ?? '';
  if ($st === 'open') $waar[] = "f.status IN ('nieuw','behandeling')";
  elseif ($st !== '') { $waar[] = 'f.status = ?'; $p[] = $st; }
  if (!empty($f['pakket'])) { $waar[] = 'f.sleutel LIKE ?'; $p[] = $f['pakket'] . '/%'; }
  if (!empty($f['zoek'])) { $waar[] = '(f.tekst LIKE ? OR f.citaat LIKE ?)'; $p[] = "%{$f['zoek']}%"; $p[] = "%{$f['zoek']}%"; }
  return [implode(' AND ', $waar), $p];
}

/* Gemaakt op een PDF die intussen opnieuw gebouwd is: het paginanummer kan verschoven zijn. */
function oudere_versie($r) {
  $jongste = laatste()[$r['sleutel'] ?? ''][$r['editie'] ?? '']['hash'] ?? null;
  return $r['versie'] && $jongste && $jongste !== $r['versie'];
}

function titel_van($sleutel) {
  $b = boek($sleutel);
  if (isset($b['vak'])) return "{$b['titel']} (" . vakdata()[$b['vak']]['naam'] . ", {$b['graad']}de graad)";
  return $b ? "{$b['titel']} ({$b['graad']}de graad, pakket {$b['pakketnr']})" : ($sleutel ?: 'Algemeen');
}

/* Geordend zoals je ze verwerkt: per handboek, per editie, per hoofdstuk, op paginavolgorde.
   Zonder namen: dit bestand mag in een issue of naast de cursus belanden. */
function als_markdown($rijen) {
  $volgorde = array_merge([''], array_column(boekdata()['boeken'], 'sleutel'));
  $groepen = [];
  foreach ($rijen as $r) $groepen[$r['sleutel'] ?? ''][] = $r;
  uksort($groepen, function ($a, $b) use ($volgorde) {
    $ia = array_search($a, $volgorde, true); $ib = array_search($b, $volgorde, true);
    return ($ia === false ? 999 : $ia) <=> ($ib === false ? 999 : $ib);
  });
  $l = ['# Feedback Axiomath (' . date('d-m-Y') . ')', ''];
  foreach ($groepen as $sleutel => $rs) {
    $l[] = '## ' . ($sleutel === '' ? 'Algemeen (premisse, website, alle handboeken)' : titel_van($sleutel));
    $l[] = '';
    if ($b = boek($sleutel)) { $l[] = "Map: `{$b['pad']}/`"; $l[] = ''; }
    $orde = ['algemeen' => 0, 'handboek' => 1, 'plek' => 2];
    usort($rs, fn($a, $b) => [$orde[$a['niveau']], $a['editie'] ?? '', $a['pagina'] ?? 0, $a['rect'][1] ?? 0]
                         <=> [$orde[$b['niveau']], $b['editie'] ?? '', $b['pagina'] ?? 0, $b['rect'][1] ?? 0]);
    $huidige = null;
    foreach ($rs as $r) {
      $kop = $r['niveau'] === 'algemeen' ? 'Algemeen' : ($r['niveau'] === 'handboek' ? 'Over het hele handboek'
           : (EDITIES[$r['editie']] ?? $r['editie']) . ' · ' . ($r['hoofdstuk'] ?: 'Voor het eerste hoofdstuk'));
      if ($kop !== $huidige) { $l[] = "### $kop"; $l[] = ''; $huidige = $kop; }
      $plaats = $r['pagina'] ? 'p. ' . $r['pagina'] . ($r['sectie'] ? ', ' . $r['sectie'] : '') : '';
      $meta = array_filter([$plaats, SOORTEN_ALGEMEEN[$r['soort']] ?? $r['soort'], ERNST[$r['ernst']] ?? $r['ernst'],
                            STATUSSEN[$r['status']], $r['steun'] ? "{$r['steun']} steun" : '', oudere_versie($r) ? 'oudere versie' : '']);
      $l[] = "- [ ] **#{$r['id']}** " . implode(' · ', $meta);
      if ($r['citaat']) $l[] = '  > ' . $r['citaat'];
      foreach (preg_split('/\R/u', trim($r['tekst'])) as $regel) $l[] = "  $regel";
      foreach ($r['reacties'] as $re) $l[] = '  - *' . ($re['team'] ? 'Team' : 'Leerkracht') . ':* ' . preg_replace('/\s+/u', ' ', $re['tekst']);
      $l[] = '';
    }
  }
  return implode("\n", $l) . "\n";
}

function als_csv($rijen) {
  $f = fopen('php://temp', 'r+');
  fputcsv($f, ['id', 'handboek', 'niveau', 'editie', 'pagina', 'hoofdstuk', 'sectie', 'soort', 'ernst', 'status', 'steun',
               'tekst', 'citaat', 'auteur', 'aangemaakt', 'notitie'], ';', '"', '');
  foreach ($rijen as $r) {
    fputcsv($f, [$r['id'], $r['sleutel'], $r['niveau'], $r['editie'], $r['pagina'], $r['hoofdstuk'], $r['sectie'], $r['soort'],
                 $r['ernst'], $r['status'], $r['steun'], $r['tekst'], $r['citaat'], $r['auteur'], $r['aangemaakt'], $r['notitie'] ?? ''],
            ';', '"', '');
  }
  rewind($f);
  return "\u{FEFF}" . stream_get_contents($f);  // BOM: Excel opent het dan als UTF-8
}

function logboek_rijen($f, $met_namen) {
  $waar = ['1=1']; $p = [];
  if (!empty($f['sleutel'])) { $waar[] = 'l.sleutel = ?'; $p[] = $f['sleutel']; }
  if (!empty($f['pakket'])) { $waar[] = 'l.sleutel LIKE ?'; $p[] = $f['pakket'] . '/%'; }
  if (!empty($f['feedback'])) { $waar[] = 'l.feedback = ?'; $p[] = (int)$f['feedback']; }
  if (!empty($f['actie'])) { $waar[] = 'l.actie = ?'; $p[] = $f['actie']; }
  if (!empty($f['zoek'])) { $waar[] = '(l.tekst LIKE ? OR l.samenvatting LIKE ?)'; $p[] = "%{$f['zoek']}%"; $p[] = "%{$f['zoek']}%"; }
  $max = min(max((int)($f['max'] ?? 500), 1), 5000);
  $uit = [];
  foreach (q("SELECT l.* FROM logboek l WHERE " . implode(' AND ', $waar) . " ORDER BY l.id DESC LIMIT $max", $p) as $r) {
    $uit[] = ['id' => (int)$r['id'], 'tijd' => iso($r['tijd']), 'feedback' => (int)$r['feedback'], 'sleutel' => $r['sleutel'], 'actie' => $r['actie'],
      'wie' => $r['team'] ? ($met_namen ? ($r['wie_naam'] ?: 'Team') : 'Team') : ($met_namen ? ($r['wie_naam'] ?: 'Leerkracht') : 'Leerkracht'),
      'team' => (bool)$r['team'], 'van' => $r['van'], 'naar' => $r['naar'], 'tekst' => $r['tekst'], 'samenvatting' => $r['samenvatting']];
  }
  return $uit;
}

function logboek_markdown($rijen) {
  $l = ['# Logboek feedback Axiomath (' . date('d-m-Y') . ')', '', 'Nieuwste eerst. Elke stap van elke opmerking, ook van verwijderde.', ''];
  foreach ($rijen as $r) {
    $wat = $r['actie'] === 'status' ? 'status ' . (STATUSSEN[$r['van']] ?? $r['van']) . ' → ' . (STATUSSEN[$r['naar']] ?? $r['naar']) : (ACTIES[$r['actie']] ?? $r['actie']);
    $l[] = '- ' . date('d-m-Y H:i', strtotime($r['tijd'])) . " · **#{$r['feedback']}** · $wat · {$r['wie']}" . ($r['sleutel'] ? ' · ' . titel_van($r['sleutel']) : '');
    $l[] = "  {$r['samenvatting']}";
    if ($r['tekst']) $l[] = '  > ' . preg_replace('/\s+/u', ' ', $r['tekst']);
  }
  return implode("\n", $l) . "\n";
}

// --- routes --------------------------------------------------------------------------------------

/* De app vraagt api/index.php?r=<pad>. Alles wat iets wijzigt, komt als POST met de kop X-Axiomath
   (een formulier van een andere site kan die niet zetten: dat volstaat tegen CSRF). PATCH en DELETE
   reizen als POST met X-Methode, omdat niet elke gedeelde hosting ze doorlaat. */
function route() {
  $pad = trim((string)($_GET['r'] ?? ''), '/');
  $m = $_SERVER['REQUEST_METHOD'] === 'HEAD' ? 'GET' : $_SERVER['REQUEST_METHOD'];
  if ($m === 'POST') {
    if (($_SERVER['HTTP_X_AXIOMATH'] ?? '') !== '1') fout('Verzoek geweigerd.', 403);
    $x = $_SERVER['HTTP_X_METHODE'] ?? '';
    if (in_array($x, ['PATCH', 'DELETE'], true)) $m = $x;
  } elseif ($m !== 'GET') {
    fout('Niet toegestaan.', 405);
  }
  $delen = explode('/', $pad);

  // zonder aanmelden
  if ("$m $pad" === 'GET menu') antwoord(['soorten' => SOORTEN, 'soorten_algemeen' => SOORTEN_ALGEMEEN, 'ernst' => ERNST,
                                           'statussen' => STATUSSEN, 'edities' => EDITIES, 'klas_edities' => KLAS_EDITIES, 'contact' => cfg()['contact'] ?? null,
                                           'verantwoordelijke' => cfg()['verantwoordelijke'] ?? null,
                                           'vakken' => (object)array_map(fn($v) => ['naam' => $v['naam'], 'titels' => array_column($v['boeken'], 'titel', 'sleutel')], vakdata())]);
  if ("$m $pad" === 'POST bezoek') bezoek();
  if ("$m $pad" === 'POST bezoek/lees') bezoek_boek(ik());
  if ("$m $pad" === 'POST aanmelden') aanmelden();
  if ("$m $pad" === 'POST registreer') registreer();
  if ("$m $pad" === 'POST herstel') herstel();
  if ("$m $pad" === 'POST herstel/vraag') herstel_vraag();
  if ($m === 'GET' && $delen[0] === 'klas') klas_leerling($delen);  // een klaslink: voor leerlingen, zonder account (zie klassen)
  $sl = $_SERVER['HTTP_X_AXIOMATH_SLEUTEL'] ?? '';
  if (is_string($sl) && $sl !== '') met_sleutel($sl, $m, $pad, $delen);

  $ik = ik();
  if ("$m $pad" === 'GET ik') antwoord($ik ? ['id' => (int)$ik['id'], 'naam' => $ik['naam'], 'email' => $ik['email'], 'rol' => $ik['rol'],
                                               'profiel' => profiel_stand($ik)]
                                               + ($ik['rol'] === 'beheerder' ? ['meldingen' => meldingen_nieuw($ik)] : []) : null);

  // Zonder account: de boekenkast en de publieke edities, handboek en oefenbundel (lezen en downloaden). De andere
  // edities (leerkrachtenversie, zelfstudie, oplossingen, antwoorden van de bundel) en alle feedback alleen met een account.
  if ("$m $pad" === 'GET boeken') boeken($ik, boekdata());
  if ($m === 'GET' && $delen[0] === 'vak' && count($delen) === 2) boeken($ik, vakdata()[$delen[1]] ?? fout('Onbekend vak.', 404));
  if ("$m $pad" === 'GET meelezers') meelezers();  // alleen aantallen per handboek, voor Over
  if ($m === 'GET' && $delen[0] === 'versie' && count($delen) === 2) {
    $v = versie($delen[1], $ik);
    $v['label'] = EDITIES[$v['editie']] ?? $v['editie'];
    $v['jongste'] = laatste()[$v['sleutel']][$v['editie']]['hash'] ?? null;
    $v['verwerkt'] = (json_bestand('verwerkt.json') ?? [])[$v['hash']] ?? [];  // wat uit de feedback verwerkt is (maak.py)
    antwoord($v, 200, 'application/json; charset=utf-8', ['Cache-Control' => 'private, max-age=60']);
  }
  if ($m === 'GET' && $delen[0] === 'pdf' && count($delen) === 2) pdf($delen[1], $ik);
  if (!$ik) fout('Meld je aan.', 401);

  if ("$m $pad" === 'POST afmelden') {
    q('DELETE FROM sessies WHERE token = ?', [hash('sha256', (string)($_COOKIE['axiomath'] ?? ''))]);
    koekje('', 0);
    antwoord(['ok' => true]);
  }
  if ("$m $pad" === 'POST wachtwoord') {
    $d = body();
    if (!password_verify((string)($d['oud'] ?? ''), $ik['wachtwoord'])) fout('Je huidige wachtwoord klopt niet.');
    if (strlen((string)($d['nieuw'] ?? '')) < 10) fout('Kies een wachtwoord van minstens 10 tekens.');
    q('UPDATE gebruikers SET wachtwoord = ? WHERE id = ?', [password_hash($d['nieuw'], PASSWORD_DEFAULT), $ik['id']]);
    antwoord(['ok' => true]);
  }
  if ("$m $pad" === 'GET profiel') antwoord(profiel_van($ik));
  if ("$m $pad" === 'POST profiel') profiel_bewaar($ik);
  if ("$m $pad" === 'POST profiel/later') {
    q('INSERT INTO profielen(gebruiker, uitgesteld) VALUES (?, ?) ON CONFLICT(gebruiker) DO UPDATE SET uitgesteld = excluded.uitgesteld', [$ik['id'], time()]);
    antwoord(['ok' => true]);
  }
  if ($delen[0] === 'klassen') klassen($ik, $m, array_slice($delen, 1));  // Mijn klassen: alleen de eigen klassen
  if ($pad === 'feedback' && $m === 'GET') feedback_lijst($ik);
  if ($pad === 'feedback' && $m === 'POST') feedback_nieuw($ik);
  if ($delen[0] === 'feedback' && isset($delen[1]) && ctype_digit($delen[1])) feedback_een($ik, $m, (int)$delen[1], $delen[2] ?? null);
  if ($delen[0] === 'beheer') {
    if ($ik['rol'] !== 'beheerder') fout('Alleen voor beheerders.', 403);
    beheer($ik, $m, array_slice($delen, 1));
  }
  fout('Onbekende vraag.', 404);
}

/* Een sleutel voor Claude (feedback.py in Website/leerkrachten): de feedback ophalen zonder namen, een status
   zetten en antwoorden als team. Een beheerder maakt ze met een naam (voor wie), zonder account: wie ze heeft,
   werkt als 'gebruiker 0' met die naam. Meer kan een sleutel niet: geen accounts, geen namen, niets verwijderen.
   De sleutel komt in de kop X-Axiomath-Sleutel; op de server staat alleen zijn SHA-256. Een sleutel uit de eerste
   versie hangt nog aan een account: is dat geblokkeerd, dan werkt hij niet. */
function met_sleutel($sl, $m, $pad, $delen) {
  $rem = 'sleutel:' . ($_SERVER['REMOTE_ADDR'] ?? '?');
  rem_check($rem);
  $s = rij('SELECT s.*, g.naam AS gnaam, g.actief FROM sleutels s LEFT JOIN gebruikers g ON g.id = s.gebruiker WHERE s.hash = ?',
           [hash('sha256', $sl)]);
  if (!$s || ($s['gebruiker'] && !$s['actief'])) { rem_mislukt($rem); fout('Deze sleutel is ongeldig of ingetrokken. Vraag een nieuwe aan het team.', 401); }
  if ((int)$s['gebruikt'] < time() - 300) q('UPDATE sleutels SET gebruikt = ? WHERE id = ?', [time(), $s['id']]);
  $ik = ['id' => 0, 'naam' => $s['naam'] ?: ($s['gnaam'] ?? 'Axiomath'), 'rol' => 'sleutel', 'sleutel_id' => (int)$s['id']];
  if ("$m $pad" === 'GET ik') antwoord(['naam' => $ik['naam'], 'sleutel' => true]);
  if ("$m $pad" === 'GET feedback') {
    [$waar, $p] = filter_sql($_GET);
    $rijen = feedback_rijen($ik, $waar, $p);
    if (($_GET['formaat'] ?? '') === 'md') antwoord(als_markdown($rijen), 200, 'text/markdown; charset=utf-8');
    $site = (is_https() ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'axiomath.be');
    antwoord(array_map(function ($r) use ($site) {
      $b = $r['sleutel'] ? boek($r['sleutel']) : null;
      unset($r['gesteund'], $r['van_mij'], $r['auteur']);
      return $r + ['handboek' => $b['titel'] ?? null, 'graad' => $b['graad'] ?? null, 'pakket' => $b['pakketnr'] ?? null,
                   'map' => $b['pad'] ?? null, 'oudere_versie' => (bool)oudere_versie($r),
                   'link' => $r['versie'] ? "$site/#/lees/{$r['versie']}?p={$r['pagina']}&f={$r['id']}" : null];
    }, $rijen));
  }
  if ("$m $pad" === 'GET logboek') {
    $rijen = logboek_rijen($_GET, false);
    if (($_GET['formaat'] ?? '') === 'md') antwoord(logboek_markdown($rijen), 200, 'text/markdown; charset=utf-8');
    antwoord($rijen);
  }
  if ("$m $pad" === 'GET werkplan') werkplan($ik);  // de prioriteiten en de feedback van het team (alleen lezen)
  if ("$m $pad" === 'GET taken') taken_antwoord($ik);
  if ("$m $pad" === 'POST taken/neem') taak_neem($ik);
  if ("$m $pad" === 'POST taken/laat') taak_laat($ik);
  if ("$m $pad" === 'POST taken/indienen') taak_indienen($ik);
  if ("$m $pad" === 'GET claims') antwoord(claims());
  if ("$m $pad" === 'POST claim') claim_neem($ik);
  if ("$m $pad" === 'DELETE claim') claim_vrij($ik);
  $id = ($delen[0] === 'feedback' && ctype_digit($delen[1] ?? '')) ? (int)$delen[1] : 0;
  if ($id && $m === 'PATCH' && count($delen) === 2) feedback_een($ik, $m, $id, null);
  if ($id && $m === 'POST' && ($delen[2] ?? '') === 'reactie' && count($delen) === 3) feedback_een($ik, $m, $id, 'reactie');
  if ($id && $m === 'POST' && ($delen[2] ?? '') === 'plek' && count($delen) === 3) feedback_plek($ik, $id);
  fout('Dit kan niet met een sleutel.', 403);
}

/* Wie verwerkt welk handboek? Een sleutel (feedback.py haal <handboek>) legt een handboek een paar uur vast, zodat
   twee medewerkers niet tegelijk dezelfde feedback verwerken. Een andere sleutel krijgt dan te horen wie ermee bezig
   is en tot wanneer; na de tijd vervalt de claim vanzelf. feedback.py vrij <handboek> geeft het eerder vrij. */
function claims() {
  q('DELETE FROM claims WHERE tot < ?', [time()]);
  return array_map(fn($r) => ['boek' => $r['boek'], 'titel' => titel_van($r['boek']), 'naam' => $r['naam'], 'tot' => iso($r['tot']),
                              'sleutel_id' => (int)$r['sleutel_id']], q('SELECT * FROM claims ORDER BY tot')->fetchAll());
}
function claim_neem($ik) {
  $d = body();
  $boek = tekstveld($d, 'boek', 200);
  if (!boek($boek)) fout('Onbekend handboek.', 404);
  $uren = min(max((float)($d['uren'] ?? 4), 0.5), 24);
  q('DELETE FROM claims WHERE tot < ?', [time()]);
  $r = rij('SELECT * FROM claims WHERE boek = ?', [$boek]);
  if ($r && (int)$r['sleutel_id'] !== $ik['sleutel_id'])
    fout("{$r['naam']} verwerkt de feedback van " . titel_van($boek) . ' al, tot ' . date('d-m-Y H:i', (int)$r['tot']) . '.', 409);
  q('INSERT INTO claims(boek, sleutel_id, naam, tot) VALUES (?,?,?,?) ON CONFLICT(boek) DO UPDATE SET tot = excluded.tot',
    [$boek, $ik['sleutel_id'], $ik['naam'], time() + (int)round($uren * 3600)]);
  antwoord(claims());
}
function claim_vrij($ik) {
  $boek = tekstveld(body(), 'boek', 200);
  q('DELETE FROM claims WHERE boek = ? AND sleutel_id = ?', [$boek, $ik['sleutel_id']]);
  antwoord(claims());
}

function aanmelden() {
  $d = body();
  $sleutel = 'ip:' . ($_SERVER['REMOTE_ADDR'] ?? '?');
  rem_check($sleutel);
  $r = rij('SELECT * FROM gebruikers WHERE email = ?', [strtolower(tekstveld($d, 'email', 200))]);
  if (!$r || !password_verify((string)($d['wachtwoord'] ?? ''), $r['wachtwoord']) || !$r['actief']) {
    rem_mislukt($sleutel);
    fout('E-mailadres of wachtwoord klopt niet.', 401);
  }
  start_sessie($r['id']);
  antwoord(['ok' => true]);
}

function registreer() {
  $d = body();
  $naam = tekstveld($d, 'naam', 100);
  $email = strtolower(tekstveld($d, 'email', 200));
  if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fout('Dat is geen geldig e-mailadres.');
  $w = (string)($d['wachtwoord'] ?? '');
  if (strlen($w) < 10) fout('Kies een wachtwoord van minstens 10 tekens.');
  $code = strtolower(trim((string)($d['code'] ?? '')));
  $sleutel = 'ip:' . ($_SERVER['REMOTE_ADDR'] ?? '?');
  rem_check($sleutel);
  $start = strtolower((string)(cfg()['startcode'] ?? ''));
  $c = null;
  if ($start !== '' && hash_equals($start, $code)) {
    // De startcode uit config.php maakt de eerste beheerder, en werkt niet meer zodra er een is.
    if (rij("SELECT 1 FROM gebruikers WHERE rol = 'beheerder'")) fout('Deze startcode is al gebruikt. Vraag een uitnodiging aan het team.');
    $rol = 'beheerder';
  } else {
    $r = rij('SELECT * FROM codes WHERE code = ? AND soort = ?', [$code, 'uitnodiging']);
    if (!$r || $r['gebruikt'] || $r['vervalt'] < time()) { rem_mislukt($sleutel); code_rij($code, 'uitnodiging'); }
    $c = $r;
    $rol = $c['rol'] ?: 'leerkracht';
  }
  if (rij('SELECT 1 FROM gebruikers WHERE email = ?', [$email])) fout('Er bestaat al een account met dit e-mailadres. Meld je aan.');
  q('INSERT INTO gebruikers(email, naam, wachtwoord, rol, aangemaakt, gezien) VALUES (?,?,?,?,?,?)',
    [$email, $naam, password_hash($w, PASSWORD_DEFAULT), $rol, time(), time()]);
  $gid = (int)db()->lastInsertId();
  if ($c) q('UPDATE codes SET gebruikt = ?, gebruikt_door = ? WHERE code = ?', [time(), $gid, $c['code']]);
  start_sessie($gid);
  antwoord(['ok' => true]);
}

function herstel() {
  $d = body();
  $w = (string)($d['wachtwoord'] ?? '');
  if (strlen($w) < 10) fout('Kies een wachtwoord van minstens 10 tekens.');
  $c = code_rij($d['code'] ?? '', 'herstel');
  q('UPDATE gebruikers SET wachtwoord = ? WHERE id = ?', [password_hash($w, PASSWORD_DEFAULT), $c['gebruiker']]);
  q('DELETE FROM sessies WHERE gebruiker = ?', [$c['gebruiker']]);
  q('UPDATE codes SET gebruikt = ?, gebruikt_door = ? WHERE code = ?', [time(), $c['gebruiker'], $c['code']]);
  start_sessie($c['gebruiker']);
  antwoord(['ok' => true]);
}

/* Wachtwoord vergeten: de server mailt een herstellink die een uur werkt. Het antwoord is altijd hetzelfde, zodat niemand zo kan
   nagaan wie een account heeft. Rem: elke vraag telt mee voor het IP-adres (10 per kwartier), en per account hoogstens één mail
   per twee minuten. Een nieuwe link maakt de vorige ongeldig. */
function herstel_vraag() {
  $d = body();
  $rem = 'herstel:' . ($_SERVER['REMOTE_ADDR'] ?? '?');
  rem_check($rem);
  rem_mislukt($rem);
  $email = strtolower(tekstveld($d, 'email', 200));
  if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fout('Dat is geen geldig e-mailadres.');
  $ok = ['ok' => true, 'boodschap' => 'Als er een account is met dit adres, krijg je binnen enkele minuten een mail met een link om een nieuw wachtwoord te kiezen. Kijk ook bij je spam.'];
  $g = rij('SELECT * FROM gebruikers WHERE email = ? AND actief = 1', [$email]);
  if (!$g || rij("SELECT 1 FROM codes WHERE soort = 'herstel' AND gebruiker = ? AND notitie = 'mail' AND aangemaakt > ?", [$g['id'], time() - 120])) antwoord($ok);
  q("UPDATE codes SET vervalt = ? WHERE soort = 'herstel' AND gebruiker = ? AND notitie = 'mail' AND gebruikt IS NULL", [time() - 1, $g['id']]);
  $code = maak_code('herstel', null, (int)$g['id'], 'mail', HERSTELDUUR);
  $link = site_url() . '/#/aanmelden?herstel=' . $code;
  $tekst = "Dag {$g['naam']},\n\nJe vroeg om een nieuw wachtwoord voor Axiomath. Kies het via deze link:\n\n$link\n\n"
         . "De link werkt een uur en maar één keer. Je herstelcode is $code, als de link niet werkt.\n\n"
         . "Vroeg je dit niet? Dan mag je deze mail negeren: je wachtwoord blijft hetzelfde.\n\nHet Axiomath-team\n";
  if (!stuur_mail($g['email'], 'Een nieuw wachtwoord voor Axiomath', $tekst)) error_log("axiomath: herstelmail niet verstuurd voor gebruiker {$g['id']}");
  antwoord($ok);
}

/* Zonder account: alleen de publieke edities (handboek en oefenbundel) en geen tellingen van de feedback ('feedback' => null). */
function boeken($ik, $bd) {
  $tel = [];
  if ($ik) foreach (q("SELECT sleutel, COUNT(*) AS totaal, SUM(status IN ('nieuw','behandeling')) AS open, SUM(gebruiker = ?) AS mijn
              FROM feedback WHERE sleutel IS NOT NULL GROUP BY sleutel", [$ik['id']]) as $r) {
    $tel[$r['sleutel']] = ['totaal' => (int)$r['totaal'], 'open' => (int)$r['open'], 'mijn' => (int)$r['mijn']];
  }
  $boeken = [];
  foreach ($bd['boeken'] as $b) {
    $ed = laatste()[$b['sleutel']] ?? [];
    $b['edities'] = [];
    foreach (EDITIES as $e => $label) {
      if (!$ik && !in_array($e, PUBLIEKE_EDITIES, true)) continue;
      if (isset($ed[$e])) $b['edities'][] = ['editie' => $e, 'label' => $label, 'hash' => $ed[$e]['hash'],
                                             'paginas' => $ed[$e]['paginas'], 'gebouwd' => iso($ed[$e]['gebouwd'])];
    }
    $omslag = $ed['handboek']['hash'] ?? ($b['edities'][0]['hash'] ?? null);
    $b['omslag'] = $omslag ? "/omslagen/$omslag.webp" : ($b['voorkant'] ?? null);  // voorkant: nog geen PDF
    $b['feedback'] = $ik ? ($tel[$b['sleutel']] ?? ['totaal' => 0, 'open' => 0, 'mijn' => 0]) : null;
    $boeken[] = $b;
  }
  antwoord(['pakketten' => $bd['pakketten'], 'boeken' => $boeken, 'voortgang' => $bd['voortgang'],
           'koepels' => $bd['koepels'] ?? null]);  // per graad, koepel en richting: welke handboeken (maak.py)
}

function pdf($h, $ik) { pdf_stuur($h, versie($h, $ik)); }
function pdf_stuur($h, $v) {
  $pad = __DIR__ . "/versies/$h.pdf";
  if (!is_file($pad)) fout('Deze PDF staat niet op de server.', 404);
  $b = boek($v['sleutel']);
  $naam = rawurlencode('Axiomath ' . ($b['titel'] ?? 'handboek') . ' - ' . (EDITIES[$v['editie']] ?? '') . '.pdf');
  http_response_code(200);
  header('Content-Type: application/pdf');
  header('Content-Length: ' . filesize($pad));
  header("Content-Disposition: inline; filename*=UTF-8''$naam");
  header('Cache-Control: private, max-age=31536000, immutable');  // een versie verandert nooit
  header('X-Content-Type-Options: nosniff');
  readfile($pad);
  exit;
}

function feedback_lijst($ik) {
  $g = $_GET;
  if (($g['van'] ?? '') === 'ik') antwoord(feedback_rijen($ik, 'f.gebruiker = ?', [$ik['id']]));
  if (!empty($g['versie'])) antwoord(feedback_rijen($ik, "f.versie = ? AND f.niveau = 'plek'", [$g['versie']]));
  if (!empty($g['sleutel'])) antwoord(feedback_rijen($ik, 'f.sleutel = ?', [$g['sleutel']]));
  if (($g['niveau'] ?? '') === 'algemeen') antwoord(feedback_rijen($ik, "f.niveau = 'algemeen'"));
  fout('Kies een handboek.');
}

function feedback_nieuw($ik) {
  $d = body();
  $niveau = $d['niveau'] ?? '';
  $tekst = tekstveld($d, 'tekst');
  $soort = $d['soort'] ?? '';
  $ernst = $d['ernst'] ?? 'klein';
  if (!isset(ERNST[$ernst])) fout('Kies hoe belangrijk het is.');
  $rij = ['niveau' => $niveau, 'soort' => $soort, 'ernst' => $ernst, 'tekst' => $tekst, 'sleutel' => null, 'versie' => null,
          'editie' => null, 'pagina' => null, 'x0' => null, 'y0' => null, 'x1' => null, 'y1' => null, 'citaat' => null,
          'hoofdstuk' => null, 'sectie' => null];
  if ($niveau === 'algemeen') {
    if (!isset(SOORTEN_ALGEMEEN[$soort])) fout('Kies wat voor feedback het is.');
    if (is_string($d['sleutel'] ?? null) && boek($d['sleutel'])) $rij['sleutel'] = $d['sleutel'];
  } elseif ($niveau === 'handboek') {
    if (!isset(SOORTEN[$soort]) || !is_string($d['sleutel'] ?? null) || !boek($d['sleutel'])) fout('Kies wat voor feedback het is.');
    $rij['sleutel'] = $d['sleutel'];
  } elseif ($niveau === 'plek') {
    if (!isset(SOORTEN[$soort])) fout('Kies wat voor feedback het is.');
    $v = versie($d['versie'] ?? '');
    $n = (int)($d['pagina'] ?? 0);
    if ($n < 1 || $n > $v['paginas']) fout('Die pagina bestaat niet.');
    $r = $d['rect'] ?? null;
    if (!is_array($r) || count($r) !== 4) fout('Ongeldige plaats.');
    $r = array_map(fn($x) => min(max((float)$x, 0.0), 1.0), array_values($r));
    [$hfst, $sectie] = plaats_in_boek($v['inhoud'], $n);
    $rij = array_merge($rij, ['sleutel' => $v['sleutel'], 'versie' => $v['hash'], 'editie' => $v['editie'], 'pagina' => $n,
      'x0' => min($r[0], $r[2]), 'y0' => min($r[1], $r[3]), 'x1' => max($r[0], $r[2]), 'y1' => max($r[1], $r[3]),
      'citaat' => nette_citaat($d['citaat'] ?? '') ?: null, 'hoofdstuk' => $hfst, 'sectie' => $sectie]);
  } else {
    fout('Onbekend soort feedback.');
  }
  // Feedback van het team (een beheerder, niet de sleutel) is meteen goedgekeurd: het team keurt zijn eigen opmerkingen niet nog eens goed.
  $team = is_team($ik) && empty($ik['sleutel_id']);
  if ($team) $rij['status'] = 'behandeling';
  $kol = array_keys($rij);
  q('INSERT INTO feedback(gebruiker, ' . implode(', ', $kol) . ', aangemaakt, bijgewerkt) VALUES (?, '
    . implode(', ', array_fill(0, count($kol), '?')) . ', ?, ?)', array_merge([$ik['id']], array_values($rij), [time(), time()]));
  $nieuw_id = (int)db()->lastInsertId();
  log_stap($ik, ['id' => $nieuw_id] + $rij, 'ingediend', null, 'nieuw');
  if ($team) log_stap($ik, ['id' => $nieuw_id] + $rij, 'status', 'nieuw', 'behandeling', 'feedback van het team: meteen goedgekeurd');
  antwoord(een_feedback($ik, $nieuw_id));
}

function feedback_een($ik, $m, $id, $actie) {
  $r = rij('SELECT * FROM feedback WHERE id = ?', [$id]) ?? fout('Deze feedback bestaat niet meer.', 404);
  $beheerder = is_team($ik);
  $eigen = (int)$r['gebruiker'] === (int)$ik['id'];
  if ($actie === 'reactie' && $m === 'POST') {
    if (!$eigen && !$beheerder) fout('Je kan alleen reageren op je eigen feedback.', 403);
    $rtekst = tekstveld(body(), 'tekst', 3000);
    q('INSERT INTO reacties(feedback, gebruiker, tekst, aangemaakt, team, naam) VALUES (?,?,?,?,?,?)',
      [$id, $ik['id'], $rtekst, time(), $beheerder ? 1 : 0, empty($ik['sleutel_id']) ? null : $ik['naam']]);
    log_stap($ik, $r, 'reactie', null, null, $rtekst);
    q('UPDATE feedback SET bijgewerkt = ? WHERE id = ?', [time(), $id]);
  } elseif ($actie === 'steun' && $m === 'POST') {
    if (rij('SELECT 1 FROM steun WHERE feedback = ? AND gebruiker = ?', [$id, $ik['id']])) q('DELETE FROM steun WHERE feedback = ? AND gebruiker = ?', [$id, $ik['id']]);
    elseif (!$eigen) q('INSERT INTO steun(feedback, gebruiker) VALUES (?,?)', [$id, $ik['id']]);
  } elseif ($actie === null && $m === 'PATCH') {
    $d = body();
    $velden = [];
    if (($eigen && $r['status'] === 'nieuw') || $beheerder) {
      if (array_key_exists('tekst', $d) && $eigen) $velden['tekst'] = tekstveld($d, 'tekst');
      if (isset(SOORTEN_ALGEMEEN[$d['soort'] ?? ''])) $velden['soort'] = $d['soort'];
      if (isset(ERNST[$d['ernst'] ?? ''])) $velden['ernst'] = $d['ernst'];
    }
    if ($beheerder) {
      if (isset(STATUSSEN[$d['status'] ?? '']) && $d['status'] !== $r['status']) {
        // Goed- of afkeuren doet alleen een beheerder. Een sleutel (Claude) zet een goedgekeurde opmerking op verwerkt, niets anders.
        // Uitzondering: feedback van het team zelf (een beheerder) mag de sleutel ook goedkeuren.
        $van_team = (bool)rij("SELECT 1 FROM gebruikers WHERE id = ? AND rol = 'beheerder'", [$r['gebruiker']]);
        if (!empty($ik['sleutel_id']) && !($r['status'] === 'behandeling' && $d['status'] === 'verwerkt')
            && !($van_team && $r['status'] === 'nieuw' && $d['status'] === 'behandeling'))
          fout('Met een sleutel kan je alleen een goedgekeurde opmerking op verwerkt zetten, en feedback van het team goedkeuren. Goed- en afkeuren doet het team op de site.', 403);
        $velden['status'] = $d['status'];
      }
      if (array_key_exists('notitie', $d)) $velden['notitie'] = tekstveld($d, 'notitie', 3000, false);
    }
    if (!$velden) fout('Deze feedback kan je niet meer aanpassen.', 403);
    $set = implode(', ', array_map(fn($k) => "$k = ?", array_keys($velden)));
    q("UPDATE feedback SET $set, bijgewerkt = ? WHERE id = ?", array_merge(array_values($velden), [time(), $id]));
    if (isset($velden['status'])) {
      // Met `reden` krijgt de leerkracht meteen een antwoord van het team (bij afkeuren de uitleg).
      $reden = trim((string)($d['reden'] ?? ''));
      if ($reden !== '') {
        q('INSERT INTO reacties(feedback, gebruiker, tekst, aangemaakt, team, naam) VALUES (?,?,?,?,?,?)',
          [$id, $ik['id'], tekstveld($d, 'reden', 3000), time(), 1, empty($ik['sleutel_id']) ? null : $ik['naam']]);
      }
      log_stap($ik, $r, 'status', $r['status'], $velden['status'], $reden !== '' ? $reden : null);
    }
    if (isset($velden['tekst']) && $velden['tekst'] !== $r['tekst']) log_stap($ik, $r, 'bewerkt', null, null, "Was: {$r['tekst']}");
    if (isset($velden['notitie']) && $velden['notitie'] !== (string)$r['notitie']) log_stap($ik, $r, 'notitie', null, null, $velden['notitie']);
  } elseif ($actie === null && $m === 'DELETE') {
    if (!(($eigen && $r['status'] === 'nieuw') || $beheerder)) fout('Deze feedback is al in behandeling en kan je niet meer verwijderen.', 403);
    log_stap($ik, $r, 'verwijderd', $r['status'], null, $r['tekst']);
    q('DELETE FROM reacties WHERE feedback = ?', [$id]);
    q('DELETE FROM steun WHERE feedback = ?', [$id]);
    q('DELETE FROM feedback WHERE id = ?', [$id]);
    antwoord(['ok' => true]);
  } else {
    fout('Onbekende vraag.', 404);
  }
  antwoord(een_feedback($ik, $id));
}

/* Lesopdracht van een leerkracht: koepel, finaliteiten, leerjaren en richtingen. Zo zien we welke koepels,
   finaliteiten, jaren en richtingen al leerkrachten hebben die meelezen (beheer/dekking), en waar het nog leeg is.
   Wie het nog niet invulde, krijgt een vraag in de app; 'Later' stelt die een week uit. Geen schoolnamen.
   VO en geen (bijles, gepensioneerd, sympathisant) volgen geen leerjaren en richtingen van het secundair: daar zijn
   finaliteit, leerjaren en richtingen niet verplicht (PROFIEL_VRIJ). VO schrijft dan bij de opmerking welke opleiding. */
const PROFIEL_KOEPELS = ['KOV' => 'Katholiek onderwijs (KOV)', 'GO' => 'GO!', 'OVSG' => 'OVSG', 'POV' => 'POV',
  'VO' => 'Volwassenenonderwijs (CVO, tweedekansonderwijs)', 'andere' => 'Andere school of weet ik niet',
  'geen' => 'Andere: bijles, gepensioneerd, sympathisant'];
const PROFIEL_VRIJ = ['VO', 'geen'];
const PROFIEL_UITSTEL = 7 * 86400;

function profiel_rij($gid) { return rij('SELECT * FROM profielen WHERE gebruiker = ?', [$gid]); }
function profiel_stand($ik) {
  $r = profiel_rij($ik['id']);
  if ($r && $r['ingevuld']) return 'ingevuld';
  if ($r && $r['uitgesteld'] && $r['uitgesteld'] > time() - PROFIEL_UITSTEL) return 'uitgesteld';
  return 'nodig';
}
function json_lijst($s) { $d = json_decode((string)$s, true); return is_array($d) ? $d : []; }
function profiel_van($ik) {
  $r = profiel_rij($ik['id']);
  return ['koepels' => PROFIEL_KOEPELS, 'vrij' => PROFIEL_VRIJ, 'koepel' => $r['koepel'] ?? null, 'finaliteiten' => json_lijst($r['finaliteiten'] ?? ''),
          'jaren' => json_lijst($r['jaren'] ?? ''), 'richtingen' => json_lijst($r['richtingen'] ?? ''), 'opmerking' => $r['opmerking'] ?? '',
          'ingevuld' => iso($r['ingevuld'] ?? null)];
}
/* Alle richtingen die de site kent, als "<graad>|<naam>" (uit boeken.json, alle koepels samen). */
function bekende_richtingen() {
  $uit = [];
  foreach ((boekdata()['koepels']['graden'] ?? []) as $g => $per_koepel)
    foreach ($per_koepel as $richtingen) foreach (array_keys($richtingen) as $naam) $uit["$g|$naam"] = true;
  return $uit;
}
function profiel_bewaar($ik) {
  $d = body();
  $koepel = $d['koepel'] ?? '';
  if (!isset(PROFIEL_KOEPELS[$koepel])) fout('Kies de koepel van je school.');
  $vrij = in_array($koepel, PROFIEL_VRIJ, true);
  $d['jaren'] = array_map('intval', array_filter((array)($d['jaren'] ?? []), 'is_numeric'));  // vóór $kies: fn() neemt $d nu over
  $kies = fn($veld, $mag) => array_values(array_unique(array_filter((array)($d[$veld] ?? []), fn($x) => in_array($x, $mag, true))));
  $fin = $kies('finaliteiten', ['D', 'DA', 'A']);
  $jaren = $kies('jaren', [3, 4, 5, 6]);
  sort($jaren);
  if (!$fin && !$vrij) fout('Kies minstens één finaliteit.');
  if (!$jaren && !$vrij) fout('Kies minstens één leerjaar.');
  $bekend = bekende_richtingen();
  $richtingen = array_slice(array_values(array_unique(array_filter((array)($d['richtingen'] ?? []), fn($x) => is_string($x) && isset($bekend[$x])))), 0, 60);
  $opm = tekstveld($d, 'opmerking', 500, false);
  if (!$richtingen && $opm === '' && $koepel === 'VO') fout('Schrijf bij "Nog iets?" welke opleiding of modules je geeft.');
  if (!$richtingen && $opm === '' && !$vrij) fout('Kies je richtingen, of schrijf bij "Nog iets?" welke richting ontbreekt.');
  q('INSERT INTO profielen(gebruiker, koepel, finaliteiten, jaren, richtingen, opmerking, ingevuld) VALUES (?,?,?,?,?,?,?)
     ON CONFLICT(gebruiker) DO UPDATE SET koepel = excluded.koepel, finaliteiten = excluded.finaliteiten, jaren = excluded.jaren,
       richtingen = excluded.richtingen, opmerking = excluded.opmerking, ingevuld = excluded.ingevuld',
    [$ik['id'], $koepel, json_encode($fin), json_encode($jaren), json_encode($richtingen, JSON_UNESCAPED_UNICODE), $opm, time()]);
  antwoord(profiel_van($ik));
}
/* Voor het team: de profielen zonder namen, en hoeveel leerkrachten het nog niet invulden. */
function dekking() {
  $actief = (int)rij("SELECT COUNT(*) AS n FROM gebruikers WHERE actief = 1 AND rol = 'leerkracht'")['n'];
  $alle = (int)rij('SELECT COUNT(*) AS n FROM gebruikers WHERE actief = 1')['n'];
  $p = [];
  foreach (q('SELECT p.* FROM profielen p JOIN gebruikers g ON g.id = p.gebruiker WHERE g.actief = 1 AND p.ingevuld IS NOT NULL ORDER BY p.ingevuld DESC') as $r) {
    $p[] = ['koepel' => $r['koepel'], 'finaliteiten' => json_lijst($r['finaliteiten']), 'jaren' => json_lijst($r['jaren']),
            'richtingen' => json_lijst($r['richtingen']), 'opmerking' => $r['opmerking'] ?: null, 'ingevuld' => iso($r['ingevuld'])];
  }
  $uitgesteld = (int)rij('SELECT COUNT(*) AS n FROM profielen p JOIN gebruikers g ON g.id = p.gebruiker WHERE g.actief = 1 AND p.ingevuld IS NULL AND p.uitgesteld IS NOT NULL')['n'];
  antwoord(['accounts' => $alle, 'leerkrachten' => $actief, 'uitgesteld' => $uitgesteld, 'koepels' => PROFIEL_KOEPELS,
           'vrij' => PROFIEL_VRIJ, 'profielen' => $p]);
}

/* Voor iedereen (Over): per handboek hoeveel leerkrachten het in de klas hebben, uit de lesopdrachten. Alleen
   aantallen per handboek, nooit een lesopdracht. Dezelfde regel als dekkingBoeken() in app.js: een richting die het
   handboek volgt (verplicht, keuze, uitbreiding of extra) in de koepel van de leerkracht (zonder eigen indeling: alle
   koepels), en een leerjaar van het handboek (zonder jaar: een jaar van zijn graad). */
function meelezers() {
  $d = boekdata();
  $volgt = [];  // graad → koepel → richting → [sleutel => true]
  foreach (($d['koepels']['graden'] ?? []) as $g => $ks) foreach ($ks as $k => $rs) foreach ($rs as $naam => $x) {
    $s = [];
    foreach (['verplicht', 'keuze', 'uitbreiding', 'extra'] as $soort) foreach (($x[$soort] ?? []) as $i) if (isset($i['sleutel'])) $s[$i['sleutel']] = true;
    $volgt[(string)$g][$k][$naam] = $s;
  }
  $jaren = [];
  foreach ($d['boeken'] as $b) {
    preg_match_all('/[3-6]/', (string)(($b['jaar'] ?? null) ?: ($b['jaar_voorstel'] ?? '')), $m);
    $jaren[$b['sleutel']] = $m[0] ? array_map('intval', $m[0]) : ((string)$b['graad'] === '3' ? [5, 6] : [3, 4]);
  }
  $tel = [];
  foreach (q('SELECT p.koepel, p.jaren, p.richtingen FROM profielen p JOIN gebruikers g ON g.id = p.gebruiker WHERE g.actief = 1 AND p.ingevuld IS NOT NULL') as $r) {
    $pj = array_map('intval', json_lijst($r['jaren']));
    $mijn = [];
    foreach (json_lijst($r['richtingen']) as $s) {
      [$g, $naam] = array_pad(explode('|', (string)$s, 2), 2, '');
      $ks = $volgt[$g] ?? [];
      foreach (isset($ks[$r['koepel']]) ? [$ks[$r['koepel']]] : $ks as $rs) foreach (array_keys($rs[$naam] ?? []) as $sl) $mijn[$sl] = true;
    }
    foreach (array_keys($mijn) as $sl) if (isset($jaren[$sl]) && array_intersect($pj, $jaren[$sl])) $tel[$sl] = ($tel[$sl] ?? 0) + 1;
  }
  antwoord(['boeken' => (object)$tel]);
}

/* Bezoekersteller, zonder koekjes en zonder IP-adressen te bewaren. Per dag wordt een hash van IP-adres,
   browser en een geheim zout bijgehouden om unieke bezoekers te tellen; die hashes worden de volgende dag gewist.
   Blijvend bewaard: alleen aantallen per dag, en per dag en handboek hoeveel lezers en weergaven. Beheerders en
   robots tellen niet mee. */
/* Een geheim zout, één keer gemaakt: zo is een hash van een IP-adres niet terug te rekenen (bezoekersteller, klaslinkrem). */
function zout() {
  $zout = rij("SELECT v FROM instellingen WHERE k = 'zout'")['v'] ?? null;
  if (!$zout) {
    q("INSERT OR IGNORE INTO instellingen(k, v) VALUES ('zout', ?)", [bin2hex(random_bytes(16))]);
    $zout = rij("SELECT v FROM instellingen WHERE k = 'zout'")['v'];
  }
  return $zout;
}
function tel_start($extra = '') {
  $ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
  $ik = ik();
  if (($ik && $ik['rol'] === 'beheerder') || $ua === '' || preg_match('/bot|crawl|spider|slurp|preview|curl|wget|python|headless/i', $ua)) antwoord(['ok' => true]);
  $zout = zout();
  $dag = date('Y-m-d');
  q('DELETE FROM bezoeken WHERE dag < ?', [$dag]);
  $id = hash('sha256', "$dag|" . ($_SERVER['REMOTE_ADDR'] ?? '?') . "|$ua|$zout|$extra");
  return [$dag, q('INSERT OR IGNORE INTO bezoeken(dag, id) VALUES (?,?)', [$dag, $id])->rowCount()];
}
function bezoek() {
  [$dag, $nieuw] = tel_start();
  q('INSERT OR IGNORE INTO bezoekdagen(dag) VALUES (?)', [$dag]);
  q('UPDATE bezoekdagen SET bezoekers = bezoekers + ?, weergaven = weergaven + 1 WHERE dag = ?', [$nieuw, $dag]);
  antwoord(['ok' => true]);
}
/* Een handboek geopend in de lezer (de versie bepaalt handboek en editie; zonder account alleen 'handboek', met een
   klaslink wat die klas open heeft). Ook via een klaslink telt alleen het handboek en de editie, nooit de klas. */
function bezoek_boek($ik) {
  $d = body();
  $h = (string)($d['versie'] ?? '');
  $v = is_string($d['klas'] ?? null) && $d['klas'] !== '' ? klas_versie(klas_van_token($d['klas']), $h) : versie($h, $ik);
  [$dag, $nieuw] = tel_start($v['sleutel'] . '|' . $v['editie']);
  q('INSERT OR IGNORE INTO boekdagen(dag, sleutel, editie) VALUES (?,?,?)', [$dag, $v['sleutel'], $v['editie']]);
  q('UPDATE boekdagen SET lezers = lezers + ?, weergaven = weergaven + 1 WHERE dag = ? AND sleutel = ? AND editie = ?', [$nieuw, $dag, $v['sleutel'], $v['editie']]);
  antwoord(['ok' => true]);
}

// --- klassen: een klaslink voor leerlingen (trap 1 van de klasomgeving) ------------------------------
/* Een leerkracht maakt een klas: een naam, de koepel (voor de voorkanten), en het rek: de handboeken in een vaste volgorde,
   met per handboek de edities die de leerlingen zien, elk eventueel met een datum waarop ze opengaat (bv. de oplossingen na
   de toets). De klas krijgt een geheime klaslink (#/klas/<token>): leerlingen openen ze zonder account en lezen of
   downloaden alleen wat open is. De leerkrachtenversie nooit: de server weigert ze bij het bewaren en bij het lezen.

   Wat we bewaren: alleen wat de leerkracht invult (tabel klassen, bij zijn account). Niets over leerlingen: geen accounts,
   geen koekjes, geen teller per klas; de gewone bezoekersteller telt ook hier alleen per dag, handboek en editie.
   Het token staat leesbaar in de databank, want de leerkracht moet de link altijd opnieuw kunnen kopiëren; een nieuwe link
   maakt de oude meteen ongeldig.

   Bewaartermijn: een klas is actief tot 1 september na het schooljaar (gemaakt of geactiveerd in juli of augustus: het
   volgende schooljaar). Daarna werkt de link niet meer, tot de leerkracht ze opnieuw activeert. Een klas die een vol
   schooljaar niet meer actief was (actief_tot meer dan een jaar geleden: op 1 september een jaar later), wordt gewist. Een geblokkeerd account: de
   klaslinks werken niet meer. */
const KLAS_EDITIES = ['handboek', 'zelfstudie', 'oplossingen', 'uitwerkingen',
                      'oefenbundel', 'oefenbundel-gesorteerd', 'oefenbundel-antwoorden'];  // nooit 'leerkracht'
const KLAS_MAX = 50;              // klassen per leerkracht
const KLAS_REK_MAX = 60;          // handboeken in een rek
const KLAS_REM = 100;             // ongeldige klaslinks per kwartier per IP-adres (een hele school zit soms achter één adres)
const KLAS_WEG = 'Deze klaslink werkt niet (meer). Vraag je leerkracht om de juiste link.';

/* 1 september na het schooljaar: vóór juli is dat 1 september van dit jaar, vanaf juli (voorbereiden van het nieuwe
   schooljaar) 1 september van volgend jaar. */
function schooljaar_einde($t = null) {
  $t ??= time();
  $j = (int)date('Y', $t) + ((int)date('n', $t) >= 7 ? 1 : 0);
  return mktime(0, 0, 0, 9, 1, $j);
}
/* Na het einde van het schooljaar nog een jaar bewaard (inactief), dan gewist. */
function klas_gewist_op($actief_tot) { return strtotime('+1 year', (int)$actief_tot); }
function klassen_opruimen() { q('DELETE FROM klassen WHERE actief_tot < ?', [strtotime('-1 year')]); }
function klas_token() { return bin2hex(random_bytes(16)); }  // 128 bits: niet te raden
function klas_is_actief($r) { return (int)$r['actief'] === 1 && (int)$r['actief_tot'] > time(); }

/* Het rek nakijken: bestaande handboeken, elk één keer, alleen de edities voor leerlingen, datums als JJJJ-MM-DD.
   Uit: [['sleutel' => ..., 'edities' => [editie => datum of null]]], de edities in de vaste volgorde. */
function klas_rek($rek) {
  if (!is_array($rek) || !is_lijst($rek)) fout('Geef het rek als lijst.');
  if (count($rek) > KLAS_REK_MAX) fout('Hoogstens ' . KLAS_REK_MAX . ' handboeken in een klas.');
  $uit = [];
  foreach ($rek as $item) {
    $sl = is_array($item) ? ($item['sleutel'] ?? null) : null;
    if (!is_string($sl) || !boek($sl)) fout('Onbekend handboek in het rek.');
    if (in_array($sl, array_column($uit, 'sleutel'), true)) continue;
    $ed = $item['edities'] ?? [];
    if (!is_array($ed)) fout('Geef de edities als lijst.');
    if (is_lijst($ed)) $ed = array_fill_keys(array_filter($ed, 'is_string'), null);  // ook ["handboek", ...] zonder datums
    foreach ($ed as $e => $vanaf) {
      if ($e === 'leerkracht') fout('De leerkrachtenversie is nooit voor leerlingen.');
      if (!in_array($e, KLAS_EDITIES, true)) fout('Onbekende editie.');
      if ($vanaf !== null && $vanaf !== '' && (!is_string($vanaf) || !preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $vanaf, $m) || !checkdate((int)$m[2], (int)$m[3], (int)$m[1])))
        fout('Geef een datum als JJJJ-MM-DD.');
    }
    $goed = [];
    foreach (KLAS_EDITIES as $e) if (array_key_exists($e, $ed)) $goed[$e] = ($ed[$e] === '' ? null : $ed[$e]);
    $uit[] = ['sleutel' => $sl, 'edities' => $goed];
  }
  return $uit;
}
function klas_rek_json($rek) {
  return json_encode(array_map(fn($x) => ['sleutel' => $x['sleutel'], 'edities' => (object)$x['edities']], $rek), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}
function is_lijst($a) { return is_array($a) && ($a === [] || array_keys($a) === range(0, count($a) - 1)); }  // array_is_list, ook vóór PHP 8.1
function klas_koepel($k) {
  $ids = array_column(boekdata()['koepels']['lijst'] ?? [['id' => 'KOV']], 'id');
  if (!is_string($k) || !in_array($k, $ids, true)) fout('Onbekende koepel.');
  return $k;
}

/* Wat de leerkracht van zijn klas ziet. */
function klas_uit($r) {
  $status = klas_is_actief($r) ? 'actief' : ((int)$r['actief'] === 1 ? 'verlopen' : 'uit');
  return ['id' => (int)$r['id'], 'naam' => $r['naam'], 'koepel' => $r['koepel'], 'token' => $r['token'],
          'link' => site_url() . '/#/klas/' . $r['token'], 'status' => $status,
          'rek' => array_map(fn($x) => ['sleutel' => $x['sleutel'], 'edities' => (object)($x['edities'] ?? [])], json_lijst($r['rek'])),
          'actief_tot' => iso($r['actief_tot']), 'gewist_op' => iso(klas_gewist_op($r['actief_tot'])),
          'aangemaakt' => iso($r['aangemaakt']), 'bijgewerkt' => iso($r['bijgewerkt'])];
}
function klas_lijst($ik) {
  return array_map('klas_uit', q('SELECT * FROM klassen WHERE gebruiker = ? ORDER BY naam COLLATE NOCASE, id', [$ik['id']])->fetchAll());
}
/* Een klas van deze leerkracht, of 404: een andere leerkracht ziet niet eens of ze bestaat. */
function eigen_klas($ik, $id) {
  return rij('SELECT * FROM klassen WHERE id = ? AND gebruiker = ?', [$id, $ik['id']]) ?? fout('Deze klas bestaat niet.', 404);
}
function klas_nieuw($ik, $naam, $koepel, $rek) {
  if ((int)rij('SELECT COUNT(*) AS n FROM klassen WHERE gebruiker = ?', [$ik['id']])['n'] >= KLAS_MAX) fout('Je hebt al ' . KLAS_MAX . ' klassen. Wis eerst een oude.');
  q('INSERT INTO klassen(gebruiker, naam, token, koepel, rek, actief, actief_tot, aangemaakt, bijgewerkt) VALUES (?,?,?,?,?,1,?,?,?)',
    [$ik['id'], $naam, klas_token(), $koepel, klas_rek_json($rek), schooljaar_einde(), time(), time()]);
  return (int)db()->lastInsertId();
}

/* Mijn klassen (met een account): GET klassen, POST klassen {naam, koepel, rek}, GET/PATCH/DELETE klassen/<id>,
   POST klassen/<id>/kopie, POST klassen/<id>/link (nieuwe link, de oude werkt niet meer), POST klassen/<id>/actief {actief}. */
function klassen($ik, $m, $delen) {
  klassen_opruimen();
  $pad = implode('/', $delen);
  if ("$m $pad" === 'GET ') antwoord(klas_lijst($ik));
  if ("$m $pad" === 'POST ') {
    $d = body();
    $id = klas_nieuw($ik, tekstveld($d, 'naam', 80), klas_koepel($d['koepel'] ?? 'KOV'), klas_rek($d['rek'] ?? []));
    antwoord(klas_uit(eigen_klas($ik, $id)));
  }
  if (!ctype_digit($delen[0] ?? '') || count($delen) > 2) fout('Onbekende vraag.', 404);
  $r = eigen_klas($ik, (int)$delen[0]);
  $actie = "$m " . ($delen[1] ?? '');
  if ($actie === 'GET ') antwoord(klas_uit($r));
  if ($actie === 'PATCH ') {
    $d = body();
    $naam = array_key_exists('naam', $d) ? tekstveld($d, 'naam', 80) : $r['naam'];
    $koepel = array_key_exists('koepel', $d) ? klas_koepel($d['koepel']) : $r['koepel'];
    $rek = array_key_exists('rek', $d) ? klas_rek_json(klas_rek($d['rek'])) : $r['rek'];
    q('UPDATE klassen SET naam = ?, koepel = ?, rek = ?, bijgewerkt = ? WHERE id = ?', [$naam, $koepel, $rek, time(), $r['id']]);
  } elseif ($actie === 'DELETE ') {
    q('DELETE FROM klassen WHERE id = ?', [$r['id']]);
    antwoord(klas_lijst($ik));
  } elseif ($actie === 'POST kopie') {  // een nieuwe klas met hetzelfde rek, een eigen link, actief voor dit schooljaar
    $naam = function_exists('mb_substr') ? mb_substr($r['naam'] . ' (kopie)', 0, 80) : substr($r['naam'] . ' (kopie)', 0, 80);
    $id = klas_nieuw($ik, $naam, $r['koepel'], klas_rek(json_lijst($r['rek'])));
    antwoord(klas_uit(eigen_klas($ik, $id)));
  } elseif ($actie === 'POST link') {
    q('UPDATE klassen SET token = ?, bijgewerkt = ? WHERE id = ?', [klas_token(), time(), $r['id']]);
  } elseif ($actie === 'POST actief') {
    if (empty(body()['actief'])) q('UPDATE klassen SET actief = 0, bijgewerkt = ? WHERE id = ?', [time(), $r['id']]);
    else q('UPDATE klassen SET actief = 1, actief_tot = ?, bijgewerkt = ? WHERE id = ?', [schooljaar_einde(), time(), $r['id']]);
  } else {
    fout('Onbekende vraag.', 404);
  }
  antwoord(klas_uit(eigen_klas($ik, $r['id'])));
}

/* De klas achter een klaslink, alleen als ze actief is en de leerkracht niet geblokkeerd. Ongeldige links remmen per
   onomkeerbare code van het IP-adres (met zout()): geen IP-adressen van leerlingen in de databank. */
function klas_van_token($token) {
  klassen_opruimen();
  $rem = 'klas:' . substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '?') . '|' . zout()), 0, 32);
  q("DELETE FROM pogingen WHERE sleutel LIKE 'klas:%' AND tot < ?", [time()]);
  rem_check($rem, KLAS_REM);
  $r = is_string($token) && preg_match('/^[0-9a-f]{32}$/', $token)
    ? rij('SELECT k.* FROM klassen k JOIN gebruikers g ON g.id = k.gebruiker WHERE k.token = ? AND g.actief = 1', [$token]) : null;
  if (!$r || !klas_is_actief($r)) { rem_mislukt($rem); fout(KLAS_WEG, 404); }
  return $r;
}
/* Per handboek in het rek: welke edities nu open zijn (er is een PDF en de datum is voorbij) en welke later opengaan. */
function klas_edities($r) {
  $vandaag = date('Y-m-d');
  $uit = [];
  foreach (json_lijst($r['rek']) as $x) {
    $ed = laatste()[$x['sleutel']] ?? [];
    $open = $straks = [];
    foreach (($x['edities'] ?? []) as $e => $vanaf) {
      if (!in_array($e, KLAS_EDITIES, true) || !isset($ed[$e])) continue;
      if ($vanaf === null || $vanaf <= $vandaag) $open[$e] = $ed[$e];
      else $straks[$e] = $vanaf;
    }
    $uit[$x['sleutel']] = ['open' => $open, 'straks' => $straks];
  }
  return $uit;
}
/* Een versie lezen via een klaslink: alleen een editie die in deze klas open is (ook een oudere versie ervan; een versie
   verandert nooit), en nooit de leerkrachtenversie. */
function klas_versie($r, $h) {
  if (!is_string($h) || !preg_match('/^[0-9a-f]{20}$/', $h)) fout('Onbekende versie.', 404);
  $v = json_bestand("versies/$h.json") ?? fout('Onbekende versie.', 404);
  if ($v['editie'] === 'leerkracht') fout('De leerkrachtenversie is niet voor leerlingen.', 403);
  if (!isset(klas_edities($r)[$v['sleutel']]['open'][$v['editie']])) fout('Deze editie is (nog) niet open voor je klas.', 403);
  return $v;
}
/* Voor leerlingen, zonder account: GET klas/<token> (het rek), klas/<token>/versie/<h> en klas/<token>/pdf/<h>.
   Geen naam of e-mailadres van de leerkracht. */
function klas_leerling($delen) {
  $r = klas_van_token($delen[1] ?? '');
  if (count($delen) === 2) {
    $k = $r['koepel'];
    $boeken = [];
    foreach (klas_edities($r) as $sl => $x) {
      $b = boek($sl);
      if (!$b) continue;
      $omslag = isset(laatste()[$sl]['handboek']) ? '/omslagen/' . laatste()[$sl]['handboek']['hash'] . '.webp' : ($b['voorkant'] ?? null);
      $boeken[] = ['sleutel' => $sl, 'titel' => $b['titel'], 'rubriek' => $b['rubriek'] ?? null, 'graad' => $b['graad'], 'omslag' => $omslag,
                   'koepelomslag' => isset($b['koepelomslag'][$k]) ? [$k => $b['koepelomslag'][$k]] : null,
                   'edities' => array_values(array_map(fn($e, $x2) => ['editie' => $e, 'label' => EDITIES[$e], 'hash' => $x2['hash'], 'paginas' => $x2['paginas']],
                                                       array_keys($x['open']), $x['open'])),
                   'straks' => array_values(array_map(fn($e, $vanaf) => ['editie' => $e, 'label' => EDITIES[$e], 'vanaf' => $vanaf],
                                                      array_keys($x['straks']), $x['straks']))];
    }
    antwoord(['naam' => $r['naam'], 'koepel' => $k, 'boeken' => $boeken]);
  }
  if (count($delen) === 4 && $delen[2] === 'versie') {
    $v = klas_versie($r, $delen[3]);
    $v['label'] = EDITIES[$v['editie']];
    $v['jongste'] = laatste()[$v['sleutel']][$v['editie']]['hash'] ?? null;
    $v['verwerkt'] = [];  // de kaders Verwerkt horen bij de feedback van leerkrachten
    antwoord($v);
  }
  if (count($delen) === 4 && $delen[2] === 'pdf') pdf_stuur($delen[3], klas_versie($r, $delen[3]));
  fout('Onbekende vraag.', 404);
}

/* Beheer → Werkplan: de grote TODO's uit TODO.md (app/werkplan.json, maak.py) en de TODO's die het team op de site
   schrijft (werkplan_eigen, sleutel "eigen:<id>"), in de volgorde die het team koos (werkplan). Per TODO ook of hij
   voor Ingmar is (werkplan_ingmar; zonder rij geldt [Ingmar] uit TODO.md) en de feedback van het team
   (werkplan_reacties). Een TODO zonder plaats komt achteraan en heet nieuw; een TODO die uit TODO.md verdween, valt
   weg. Met een sleutel (Claude) alleen lezen, zonder namen. */
function werkplan_items() {
  $items = array_map(fn($it) => $it + ['eigen' => false], (json_bestand('werkplan.json') ?? [])['items'] ?? []);
  foreach (q('SELECT * FROM werkplan_eigen ORDER BY id') as $r)
    $items[] = ['sleutel' => "eigen:{$r['id']}", 'titel' => $r['titel'], 'groep' => null, 'ingmar' => false, 'tekst' => (string)$r['tekst'],
                'eigen' => true, 'id' => (int)$r['id'], 'door' => $r['door_naam'], 'aangemaakt' => iso($r['aangemaakt'])];
  $plaats = [];
  foreach (q('SELECT sleutel, plaats FROM werkplan') as $r) $plaats[$r['sleutel']] = (int)$r['plaats'];
  $n = count($items);
  foreach ($items as $i => &$it) { $it['nieuw'] = $plaats && !isset($plaats[$it['sleutel']]); $it['_p'] = $plaats[$it['sleutel']] ?? $n + $i; }
  unset($it);
  usort($items, fn($a, $b) => $a['_p'] <=> $b['_p']);
  return array_map(function ($it) { unset($it['_p']); return $it; }, $items);
}
function werkplan($ik) {
  $items = werkplan_items();
  $ingmar = [];
  foreach (q('SELECT * FROM werkplan_ingmar') as $r) $ingmar[$r['sleutel']] = (bool)$r['ingmar'];
  $reacties = [];
  $namen = empty($ik['sleutel_id']);
  foreach (q('SELECT * FROM werkplan_reacties ORDER BY tijd, id') as $r)
    $reacties[$r['sleutel']][] = ['id' => (int)$r['id'], 'tekst' => $r['tekst'], 'tijd' => iso($r['tijd']),
                                  'naam' => $namen ? $r['wie_naam'] : 'Team', 'van_mij' => (int)$r['wie'] === (int)$ik['id']];
  foreach ($items as &$it) {
    $it['ingmar'] = $ingmar[$it['sleutel']] ?? $it['ingmar'];
    $it['reacties'] = $reacties[$it['sleutel']] ?? [];
    if (!$namen) unset($it['door']);
  }
  unset($it);
  $bewaard = json_decode((string)(rij("SELECT v FROM instellingen WHERE k = 'werkplan'")['v'] ?? ''), true);
  if ($bewaard && !$namen) unset($bewaard['naam']);
  antwoord(['items' => $items, 'bewaard' => $bewaard ?: null] + ($namen ? [] : ['ik' => $ik['naam']]));
}
function werkplan_volgorde($ik, $volgorde) {
  db()->beginTransaction();
  q('DELETE FROM werkplan');
  foreach ($volgorde as $i => $s) q('INSERT INTO werkplan(sleutel, plaats) VALUES (?,?)', [$s, $i]);
  q("INSERT INTO instellingen(k, v) VALUES ('werkplan', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
    [json_encode(['tijd' => iso(time()), 'naam' => $ik['naam']], JSON_UNESCAPED_UNICODE)]);
  db()->commit();
}
function werkplan_sleutel($d) {
  $s = $d['sleutel'] ?? null;
  if (!is_string($s) || !in_array($s, array_column(werkplan_items(), 'sleutel'), true)) fout('Onbekende TODO.', 404);
  return $s;
}
function werkplan_beheer($ik, $m, $delen) {
  $pad = implode('/', $delen);
  $d = $m === 'GET' ? [] : body();
  if ("$m $pad" === 'POST ') {
    $volgorde = $d['volgorde'] ?? null;
    if (!is_array($volgorde) || count($volgorde) > 500) fout('Geef de volgorde als lijst.');
    werkplan_volgorde($ik, array_values(array_unique(array_filter($volgorde, fn($s) => is_string($s) && $s !== '' && strlen($s) <= 300))));
  } elseif ("$m $pad" === 'POST nieuw') {  // een eigen TODO, bovenaan
    $titel = tekstveld($d, 'titel', 200);
    $tekst = tekstveld($d, 'tekst', 10000, false);
    q('INSERT INTO werkplan_eigen(titel, tekst, door, door_naam, aangemaakt, bijgewerkt) VALUES (?,?,?,?,?,?)',
      [$titel, $tekst, $ik['id'], $ik['naam'], time(), time()]);
    $s = 'eigen:' . db()->lastInsertId();
    q('INSERT INTO werkplan_ingmar(sleutel, ingmar) VALUES (?,?)', [$s, empty($d['ingmar']) ? 0 : 1]);
    werkplan_volgorde($ik, array_merge([$s], array_column(array_filter(werkplan_items(), fn($it) => $it['sleutel'] !== $s), 'sleutel')));
  } elseif ($m === 'PATCH' && ($delen[0] ?? '') === 'eigen' && ctype_digit($delen[1] ?? '')) {
    q('UPDATE werkplan_eigen SET titel = ?, tekst = ?, bijgewerkt = ? WHERE id = ?',
      [tekstveld($d, 'titel', 200), tekstveld($d, 'tekst', 10000, false), time(), (int)$delen[1]]);
  } elseif ($m === 'DELETE' && ($delen[0] ?? '') === 'eigen' && ctype_digit($delen[1] ?? '')) {
    $s = 'eigen:' . (int)$delen[1];
    q('DELETE FROM werkplan_eigen WHERE id = ?', [(int)$delen[1]]);
    foreach (['werkplan', 'werkplan_ingmar', 'werkplan_reacties'] as $tabel) q("DELETE FROM $tabel WHERE sleutel = ?", [$s]);
    q("DELETE FROM taken WHERE id IN (SELECT 'eigen-' || id FROM taken_eigen WHERE plan = ?)", [$s]);
    q('DELETE FROM taken_eigen WHERE plan = ?', [$s]);
  } elseif ("$m $pad" === 'POST ingmar') {
    q('INSERT INTO werkplan_ingmar(sleutel, ingmar) VALUES (?,?) ON CONFLICT(sleutel) DO UPDATE SET ingmar = excluded.ingmar',
      [werkplan_sleutel($d), empty($d['ingmar']) ? 0 : 1]);
  } elseif ("$m $pad" === 'POST reactie') {
    q('INSERT INTO werkplan_reacties(sleutel, tekst, wie, wie_naam, tijd) VALUES (?,?,?,?,?)',
      [werkplan_sleutel($d), tekstveld($d, 'tekst', 5000), $ik['id'], $ik['naam'], time()]);
  } elseif ($m === 'DELETE' && ($delen[0] ?? '') === 'reactie' && ctype_digit($delen[1] ?? '')) {
    q('DELETE FROM werkplan_reacties WHERE id = ?', [(int)$delen[1]]);
  } elseif ("$m $pad" !== 'GET ') {
    fout('Onbekende vraag.', 404);
  }
  werkplan($ik);
}

/* De taakjes van het Werkplan (taken.yaml → app/taken.json, en taken_eigen: op de site geschreven, id "eigen-<nr>"). Een
   medewerker kiest er een met zijn sleutel (feedback.py neem, of #/meewerken) en krijgt het slot: niemand anders kan het dan
   nemen. Na TAAKDUUR vervalt het slot vanzelf; opnieuw nemen verlengt het. Met een PR ingediend blijft het dicht tot het team
   beslist: klaar of weer open. Geen rij in de tabel taken = open. */
const TAAKDUUR = 3 * 86400;
const PR_BEGIN = 'https://github.com/Klaasvdb/axiomath/pull/';
function taken() {
  q("DELETE FROM taken WHERE status = 'bezig' AND tot < ?", [time()]);
  $lijst = (json_bestand('taken.json') ?? [])['taken'] ?? [];
  foreach (q('SELECT * FROM taken_eigen ORDER BY id') as $r)
    $lijst[] = ['id' => "eigen-{$r['id']}", 'plan' => $r['plan'], 'titel' => $r['titel'], 'tekst' => (string)$r['tekst'], 'graad' => null, 'cursus' => null];
  return $lijst;
}
function taken_antwoord($ik) {
  $lijst = taken();
  $stand = [];
  foreach (q('SELECT * FROM taken') as $r) $stand[$r['id']] = $r;
  $plannen = array_map(fn($it) => ['sleutel' => $it['sleutel'], 'titel' => $it['titel']], werkplan_items());
  $mij = $ik['sleutel_id'] ?? 0;
  antwoord(['ik' => $ik['naam'], 'plannen' => $plannen, 'taken' => array_map(function ($t) use ($stand, $mij) {
    $s = $stand[$t['id']] ?? null;
    return $t + ['status' => $s['status'] ?? 'open', 'naam' => $s['naam'] ?? null, 'tot' => iso($s['tot'] ?? null), 'pr' => $s['pr'] ?? null,
                 'van_mij' => $s && $mij && (int)$s['sleutel_id'] === $mij];
  }, $lijst)]);
}
function taak_van($d) {
  foreach (taken() as $t) if ($t['id'] === ($d['id'] ?? null)) return $t;
  fout('Onbekend taakje.', 404);
}
function taak_neem($ik) {
  $t = taak_van(body());
  // Eén opdracht aan SQLite, zodat twee medewerkers op hetzelfde moment nooit allebei het slot krijgen.
  q("INSERT INTO taken(id, status, sleutel_id, naam, tot, bijgewerkt) VALUES (?, 'bezig', ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET tot = excluded.tot, bijgewerkt = excluded.bijgewerkt
     WHERE taken.status = 'bezig' AND taken.sleutel_id = excluded.sleutel_id", [$t['id'], $ik['sleutel_id'], $ik['naam'], time() + TAAKDUUR, time()]);
  $s = rij('SELECT * FROM taken WHERE id = ?', [$t['id']]);
  if ($s['status'] === 'klaar') fout('Dit taakje is al klaar. Kies een ander.', 409);
  if ($s['status'] === 'ingediend') fout("Dit taakje is al ingediend door {$s['naam']} ({$s['pr']}). Kies een ander.", 409);
  if ((int)$s['sleutel_id'] !== $ik['sleutel_id'])
    fout("{$s['naam']} werkt al aan dit taakje, tot " . date('d-m-Y H:i', (int)$s['tot']) . '. Kies een ander.', 409);
  taken_antwoord($ik);
}
function taak_laat($ik) {
  $t = taak_van(body());
  if (!q("DELETE FROM taken WHERE id = ? AND sleutel_id = ? AND status = 'bezig'", [$t['id'], $ik['sleutel_id']])->rowCount())
    fout('Dit taakje staat niet op jouw naam.', 409);
  taken_antwoord($ik);
}
/* Een PR indienen, voor een taakje of (zonder id) voor iets anders. Het team krijgt een melding op de site en een mail. */
function taak_indienen($ik) {
  $d = body();
  $pr = rtrim(tekstveld($d, 'pr', 200), '/');
  if (ctype_digit($pr)) $pr = PR_BEGIN . $pr;
  if (!preg_match('~^' . preg_quote(PR_BEGIN, '~') . '(\d{1,7})$~i', $pr, $x)) fout('Geef het nummer of de link van een pull request op ' . PR_BEGIN . '…');
  $pr = PR_BEGIN . $x[1];
  $tekst = tekstveld($d, 'tekst', 2000, false);
  $t = isset($d['id']) ? taak_van($d) : null;
  if ($t && !q("UPDATE taken SET status = 'ingediend', tot = NULL, pr = ?, bijgewerkt = ? WHERE id = ? AND sleutel_id = ? AND status IN ('bezig', 'ingediend')",
               [$pr, time(), $t['id'], $ik['sleutel_id']])->rowCount())
    fout('Dit taakje staat niet op jouw naam. Neem het eerst.', 409);
  if (!rij('SELECT 1 FROM meldingen WHERE pr = ? AND taak IS ?', [$pr, $t['id'] ?? null])) {  // twee keer indienen: één melding
    q('INSERT INTO meldingen(tijd, naam, pr, taak, titel, tekst) VALUES (?,?,?,?,?,?)', [time(), $ik['naam'], $pr, $t['id'] ?? null, $t['titel'] ?? null, $tekst]);
    $wat = $t['titel'] ?? 'zonder taakje';
    $mail = "{$ik['naam']} diende een pull request in.\n\nTaakje: $wat\nPull request: $pr\n" . ($tekst !== '' ? "\n$tekst\n" : '')
          . "\nAlle meldingen: " . site_url() . "/#/beheer/meldingen\n";
    foreach (q("SELECT id, email FROM gebruikers WHERE rol = 'beheerder' AND actief = 1")->fetchAll() as $g)
      if (!stuur_mail($g['email'], "Pull request #{$x[1]} van {$ik['naam']}", $mail)) error_log("axiomath: melding niet gemaild aan gebruiker {$g['id']}");
  }
  taken_antwoord($ik);
}
function taken_beheer($ik, $m, $delen) {
  $pad = implode('/', $delen);
  $d = $m === 'GET' ? [] : body();
  if ("$m $pad" === 'POST stand') {
    $t = taak_van($d);
    if (($d['status'] ?? '') === 'open') q('DELETE FROM taken WHERE id = ?', [$t['id']]);
    elseif (($d['status'] ?? '') === 'klaar')
      q("INSERT INTO taken(id, status, naam, bijgewerkt) VALUES (?, 'klaar', ?, ?) ON CONFLICT(id) DO UPDATE SET status = 'klaar', tot = NULL, bijgewerkt = excluded.bijgewerkt",
        [$t['id'], $ik['naam'], time()]);
    else fout('Kies open of klaar.');
  } elseif ("$m $pad" === 'POST nieuw') {
    q('INSERT INTO taken_eigen(plan, titel, tekst, aangemaakt) VALUES (?,?,?,?)',
      [werkplan_sleutel($d), tekstveld($d, 'titel', 200), tekstveld($d, 'tekst', 10000, false), time()]);
  } elseif ($m === 'DELETE' && ($delen[0] ?? '') === 'eigen' && ctype_digit($delen[1] ?? '')) {
    q('DELETE FROM taken_eigen WHERE id = ?', [(int)$delen[1]]);
    q('DELETE FROM taken WHERE id = ?', ['eigen-' . (int)$delen[1]]);
  } elseif ("$m $pad" !== 'GET ') {
    fout('Onbekende vraag.', 404);
  }
  taken_antwoord($ik);
}
function meldingen_nieuw($ik) {
  return (int)rij('SELECT COUNT(*) AS n FROM meldingen WHERE id > ?', [(int)($ik['melding_gezien'] ?? 0)])['n'];
}
/* Beheer → Meldingen: wie de lijst opent, heeft ze gezien (per beheerder). */
function meldingen($ik) {
  $gezien = (int)($ik['melding_gezien'] ?? 0);
  $stand = [];
  foreach (q('SELECT id, status FROM taken') as $r) $stand[$r['id']] = $r['status'];
  $rijen = array_map(fn($r) => ['id' => (int)$r['id'], 'tijd' => iso($r['tijd']), 'naam' => $r['naam'], 'pr' => $r['pr'], 'taak' => $r['taak'],
                                'titel' => $r['titel'], 'tekst' => $r['tekst'], 'nieuw' => (int)$r['id'] > $gezien,
                                'status' => $r['taak'] ? ($stand[$r['taak']] ?? 'open') : null],
                     q('SELECT * FROM meldingen ORDER BY id DESC LIMIT 200')->fetchAll());
  if ($rijen) q('UPDATE gebruikers SET melding_gezien = ? WHERE id = ?', [$rijen[0]['id'], $ik['id']]);
  antwoord($rijen);
}

/* Beheer → Nieuw studiemateriaal: het voorbeeldmateriaal uit Studiemateriaal/ (app/studiemateriaal/, studiemateriaal.py),
   alleen voor beheerders. Per stuk één oordeel per beheerder, en opmerkingen bij het stuk of bij een pagina. Een toets mag
   nooit uitlekken: de bestanden staan buiten public_html en gaan alleen langs hier, zonder cache. */
const OORDELEN = ['goed' => 'Goed', 'aanpassen' => 'Aanpassen', 'niet' => 'Niet doen'];
function studiemateriaal($ik, $m, $delen) {
  $lijst = json_bestand('studiemateriaal/lijst.json') ?? ['stukken' => []];
  $stukken = array_column($lijst['stukken'], null, 'id');
  $pad = implode('/', $delen);
  if ($m === 'GET' && ($delen[0] ?? '') === 'pdf' && count($delen) === 2) {
    foreach ($stukken as $s) foreach ($s['delen'] as $x)
      if ($x['id'] === $delen[1]) studiemateriaal_stuur("{$x['id']}.pdf", 'application/pdf', "Axiomath {$s['titel']} - {$x['label']}.pdf");
    fout('Onbekend bestand.', 404);
  }
  if ($m === 'GET' && ($delen[0] ?? '') === 'online' && count($delen) === 2) {
    if (empty($stukken[$delen[1]]['online'])) fout('Onbekend bestand.', 404);
    studiemateriaal_stuur("{$stukken[$delen[1]]['id']}.html", 'text/html; charset=utf-8');
  }
  $d = $m === 'POST' ? body() : [];
  $stuk = $stukken[is_string($d['stuk'] ?? null) ? $d['stuk'] : ''] ?? null;
  if ($m === 'POST' && !$stuk) fout('Onbekend stuk.', 404);
  if ("$m $pad" === 'POST oordeel') {
    $o = $d['oordeel'] ?? null;
    if ($o === null) q('DELETE FROM studiemateriaal WHERE stuk = ? AND gebruiker = ?', [$stuk['id'], $ik['id']]);
    elseif (!is_string($o) || !isset(OORDELEN[$o])) fout('Kies goed, aanpassen of niet doen.');
    else q('INSERT OR REPLACE INTO studiemateriaal(stuk, gebruiker, naam, oordeel, tijd) VALUES (?,?,?,?,?)', [$stuk['id'], $ik['id'], $ik['naam'], $o, time()]);
  } elseif ("$m $pad" === 'POST opmerking') {
    $deel = array_column($stuk['delen'], null, 'id')[is_string($d['deel'] ?? null) ? $d['deel'] : ''] ?? null;
    $pagina = $deel ? (int)($d['pagina'] ?? 0) : null;
    if ((isset($d['deel']) && !$deel) || ($deel && ($pagina < 1 || $pagina > $deel['paginas']))) fout('Onbekende pagina.');
    q('INSERT INTO studiemateriaal_opmerkingen(stuk, deel, pagina, tekst, gebruiker, naam, tijd) VALUES (?,?,?,?,?,?,?)',
      [$stuk['id'], $deel['id'] ?? null, $pagina, tekstveld($d, 'tekst', 5000), $ik['id'], $ik['naam'], time()]);
  } elseif ($m === 'DELETE' && ($delen[0] ?? '') === 'opmerking' && ctype_digit($delen[1] ?? '')) {
    if (!q('DELETE FROM studiemateriaal_opmerkingen WHERE id = ? AND gebruiker = ?', [(int)$delen[1], $ik['id']])->rowCount())
      fout('Je kan alleen je eigen opmerking verwijderen.', 403);
  } elseif ("$m $pad" !== 'GET ') {
    fout('Onbekende vraag.', 404);
  }
  foreach ($lijst['stukken'] as &$s) {
    $s['oordelen'] = array_map(fn($r) => ['naam' => $r['naam'], 'oordeel' => $r['oordeel'], 'van_mij' => (int)$r['gebruiker'] === (int)$ik['id']],
                               q('SELECT * FROM studiemateriaal WHERE stuk = ? ORDER BY tijd', [$s['id']])->fetchAll());
    $s['opmerkingen'] = array_map(fn($r) => ['id' => (int)$r['id'], 'deel' => $r['deel'], 'pagina' => $r['pagina'] === null ? null : (int)$r['pagina'],
                                             'tekst' => $r['tekst'], 'naam' => $r['naam'], 'tijd' => iso($r['tijd']), 'van_mij' => (int)$r['gebruiker'] === (int)$ik['id']],
                                  q('SELECT * FROM studiemateriaal_opmerkingen WHERE stuk = ? ORDER BY id', [$s['id']])->fetchAll());
  }
  unset($s);
  antwoord($lijst + ['namen' => OORDELEN]);
}
function studiemateriaal_stuur($bestand, $type, $naam = null) {
  $pad = __DIR__ . "/studiemateriaal/$bestand";
  if (!is_file($pad)) fout('Dit bestand staat niet op de server.', 404);
  header("Content-Type: $type");
  header('Content-Length: ' . filesize($pad));
  header('Cache-Control: private, no-store');
  header('X-Content-Type-Options: nosniff');
  header('X-Robots-Tag: noindex');
  if ($naam) header("Content-Disposition: inline; filename*=UTF-8''" . rawurlencode($naam));
  readfile($pad);
  exit;
}

function beheer($ik, $m, $delen) {
  $pad = implode('/', $delen);
  if (($delen[0] ?? '') === 'studiemateriaal') studiemateriaal($ik, $m, array_slice($delen, 1));
  if ("$m $pad" === 'GET bezoekers') {
    $n = min(max((int)($_GET['dagen'] ?? 30), 7), 365);
    $per = [];
    foreach (q('SELECT * FROM bezoekdagen WHERE dag >= ?', [date('Y-m-d', strtotime('-' . ($n - 1) . ' days'))]) as $r) $per[$r['dag']] = [(int)$r['bezoekers'], (int)$r['weergaven']];
    $dagen = [];
    for ($i = $n - 1; $i >= 0; $i--) {
      $d = date('Y-m-d', strtotime("-$i days"));
      $dagen[] = ['dag' => $d, 'bezoekers' => $per[$d][0] ?? 0, 'weergaven' => $per[$d][1] ?? 0];
    }
    $van = date('Y-m-d', strtotime('-' . ($n - 1) . ' days'));
    $bk = [];
    foreach (q('SELECT sleutel, editie, SUM(lezers) AS l, SUM(weergaven) AS w FROM boekdagen WHERE dag >= ? GROUP BY sleutel, editie', [$van]) as $r)
      $bk[] = ['sleutel' => $r['sleutel'], 'editie' => $r['editie'], 'lezers' => (int)$r['l'], 'weergaven' => (int)$r['w']];
    $tot = rij('SELECT COALESCE(SUM(bezoekers),0) AS b, COALESCE(SUM(weergaven),0) AS w, MIN(dag) AS sinds FROM bezoekdagen');
    antwoord(['dagen' => $dagen, 'boeken' => $bk, 'totaal' => ['bezoekers' => (int)$tot['b'], 'weergaven' => (int)$tot['w'], 'sinds' => $tot['sinds']]]);
  }
  if ("$m $pad" === 'GET dekking') dekking();
  if ("$m $pad" === 'GET claims') antwoord(claims());  // wie verwerkt nu welk handboek (met een sleutel)
  if (($delen[0] ?? '') === 'werkplan') werkplan_beheer($ik, $m, array_slice($delen, 1));
  if (($delen[0] ?? '') === 'taken') taken_beheer($ik, $m, array_slice($delen, 1));
  if ("$m $pad" === 'GET meldingen') meldingen($ik);
  if ("$m $pad" === 'GET feedback') {
    [$waar, $p] = filter_sql($_GET);
    antwoord(feedback_rijen($ik, $waar, $p));
  }
  if ("$m $pad" === 'GET logboek') {
    $rijen = logboek_rijen($_GET, empty($ik['sleutel_id']));
    if (($_GET['formaat'] ?? '') === 'md') antwoord(logboek_markdown($rijen), 200, 'text/markdown; charset=utf-8', ['Content-Disposition' => 'attachment; filename="logboek-' . date('Y-m-d') . '.md"']);
    antwoord($rijen);
  }
  if ("$m $pad" === 'GET overzicht') {
    antwoord(['telling' => array_map(fn($r) => $r + ['n' => (int)$r['n']],
      q('SELECT sleutel, soort, status, ernst, COUNT(*) AS n FROM feedback GROUP BY sleutel, soort, status, ernst')->fetchAll())]);
  }
  if ("$m $pad" === 'GET export') {
    [$waar, $p] = filter_sql($_GET);
    $csv = ($_GET['formaat'] ?? '') === 'csv';
    $rijen = feedback_rijen($ik, $waar, $p, $csv);
    $datum = date('Y-m-d');
    if ($csv) antwoord(als_csv($rijen), 200, 'text/csv; charset=utf-8', ['Content-Disposition' => "attachment; filename=\"feedback-$datum.csv\""]);
    antwoord(als_markdown($rijen), 200, 'text/markdown; charset=utf-8', ['Content-Disposition' => "attachment; filename=\"feedback-$datum.md\""]);
  }
  if ("$m $pad" === 'GET gebruikers') {
    $g = [];
    foreach (q('SELECT g.*, (SELECT COUNT(*) FROM feedback f WHERE f.gebruiker = g.id) AS n FROM gebruikers g ORDER BY g.naam COLLATE NOCASE') as $r) {
      $g[] = ['id' => (int)$r['id'], 'naam' => $r['naam'], 'email' => $r['email'], 'rol' => $r['rol'], 'actief' => (bool)$r['actief'],
              'aangemaakt' => iso($r['aangemaakt']), 'gezien' => iso($r['gezien']), 'feedback' => (int)$r['n']];
    }
    $c = [];
    foreach (q("SELECT * FROM codes WHERE gebruikt IS NULL AND vervalt > ? AND NOT (soort = 'herstel' AND notitie IS 'mail')
                ORDER BY aangemaakt DESC", [time()]) as $r) {  // een herstellink per mail hoort niet bij de open codes
      $c[] = ['code' => $r['code'], 'soort' => $r['soort'], 'rol' => $r['rol'], 'notitie' => $r['notitie'],
              'aangemaakt' => iso($r['aangemaakt']), 'vervalt' => iso($r['vervalt'])];
    }
    $s = [];
    foreach (q('SELECT s.*, g.naam AS gnaam FROM sleutels s LEFT JOIN gebruikers g ON g.id = s.gebruiker ORDER BY s.aangemaakt DESC') as $r) {
      $s[] = ['id' => (int)$r['id'], 'naam' => $r['naam'] ?: ($r['gnaam'] ?? '?'),
              'aangemaakt' => iso($r['aangemaakt']), 'gebruikt' => iso($r['gebruikt'])];
    }
    antwoord(['gebruikers' => $g, 'codes' => $c, 'sleutels' => $s]);
  }
  // Sleutels voor Claude (zie met_sleutel). De sleutel zelf zie je één keer; daarna staat alleen zijn hash hier.
  if ("$m $pad" === 'POST sleutel') {
    $naam = tekstveld(body(), 'naam', 100);
    $sl = 'axm-' . bin2hex(random_bytes(24));
    q('INSERT INTO sleutels(hash, naam, gebruiker, aangemaakt) VALUES (?,?,0,?)', [hash('sha256', $sl), $naam, time()]);
    antwoord(['sleutel' => $sl]);
  }
  if ($m === 'DELETE' && ($delen[0] ?? '') === 'sleutel' && ctype_digit($delen[1] ?? '')) {
    q('DELETE FROM sleutels WHERE id = ?', [(int)$delen[1]]);
    q("DELETE FROM taken WHERE sleutel_id = ? AND status = 'bezig'", [(int)$delen[1]]);  // zijn taakjes komen weer vrij
    q('UPDATE taken SET sleutel_id = 0 WHERE sleutel_id = ?', [(int)$delen[1]]);  // SQLite kan een id hergebruiken
    antwoord(['ok' => true]);
  }
  if ("$m $pad" === 'POST uitnodiging') {
    $d = body();
    $rol = ($d['rol'] ?? '') === 'beheerder' ? 'beheerder' : 'leerkracht';
    $aantal = min(max((int)($d['aantal'] ?? 1), 1), 50);
    $notitie = tekstveld($d, 'notitie', 200, false) ?: null;
    $codes = [];
    for ($i = 0; $i < $aantal; $i++) $codes[] = maak_code('uitnodiging', $rol, null, $notitie);
    antwoord(['codes' => $codes]);
  }
  if ($m === 'DELETE' && ($delen[0] ?? '') === 'code' && isset($delen[1])) {
    q('DELETE FROM codes WHERE code = ? AND gebruikt IS NULL', [$delen[1]]);
    antwoord(['ok' => true]);
  }
  if ($m === 'POST' && ($delen[0] ?? '') === 'herstel' && ctype_digit($delen[1] ?? '')) {
    antwoord(['code' => maak_code('herstel', null, (int)$delen[1])]);
  }
  if ($m === 'PATCH' && ($delen[0] ?? '') === 'gebruiker' && ctype_digit($delen[1] ?? '')) {
    $gid = (int)$delen[1];
    if ($gid === (int)$ik['id']) fout('Je eigen account pas je hier niet aan.');
    $d = body();
    if (array_key_exists('actief', $d)) {
      q('UPDATE gebruikers SET actief = ? WHERE id = ?', [$d['actief'] ? 1 : 0, $gid]);
      if (!$d['actief']) q('DELETE FROM sessies WHERE gebruiker = ?', [$gid]);
    }
    if (in_array($d['rol'] ?? '', ['leerkracht', 'beheerder'], true)) q('UPDATE gebruikers SET rol = ? WHERE id = ?', [$d['rol'], $gid]);
    antwoord(['ok' => true]);
  }
  fout('Onbekende vraag.', 404);
}
