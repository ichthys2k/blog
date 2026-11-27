import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cornelius Lipponer | Glaube, Code & Klassenzimmer",
  description: "Portfolio und Blog von Cornelius Lipponer (@ichthys2k) – Lehrer, Entwickler und Gamer.",
  // Autodiscovery: Feed-Reader und Browser finden den RSS-Feed von jeder Seite aus.
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors duration-300">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

