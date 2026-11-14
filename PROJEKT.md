---
project: "blog"
type: "content-site"
status: "active"
primary_purpose: "Persönliche Portfolio- und Artikelseite, die eigene Web-Apps, Unterrichtsprojekte und Beiträge zu Glaube, Code, KI und Klassenzimmer bündelt und als statischer Next.js-Export unter /blog ausliefert."
languages: ["TypeScript", "TSX", "Markdown", "CSS", "JavaScript"]
entry_points: ["src/app/layout.tsx", "src/app/page.tsx", "src/app/blog/page.tsx", "src/app/blog/[slug]/page.tsx", "src/lib/posts.ts", "next.config.ts", "deploy.cjs"]
---

# Blog – Projektübersicht

## Kurzbeschreibung

`blog` ist die persönliche Website von Cornelius Lipponer (Realschullehrer, Entwickler, Theologie-Interessierter) unter dem Leitmotiv „Glaube, Code & Klassenzimmer". Sie verbindet zwei Dinge in einer Anwendung: eine Portfolio-Startseite im Bento-Box-Stil, die Person, Projekte und Social-Media-Kanäle vorstellt, und einen Blog mit Artikeln zu Unterricht, Technologie, KI und Musik.

Die Seite ist eine Next.js-Anwendung im App Router, die vollständig statisch exportiert wird. Es gibt keine Laufzeit-Logik, keine Datenbank und keine Benutzerverwaltung; die Inhalte liegen als Markdown-Dateien mit YAML-Frontmatter im Repository und werden zur Build-Zeit zu HTML gerendert.

Mehrere Beiträge stellen genau die Anwendungen vor, die im selben Workspace liegen (Großer Preis, Stroodle, Todo.txt WebApp, KI-gestützte Musik). Der Blog ist damit gleichzeitig Einstiegsseite für das eigene Schaffen.

## Verwendungszweck und Zielgruppe

Die Zielgruppe sind Interessenten aus dem Schulkontext (Kollegium, Eltern, Schülerinnen und Schüler), Follower der Social-Media-Kanäle sowie Besucher, die über Suchmaschinen oder geteilte Beiträge kommen.

Die Seite ist vollständig öffentlich und rein lesend. Sie dient der Selbstdarstellung und der Veröffentlichung von Texten, nicht der interaktiven Nutzung. Eine Redaktionsoberfläche, Suche oder Kommentarfunktion ist nicht vorgesehen; die Veröffentlichung erfolgt bewusst manuell über Dateibearbeitung und Redeploy.

## Funktionsumfang

### Portfolio-Startseite

- `src/app/page.tsx` stellt die Person als Realschullehrer, „Vibe-Code-Enthusiast" und Theologie-Nerd vor und ordnet sie den Schwerpunkten Pädagogik, Theologie und Tech zu.
- Ein responsives Bento-Grid aus Glaskarten (`glass-card`) kombiniert auf großen Bildschirmen mehrere Spalten und Zeilenhöhen.
- Verlinkt werden die eigenen Projekte **Stroodle** (Event-Planer), **Todo.txt WebApp** (Aufgabenverwaltung) und **Großer Preis** (Unterrichts-Quizspiel, eigene Karte über zwei Spalten) sowie ein Kochbuch unter externer Domain.
- `SunoBentoCard.tsx` hebt den Suno-Musik-Kanal mit eigenem Hintergrundbild und Hover-Effekten hervor.
- `FooterGame.tsx` ist ein Clicker-Spiel: Klicks erzeugen zufällige Emojis, die drei Sekunden lang aufsteigen, mit sichtbarem Punktestand.
- Die drei neuesten Beiträge werden aus der Beitragsliste abgeleitet und auf der Startseite angezeigt.
- Instagram, Threads und YouTube sind mit Handle direkt verlinkt.

### Navigation

- `src/components/Navbar.tsx` ist eine Client-Komponente mit fester, halbtransparenter Top-Leiste und `backdrop-blur`.
- Ein Aufklappmenü führt zu vier Projekten mit Kurzbeschreibung, ein zweites zu den drei Social-Kanälen mit Handle.
- Ein Burger-Menü bedient kleinere Bildschirme; Klick-außen-Erkennung schließt offene Menüs.

### Beitragssystem

- `src/lib/posts.ts` liest `src/content/blog/*.md` zur Build-Zeit, parst das Frontmatter mit `gray-matter` und liefert typisierte Metadaten (`PostMetadata`).
- Der **Dateiname ohne Endung ist der Slug**; ein Slug-Feld im Frontmatter gibt es nicht.
- Die Übersicht `/blog` zeigt je Beitrag Titel, Datum, Vorspann und Titelbild, absteigend nach Datum sortiert.
- Die Detailseite `/blog/[slug]` rendert das Markdown mit `react-markdown`, `remark-gfm` und `rehype-raw`.
- `generateStaticParams` erzeugt für jeden Beitrag eine statische Seite; `generateMetadata` erzeugt Titel, Beschreibung und Open-Graph-Daten inklusive absolutem Bild-URL.
- Das Titelbild wird aus einem optionalen Frontmatter-Feld gelesen, andernfalls per Regex aus dem ersten `![...](...)`-Vorkommen im Text.

### Beitragsformat

Erwartete Pflichtfelder im Frontmatter:

```yaml
---
title: "Titel des Beitrags"
date: "2026-05-22"
excerpt: "Kurzer Vorspann für Listen- und Metadatenansicht."
---
```

`title`, `date` und `excerpt` werden direkt in Listen- und Metadatenansichten ausgegeben. `image` ist optional; fehlt es, greift die Ableitung aus dem Markdown. Fehlt auch das Bild, verwendet die Metadatenerzeugung ein hinterlegtes Fallback-Bild.

### Weitere Seiten und Assets

- `src/app/impressum/page.tsx` ist eine eigene Route.
- `src/app/icon.tsx` erzeugt das Favicon-Icon programmatisch; `globals.css` enthält das Tailwind-Setup, die Theme-Variablen und die `glass-card`-Klasse.
- `src/content/blog/` enthält 12 ausgewertete Beiträge. `Artikel/` enthält sechs Markdown-Entwürfe, eine Datei ohne Dateiendung und ein Anhangverzeichnis.
- `public/` enthält Beitragsbilder, Header-Grafiken und Audiodateien zu den Musikthemen.

## Architektur und Technik

- **Framework:** Next.js 16 mit App Router, React 19 und TypeScript.
- **Auslieferung:** Statischer Export über `output: 'export'` mit `basePath: '/blog'`, `trailingSlash: true` und unoptimierten Bildern. Die Seite ist als Unterverzeichnis einer bestehenden Domain konfiguriert, nicht als eigenständige Root-Domain.
- **Styling:** Tailwind CSS 4 über `@tailwindcss/postcss` zusammen mit dem Typografie-Plugin; eigene CSS-Variablen und Glas-Karten-Klasse in `globals.css`.
- **Schriften:** `next/font/google` mit Inter und Outfit, als CSS-Variablen eingebunden.
- **Inhalte:** Markdown-Dateien im Repository als einzige Quelle der Wahrheit; `gray-matter` für das Frontmatter.
- **Rendering:** `react-markdown` mit GitHub-Flavored-Markdown-Unterstützung und rohem HTML.
- **Komponenten:** `Navbar` und `FooterGame` als Client-Komponenten; Seiten als Server-Komponenten.
- **Qualität:** ESLint 9 mit `eslint-config-next`, TypeScript-Konfiguration über `tsconfig.json` mit Pfad-Alias `@/*`.
- **Deployment:** manueller SFTP-Upload über `deploy.cjs` auf ein bestehendes Webhosting.

Die Seitenaufteilung lautet:

```text
src/app/layout.tsx        -> Root-Layout, Fonts, Metadaten, Navbar
src/app/page.tsx          -> Portfolio-Startseite mit neuesten Beiträgen
src/app/blog/page.tsx     -> Beitragsübersicht
src/app/blog/[slug]/      -> Beitragsdetail, generateStaticParams, Metadaten
src/app/impressum/        -> Impressum
src/lib/posts.ts          -> Dateisystemzugriff, Frontmatter, Sortierung
```

## Datenflüsse und Integrationen

1. **Inhaltsaufnahme:** `src/content/blog/*.md` sind die einzige Quelle der Wahrheit. Neue Beiträge entstehen durch das Anlegen einer Datei, nicht über eine Oberfläche.
2. **Lesen zur Build-Zeit:** `getSortedPostsData` liest alle Dateien, parst das Frontmatter, leitet das Titelbild ab und sortiert absteigend nach `date`. `getPostData` liefert eine einzelne Seite inklusive Inhalt.
3. **Statische Seitenerzeugung:** `generateStaticParams` erzeugt für jeden Slug eine Route; `generateMetadata` erzeugt Open-Graph-Daten mit absolutem Bildpfad.
4. **Ausgabe:** Der Build erzeugt eine reine HTML-Ausgabe; zur Laufzeit werden keine Beiträge nachgeladen.
5. **Medien:** Bilder, Header-Grafiken und Audiodateien liegen statisch in `public/` und werden über den Basispfad ausgeliefert. Beiträge verweisen entsprechend auf Pfade mit `/blog/...`-Präfix.
6. **Externe Verweise:** Projekt- und Social-Links verlassen die Anwendung; es findet keine externe API-Anbindung statt.
7. **Deployment:** `out/` wird zu einem Archiv gepackt, per SFTP übertragen und serverseitig über ein PHP-Skript entpackt.
8. **Clientzustand:** `Navbar` verwaltet Mobile-Menü und offenes Dropdown; `FooterGame` hält Spielstand und kurzlebige Emoji-Animationen. Cookies, lokale Nutzerdaten und Tracking werden nicht verwendet.

## Wichtige Dateien und Einstiegspunkte

| Datei oder Verzeichnis | Rolle |
| --- | --- |
| `package.json` | Next.js-, Tailwind-, Markdown- und Deploy-Abhängigkeiten sowie Skripte. |
| `next.config.ts` | Statischer Export, Basispfad `/blog`, Trailing Slash, unoptimierte Bilder. |
| `src/app/layout.tsx` | Root-Layout mit Schriften, Metadaten und Navigationsleiste. |
| `src/app/page.tsx` | Portfolio-Startseite, Projektkarten, neueste Beiträge. |
| `src/app/blog/page.tsx` | Beitragsübersicht mit Titel, Datum, Vorspann und Bild. |
| `src/app/blog/[slug]/page.tsx` | Beitragsdetail mit Markdown-Rendering und Open-Graph-Metadaten. |
| `src/app/impressum/page.tsx` | Impressum. |
| `src/app/icon.tsx`, `src/app/globals.css` | Programmatisches Favicon und globales Styling. |
| `src/components/Navbar.tsx` | Navigation mit Projekt- und Social-Menü sowie Burger-Menü. |
| `src/components/FooterGame.tsx` | Clicker-Spiel im Seitenfuß. |
| `src/components/SunoBentoCard.tsx` | Karte zum Suno-Musik-Kanal. |
| `src/lib/posts.ts` | Dateisystemzugriff, Frontmatter-Auswertung, Sortierung, Bildextraktion. |
| `src/content/blog/*.md` | 12 veröffentlichte Beiträge mit Frontmatter. |
| `Artikel/` | Sechs Markdown-Entwürfe, eine Datei ohne Dateiendung und ein Anhangverzeichnis; nicht Teil des Builds. |
| `public/` | Bilder, Header-Grafiken, Audiodateien. |
| `out/` | Ergebnis des statischen Exports. |
| `deploy.cjs`, `zip.js`, `unzip.php` | Manueller Deploy-Pfad: Archiv, SFTP-Upload, serverseitiges Entpacken. |
| `ideas.md` | Redaktionelle Ideensammlung für weitere Artikel. |
| `AGENTS.md`, `CLAUDE.md` | Hinweise für Next.js-Agenten für diese Next.js-Version. |
| `README.md` | Unverändertes `create-next-app`-Template; beschreibt weder Projekt noch Deployment. |

## Nutzung und Entwicklung

### Web

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
```

`npm run dev` startet den Entwicklungsserver, `npm run build` erzeugt den statischen Export in `out/`. `npm run start` ist bei einem reinen Static Export nur eingeschränkt sinnvoll, da kein Server benötigt wird. Der Export wird anschließend manuell veröffentlicht.

### Beiträge veröffentlichen

1. Neue Datei unter `src/content/blog/` anlegen, Dateiname ohne Endung ist der Slug.
2. `title`, `date` und `excerpt` im Frontmatter setzen und ein Titelbild einbinden.
3. `npm run build` ausführen; die Seite für den neuen Slug entsteht automatisch.
4. Exportpaket über das Deployment-Skript veröffentlichen.

Der Deploy-Pfad benötigt einen Build, ein Archiv, den SFTP-Upload und das anschließende Entpacken auf dem Server. Für eine gemeinsame Entwicklung sollte dieser Schritt reproduzierbar und ohne fest hinterlegte Zugangsdaten aufgebaut sein.

## Projektstatus und Abgrenzung

- Der Projektstatus ist **active**. Die Anwendung ist gebaut, statisch exportiert, das Export-Ergebnis liegt in `out/` vor, und 12 Beiträge sind veröffentlicht.
- `package.json` weist Version `0.1.0` aus. Das Projekt ist privat, es ist kein öffentliches Paket und keine Bibliothek.
- Die Seite ist vollständig statisch. Es gibt keine Laufzeit-Logik, keine Middleware, keine API-Routen und keine Möglichkeit, Inhalte ohne Rebuild zu ändern.
- `Artikel/` enthält sieben Dateien (sechs Markdown-Entwürfe und eine Datei ohne Dateiendung) sowie ein Anhangverzeichnis. Diese redaktionellen Bestände sind bewusst nicht Teil des Builds und werden erst nach Überarbeitung nach `src/content/blog/` übernommen.
- `temp_html.html` und `temp_impressum.html` liegen als Hilfsdateien im Projektverzeichnis; `test_sftp.cjs` und `test_sftp2.cjs` sind Überbleibsel aus der Einrichtung des Deployments.
- `deploy.cjs` enthält fest hinterlegte Zugangsdaten für den SFTP-Upload. Konfigurationswerte und Zugangsdaten gehören nicht in diese Projektübersicht und sollten für eine weitere Veröffentlichung ausgelagert werden.
- `README.md` stammt aus dem Next.js-Template und empfiehlt Vercel, während der produktive Weg ein manueller SFTP-Upload ist. Diese Datei ersetzt den README für die tatsächliche Architektur.
- Der Basispfad `/blog` ist hart kodiert. Beitragsbilder müssen entsprechend mit `/blog/...` beginnen; relative oder absolute Pfade ohne dieses Präfix funktionieren im Export nicht.
- Es gibt keine Tests und keine CI-Pipeline. Der verlässliche Prüfpfad ist `npm run build` in Verbindung mit `npm run lint`.
- Der Workspace ist kein Git-Repository; es gibt daher keinen Commit-Status und keinen Rollback auf Seitenebene.
