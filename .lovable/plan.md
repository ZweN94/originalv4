# Bewerbungsformular: Hostinger PHP + SMTP

Bewerbungsformular läuft direkt auf Hostinger über PHP + PHPMailer + SMTP
am Postfach `bewerbung@jahn-projektpartner.de`. Kein Forminit, keine
Lovable Cloud, kein Drittanbieter.

## Dateien

- `public/api/bewerbung.php` – Endpoint, validiert + sendet Mail mit PDF-Anhang
- `public/api/config.example.php` – SMTP-Vorlage, auf Hostinger zu `config.php`
- `public/api/.htaccess` – sperrt config.php, vendor/, PHPMailer/
- `public/api/README.md` – Setup-Anleitung
- `src/components/ApplicationDialog.tsx` – postet `multipart/form-data`
  an `/api/bewerbung.php`

## Hostinger-Setup (einmalig)

1. PHPMailer nach `public_html/api/PHPMailer/` entpacken
   (oder via Composer in `public_html/api/vendor/`).
2. `config.example.php` zu `config.php` kopieren, SMTP-Daten eintragen
   (Host, Port 465/SSL, Benutzer = Postfach-Adresse, Passwort).
3. `npm run build`, `dist/`-Inhalt nach `public_html/` hochladen.
   Wichtig: `config.php` beim Update nicht überschreiben.

## Was bleibt über Lovable Cloud

Admin-Bereich, Stellenliste (`job_listings`), Kontaktformular und Auth
laufen weiter über Lovable Cloud. Nur das Bewerbungsformular ist auf
PHP umgestellt.
