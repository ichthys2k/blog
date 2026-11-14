import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';

export default function BlogIndex() {
  const posts = getSortedPostsData();

  return (
    <main className="max-w-4xl mx-auto px-6 pt-28 pb-12 md:pt-36 md:pb-24">
      <header className="mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 tracking-tight">Blog</h1>
        <p className="text-xl text-zinc-400 font-sans">
          Gedanken zu Glaube, Code & Klassenzimmer.
        </p>
      </header>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug} className="block glass-card group hover:border-primary/50 overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {post.image ? (
                <div className="relative w-full md:w-64 h-48 md:h-auto min-h-[180px] overflow-hidden bg-zinc-900 md:border-r border-b md:border-b-0 border-zinc-800/30 flex-shrink-0">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="relative w-full md:w-64 h-48 md:h-auto min-h-[180px] overflow-hidden bg-gradient-to-br from-zinc-900 via-secondary/10 to-zinc-900 md:border-r border-b md:border-b-0 border-zinc-800/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-4xl opacity-25 group-hover:scale-110 transition-transform duration-500">📝</span>
                </div>
              )}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h2 className="text-2xl font-bold font-display group-hover:text-primary transition-colors line-clamp-2">{post.title}</h2>
                  <div className="text-sm text-zinc-500 mb-4 mt-1">{new Date(post.date).toLocaleDateString('de-DE')}</div>
                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
        {posts.length === 0 && (
          <p className="text-zinc-500">Noch keine Beiträge vorhanden.</p>
        )}
      </div>
      
      <div className="mt-12">
        <Link href="/" className="text-primary hover:underline">← Zurück zur Startseite</Link>
      </div>
    </main>
  );
}
