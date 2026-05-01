## Problem

Im Lovable-Preview hat das Formular einen "Erfolg"-Toast gezeigt, obwohl keine Mail verschickt wurde. Grund:

- Der PHP-Endpoint `/api/bewerbung.php` läuft nur auf Hostinger, nicht im Lovable-Preview.
- Wenn das Frontend `POST /api/bewerbung.php` aufruft, antwortet der Lovable-Server mit der `index.html` (SPA-Fallback) und Status `200 OK`.
- Der Code prüft nur `res.ok` → 200 wird als Erfolg gewertet, obwohl in Wahrheit HTML statt JSON zurückkam.

## Lösung

`ApplicationDialog.tsx` so härten, dass nur eine echte JSON-Antwort mit `{ ok: true }` als Erfolg zählt:

1. Antwort als Text lesen.
2. `Content-Type` prüfen — wenn nicht `application/json`, klare Fehlermeldung:
   *"Bewerbungs-Endpoint ist nicht erreichbar. Das Formular funktioniert erst nach dem Upload zu Hostinger. Im Preview kann nicht getestet werden."*
3. JSON parsen und nur bei `ok: true` Erfolg melden, sonst Fehlerfeld anzeigen.

Damit:
- **Im Preview**: Sofortige, ehrliche Fehlermeldung. Kein irreführender Erfolg.
- **Live auf Hostinger**: Funktioniert normal, wenn das PHP-Skript korrekt JSON zurückgibt.

## Änderungen

- **`src/components/ApplicationDialog.tsx`** — Antwort-Parsing in `handleSubmit` umbauen (rund 10–15 Zeilen).

Sonst nichts.

## Wichtige Erinnerung für dich

Damit die Mail tatsächlich ankommt, sind weiterhin diese Schritte nötig (siehe `public/api/README.md`):

1. Resend-Account anlegen, Domain `jahn-projektpartner.de` verifizieren (DNS bei Hostinger eintragen).
2. `RESEND_API_KEY` in hPanel als Environment-Variable setzen.
3. `npm run build`, dann `dist/`-Inhalt (inkl. `api/`-Ordner!) per FTP nach `public_html/` hochladen.
4. Auf der echten Hostinger-Domain testen — nicht im Lovable-Preview.
