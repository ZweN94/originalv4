## Ziel

Bewerbungsversand läuft über **Forminit Free** statt PHP/Hostinger. Funktioniert sofort im Lovable-Preview UND live auf Hostinger – kein Backend, kein API-Key, keine Edge Function nötig.

**Form-ID:** `pzlxqjb7bp4`
**Endpoint:** `https://forminit.com/f/pzlxqjb7bp4`

## Was sich ändert

### `src/components/ApplicationDialog.tsx`

`handleSubmit` postet `multipart/form-data` direkt an Forminit. Felder werden auf das Forminit-Schema (`fi-sender-*`, `fi-file-*`) gemappt:

| Aktuelles Feld | Forminit-Feldname |
|---|---|
| `full_name` | `fi-sender-fullName` |
| `email` | `fi-sender-email` |
| `phone` | `fi-sender-phone` |
| `message` | `fi-text-message` |
| `job_title` | `fi-text-jobTitle` |
| `job_id` | `fi-text-jobId` |
| `cv` (PDF) | `fi-file-resume` |
| `website` (Honeypot) | `fi-honeypot-website` |

Antwort-Auswertung: Forminit liefert JSON. Bei `2xx` → Erfolgs-Toast. Bei Fehler → Fehler-Toast mit Server-Message. Die aktuelle „Endpoint nicht erreichbar"-Spezialprüfung wird entfernt – die ist nur fürs PHP-Setup nötig gewesen.

Die Frontend-Validierung (Zod, PDF-Pflicht, max 10 MB) bleibt 1:1 erhalten.

### Konstante für die Endpoint-URL

Endpoint wird über `import.meta.env.VITE_FORMINIT_ENDPOINT` mit Fallback auf `https://forminit.com/f/pzlxqjb7bp4` gelesen. Damit kannst du die ID später ohne Code-Änderung tauschen.

### Aufräumen (nicht mehr gebraucht)

- `public/api/bewerbung.php` löschen
- `public/api/.htaccess` löschen
- `public/api/README.md` löschen
- `.lovable/plan.md` aktualisieren (Hinweis auf altes PHP-Setup raus)

## Was du in Forminit einstellen musst

1. **Empfänger-Mail:** im Forminit-Dashboard für die Form `pzlxqjb7bp4` als Notification-Adresse `bewerbung@jahn-projektpartner.de` eintragen.
2. **Allowed Origins / Domains:** `jahn-projektpartner.de` (und ggf. `https://*.lovable.app` fürs Preview-Testen) als erlaubte Origins hinterlegen, damit die Form nicht von fremden Seiten missbraucht werden kann.
3. **Reply-To:** in Forminit aktivieren, damit `Antworten` direkt zum Bewerber geht (Forminit nutzt dafür automatisch das `fi-sender-email`-Feld).
4. **Spam-Schutz / Honeypot:** in den Form-Settings aktivieren – wir senden ohnehin ein leeres `fi-honeypot-website`-Feld mit.
5. **Datei-Limit:** auf max. 10 MB stellen (passt zum Frontend-Limit), Datei-Typen auf `.pdf`.

## Tests nach dem Build

1. **Preview:** Bewerbungs-Dialog öffnen, Daten + PDF eintragen, absenden → Mail sollte innerhalb von Sekunden bei `bewerbung@jahn-projektpartner.de` eintreffen, mit PDF-Anhang und Reply-To.
2. **Live:** `npm run build`, `dist/`-Inhalt nach Hostinger `public_html/` hochladen. **Kein PHP, keine `.env`, keinen API-Key auf Hostinger nötig.** Auf der echten Domain nochmal eine Test-Bewerbung absenden.

## Wichtig zu wissen (Forminit-Free-Limits)

- **50 Submissions/Monat** – beim Überschreiten greifen Forminits Limits. Bei viel Andrang → Pro-Plan oder Honeypot-Schutz aktiv halten.
- **50 MB Datei-Speicher gesamt, 30 Tage Archiv** – PDFs werden danach gelöscht. Da die Mails den Anhang enthalten, hast du sie aber dauerhaft im Postfach.
- **DSGVO:** Forminit-Hinweis in deine Datenschutzerklärung aufnehmen (Datenverarbeitung über Forminit/Drittland-Klausel prüfen).

## Zusammenfassung der Datei-Änderungen

- bearbeitet: `src/components/ApplicationDialog.tsx`
- gelöscht: `public/api/bewerbung.php`, `public/api/.htaccess`, `public/api/README.md`
- aktualisiert: `.lovable/plan.md`
