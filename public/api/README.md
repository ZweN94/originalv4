# Bewerbungsformular – PHP-Setup auf Hostinger

Dieses Verzeichnis enthält den Mail-Endpoint für das Bewerbungsformular.
Es läuft **direkt auf Hostinger über PHP + SMTP**, ohne Drittanbieter,
ohne Lovable Cloud.

## Dateien

| Datei | Zweck |
|---|---|
| `bewerbung.php` | Endpoint, der das Formular empfängt + Mail mit PDF-Anhang sendet |
| `config.example.php` | Vorlage für SMTP-Zugangsdaten – auf Hostinger zu `config.php` umbenennen und ausfüllen |
| `.htaccess` | Sperrt `config.php`, `vendor/`, `PHPMailer/` gegen direkten Zugriff |

## Einmaliges Setup auf Hostinger

### 1. PHPMailer hochladen

PHPMailer von https://github.com/PHPMailer/PHPMailer/releases herunterladen
(ZIP, neueste Version). Nach `public_html/api/PHPMailer/` entpacken, sodass
folgende Dateien existieren:

```
public_html/api/PHPMailer/src/PHPMailer.php
public_html/api/PHPMailer/src/SMTP.php
public_html/api/PHPMailer/src/Exception.php
```

Alternativ per Composer auf dem Server:
```
cd public_html/api && composer require phpmailer/phpmailer
```

### 2. SMTP-Zugangsdaten eintragen

1. `config.example.php` auf Hostinger zu **`config.php`** kopieren.
2. SMTP-Daten aus Hostinger holen:
   **E-Mails → bewerbung@jahn-projektpartner.de → Konfigurations-Einstellungen**
3. Werte in `config.php` eintragen (Host, Port, Benutzer, **Passwort**).

### 3. Build hochladen

Lokal `npm run build`, dann den **kompletten Inhalt von `dist/`** nach
`public_html/` hochladen. Das `api/`-Verzeichnis wandert automatisch mit,
weil es in `public/api/` liegt – Vite kopiert es 1:1.

**Wichtig:** Nach dem Upload `config.php` mit deinen echten Daten **nicht
überschreiben** – beim nächsten Deploy nur die HTML/JS/CSS-Dateien ersetzen,
oder `config.php` vorher sichern.

## Test

1. Auf https://jahn-projektpartner.de/karriere bewerben.
2. Mail sollte innerhalb von Sekunden bei
   `bewerbung@jahn-projektpartner.de` landen, mit PDF-Anhang.
3. **Antworten** geht direkt an den Bewerber (Reply-To ist gesetzt).

## Im Lovable-Preview

Das Formular zeigt im Preview die Meldung **"Endpoint nicht erreichbar – das
Senden läuft erst auf jahn-projektpartner.de"**. Das ist korrekt: der
Lovable-Preview ist eine reine Static-Vorschau ohne PHP. Der echte Test
findet auf Hostinger statt.
