<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Blog-Workflow für KI-Agenten

Dieses Repository enthält den statischen Next.js-Blog (`output: 'export'`, ohne `basePath`), der unter `https://cornelius.lipponer.de` über GitHub Pages gehostet wird. Die Blog-Artikel liegen unter `/blog/<slug>/`.

## Neuen Blog-Eintrag erstellen

1. **Dateipfad & Slug:**
   - Neue Artikel als Markdown-Datei unter `src/content/blog/<slug>.md` anlegen.
   - Der Dateiname (ohne `.md`) ist direkt der URL-Slug (`/blog/<slug>/`). Daher nur Kleinbuchstaben, Ziffern und Bindestriche verwenden (keine Leerzeichen, keine Umlaute).
2. **Frontmatter (YAML):**
   Jeder Artikel benötigt am Dateianfang folgendes Frontmatter (siehe [src/lib/posts.ts](src/lib/posts.ts)):
   ```yaml
   ---
   title: "Titel des Artikels"
   date: "YYYY-MM-DD"
   excerpt: "Kurze Zusammenfassung für die Übersichtsseite."
   image: "/blog/bildname.jpg"
   ---
   ```
   - `date` bestimmt die Sortierung (neueste zuerst).
   - Artikel mit einem Datum in der Zukunft blendet `src/lib/posts.ts` aus; sie erscheinen beim ersten Build an oder nach ihrem Datum (lokale Vorschau aller Artikel: `SHOW_FUTURE_POSTS=1 npm run dev`).
3. **Bilder & Medien:**
   - Bilder in `public/blog/` ablegen.
   - Da kein `basePath` gesetzt ist, werden Dateien aus `public/blog/<datei>` im Markdown und Frontmatter als `/blog/<datei>` referenziert.
   - Das erste Markdown-Bild (`![Alt-Text](/blog/bildname.jpg)`) wird von `getSortedPostsData()` automatisch als Vorschaubild erkannt, falls `image` im Frontmatter fehlt.

## Bauen, Veröffentlichen & Git

Der Blog wird über **GitHub Pages** ausgeliefert (Custom Domain `cornelius.lipponer.de`, HTTPS automatisch durch GitHub). Der Workflow `.github/workflows/deploy.yml` baut den statischen Export (`out/`) und veröffentlicht ihn
- bei jedem Push auf `main`,
- zeitgesteuert sonntags und mittwochs (für Artikel mit Datum in der Zukunft),
- von Hand über den Tab *Actions*.

1. **Lokal prüfen (optional):**
   ```bash
   npm run build
   ```
2. **Veröffentlichen:** Änderungen auf `main` pushen.
   ```bash
   git add -A && git commit -m "Neuer Artikel: <Titel oder Slug>" && git push
   ```

## Wichtige Regeln

- `.env` enthält SFTP-Zugangsdaten: **niemals** ausgeben, loggen oder aus `.gitignore` entfernen.
- `out/`, `out.zip`, `.next/` und `node_modules/` werden über `.gitignore` ausgeschlossen und nicht committet.
- Wenn der Nutzer ausdrücklich nur einen Entwurf wünscht, erstelle nur die Markdown-Datei und pushe nicht auf `main`.

## Übergang: Strato-Deploy (wird entfernt)

Bis GitHub Pages live ist (CNAME `cornelius` → `ichthys2k.github.io` bei Strato gesetzt), gibt es noch den alten Weg per SFTP: `./publish.sh` bzw. `node zip.js && node --env-file=.env deploy.cjs` (Zieladresse für unzip.php: `UNZIP_URL` in `.env`). Der GitHub-Workflow `.github/workflows/veroeffentlichen.yml` dafür ist nur manuell auslösbar.

Sobald der CNAME auf GitHub zeigt, funktioniert dieser Weg nicht mehr (unzip.php ist dann nicht mehr erreichbar). Danach `deploy.cjs`, `zip.js`, `unzip.php`, `publish.sh`, `sftp-check.cjs`, `.github/workflows/veroeffentlichen.yml` und die Pakete `archiver` und `ssh2-sftp-client` entfernen und die lokale crontab-Zeile für `publish.sh` löschen.

## Weiterleitungen von alten Adressen

In `redirect-alt/` liegen `.htaccess`-Dateien für 301-Weiterleitungen. Sie werden einmalig manuell in den jeweiligen alten Ordner auf dem Strato-Webspace gelegt, nicht in den Export:

| Datei | Alter Ordner | Leitet um von → nach |
|---|---|---|
| `redirect-alt/blog/.htaccess` | `/blog` | `www.lipponer.de/blog/…` → `cornelius.lipponer.de/…` |
| `redirect-alt/stroodle/.htaccess` | `/stroodle` | `www.lipponer.de/stroodle/…` → `stroodle.lipponer.de/…` |
| `redirect-alt/grosser-preis/.htaccess` | `/grosser-preis` | `www.lipponer.de/grosser-preis/…` → `grosser-preis.lipponer.de/…` |
