"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FaInstagram, FaThreads, FaYoutube, FaRss, FaChevronDown, FaBars, FaXmark } from 'react-icons/fa6';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const projects = [
    { name: "Stroodle", description: "Smarter Event-Planer", url: "https://stroodle.lipponer.de/" },
    { name: "Todo.txt WebApp", description: "Aufgabenverwaltung", url: "https://www.lipponer.de/2do/" },
    { name: "Großer Preis", description: "Unterrichts-Quizspiel", url: "https://grosser-preis.lipponer.de/" },
    { name: "Brett & Blatt", description: "Karten- & Brettspiele im Browser", url: "https://spiele.lipponer.de" },
    { name: "Minigames & Clicker", description: "Spiele & Idle Games", url: "https://thecrazygerman.de/" }
  ];

  const socials = [
    { name: "Instagram", icon: <FaInstagram />, handle: "@ichthys2k", url: "https://www.instagram.com/ichthys2k" },
    { name: "Threads", icon: <FaThreads />, handle: "@ichthys2k", url: "https://www.threads.com/@ichthys2k" },
    { name: "YouTube", icon: <FaYoutube />, handle: "@ichthys2k", url: "https://www.youtube.com/@ichthys2k" },
    { name: "RSS-Feed", icon: <FaRss />, handle: "Blog abonnieren", url: "/feed.xml" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-zinc-950/70 border-b border-zinc-800/50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" ref={dropdownRef}>
        
        {/* Brand / Logo */}
        <Link href="/" className="font-display font-bold text-lg tracking-tight text-white hover:text-primary transition-colors flex items-center gap-2 group">
          <span className="text-xl group-hover:scale-110 transition-transform duration-300">👋</span>
          <span>Cornelius Lipponer</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
            Startseite
          </Link>
          <Link href="/blog" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
            Blog
          </Link>

          {/* Projects Dropdown */}
          <div className="relative">
            <button 
              onClick={() => toggleDropdown('projects')}
              className={`flex items-center gap-1 text-sm font-medium text-zinc-300 hover:text-white transition-colors focus:outline-none ${activeDropdown === 'projects' ? 'text-white' : ''}`}
            >
              Projekte <FaChevronDown className={`text-[10px] transition-transform duration-200 ${activeDropdown === 'projects' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'projects' && (
              <div className="absolute right-0 mt-2 w-72 origin-top-right rounded-xl border border-zinc-850 bg-zinc-900 p-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="grid gap-1">
                  {projects.map((project) => (
                    <a
                      key={project.name}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-zinc-800 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="text-sm font-semibold text-white">{project.name}</span>
                      <span className="text-xs text-zinc-400">{project.description}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Socials Dropdown */}
          <div className="relative">
            <button 
              onClick={() => toggleDropdown('socials')}
              className={`flex items-center gap-1 text-sm font-medium text-zinc-300 hover:text-white transition-colors focus:outline-none ${activeDropdown === 'socials' ? 'text-white' : ''}`}
            >
              Socials <FaChevronDown className={`text-[10px] transition-transform duration-200 ${activeDropdown === 'socials' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'socials' && (
              <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-zinc-850 bg-zinc-900 p-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="grid gap-1">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-zinc-800 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="text-zinc-300 text-lg">{social.icon}</span>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-white">{social.name}</span>
                        <span className="text-[10px] text-zinc-400">{social.handle}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors focus:outline-none"
        >
          {isOpen ? <FaXmark className="text-xl" /> : <FaBars className="text-xl" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-6 py-4 flex flex-col gap-4">
          <Link 
            href="/" 
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Startseite
          </Link>
          <Link 
            href="/blog" 
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Blog
          </Link>
          
          <div className="border-t border-zinc-900 pt-3">
            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Projekte</h4>
            <div className="grid grid-cols-2 gap-2">
              {projects.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-0.5 rounded-lg p-2 hover:bg-zinc-900 transition-colors border border-zinc-900"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-xs font-semibold text-white">{project.name}</span>
                  <span className="text-[10px] text-zinc-500">{project.description}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-3">
            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Social Links</h4>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg p-2 hover:bg-zinc-900 transition-colors border border-zinc-900 text-xs font-medium text-white"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-base text-zinc-400">{social.icon}</span>
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
