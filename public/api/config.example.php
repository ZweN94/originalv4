<?php
/**
 * Konfiguration für das Bewerbungsformular.
 *
 * WICHTIG:
 * 1. Auf Hostinger zu  public_html/api/config.php  kopieren.
 * 2. Echte Werte eintragen.
 * 3. Diese Datei nie mit echten Daten committen.
 */

return [
    // ====================================================================
    // Recruit CRM (Pflicht – primärer Empfänger der Bewerbung)
    // ====================================================================

    // API-Key aus Recruit CRM: Settings -> API -> Generate API Key
    'recruitcrm_api_key' => 'DEIN-RECRUIT-CRM-API-KEY',

    // Mapping: Supabase-job_listings.id (UUID)  ->  Recruit-CRM job_slug
    // Den Slug findest du in Recruit CRM in der Job-URL,
    // z.B. https://app.recruitcrm.io/v1/jobs/AB12CD34EF  -> 'AB12CD34EF'
    'recruitcrm_job_map' => [
        // 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee' => 'AB12CD34EF',
        // weitere Stellen hier ergänzen
    ],

    // ====================================================================
    // SMTP-Backup (optional aber empfohlen)
    // Sendet zusätzlich Mail an dich, falls Recruit CRM mal nicht erreichbar
    // ist. Auf false setzen, wenn nur Recruit CRM gewünscht ist.
    // ====================================================================
    'mail_backup_enabled' => true,

    'smtp_host'    => 'smtp.hostinger.com',
    'smtp_port'    => 465,
    'smtp_secure'  => 'ssl', // 'ssl' für 465, 'tls' für 587
    'smtp_user'    => 'bewerbung@jahn-projektpartner.de',
    'smtp_pass'    => 'DEIN-POSTFACH-PASSWORT',
    'from_email'   => 'bewerbung@jahn-projektpartner.de',
    'from_name'    => 'Bewerbungsformular jahn-projektpartner.de',
    'to_email'     => 'bewerbung@jahn-projektpartner.de',
    'to_name'      => 'Jahn Projektpartner',

    // ====================================================================
    // CORS – live nur die echte Domain
    // ====================================================================
    'allowed_origins' => [
        'https://jahn-projektpartner.de',
        'https://www.jahn-projektpartner.de',
    ],
];
