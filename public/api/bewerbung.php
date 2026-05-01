<?php
/**
 * Bewerbungsformular-Endpoint.
 *
 * Empfängt multipart/form-data von src/components/ApplicationDialog.tsx,
 * validiert, hängt das PDF an und versendet die Mail per SMTP über das
 * Hostinger-Postfach bewerbung@jahn-projektpartner.de.
 *
 * Antwortet immer mit JSON.
 */

declare(strict_types=1);

// ---------- Helpers ----------------------------------------------------------

function json_response(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_text(string $value, int $maxLen): string
{
    $value = trim($value);
    // Steuerzeichen raus (außer \n \r \t)
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    if (mb_strlen($value) > $maxLen) {
        $value = mb_substr($value, 0, $maxLen);
    }
    return $value;
}

function header_safe(string $value): string
{
    // Header-Injection verhindern (CRLF raus)
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', $value));
}

// ---------- Config laden -----------------------------------------------------

$configFile = __DIR__ . '/config.php';
if (!file_exists($configFile)) {
    json_response(500, [
        'error' => 'Server-Konfiguration fehlt. Bitte config.php anlegen.',
    ]);
}
$config = require $configFile;

// ---------- CORS -------------------------------------------------------------

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = $config['allowed_origins'] ?? [];
if ($origin !== '' && in_array($origin, $allowed, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Access-Control-Max-Age: 86400');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(405, ['error' => 'Methode nicht erlaubt.']);
}

// ---------- Honeypot ---------------------------------------------------------

if (!empty($_POST['website'] ?? '')) {
    // Bot erkannt – freundlich ablehnen, aber so tun als wär alles ok
    json_response(200, ['ok' => true]);
}

// ---------- Eingaben validieren ---------------------------------------------

$fullName = clean_text((string)($_POST['full_name'] ?? ''), 120);
$email    = clean_text((string)($_POST['email'] ?? ''), 255);
$phone    = clean_text((string)($_POST['phone'] ?? ''), 40);
$message  = clean_text((string)($_POST['message'] ?? ''), 2000);
$jobTitle = clean_text((string)($_POST['job_title'] ?? ''), 200);
$jobId    = clean_text((string)($_POST['job_id'] ?? ''), 100);

if (mb_strlen($fullName) < 2) {
    json_response(400, ['error' => 'Bitte gib deinen Namen an.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(400, ['error' => 'Ungültige E-Mail-Adresse.']);
}

// ---------- Datei prüfen -----------------------------------------------------

if (!isset($_FILES['cv']) || !is_array($_FILES['cv']) || $_FILES['cv']['error'] !== UPLOAD_ERR_OK) {
    json_response(400, ['error' => 'Lebenslauf fehlt oder konnte nicht hochgeladen werden.']);
}

$cv = $_FILES['cv'];
$maxBytes = 10 * 1024 * 1024;
if (($cv['size'] ?? 0) > $maxBytes) {
    json_response(400, ['error' => 'Datei zu groß (max. 10 MB).']);
}

// MIME-Typ serverseitig prüfen
$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mime  = $finfo ? finfo_file($finfo, $cv['tmp_name']) : null;
if ($finfo) finfo_close($finfo);
if ($mime !== 'application/pdf') {
    json_response(400, ['error' => 'Nur PDF-Dateien sind erlaubt.']);
}

$origName = basename((string)($cv['name'] ?? 'lebenslauf.pdf'));
// Dateinamen säubern
$safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', $origName) ?? 'lebenslauf.pdf';
if (!str_ends_with(strtolower($safeName), '.pdf')) {
    $safeName .= '.pdf';
}

// ---------- PHPMailer laden --------------------------------------------------

$autoload = __DIR__ . '/vendor/autoload.php';
if (file_exists($autoload)) {
    require $autoload;
} else {
    // Fallback: direkte Includes (wenn PHPMailer ohne Composer hochgeladen wird)
    $base = __DIR__ . '/PHPMailer/src';
    if (file_exists($base . '/PHPMailer.php')) {
        require $base . '/Exception.php';
        require $base . '/PHPMailer.php';
        require $base . '/SMTP.php';
    } else {
        json_response(500, [
            'error' => 'PHPMailer ist nicht installiert. Bitte vendor/-Ordner oder PHPMailer/-Ordner hochladen.',
        ]);
    }
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ---------- Mail bauen & senden ---------------------------------------------

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = (string)$config['smtp_host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = (string)$config['smtp_user'];
    $mail->Password   = (string)$config['smtp_pass'];
    $mail->SMTPSecure = $config['smtp_secure'] === 'tls'
        ? PHPMailer::ENCRYPTION_STARTTLS
        : PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = (int)$config['smtp_port'];
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom(
        header_safe((string)$config['from_email']),
        header_safe((string)$config['from_name'])
    );
    $mail->addAddress(
        header_safe((string)$config['to_email']),
        header_safe((string)$config['to_name'])
    );
    // Direkt auf den Bewerber antworten können
    $mail->addReplyTo(header_safe($email), header_safe($fullName));

    $mail->Subject = sprintf('Neue Bewerbung: %s – %s', $jobTitle ?: 'Initiativbewerbung', $fullName);

    $bodyText  = "Neue Bewerbung über die Website\n";
    $bodyText .= str_repeat('-', 40) . "\n\n";
    $bodyText .= "Position: " . ($jobTitle ?: '—') . "\n";
    if ($jobId !== '') {
        $bodyText .= "Job-ID:   " . $jobId . "\n";
    }
    $bodyText .= "\n";
    $bodyText .= "Name:     " . $fullName . "\n";
    $bodyText .= "E-Mail:   " . $email . "\n";
    if ($phone !== '') {
        $bodyText .= "Telefon:  " . $phone . "\n";
    }
    $bodyText .= "\nNachricht:\n";
    $bodyText .= ($message !== '' ? $message : '(keine Nachricht angegeben)') . "\n";

    $mail->isHTML(false);
    $mail->Body = $bodyText;

    $mail->addAttachment($cv['tmp_name'], $safeName, PHPMailer::ENCODING_BASE64, 'application/pdf');

    $mail->send();

    json_response(200, ['ok' => true]);
} catch (Exception $e) {
    error_log('[bewerbung.php] Mail-Fehler: ' . $mail->ErrorInfo);
    json_response(500, [
        'error' => 'Senden fehlgeschlagen. Bitte versuche es später erneut oder schreibe direkt an bewerbung@jahn-projektpartner.de.',
    ]);
}
