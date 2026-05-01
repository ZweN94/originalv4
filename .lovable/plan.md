## Ziel

Das Bewerbungsformular soll ohne Lovable Cloud funktionieren. Hostinger hostet sowohl das Frontend als auch ein PHP-Skript, das die Formulardaten + Lebenslauf entgegennimmt und per Resend-API als E-Mail mit PDF-Anhang an `bewerbung@jahn-projektpartner.de` schickt. Bewerbungen werden nicht gespeichert.

## Architektur

```
Browser (Hostinger Static)
   │  POST multipart/form-data
   ▼
/api/bewerbung.php  (Hostinger PHP)
   │  Resend API + Anhang (Base64)
   ▼
bewerbung@jahn-projektpartner.de
```

## Änderungen am Frontend

1. **`ApplicationDialog.tsx` umbauen**
   - Supabase-Storage-Upload und DB-Insert entfernen.
   - Stattdessen `FormData` mit Feldern (`full_name`, `email`, `phone`, `message`, `job_title`, `cv`-Datei) per `fetch` an konfigurierbaren Endpoint senden.
   - Endpoint-URL aus Vite-Env-Variable `VITE_APPLICATION_ENDPOINT` (Default `/api/bewerbung.php`), damit lokale Vorschau und Hostinger getrennt einstellbar sind.
   - Validierung (Zod, PDF-Pflicht, max. 10 MB) bleibt erhalten.

2. **`JobListings.tsx`** bleibt unverändert (nutzt weiterhin `ApplicationDialog`).

## Neues PHP-Backend

3. **`public/api/bewerbung.php` anlegen** (wird beim Build nach `dist/api/bewerbung.php` kopiert und auf Hostinger ausgeliefert):
   - Nur `POST` zulassen, sonst 405.
   - CORS-Header für Same-Origin (kein `*`, da Daten sensibel).
   - Felder validieren: Pflicht `full_name`, `email` (Filter `FILTER_VALIDATE_EMAIL`), `cv`. Längen begrenzen, alles `htmlspecialchars`-bereinigen für die HTML-Mail.
   - PDF prüfen: MIME = `application/pdf`, Größe ≤ 10 MB, Endung `.pdf`.
   - Einfaches Rate-Limiting per IP (Datei-basierter Counter in `sys_get_temp_dir()`, max. 3 Bewerbungen pro IP pro Stunde).
   - Honeypot-Feld `website` – wenn ausgefüllt → still 200 zurück (Bot-Schutz).
   - Resend API aufrufen (`POST https://api.resend.com/emails`) mit `Authorization: Bearer <RESEND_API_KEY>`, Body: `from`, `to: bewerbung@jahn-projektpartner.de`, `reply_to: <bewerber-email>`, `subject`, `html`, `attachments: [{filename, content: base64}]`.
   - API-Key wird aus `getenv('RESEND_API_KEY')` gelesen. Fallback: Lesen aus `../.env`-Datei oberhalb des Webroots (Standard-Hostinger-Setup).

4. **`public/api/.htaccess`** mit `Options -Indexes` und Block für direkte `.env`-Zugriffe.

## Lovable Cloud entfernen

5. **Migration zurückrollen** (neue Migration anlegen, da alte nicht editiert werden darf):
   - `drop policy` für die Application-Policies.
   - `drop table public.applications`.
   - Storage-Policies für `applications` droppen, dann `delete from storage.buckets where id = 'applications'`.

6. **Supabase-Client-Reste**: prüfen, ob `ApplicationDialog` noch der einzige neue Supabase-Konsument war. Falls ja, nichts weiter tun; andere Komponenten (Job-Listings, Admin) hängen ggf. weiter an Supabase – die bleiben unangetastet, weil du sie eventuell noch benutzt. Nur Application-spezifischer Code wird entfernt.

## Hostinger-Setup (durch dich, nach Implementierung)

7. **Domain bei Resend verifizieren**: in Resend Dashboard `jahn-projektpartner.de` hinzufügen, die angezeigten DNS-Records (SPF, DKIM, MX) bei Hostinger im DNS-Bereich eintragen.
8. **API-Key als Hostinger-Env-Variable** setzen: `RESEND_API_KEY` in hPanel → Erweitert → PHP-Konfiguration → Environment Variables. Alternative: `.env`-Datei oberhalb von `public_html/`.
9. **Build & Upload**: `npm run build`, Inhalt von `dist/` (inkl. `api/bewerbung.php`) per FTP/File-Manager nach `public_html/`. PHP muss in deinem Hostinger-Plan aktiviert sein (Standard ab Premium).

## Tech-Details

- **Anhang in Resend-API**: Resend erlaubt Anhänge bis 40 MB (Base64), unsere 10-MB-Grenze ist sicher.
- **Absender-Adresse**: `bewerbungen@<verifizierte-domain>` – kann nicht die Empfangsadresse selbst sein, sondern muss eine Sender-Subdomain/Adresse der verifizierten Domain sein. Vorschlag: `bewerbungen@jahn-projektpartner.de` als Absender, `bewerbung@jahn-projektpartner.de` als Empfänger, `reply_to` = Bewerber.
- **Lokale Entwicklung**: Vite-Dev-Server kann kein PHP. In Dev wird das Formular einen Fehler zeigen oder einen Mock-Endpoint ansprechen – akzeptabel, da finale Tests sowieso live auf Hostinger laufen müssen.

## Reihenfolge der Implementierung

1. Migration zum Entfernen von `applications`-Tabelle und Storage-Bucket.
2. `ApplicationDialog.tsx` auf `fetch`-zu-PHP umbauen.
3. `public/api/bewerbung.php` + `.htaccess` schreiben.
4. README/Hinweis im Code mit den Hostinger-Setup-Schritten.
