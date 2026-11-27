import fs from 'fs';
import path from 'path';
import type { Element, Root } from 'hast';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { getPostData, getSortedPostsData } from '@/lib/posts';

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

// Relative Pfade (/blog/bild.png) müssen im Feed absolut sein, sonst findet der Reader sie nicht.
// Andere Protokolle als http(s), mailto und tel (z. B. javascript:) werden entfernt.
const absoluteUrl = (url: string) => {
  if (url.startsWith('/') && !url.startsWith('//')) return `${SITE}${url}`;
  return /^(https?:|mailto:|tel:|#)/i.test(url) ? url : '';
};

const YOUTUBE = /(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/;

// Videos und Player (iframes) laufen in Feed-Readern meist nicht: durch einen Link ersetzen.
const toLink = (href: string, label: string): Element => ({
  type: 'element',
  tagName: 'p',
  properties: {},
  children: [
    { type: 'element', tagName: 'a', properties: { href }, children: [{ type: 'text', value: label }] },
  ],
});

// Passt den HTML-Baum für den Feed an: absolute Adressen, Videos als Links.
function rehypeFeed() {
  return (tree: Root) => {
    visit(tree, 'element', (node, index, parent) => {
      const props = node.properties;
      if (node.tagName === 'iframe' || node.tagName === 'img') {
        const src = String(props.src ?? '');
        const youtube = src.match(YOUTUBE);
        const label = String(props.title ?? props.alt ?? '');
        if (youtube || node.tagName === 'iframe') {
          const target = youtube ? `https://www.youtube.com/watch?v=${youtube[1]}` : src;
          if (parent && index !== undefined && target) {
            const text = youtube ? `${label || 'Video'} auf YouTube ansehen` : `${label || 'Eingebetteten Inhalt'} im Blog ansehen`;
            parent.children[index] = toLink(absoluteUrl(target), text);
          } else if (parent && index !== undefined) {
            parent.children.splice(index, 1);
          }
          return;
        }
      }
      for (const attr of ['href', 'src'] as const) {
        if (typeof props[attr] === 'string') props[attr] = absoluteUrl(props[attr]);
      }
    });
  };
}

// Artikeltext als HTML (Markdown mit GFM und eingebettetem HTML, wie auf der Artikelseite).
const markdownToHtml = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeFeed)
  .use(rehypeStringify);

const renderContent = (markdown: string): string => String(markdownToHtml.processSync(markdown));

// Inhalt in CDATA, damit das HTML nicht als XML gelesen wird.
const cdata = (html: string) => `<![CDATA[${html.replace(/\]\]>/g, ']]]]><![CDATA[>')}]]>`;

// Artikeldatum (YYYY-MM-DD) als RFC-822-Datum, wie RSS es verlangt.
const toRfc822 = (date: string) => new Date(`${date}T06:00:00Z`).toUTCString();

export async function GET() {
  const posts = getSortedPostsData();
  const lastBuildDate = posts.length ? toRfc822(String(posts[0].date)) : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${SITE}/blog/${encodeURIComponent(post.slug)}/`;
      const { content } = getPostData(post.slug);
      const html = renderContent(content);
      // Steht das Titelbild schon im Text, braucht es kein zusätzliches enclosure (Doppelbild im Reader).
      const image = post.image?.startsWith('/') && !content.includes(post.image) ? `${SITE}${post.image}` : '';
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${toRfc822(String(post.date))}</pubDate>
      <description>${escapeXml(post.excerpt ?? '')}</description>
      <content:encoded>${cdata(html)}</content:encoded>${
        image ? `\n      <enclosure url="${escapeXml(encodeURI(image))}" type="${mimeType(image)}" length="${fileSize(post.image ?? '')}"/>` : ''
      }
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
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
