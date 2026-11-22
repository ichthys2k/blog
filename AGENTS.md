<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Blog-Workflow für KI-Agenten

Dieses Repository enthält den statischen Next.js-Blog (`output: 'export'`, `basePath: '/blog'`), der unter `https://cornelius.lipponer.de/blog` bei Strato gehostet wird.

## Neuen Blog-Eintrag erstellen

1. **Dateipfad & Slug:**
   - Neue Artikel als Markdown-Datei unter `src/content/blog/<slug>.md` anlegen.
   - Der Dateiname (ohne `.md`) ist direkt der URL-Slug (`/blog/blog/<slug>/`). Daher nur Kleinbuchstaben, Ziffern und Bindestriche verwenden (keine Leerzeichen, keine Umlaute).
2. **Frontmatter (YAML):**
   Jeder Artikel benötigt am Dateianfang folgendes Frontmatter (siehe [src/lib/posts.ts](src/lib/posts.ts)):
   ```yaml
   ---
   title: "Titel des Artikels"
   date: "YYYY-MM-DD"
   excerpt: "Kurze Zusammenfassung für die Übersichtsseite."
   image: "/blog/blog/bildname.jpg"
   ---
   ```
   - `date` bestimmt die Sortierung (neueste zuerst).
3. **Bilder & Medien:**
   - Bilder in `public/blog/` ablegen.
   - Wegen `basePath: '/blog'` in `next.config.ts` werden Dateien aus `public/blog/<datei>` im Markdown und Frontmatter als `/blog/blog/<datei>` referenziert.
   - Das erste Markdown-Bild (`![Alt-Text](/blog/blog/bildname.jpg)`) wird von `getSortedPostsData()` automatisch als Vorschaubild erkannt, falls `image` im Frontmatter fehlt.

## Bauen, Veröffentlichen & Git

Wenn ein Artikel erstellt oder geändert wurde und veröffentlicht werden soll:

1. **Statischen Export bauen:**
   ```bash
   npm run build
   ```
2. **Export verpacken & auf Strato deployen:**
   ```bash
   node zip.js && node --env-file=.env deploy.cjs
   ```
   *(Lädt `out.zip` und `unzip.php` per SFTP hoch, entpackt auf `www.lipponer.de/cornelius` (Adresse für unzip.php: `UNZIP_URL` in `.env`, Standard `https://cornelius.lipponer.de/blog/unzip.php`) und räumt die temporären Dateien auf dem Server wieder auf.)*
3. **In das private Git-Repository pushen:**
   ```bash
   git add -A && git commit -m "Neuer Artikel: <Titel oder Slug>" && git push
   ```

## Wichtige Regeln

- `.env` enthält SFTP-Zugangsdaten: **niemals** ausgeben, loggen oder aus `.gitignore` entfernen.
- `out/`, `out.zip`, `.next/` und `node_modules/` werden über `.gitignore` ausgeschlossen und nicht committet.
- Wenn der Nutzer ausdrücklich nur einen Entwurf wünscht, erstelle nur die Markdown-Datei (ohne `deploy.cjs` auszuführen).

## Zeitgesteuert veröffentlichen (lokal)

`./publish.sh` baut, packt, lädt hoch und pusht. Artikel mit Datum in der Zukunft blendet `src/lib/posts.ts` aus (lokale Vorschau aller Artikel: `SHOW_FUTURE_POSTS=1 npm run dev`).
Automatisch sonntags und mittwochs um 6 Uhr per `crontab -e`:

```
0 6 * * 0,3 /home/clipponer/code/blog/publish.sh >> /home/clipponer/code/blog/publish.log 2>&1
```

Der GitHub-Workflow `.github/workflows/veroeffentlichen.yml` ist nur manuell auslösbar, bis die Secrets passen.
