# Bewerbungs-Endpoint (Hostinger + Resend)

Diese Datei erklärt, wie das Bewerbungsformular nach dem Build auf Hostinger
in Betrieb genommen wird. Sie wird mit hochgeladen, schadet aber nicht.

## 1. Resend-Domain verifizieren

1. Account auf https://resend.com anlegen.
2. Unter **Domains** → `jahn-projektpartner.de` hinzufügen.
3. Resend zeigt DNS-Einträge (SPF, DKIM, MX/Return-Path).
4. Diese Einträge bei Hostinger unter **hPanel → Domains → DNS-Zone** anlegen.
5. Auf "Verify" in Resend warten (kann 5–30 Minuten dauern).
6. Unter **API Keys** in Resend einen API-Key erstellen (Name z. B. `jahn-projekt`).
   Format: `re_...`

## 2. API-Key auf Hostinger hinterlegen

**Option A — Environment-Variable (empfohlen):**
hPanel → **Erweitert → PHP-Konfiguration → Environment Variables**:
```
RESEND_API_KEY = re_xxx_dein_key
```

**Option B — `.env`-Datei:**
Eine Datei `.env` EINE EBENE OBERHALB von `public_html/` anlegen (also unter
`/home/USER/.env`), Inhalt:
```
RESEND_API_KEY=re_xxx_dein_key
```

Optional zusätzliche Variablen:
```
APPLICATION_TO=bewerbung@jahn-projektpartner.de
APPLICATION_FROM=bewerbungen@jahn-projektpartner.de
APPLICATION_FROM_NAME=Jahn Projektpartner – Bewerbungen
```

## 3. Build & Upload

```bash
npm run build
```

Inhalt von `dist/` per FTP / File-Manager nach `public_html/` hochladen.
Wichtig: Auch der Ordner `dist/api/` (mit `bewerbung.php` und `.htaccess`)
muss mit hochgeladen werden.

## 4. Test

Auf der Karriere-Seite eine Bewerbung absenden. Die E-Mail sollte innerhalb
weniger Sekunden bei `bewerbung@jahn-projektpartner.de` ankommen.

Bei Fehlern: PHP-Error-Log in hPanel → **Erweitert → Fehlerprotokolle** prüfen.
