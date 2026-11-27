import fs from 'fs';
import path from 'path';
import { getSortedPostsData } from '@/lib/posts';

// Statischer Export: Die Datei wird beim Build als /feed.xml erzeugt.
export const dynamic = 'force-static';

const SITE = 'https://cornelius.lipponer.de';
const TITLE = 'Cornelius Lipponer | Glaube, Code & Klassenzimmer';
const DESCRIPTION = 'Blog von Cornelius Lipponer – Lehrer, Entwickler und Gamer.';

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Artikeldatum (YYYY-MM-DD) als RFC-822-Datum, wie RSS es verlangt.
const toRfc822 = (date: string) => new Date(`${date}T06:00:00Z`).toUTCString();

export async function GET() {
  const posts = getSortedPostsData();
  const lastBuildDate = posts.length ? toRfc822(String(posts[0].date)) : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${SITE}/blog/${encodeURIComponent(post.slug)}/`;
      const image = post.image?.startsWith('/') ? `${SITE}${post.image}` : '';
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${toRfc822(String(post.date))}</pubDate>
      <description>${escapeXml(post.excerpt ?? '')}</description>${
        image ? `\n      <enclosure url="${escapeXml(encodeURI(image))}" type="${mimeType(image)}" length="${fileSize(post.image ?? '')}"/>` : ''
      }
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(TITLE)}</title>
    <link>${SITE}/blog/</link>
    <description>${escapeXml(DESCRIPTION)}</description>
    <language>de-DE</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}

function mimeType(file: string): string {
  const ext = file.split('.').pop()?.toLowerCase();
  if (ext === 'png') return 'image/png';
  if (ext === 'gif') return 'image/gif';
  if (ext === 'webp') return 'image/webp';
  return 'image/jpeg';
}

// Dateigröße des Artikelbilds in public/ (RSS verlangt die Länge im enclosure).
function fileSize(publicPath: string): number {
  try {
    return fs.statSync(path.join(process.cwd(), 'public', publicPath)).size;
  } catch {
    return 0;
  }
}
