<?php
/**
 * Bewerbungsformular-Endpoint.
 *
 * Empfängt multipart/form-data von src/components/ApplicationDialog.tsx
 * und übergibt die Bewerbung primär an Recruit CRM:
 *   1. POST  /v1/candidates                       Kandidat anlegen
 *   2. POST  /v1/candidates/{slug}/resume         Lebenslauf-PDF anhängen
 *   3. POST  /v1/candidates/{slug}/assign/{job}   Job zuordnen (falls Map vorhanden)
 *
 * Optional zusätzlich Mail-Backup an bewerbung@jahn-projektpartner.de
 * via SMTP (Hostinger).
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
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    if (mb_strlen($value) > $maxLen) {
        $value = mb_substr($value, 0, $maxLen);
    }
    return $value;
}

function header_safe(string $value): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', $value));
}

function split_name(string $full): array
{
    $parts = preg_split('/\s+/', trim($full)) ?: [];
    if (count($parts) <= 1) {
        return [$full, ''];
    }
    $last  = array_pop($parts);
    $first = implode(' ', $parts);
    return [$first, $last];
}

// ---------- Config laden -----------------------------------------------------

$configFile = __DIR__ . '/config.php';
if (!file_exists($configFile)) {
    json_response(500, ['error' => 'Server-Konfiguration fehlt. Bitte config.php anlegen.']);
}
$config = require $configFile;

// ---------- CORS -------------------------------------------------------------

$origin  = $_SERVER['HTTP_ORIGIN'] ?? '';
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

$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mime  = $finfo ? finfo_file($finfo, $cv['tmp_name']) : null;
if ($finfo) finfo_close($finfo);
if ($mime !== 'application/pdf') {
    json_response(400, ['error' => 'Nur PDF-Dateien sind erlaubt.']);
}

$origName = basename((string)($cv['name'] ?? 'lebenslauf.pdf'));
$safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', $origName) ?? 'lebenslauf.pdf';
if (!str_ends_with(strtolower($safeName), '.pdf')) {
    $safeName .= '.pdf';
}

// ---------- Recruit CRM ------------------------------------------------------

$apiKey = (string)($config['recruitcrm_api_key'] ?? '');
if ($apiKey === '' || $apiKey === 'DEIN-RECRUIT-CRM-API-KEY') {
    json_response(500, ['error' => 'Recruit CRM API-Key fehlt in config.php.']);
}

$jobMap       = (array)($config['recruitcrm_job_map'] ?? []);
$rcrmJobSlug  = $jobMap[$jobId] ?? null;

[$firstName, $lastName] = split_name($fullName);
if ($lastName === '') {
    // Recruit CRM verlangt last_name – Fallback
    $lastName = '-';
}

$candidatePayload = [
    'first_name'     => $firstName,
    'last_name'      => $lastName,
    'email'          => $email,
    'contact_number' => $phone !== '' ? $phone : null,
    'candidate_summary' => sprintf(
        "Bewerbung über jahn-projektpartner.de\n\nPosition: %s%s\n\nNachricht:\n%s",
        $jobTitle ?: 'Initiativbewerbung',
        $jobId !== '' ? "\nJob-ID (Website): {$jobId}" : '',
        $message !== '' ? $message : '(keine Nachricht angegeben)'
    ),
];
// nulls raus
$candidatePayload = array_filter($candidatePayload, fn($v) => $v !== null);

$rcrmHeaders = [
    'Authorization: Bearer ' . $apiKey,
    'Accept: application/json',
];

function rcrm_request(string $url, array $headers, array $postFields = null, bool $multipart = false): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 30,
        CURLOPT_HTTPHEADER     => $headers,
    ]);
    if ($postFields !== null) {
        curl_setopt($ch, CURLOPT_POST, true);
        if ($multipart) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, $postFields);
        } else {
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($postFields));
        }
    }
    $body   = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err    = curl_error($ch);
    curl_close($ch);

    return ['status' => $status, 'body' => $body, 'error' => $err];
}

// 1) Kandidat anlegen
$createResp = rcrm_request(
    'https://api.recruitcrm.io/v1/candidates',
    $rcrmHeaders,
    $candidatePayload,
    false
);

if ($createResp['status'] < 200 || $createResp['status'] >= 300) {
    error_log('[bewerbung.php] Recruit CRM create failed: ' . $createResp['status'] . ' ' . $createResp['body']);
    json_response(502, [
        'error' => 'Bewerbung konnte nicht an Recruit CRM übergeben werden. Bitte später erneut versuchen oder direkt an bewerbung@jahn-projektpartner.de schreiben.',
    ]);
}

$created = json_decode($createResp['body'], true);
$candidateSlug = $created['data']['slug'] ?? $created['slug'] ?? null;
if (!$candidateSlug) {
    error_log('[bewerbung.php] Recruit CRM: no slug in response: ' . $createResp['body']);
    json_response(502, ['error' => 'Recruit CRM hat keine Kandidaten-ID zurückgeliefert.']);
}

// 2) CV anhängen
$cvPost = [
    'resume' => new CURLFile($cv['tmp_name'], 'application/pdf', $safeName),
];
$resumeResp = rcrm_request(
    'https://api.recruitcrm.io/v1/candidates/' . rawurlencode($candidateSlug) . '/resume',
    $rcrmHeaders,
    $cvPost,
    true
);
if ($resumeResp['status'] < 200 || $resumeResp['status'] >= 300) {
    error_log('[bewerbung.php] Recruit CRM resume upload failed: ' . $resumeResp['status'] . ' ' . $resumeResp['body']);
    // Nicht abbrechen – Kandidat existiert bereits, CV kann manuell nachgereicht werden.
}

// 3) Job zuordnen (falls gemappt)
$assignWarning = null;
if ($rcrmJobSlug) {
    $assignResp = rcrm_request(
        'https://api.recruitcrm.io/v1/candidates/' . rawurlencode($candidateSlug)
            . '/assign/' . rawurlencode($rcrmJobSlug),
        $rcrmHeaders,
        [],
        false
    );
    if ($assignResp['status'] < 200 || $assignResp['status'] >= 300) {
        error_log('[bewerbung.php] Recruit CRM assign failed: ' . $assignResp['status'] . ' ' . $assignResp['body']);
        $assignWarning = 'job_assign_failed';
    }
} else {
    $assignWarning = 'job_slug_missing';
}

// ---------- Mail-Backup ------------------------------------------------------

if (!empty($config['mail_backup_enabled'])) {
    $autoload = __DIR__ . '/vendor/autoload.php';
    $mailerLoaded = false;
    if (file_exists($autoload)) {
        require $autoload;
        $mailerLoaded = true;
    } else {
        $base = __DIR__ . '/PHPMailer/src';
        if (file_exists($base . '/PHPMailer.php')) {
            require $base . '/Exception.php';
            require $base . '/PHPMailer.php';
            require $base . '/SMTP.php';
            $mailerLoaded = true;
        }
    }

    if ($mailerLoaded) {
        try {
            $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
            $mail->isSMTP();
            $mail->Host       = (string)$config['smtp_host'];
            $mail->SMTPAuth   = true;
            $mail->Username   = (string)$config['smtp_user'];
            $mail->Password   = (string)$config['smtp_pass'];
            $mail->SMTPSecure = ($config['smtp_secure'] ?? 'ssl') === 'tls'
                ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS
                : \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
            $mail->Port    = (int)$config['smtp_port'];
            $mail->CharSet = 'UTF-8';

            $mail->setFrom(header_safe((string)$config['from_email']), header_safe((string)$config['from_name']));
            $mail->addAddress(header_safe((string)$config['to_email']), header_safe((string)$config['to_name']));
            $mail->addReplyTo(header_safe($email), header_safe($fullName));

            $mail->Subject = sprintf('Neue Bewerbung: %s – %s', $jobTitle ?: 'Initiativbewerbung', $fullName);

            $body  = "Neue Bewerbung über die Website (Backup-Mail)\n";
            $body .= str_repeat('-', 40) . "\n\n";
            $body .= "Recruit CRM Kandidat: " . $candidateSlug . "\n";
            if ($rcrmJobSlug) $body .= "Recruit CRM Job:      " . $rcrmJobSlug . "\n";
            if ($assignWarning) $body .= "Hinweis:              " . $assignWarning . "\n";
            $body .= "\nPosition: " . ($jobTitle ?: '—') . "\n";
            if ($jobId !== '') $body .= "Job-ID:   " . $jobId . "\n";
            $body .= "\nName:     " . $fullName . "\n";
            $body .= "E-Mail:   " . $email . "\n";
            if ($phone !== '') $body .= "Telefon:  " . $phone . "\n";
            $body .= "\nNachricht:\n" . ($message !== '' ? $message : '(keine Nachricht angegeben)') . "\n";

            $mail->isHTML(false);
            $mail->Body = $body;
            $mail->addAttachment($cv['tmp_name'], $safeName, \PHPMailer\PHPMailer\PHPMailer::ENCODING_BASE64, 'application/pdf');
            $mail->send();
        } catch (\Throwable $e) {
            error_log('[bewerbung.php] Backup-Mail fehlgeschlagen: ' . $e->getMessage());
            // Nicht abbrechen – Recruit CRM hat funktioniert.
        }
    }
}

json_response(200, [
    'ok'         => true,
    'candidate'  => $candidateSlug,
    'job_linked' => $rcrmJobSlug !== null && $assignWarning !== 'job_assign_failed',
]);
