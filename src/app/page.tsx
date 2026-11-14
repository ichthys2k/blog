import Link from 'next/link';
import { FaInstagram, FaThreads, FaYoutube } from 'react-icons/fa6';
import { getSortedPostsData } from '@/lib/posts';
import FooterGame from '@/components/FooterGame';
import SunoBentoCard from '@/components/SunoBentoCard';

export default async function Home() {
  const posts = getSortedPostsData();

  return (
    <main className="max-w-6xl mx-auto px-6 pt-28 pb-12 md:pt-36 md:pb-24">
      {/* Header Section */}
      <header className="mb-16 text-center md:text-left">
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          Hi!, ich bin <span className="text-gradient">Cornelius Lipponer</span> 👋
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 font-sans max-w-2xl">
          Realschullehrer. Vibe-Code-Enthusiast. Theologie-Nerd.<br className="hidden md:block"/> 
          Willkommen in meiner digitalen Bento-Box: <span className="text-zinc-200">Glaube, Code & Klassenzimmer</span>.
        </p>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-auto md:auto-rows-[minmax(200px,auto)]">
        
        {/* About Me - Large spanning card */}
        <div className="glass-card md:col-span-2 md:row-span-2 p-8 flex flex-col justify-between group">
          <div>
            <div className="text-4xl mb-4">🏫</div>
            <h2 className="font-display text-2xl font-bold mb-2">Über Mich</h2>
            <p className="text-zinc-400 leading-relaxed">
              Ich bin Lehrer an der Freien Evangelischen Schule in Reutlingen. 
              Wenn ich nicht im Klassenzimmer stehe oder mit meiner Familie unterwegs bin, entwickle ich Web-Apps, Minigames 
              und erkunde die faszinierende Schnittmenge zwischen christlichem Glauben und moderner Technologie.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-xs font-semibold bg-primary/20 text-primary px-3 py-1 rounded-full">Pädagogik</span>
            <span className="text-xs font-semibold bg-secondary/20 text-secondary px-3 py-1 rounded-full">Theologie</span>
            <span className="text-xs font-semibold bg-accent/20 text-accent px-3 py-1 rounded-full">Tech</span>
          </div>
        </div>

        {/* Stroodle Project */}
        <Link href="https://www.lipponer.de/stroodle/" target="_blank" className="glass-card md:col-span-1 md:row-span-2 p-8 flex flex-col justify-between group overflow-hidden relative">
          <div className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity duration-500 z-0" style={{ backgroundImage: "url('/blog/stroodle_bg.png')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 to-zinc-900/20 z-0"></div>
          
          <div className="absolute -right-6 -top-6 text-[100px] opacity-10 group-hover:scale-110 transition-transform duration-500 z-10">📅</div>
          <div className="relative z-10">
            <h3 className="font-display text-xl font-bold mb-2 text-white group-hover:text-secondary transition-colors">Stroodle</h3>
            <p className="text-zinc-300 text-sm drop-shadow-md">Der smarte Event-Planer: Termine finden & Aufgaben verteilen. Ganz ohne Anmeldung.</p>
          </div>
          <div className="mt-4 relative z-10">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-secondary/40 text-white transition-colors backdrop-blur-md">
              ➔
            </span>
          </div>
        </Link>

        {/* Todo.txt WebApp Project */}
        <Link href="https://www.lipponer.de/2do/" target="_blank" className="glass-card md:col-span-1 md:row-span-2 p-8 flex flex-col justify-between group overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/95 via-zinc-900/60 to-zinc-900/25 z-0"></div>
          
          <div className="absolute -right-6 -top-6 text-[100px] opacity-10 group-hover:scale-110 transition-transform duration-500 z-10">🎯</div>
          <div className="relative z-10">
            <h3 className="font-display text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">Todo.txt WebApp</h3>
            <p className="text-zinc-300 text-sm drop-shadow-md">Minimalistische Aufgabenverwaltung: Synchronisiert mit OneDrive oder lokal im Browser. Im zukunftssicheren todo.txt-Format.</p>
          </div>
          <div className="mt-4 relative z-10">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-primary/40 text-white transition-colors backdrop-blur-md">
              ➔
            </span>
          </div>
        </Link>

        {/* Socials */}
        <div className="col-span-1 row-span-1 flex flex-col gap-3">
          <Link href="https://www.instagram.com/ichthys2k" target="_blank" className="glass-card flex-1 flex items-center gap-3 px-4 group hover:border-pink-500/50 transition-colors">
            <div className="text-xl text-pink-500"><FaInstagram /></div>
            <div>
              <span className="font-bold text-xs block">Instagram</span>
              <span className="text-[10px] text-zinc-500">@ichthys2k</span>
            </div>
          </Link>
          <Link href="https://www.threads.com/@ichthys2k" target="_blank" className="glass-card flex-1 flex items-center gap-3 px-4 group hover:border-zinc-300/50 transition-colors">
            <div className="text-xl text-zinc-100"><FaThreads /></div>
            <div>
              <span className="font-bold text-xs block">Threads</span>
              <span className="text-[10px] text-zinc-500">@ichthys2k</span>
            </div>
          </Link>
          <Link href="https://www.youtube.com/@ichthys2k" target="_blank" className="glass-card flex-1 flex items-center gap-3 px-4 group hover:border-red-500/50 transition-colors">
            <div className="text-xl text-red-500"><FaYoutube /></div>
            <div>
              <span className="font-bold text-xs block">YouTube</span>
              <span className="text-[10px] text-zinc-500">@ichthys2k</span>
            </div>
          </Link>
        </div>

        {/* Kochbuch */}
        <Link href="https://thecrazygerman.de/kochbuch/" target="_blank" className="glass-card col-span-1 row-span-1 p-6 flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-60 transition-opacity duration-500 z-0" style={{ backgroundImage: "url('/blog/kochbuch_bg.png')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 to-transparent z-0"></div>
          
          <div className="text-3xl relative z-10 drop-shadow-lg">👨‍🍳</div>
          <div className="relative z-10">
            <h3 className="font-display font-bold text-lg text-white group-hover:text-accent transition-colors drop-shadow-md">Kochbuch</h3>
            <p className="text-zinc-300 text-xs mt-1 drop-shadow-md">20 Jahre gesammelte Rezepte.</p>
          </div>
        </Link>

        {/* Großer Preis - Spans 2 columns */}
        <Link href="https://lipponer.de/grosser-preis/" target="_blank" className="glass-card md:col-span-2 row-span-1 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between group relative overflow-hidden gap-4">
          <div className="absolute inset-0 bg-cover bg-left-top opacity-30 group-hover:opacity-60 transition-opacity duration-500 z-0" style={{ backgroundImage: "url('/blog/grosser-preis.png')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/90 via-zinc-900/80 to-transparent z-0"></div>
          
          <div className="relative z-10 max-w-2xl">
            <h3 className="font-display text-2xl font-bold mb-2 flex items-center gap-2 text-white group-hover:text-primary transition-colors">
              <span className="text-3xl">🏆</span> Großer Preis
            </h3>
            <p className="text-zinc-300 text-sm drop-shadow-md">
              Das interaktive Quiz-Spiel für den Unterricht. Perfekt für die Wiederholung vor Klassenarbeiten!
            </p>
          </div>
          <div className="relative z-10 sm:justify-end mt-4 sm:mt-0">
             <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 group-hover:bg-primary/40 text-white transition-colors backdrop-blur-md">
                ➔
             </span>
          </div>
        </Link>

        {/* Brett & Blatt - Spielesammlung */}
        <div className="glass-card md:col-span-3 lg:col-span-4 p-5 md:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between group relative overflow-hidden gap-5 border border-amber-600/30 hover:border-amber-500/60 transition-all duration-500">
          <div className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-70 transition-opacity duration-700 z-0 pointer-events-none" style={{ backgroundImage: "url('/blog/blog/brett-und-blatt-poker.jpg')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-900/70 to-zinc-950/20 z-0 pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-2 text-white flex items-center gap-2.5">
              <span>🕯️</span> Brett &amp; Blatt
            </h3>
            <p className="text-zinc-300 text-xs md:text-sm leading-relaxed drop-shadow-md">
              55 Karten- und Brettspiele für den Browser: von Schach über Skat und Doppelkopf bis zu Partyspielen für die ganze Klasse.
              Allein gegen den Computer, zu mehreren an einem Gerät oder online per Raumcode. Kostenlos, ohne Werbung und ohne Konto.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-[11px] font-semibold bg-white/10 text-zinc-200 px-3 py-1 rounded-full">♟️ Schach &amp; Go</span>
              <span className="text-[11px] font-semibold bg-white/10 text-zinc-200 px-3 py-1 rounded-full">🃏 Skat &amp; Doppelkopf</span>
              <span className="text-[11px] font-semibold bg-white/10 text-zinc-200 px-3 py-1 rounded-full">🎲 bis 30 Spieler</span>
              <span className="text-[11px] font-semibold bg-white/10 text-zinc-200 px-3 py-1 rounded-full">📐 Mathe 5/6</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 lg:justify-end">
            <Link href="https://spiele.lipponer.de" target="_blank" className="bg-amber-500/20 text-amber-300 border border-amber-500/50 hover:bg-amber-500/30 font-bold text-sm px-5 py-2.5 rounded-lg transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]">🎮 Jetzt spielen</Link>
            <Link href="/blog/brett-und-blatt-spielesammlung" className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-zinc-200 border border-white/10 font-medium text-xs transition-colors">
              <span>📖</span> Zum Blogartikel
            </Link>
          </div>
        </div>

        {/* Suno Abenteuer - Cyber-Gospel & KI-Musik */}
        <SunoBentoCard />

        {/* Minigames - Spans full width */}
        <div className="glass-card md:col-span-3 lg:col-span-4 row-span-1 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between group relative overflow-hidden gap-4">
          <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-accent/10 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h3 className="font-display text-2xl font-bold mb-1 flex items-center gap-2">
              <span>🎮</span> Minigames & Idle Games
            </h3>
            <p className="text-zinc-400 text-sm">Der legendäre Emoji Clicker, sowie Emoji-Sortierer, Bibelquiz & Drachenspiel.</p>
          </div>
          <div className="flex flex-wrap gap-2 z-10 sm:justify-end">
            <Link href="https://thecrazygerman.de/" target="_blank" className="bg-accent/20 text-accent border border-accent/50 hover:bg-accent/30 font-bold text-sm px-4 py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]">✨ Emoji Clicker</Link>
            <Link href="https://thecrazygerman.de/minigames/emoji-sortierer" target="_blank" className="bg-white/10 hover:bg-white/20 text-sm px-4 py-2 rounded-lg transition-colors">Emoji-Sortierer</Link>
            <Link href="https://thecrazygerman.de/minigames/biblequiz" target="_blank" className="bg-white/10 hover:bg-white/20 text-sm px-4 py-2 rounded-lg transition-colors">Bibelquiz</Link>
            <Link href="https://thecrazygerman.de/minigames/drachenspiel" target="_blank" className="bg-white/10 hover:bg-white/20 text-sm px-4 py-2 rounded-lg transition-colors">Drachenspiel</Link>
          </div>
        </div>

      </div>

      {/* Blog Section */}
      <section className="mt-24">
        <h2 className="font-display text-3xl font-bold mb-8 flex items-center gap-3">
          <span>📝</span> Neueste Artikel
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="block glass-card group hover:border-primary/50 flex flex-col justify-between overflow-hidden">
              {post.image ? (
                <div className="relative h-48 w-full overflow-hidden bg-zinc-900 border-b border-zinc-800/30">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-zinc-900 via-secondary/10 to-zinc-900 border-b border-zinc-800/30 flex items-center justify-center">
                  <span className="text-4xl opacity-25 group-hover:scale-110 transition-transform duration-500">📝</span>
                </div>
              )}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-zinc-400 text-sm mt-3 leading-relaxed line-clamp-3">{post.excerpt}</p>
                </div>
                <div className="text-xs text-zinc-500 mt-6">{new Date(post.date).toLocaleDateString('de-DE')}</div>
              </div>
            </Link>
          ))}
          {posts.length === 0 && (
            <p className="text-zinc-500">Noch keine Beiträge vorhanden.</p>
          )}
        </div>
      </section>
      
      {/* Footer Game */}
      <FooterGame />
    </main>
  );
}
