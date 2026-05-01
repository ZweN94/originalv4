# Bewerbungsformular: Recruit CRM + Hostinger PHP

Bewerbungen laufen primär an Recruit CRM, optional zusätzlich als
Backup-Mail über Hostinger SMTP.

## Flow

1. Frontend (`ApplicationDialog.tsx`) postet `multipart/form-data`
   an `/api/bewerbung.php` (Hostinger).
2. PHP validiert Eingaben + PDF (max 10 MB).
3. PHP ruft Recruit CRM API auf:
   - `POST /v1/candidates` – Kandidat anlegen
   - `POST /v1/candidates/{slug}/resume` – PDF anhängen
   - `POST /v1/candidates/{slug}/assign/{job_slug}` – Job zuordnen
4. Optional: Backup-Mail via PHPMailer/SMTP.
5. JSON-Antwort an Frontend.

## Job-Mapping

Liegt in `public/api/config.php` (Hostinger), nicht in der DB.
`recruitcrm_job_map`: Supabase-`job_listings.id` → Recruit-CRM-`slug`.

## Dateien

- `public/api/bewerbung.php` – Endpoint
- `public/api/config.example.php` – Vorlage (API-Key, Job-Map, SMTP)
- `public/api/.htaccess` – Schutz
- `public/api/README.md` – Setup-Anleitung
- `src/components/ApplicationDialog.tsx` – Frontend, unverändert im Verhalten

## Was bleibt über Lovable Cloud

Admin, Stellenliste, Kontaktformular, Auth – unverändert.
