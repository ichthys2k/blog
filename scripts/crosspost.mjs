#!/usr/bin/env node
// Bereitet für neue Blog-Artikel Social-Media-Material vor und schickt es per ntfy aufs Handy.
//
// Warum halbautomatisch? Das Instagram-Konto ist privat, und die Instagram-API
// funktioniert nur mit öffentlichen Creator-/Business-Konten. WhatsApp-Status hat
// keine API. Das Skript erzeugt deshalb alles fertig (Story-Bild, Feed-Bild, Text mit
// Link) und schickt es per ntfy-Push; das Teilen selbst übernimmt der Mensch.
//
// Aufruf:
//   node scripts/crosspost.mjs prepare <ordner> [--slug <slug>] [--force]
//       Findet neue Artikel (Datum erreicht, aber noch nicht auf der Live-Seite) und
//       erzeugt pro Artikel <ordner>/<slug>/{story.jpg,feed.jpg,caption.txt}
//       sowie <ordner>/manifest.json. Mit --force entfällt die Live-Prüfung.
//   node scripts/crosspost.mjs send <ordner> [--dry]
//       Schickt die vorbereiteten Artikel per ntfy (Secrets NTFY_TOPIC, optional
//       NTFY_SERVER, NTFY_TOKEN). Ohne NTFY_TOPIC passiert nichts.
//
// Einzelne Artikel überspringen: `social: false` im Frontmatter.

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const SITE = (process.env.SITE_URL || 'https://cornelius.lipponer.de').replace(/\/$/, '');
const POSTS_DIR = path.join(process.cwd(), 'src/content/blog');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const FONT = "'Noto Sans', 'DejaVu Sans', 'Liberation Sans', sans-serif";

// ---------- Artikel einlesen ----------

function readPosts() {
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
  const posts = [];
  for (const file of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'))) {
    const slug = file.replace(/\.md$/, '');
    if (!/^[a-z0-9-]+$/.test(slug)) {
      console.warn(`Übersprungen (Slug nicht URL-tauglich): ${file}`);
      continue;
    }
    const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));
    if (data.social === false) continue;
    if (!data.title || String(data.date) > today) continue;
    const image = data.image || content.match(/!\[.*?\]\((.*?)\)/)?.[1] || '';
    posts.push({
      slug,
      title: String(data.title),
      date: String(data.date),
      excerpt: String(data.excerpt || ''),
      image,
      url: `${SITE}/blog/${slug}/`,
    });
  }
  return posts;
}

// Neu = die Seite des Artikels ist auf der Live-Seite noch nicht erreichbar (404).
// Bei Netzwerkfehlern oder anderen Antworten lieber nichts senden als doppelt.
async function isNew(post) {
  try {
    const res = await fetch(post.url, { method: 'HEAD', redirect: 'follow' });
    if (res.status === 404) return true;
    if (res.status !== 200) console.warn(`${post.slug}: unerwarteter Status ${res.status}, übersprungen`);
    return false;
  } catch (err) {
    console.warn(`${post.slug}: Live-Prüfung fehlgeschlagen (${err.message}), übersprungen`);
    return false;
  }
}

// ---------- Bilder ----------

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(text, maxChars) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + ' ' + word : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Größte Schrift wählen, bei der der Titel in maxLines Zeilen passt.
function fitTitle(title, width, maxLines) {
  for (let size = 76; size >= 44; size -= 4) {
    const lines = wrap(title, Math.floor(width / (size * 0.62)));
    if (lines.length <= maxLines) return { size, lines };
  }
  const size = 44;
  const lines = wrap(title, Math.floor(width / (size * 0.62))).slice(0, maxLines);
  lines[lines.length - 1] = lines[lines.length - 1].replace(/\s*\S*$/, '') + ' …';
  return { size, lines };
}

async function renderCard({ post, width, height, safeTop, safeBottom, file }) {
  // sharp nur hier laden: `send` läuft ohne devDependencies.
  const { default: sharp } = await import('sharp');
  const margin = 80;
  const textWidth = width - 2 * margin;
  const { size, lines } = fitTitle(post.title, textWidth, 6);
  const lineHeight = Math.round(size * 1.22);
  const blockHeight = lines.length * lineHeight;
  // Titelblock endet oberhalb des unteren Sicherheitsrands (Story-Oberfläche).
  const footerY = height - safeBottom;
  const titleTop = footerY - 120 - blockHeight;

  const tspans = lines
    .map((l, i) => `<text x="${margin}" y="${titleTop + size + i * lineHeight}" font-size="${size}" font-weight="700" fill="#fff">${esc(l)}</text>`)
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" font-family="${FONT}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.3" stop-color="#0f172a" stop-opacity="0.1"/>
      <stop offset="0.7" stop-color="#0f172a" stop-opacity="0.94"/>
    </linearGradient></defs>
    <rect width="${width}" height="${height}" fill="url(#g)"/>
    <text x="${margin}" y="${safeTop + 40}" font-size="34" font-weight="700" fill="#fbbf24" letter-spacing="4">NEUER BLOGARTIKEL</text>
    ${tspans}
    <rect x="${margin}" y="${footerY - 70}" width="120" height="6" fill="#fbbf24"/>
    <text x="${margin}" y="${footerY - 10}" font-size="36" fill="#e2e8f0">cornelius.lipponer.de</text>
  </svg>`;

  const bgPath = post.image.startsWith('/') ? path.join(PUBLIC_DIR, post.image) : '';
  let base;
  if (bgPath && fs.existsSync(bgPath)) {
    base = sharp(bgPath).resize(width, height, { fit: 'cover', position: 'attention' }).modulate({ brightness: 0.75 });
  } else {
    base = sharp({ create: { width, height, channels: 3, background: '#1e293b' } });
  }
  await base.composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 88 }).toFile(file);
}

// ---------- Text ----------

function shorten(text, max) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (sentenceEnd > max * 0.5) return cut.slice(0, sentenceEnd + 1);
  return cut.replace(/\s+\S*$/, '') + ' …';
}

function buildCaption(post) {
  return `Neuer Blogartikel: ${post.title}\n\n${shorten(post.excerpt, 300)}\n\n👉 ${post.url}\n`;
}

// ---------- Befehle ----------

async function prepare(outDir, args) {
  const onlySlug = args.includes('--slug') ? args[args.indexOf('--slug') + 1] : null;
  const force = args.includes('--force');
  fs.mkdirSync(outDir, { recursive: true });

  const candidates = readPosts().filter((p) => !onlySlug || p.slug === onlySlug);
  const fresh = [];
  for (const post of candidates) {
    if (force || (await isNew(post))) fresh.push(post);
  }

  for (const post of fresh) {
    const dir = path.join(outDir, post.slug);
    fs.mkdirSync(dir, { recursive: true });
    await renderCard({ post, width: 1080, height: 1920, safeTop: 260, safeBottom: 380, file: path.join(dir, 'story.jpg') });
    await renderCard({ post, width: 1080, height: 1350, safeTop: 90, safeBottom: 110, file: path.join(dir, 'feed.jpg') });
    fs.writeFileSync(path.join(dir, 'caption.txt'), buildCaption(post));
    console.log(`Vorbereitet: ${post.slug}`);
  }
  fs.writeFileSync(
    path.join(outDir, 'manifest.json'),
    JSON.stringify(fresh.map(({ slug, title, url }) => ({ slug, title, url })), null, 2),
  );
  console.log(fresh.length ? `${fresh.length} neue(r) Artikel` : 'Keine neuen Artikel.');
}

async function ntfy(topicUrl, headers, query, body) {
  const url = `${topicUrl}?${new URLSearchParams(query)}`;
  const res = await fetch(url, { method: body instanceof Uint8Array ? 'PUT' : 'POST', headers, body });
  if (!res.ok) throw new Error(`ntfy antwortete ${res.status}: ${await res.text()}`);
}

async function send(dir, args) {
  const dry = args.includes('--dry');
  const manifestFile = path.join(dir, 'manifest.json');
  if (!fs.existsSync(manifestFile)) return console.log('Kein Manifest, nichts zu senden.');
  const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
  if (!manifest.length) return console.log('Keine neuen Artikel, nichts zu senden.');

  const topic = process.env.NTFY_TOPIC;
  if (!topic && !dry) return console.log('NTFY_TOPIC nicht gesetzt, es wird nichts gesendet.');
  const server = (process.env.NTFY_SERVER || 'https://ntfy.sh').replace(/\/$/, '');
  const topicUrl = `${server}/${topic}`;
  const headers = process.env.NTFY_TOKEN ? { Authorization: `Bearer ${process.env.NTFY_TOKEN}` } : {};

  for (const post of manifest) {
    const caption = fs.readFileSync(path.join(dir, post.slug, 'caption.txt'), 'utf8');
    const steps = [
      { q: { title: `Neuer Artikel: ${post.title}`, click: post.url, tags: 'newspaper' }, body: caption, label: 'Text' },
      ...[
        ['story', 'Story-Bild (1080×1920) für Instagram-Story und WhatsApp-Status. Link-Sticker: ' + post.url],
        ['feed', 'Feed-Bild (1080×1350) für einen Instagram-Beitrag. Text steht oben, Link in die Bio.'],
      ].map(([name, message]) => ({
        q: { filename: `${post.slug}-${name}.jpg`, message, title: post.title },
        body: new Uint8Array(fs.readFileSync(path.join(dir, post.slug, `${name}.jpg`))),
        label: name,
      })),
    ];
    for (const step of steps) {
      if (dry) {
        console.log(`[dry] ${post.slug}: ${step.label}`);
        continue;
      }
      await ntfy(topicUrl, headers, step.q, step.body);
      console.log(`Gesendet: ${post.slug} (${step.label})`);
    }
  }
}

const [command, dir, ...rest] = process.argv.slice(2);
if (!['prepare', 'send'].includes(command) || !dir) {
  console.error('Aufruf: node scripts/crosspost.mjs <prepare|send> <ordner> [Optionen]');
  process.exit(2);
}
try {
  await (command === 'prepare' ? prepare : send)(dir, rest);
} catch (err) {
  console.error(err);
  process.exit(1);
}
