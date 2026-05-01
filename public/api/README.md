# Bewerbungsformular – Recruit CRM + Mail-Backup auf Hostinger

Bewerbungen werden primär an **Recruit CRM** übergeben (Kandidat anlegen,
PDF-Lebenslauf hochladen, dem passenden Job zuordnen). Optional geht
zusätzlich eine **Backup-Mail** an `bewerbung@jahn-projektpartner.de`.

## Dateien

| Datei | Zweck |
|---|---|
| `bewerbung.php` | Endpoint, ruft Recruit CRM API auf und sendet optional Backup-Mail |
| `config.example.php` | Vorlage für API-Key, Job-Mapping und SMTP-Daten |
| `.htaccess` | Sperrt `config.php`, `vendor/`, `PHPMailer/` |

## Einmaliges Setup auf Hostinger

### 1. PHPMailer hochladen (nur wenn Mail-Backup aktiv)

PHPMailer von <https://github.com/PHPMailer/PHPMailer/releases> herunterladen
und nach `public_html/api/PHPMailer/` entpacken, sodass:

```
public_html/api/PHPMailer/src/PHPMailer.php
public_html/api/PHPMailer/src/SMTP.php
public_html/api/PHPMailer/src/Exception.php
```

Ohne PHPMailer läuft Recruit CRM trotzdem, nur die Backup-Mail entfällt.

### 2. config.php anlegen

`config.example.php` zu `config.php` kopieren und ausfüllen:

#### Recruit CRM API-Key
In Recruit CRM: **Settings → API → Generate API Key** → Wert in
`recruitcrm_api_key` eintragen.

#### Job-Mapping
Pro aktiver Stelle: in Recruit CRM den Job öffnen, den **Slug** aus der URL
kopieren (`https://app.recruitcrm.io/v1/jobs/AB12CD34EF` → `AB12CD34EF`).
Im Admin der Website die **Stellen-UUID** aus `/admin` notieren (= Datenbank-`id`).
Dann ins Mapping eintragen:

```php
'recruitcrm_job_map' => [
    'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee' => 'AB12CD34EF',
],
```

Fehlt das Mapping, wird der Kandidat trotzdem angelegt – nur ohne
Job-Zuordnung. Die Position steht dann im Notizfeld.

#### SMTP (optional)
Für die Backup-Mail. Auf `'mail_backup_enabled' => false` setzen, wenn
Recruit CRM ausreicht.

### 3. Build hochladen

Lokal `npm run build`, Inhalt von `dist/` nach `public_html/`. `config.php`
beim nächsten Deploy **nicht überschreiben**.

## Test

1. Auf <https://jahn-projektpartner.de/karriere> bewerben.
2. In Recruit CRM unter **Candidates** sollte der neue Bewerber sofort
   erscheinen, mit angehängtem PDF und (falls Mapping gepflegt) dem Job
   zugeordnet.
3. Falls Backup-Mail aktiv: Mail trifft parallel ein.

## Im Lovable-Preview

Das Formular zeigt im Preview die Meldung **"Endpoint nicht erreichbar"** –
das ist korrekt. Der Lovable-Preview ist eine reine Static-Vorschau ohne
PHP. Echter Test läuft auf Hostinger.

## Wo ist das Job-Mapping in der DB?

Nicht in der DB – das spart eine Schema-Migration. Das Mapping liegt allein
in `config.php`. Wenn du später dynamisch im Admin pflegen möchtest, lässt
sich das nachrüsten (zusätzliche Spalte `recruitcrm_job_slug` in
`job_listings`).
