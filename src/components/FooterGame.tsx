'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';

const EMOJIS = ['🎮', '👾', '🚀', '💻', '🏫', '🍎', '✝️', '🕊️', '📖', '👨‍🍳', '🔥', '✨'];

export default function FooterGame() {
  const [score, setScore] = useState(0);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number; emoji: string; left: number }[]>([]);

  const handleClick = useCallback(() => {
    setScore(s => s + 1);
    
    const id = Date.now() + Math.random();
    const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const left = 5 + Math.random() * 90; // 5% to 95% across the screen

    setFloatingEmojis(prev => [...prev, { id, emoji, left }]);

    // Remove the emoji after animation finishes (3 seconds)
    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(e => e.id !== id));
    }, 3000);
  }, []);

  return (
    <footer className="mt-24 pb-12 text-center text-zinc-600 text-sm relative">
      <p className="mb-2">Built with Next.js, Tailwind, and a lot of ☕. © {new Date().getFullYear()} Cornelius Lipponer.</p>
      <Link href="/impressum" className="hover:text-primary transition-colors">Impressum</Link>
      
      <div className="mt-4 flex flex-col items-center justify-center">
        <button 
          onClick={handleClick}
          className="text-3xl opacity-50 hover:opacity-100 hover:scale-125 active:scale-90 transition-all cursor-pointer" 
          title="Klick mich für einen Emoji-Boost!"
        >
          🚀
        </button>
        {score > 0 && (
          <span className="mt-2 font-display font-bold text-accent animate-pulse">
            Score: {score}
          </span>
        )}
      </div>

      {/* Floating Emojis */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {floatingEmojis.map((item) => (
          <div
            key={item.id}
            className="absolute bottom-0 text-5xl animate-float-up"
            style={{ left: `${item.left}%` }}
          >
            {item.emoji}
          </div>
        ))}
      </div>
    </footer>
  );
}
