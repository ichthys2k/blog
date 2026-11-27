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
- zeitgesteuert täglich gegen 5 Uhr (für Artikel mit Datum in der Zukunft),
- von Hand über den Tab *Actions*.

1. **Lokal prüfen (optional):**
   ```bash
   npm run build
   ```
2. **Veröffentlichen:** Änderungen auf `main` pushen.
   ```bash
   git add -A && git commit -m "Neuer Artikel: <Titel oder Slug>" && git push
   ```

## RSS-Feed

`src/app/feed.xml/route.ts` erzeugt beim Build `/feed.xml` (RSS 2.0, ein `item` pro sichtbarem Artikel mit Titel, Link, Datum, Auszug und dem **Volltext** als HTML in `content:encoded`; Markdown wird mit unified/remark/rehype umgewandelt, relative Adressen werden absolut, iframes und YouTube-Bilder werden zu Links). Der Feed nutzt `getSortedPostsData()`, enthält also keine Artikel mit Datum in der Zukunft und aktualisiert sich mit jedem Deploy. Autodiscovery steht in `src/app/layout.tsx` (`alternates.types`), ein sichtbarer Link im Socials-Menü der Navbar. Neue Artikel brauchen dafür nichts Zusätzliches.

## Wichtige Regeln

- Eine lokale `.env` (enthält ggf. noch alte SFTP-Zugangsdaten) bleibt über `.gitignore` ausgeschlossen: **niemals** ausgeben, loggen oder committen.
- `out/`, `.next/` und `node_modules/` werden über `.gitignore` ausgeschlossen und nicht committet.
- Wenn der Nutzer ausdrücklich nur einen Entwurf wünscht, erstelle nur die Markdown-Datei und pushe nicht auf `main`.

## Früherer Strato-Deploy

Der SFTP-Deploy zu Strato (`deploy.cjs`, `zip.js`, `unzip.php`, `publish.sh`) ist entfernt, seit der Blog über GitHub Pages läuft. Nicht wieder einführen. Strato wird nur noch für die Weiterleitungen in `redirect-alt/` gebraucht.

## Weiterleitungen von alten Adressen

In `redirect-alt/` liegen `.htaccess`-Dateien für 301-Weiterleitungen. Sie werden einmalig manuell in den jeweiligen alten Ordner auf dem Strato-Webspace gelegt, nicht in den Export:

| Datei | Alter Ordner | Leitet um von → nach |
|---|---|---|
| `redirect-alt/blog/.htaccess` | `/blog` | `www.lipponer.de/blog/…` → `cornelius.lipponer.de/…` |
| `redirect-alt/stroodle/.htaccess` | `/stroodle` | `www.lipponer.de/stroodle/…` → `stroodle.lipponer.de/…` |
| `redirect-alt/grosser-preis/.htaccess` | `/grosser-preis` | `www.lipponer.de/grosser-preis/…` → `grosser-preis.lipponer.de/…` |
