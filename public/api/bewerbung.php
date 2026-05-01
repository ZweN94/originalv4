<?php
/**
 * Bewerbungsformular -> Resend
 *
 * Erwartet multipart/form-data POST mit:
 *   full_name, email, phone, message, job_title, job_id (optional),
 *   website (Honeypot, muss leer sein), cv (PDF, max. 10 MB)
 *
 * Konfiguration (Hostinger):
 *   - Setze die Environment-Variable RESEND_API_KEY (hPanel -> Erweitert ->
 *     PHP-Konfiguration -> Environment Variables) ODER lege eine Datei .env
 *     EINE EBENE OBERHALB von public_html/ an mit:
 *       RESEND_API_KEY=re_xxx
 *   - Optional: APPLICATION_TO, APPLICATION_FROM, APPLICATION_FROM_NAME
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// ---------- Konfiguration ----------
const MAX_CV_BYTES   = 10 * 1024 * 1024; // 10 MB
const RATE_LIMIT_MAX = 3;                // pro IP
const RATE_LIMIT_WIN = 3600;             // pro Stunde

$EMPFAENGER  = getenv('APPLICATION_TO')        ?: 'bewerbung@jahn-projektpartner.de';
$ABSENDER    = getenv('APPLICATION_FROM')      ?: 'bewerbungen@jahn-projektpartner.de';
$ABSENDER_NM = getenv('APPLICATION_FROM_NAME') ?: 'Jahn Projektpartner – Bewerbungen';

// ---------- Helfer ----------
function json_error(int $status, string $msg): void {
  http_response_code($status);
  echo json_encode(['error' => $msg], JSON_UNESCAPED_UNICODE);
  exit;
}

function load_env_file(string $path): void {
  if (!is_readable($path)) return;
  $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
  foreach ($lines as $line) {
    $line = trim($line);
    if ($line === '' || $line[0] === '#') continue;
    if (!str_contains($line, '=')) continue;
    [$k, $v] = explode('=', $line, 2);
    $k = trim($k);
    $v = trim($v);
    // umschließende Quotes entfernen
    if (strlen($v) >= 2) {
      $first = $v[0]; $last = $v[strlen($v) - 1];
      if (($first === '"' && $last === '"') || ($first === "'" && $last === "'")) {
        $v = substr($v, 1, -1);
      }
    }
    if ($k !== '' && getenv($k) === false) {
      putenv("$k=$v");
    }
  }
}

// .env oberhalb des Webroots laden, falls vorhanden (Hostinger-Standard)
load_env_file(__DIR__ . '/../../.env');
load_env_file(__DIR__ . '/../.env');

$RESEND_KEY = getenv('RESEND_API_KEY') ?: '';

// ---------- Methoden-Check ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  http_response_code(405);
  header('Allow: POST');
  echo json_encode(['error' => 'Method not allowed']);
  exit;
}

if ($RESEND_KEY === '') {
  json_error(500, 'Mailversand ist nicht konfiguriert.');
}

// ---------- Rate-Limit (pro IP, dateibasiert) ----------
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rateFile = sys_get_temp_dir() . '/bewerbung_rl_' . md5($ip);
$now = time();
$entries = [];
if (is_readable($rateFile)) {
  $raw = @file_get_contents($rateFile);
  if ($raw !== false) {
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) $entries = $decoded;
  }
}
$entries = array_values(array_filter($entries, fn($t) => is_int($t) && ($now - $t) < RATE_LIMIT_WIN));
if (count($entries) >= RATE_LIMIT_MAX) {
  json_error(429, 'Zu viele Bewerbungen in kurzer Zeit. Bitte später erneut versuchen.');
}

// ---------- Honeypot ----------
$honey = (string)($_POST['website'] ?? '');
if ($honey !== '') {
  // Bot still abweisen, mit 200 antworten
  echo json_encode(['ok' => true]);
  exit;
}

// ---------- Eingaben einlesen & validieren ----------
$full_name = trim((string)($_POST['full_name'] ?? ''));
$email     = trim((string)($_POST['email'] ?? ''));
$phone     = trim((string)($_POST['phone'] ?? ''));
$message   = trim((string)($_POST['message'] ?? ''));
$job_title = trim((string)($_POST['job_title'] ?? ''));
$job_id    = trim((string)($_POST['job_id'] ?? ''));

if ($full_name === '' || mb_strlen($full_name) > 120) {
  json_error(400, 'Bitte einen gültigen Namen angeben.');
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 255) {
  json_error(400, 'Bitte eine gültige E-Mail-Adresse angeben.');
}
if (mb_strlen($phone) > 40) {
  json_error(400, 'Telefonnummer zu lang.');
}
if (mb_strlen($message) > 2000) {
  json_error(400, 'Nachricht ist zu lang (max. 2000 Zeichen).');
}
if ($job_title === '' || mb_strlen($job_title) > 200) {
  json_error(400, 'Stellentitel fehlt.');
}

// ---------- Datei validieren ----------
if (!isset($_FILES['cv']) || !is_array($_FILES['cv'])) {
  json_error(400, 'Lebenslauf fehlt.');
}
$cv = $_FILES['cv'];
if (($cv['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
  json_error(400, 'Lebenslauf konnte nicht hochgeladen werden.');
}
if (!is_uploaded_file($cv['tmp_name'])) {
  json_error(400, 'Ungültiger Upload.');
}
if (($cv['size'] ?? 0) > MAX_CV_BYTES) {
  json_error(400, 'Datei zu groß (max. 10 MB).');
}
$origName = (string)($cv['name'] ?? 'lebenslauf.pdf');
if (!preg_match('/\.pdf$/i', $origName)) {
  json_error(400, 'Nur PDF-Dateien sind erlaubt.');
}
$finfo = function_exists('finfo_open') ? finfo_open(FILEINFO_MIME_TYPE) : false;
$mime  = $finfo ? finfo_file($finfo, $cv['tmp_name']) : ($cv['type'] ?? '');
if ($finfo) finfo_close($finfo);
if ($mime !== 'application/pdf') {
  json_error(400, 'Datei ist kein gültiges PDF.');
}

// ---------- E-Mail bauen ----------
$safeName = preg_replace('/[^a-zA-Z0-9._-]/', '_', $origName) ?: 'lebenslauf.pdf';
$pdfData  = file_get_contents($cv['tmp_name']);
if ($pdfData === false) {
  json_error(500, 'PDF konnte nicht gelesen werden.');
}

$esc = fn(string $s) => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$messageHtml = nl2br($esc($message ?: '(keine Nachricht)'));

$html = <<<HTML
<!doctype html>
<html lang="de">
<body style="font-family: Arial, sans-serif; color: #1a1a1a; background:#ffffff; padding:20px;">
  <h2 style="margin:0 0 16px;">Neue Bewerbung: {$esc($job_title)}</h2>
  <table cellpadding="6" cellspacing="0" style="border-collapse:collapse; font-size:14px;">
    <tr><td><strong>Name</strong></td><td>{$esc($full_name)}</td></tr>
    <tr><td><strong>E-Mail</strong></td><td>{$esc($email)}</td></tr>
    <tr><td><strong>Telefon</strong></td><td>{$esc($phone ?: '–')}</td></tr>
    <tr><td><strong>Position</strong></td><td>{$esc($job_title)}</td></tr>
HTML;

if ($job_id !== '') {
  $html .= "<tr><td><strong>Job-ID</strong></td><td>{$esc($job_id)}</td></tr>";
}

$html .= <<<HTML
  </table>
  <h3 style="margin:24px 0 8px;">Nachricht</h3>
  <div style="font-size:14px; line-height:1.5;">{$messageHtml}</div>
  <p style="margin-top:24px; font-size:12px; color:#777;">
    Lebenslauf im Anhang. Antwort an den Bewerber per "Antworten" (Reply-To gesetzt).
  </p>
</body>
</html>
HTML;

$payload = [
  'from'       => "{$ABSENDER_NM} <{$ABSENDER}>",
  'to'         => [$EMPFAENGER],
  'reply_to'   => $email,
  'subject'    => 'Neue Bewerbung: ' . $job_title . ' – ' . $full_name,
  'html'       => $html,
  'attachments'=> [[
    'filename' => $safeName,
    'content'  => base64_encode($pdfData),
  ]],
];

// ---------- Resend API ----------
$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_POST           => true,
  CURLOPT_TIMEOUT        => 30,
  CURLOPT_HTTPHEADER     => [
    'Authorization: Bearer ' . $RESEND_KEY,
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS     => json_encode($payload, JSON_UNESCAPED_UNICODE),
]);
$resp   = curl_exec($ch);
$status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
$err    = curl_error($ch);
curl_close($ch);

if ($resp === false || $status >= 400) {
  error_log('Resend error ' . $status . ': ' . ($err ?: $resp));
  json_error(502, 'E-Mail konnte nicht gesendet werden.');
}

// Erfolg: Rate-Limit-Eintrag schreiben
$entries[] = $now;
@file_put_contents($rateFile, json_encode($entries), LOCK_EX);

echo json_encode(['ok' => true]);
