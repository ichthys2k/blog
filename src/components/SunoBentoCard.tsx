import Link from 'next/link';

export default function SunoBentoCard() {
  return (
    <div className="glass-card md:col-span-3 lg:col-span-4 p-5 md:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between group relative overflow-hidden gap-5 border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 shadow-[0_0_25px_rgba(168,85,247,0.12)]">
      {/* Background Graphic & Ambient Glow */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:opacity-40 transition-opacity duration-700 z-0 pointer-events-none" 
        style={{ backgroundImage: "url('/blog/blog/ki_musik_suno_header.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-900/85 to-zinc-950/75 z-0 pointer-events-none" />
      <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

      {/* Left Column: Title, Shortened Description & Suno Channel Button */}
      <div className="relative z-10 max-w-2xl flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-xl md:text-2xl font-bold mb-2 text-white flex items-center gap-2.5">
            <span>🎹</span>
            <a 
              href="https://suno.com/@ichthys2k" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-primary transition-colors flex items-center gap-2 group"
            >
              Ichthys2k: Das Suno Musik-Labor
              <span className="text-xs text-zinc-500 group-hover:text-primary transition-colors">↗</span>
            </a>
          </h3>

          <p className="text-zinc-300 text-xs md:text-sm leading-relaxed mb-4 drop-shadow-md">
            Theologische Tiefe trifft auf generative Klangwelten: Über 100 KI-Kompositionen zwischen Cyber-Industrial, dem Hohelied Salomos und energiegeladenem 90s-Boom-Bap.
          </p>
        </div>

        {/* Action Buttons: Standard Bento circular arrow button linking to Suno channel + Blog link */}
        <div className="flex flex-wrap items-center gap-3">
          <a 
            href="https://suno.com/@ichthys2k" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 text-xs md:text-sm font-semibold text-white hover:text-purple-300 transition-colors group/btn"
          >
            <span>Suno-Kanal entdecken</span>
            <span className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 group-hover/btn:bg-primary/50 text-white transition-all backdrop-blur-md shadow-[0_0_12px_rgba(168,85,247,0.25)] group-hover/btn:scale-105">
              ➔
            </span>
          </a>
          <Link 
            href="/blog/der-geist-in-der-maschine-ki-musik" 
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-zinc-200 border border-white/10 font-medium text-xs transition-colors"
          >
            <span>📖</span> Zum Blogartikel
          </Link>
        </div>
      </div>

      {/* Right Column: Single Embedded Suno Player Card */}
      <div className="w-full lg:w-[340px] xl:w-[380px] shrink-0 relative z-10">
        <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 bg-zinc-950/85 shadow-xl p-2.5 backdrop-blur-xl group/player hover:border-purple-400/50 transition-colors">
          <div className="flex items-center justify-between px-1.5 pb-1.5 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-zinc-300 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              An der Quelle (I)
            </span>
            <a 
              href="https://suno.com/@ichthys2k" 
              target="_blank" 
              rel="noreferrer"
              className="text-[11px] text-purple-300 hover:text-white transition-colors font-medium"
            >
              @ichthys2k ↗
            </a>
          </div>

          <iframe
            src="https://suno.com/embed/0235e159-4b0d-4fdc-89f9-29cbf507b5e4"
            title="An der Quelle (I) by Ichthys2k on Suno"
            allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="w-full h-[130px] rounded-xl border-0 block"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}


