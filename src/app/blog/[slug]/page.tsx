import { getPostData, getSortedPostsData } from '@/lib/posts';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const postData = getPostData(slug);
    
    // Use the frontmatter image if available, otherwise find the first markdown image in the content
    let imageUrl = postData.image || '';
    if (!imageUrl) {
      const imageMatch = postData.content.match(/!\[.*?\]\((.*?)\)/);
      if (imageMatch && imageMatch[1]) {
        imageUrl = imageMatch[1];
      }
    }
    
    const siteUrl = 'https://cornelius.lipponer.de';
    // If the image path is relative (e.g. starts with /blog), make it absolute
    const absoluteImageUrl = imageUrl 
      ? (imageUrl.startsWith('http') ? imageUrl : `${siteUrl}${imageUrl}`) 
      : `${siteUrl}/kochbuch_bg.png`; // Fallback image

    return {
      title: `${postData.title} | Cornelius Lipponer`,
      description: postData.excerpt,
      openGraph: {
        title: postData.title,
        description: postData.excerpt,
        url: `${siteUrl}/blog/${slug}/`,
        type: 'article',
        publishedTime: postData.date,
        images: [
          {
            url: absoluteImageUrl,
            alt: postData.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: postData.title,
        description: postData.excerpt,
        images: [absoluteImageUrl],
      },
    };
  } catch (e) {
    return {
      title: 'Artikel nicht gefunden',
    };
  }
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  let postData;
  try {
    postData = getPostData(slug);
  } catch (e) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto px-6 pt-28 pb-12 md:pt-36 md:pb-24">
      <div className="mb-8">
        <Link href="/blog" className="text-primary hover:underline mb-8 inline-block">← Zurück zur Übersicht</Link>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 tracking-tight">{postData.title}</h1>
        <div className="text-zinc-500">{new Date(postData.date).toLocaleDateString('de-DE')}</div>
      </div>
      
      <article className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-a:text-primary hover:prose-a:text-primary/80">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          components={{
            table: ({ children, ...props }) => (
              <div className="my-8 w-full overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/60 shadow-xl backdrop-blur-sm">
                <table className="w-full text-left text-sm text-zinc-300 border-collapse m-0" {...props}>
                  {children}
                </table>
              </div>
            ),
            thead: ({ children, ...props }) => (
              <thead className="bg-zinc-800/90 text-xs uppercase text-zinc-300 border-b border-zinc-700 font-semibold" {...props}>
                {children}
              </thead>
            ),
            th: ({ children, ...props }) => (
              <th className="px-4 py-3.5 font-semibold text-white tracking-wider border-b border-zinc-700" {...props}>
                {children}
              </th>
            ),
            td: ({ children, ...props }) => (
              <td className="px-4 py-3.5 border-b border-zinc-800/80 leading-relaxed text-zinc-300 align-middle" {...props}>
                {children}
              </td>
            ),
            tr: ({ children, ...props }) => (
              <tr className="hover:bg-zinc-800/40 transition-colors border-b border-zinc-800/50 last:border-0" {...props}>
                {children}
              </tr>
            ),
            img: ({ src, alt, ...props }) => {
              const ytMatch = typeof src === 'string' && src.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
              if (ytMatch) {
                return (
                  <div className="my-8 aspect-video w-full rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${ytMatch[1]}`}
                      title={alt || "YouTube video player"}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                );
              }
              return <img src={src} alt={alt} {...props} />;
            },
            iframe: ({ src, title, ...props }) => (
              // Eigene Demos unter /blog/<name>/ (z. B. Fabeltiere) brauchen mehr Höhe als ein Video, vor allem am Handy.
              <div className={`my-8 w-full rounded-xl overflow-hidden shadow-2xl border border-zinc-800 ${typeof src === 'string' && src.startsWith('/blog/') ? 'h-[640px] sm:h-[520px]' : 'aspect-video'}`}>
                <iframe
                  src={src}
                  title={title || "Video player"}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  {...props}
                />
              </div>
            )
          }}
        >
          {postData.content}
        </ReactMarkdown>
      </article>
    </main>
  );
}

