<?php
/**
 * SMTP-Konfiguration für das Bewerbungsformular.
 *
 * WICHTIG:
 * 1. Kopiere diese Datei auf Hostinger zu  public_html/api/config.php
 * 2. Trage deine echten SMTP-Zugangsdaten ein.
 * 3. Diese Datei NICHT öffentlich machen – die .htaccess sperrt config.php
 *    bereits, aber lade sie nie als config.example.php mit echten Daten hoch.
 *
 * SMTP-Daten findest du in Hostinger -> E-Mails ->
 *   bewerbung@jahn-projektpartner.de -> Konfigurations-Einstellungen.
 */

return [
    // SMTP-Server (Hostinger meist: smtp.hostinger.com)
    'smtp_host'    => 'smtp.hostinger.com',

    // 465 = SSL, 587 = TLS
    'smtp_port'    => 465,
    'smtp_secure'  => 'ssl', // 'ssl' für 465, 'tls' für 587

    // SMTP-Login = volle E-Mail-Adresse + Postfach-Passwort
    'smtp_user'    => 'bewerbung@jahn-projektpartner.de',
    'smtp_pass'    => 'DEIN-POSTFACH-PASSWORT',

    // Absender (muss mit smtp_user übereinstimmen, sonst lehnt Hostinger ab)
    'from_email'   => 'bewerbung@jahn-projektpartner.de',
    'from_name'    => 'Bewerbungsformular jahn-projektpartner.de',

    // Empfänger der Bewerbung
    'to_email'     => 'bewerbung@jahn-projektpartner.de',
    'to_name'      => 'Jahn Projektpartner',

    // Erlaubte Origin(s) für CORS – live nur die echte Domain
    'allowed_origins' => [
        'https://jahn-projektpartner.de',
        'https://www.jahn-projektpartner.de',
    ],
];
