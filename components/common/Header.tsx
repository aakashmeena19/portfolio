"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";


const links = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("akash-portfolio-theme");
    document.documentElement.classList.toggle("dark", saved !== "light");
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("akash-portfolio-theme", nextDark ? "dark" : "light");
  };

  return (
    <header className={` sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 text-slate-950 backdrop-blur-xl dark:border-white/10 dark:bg-[#0b101a]/95 dark:text-white`}>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-6 lg:px-10">
        <a href="#" onClick={() => setMenuOpen(false)} className="group flex shrink-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600">
          <span className={`font-bold relative grid size-10 place-items-center rounded-xl bg-slate-950 text-sm font-bold tracking-[-0.09em] text-white transition-transform duration-200 group-hover:-rotate-6 dark:bg-white dark:text-slate-950`}>AM<span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-white bg-violet-600 dark:border-[#0b101a]" /></span>
          <span className="hidden leading-tight sm:block"><strong className={`font-bold block text-sm tracking-[-0.03em]`}>Akash Meena</strong><span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Full Stack Developer</span></span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="rounded-full px-3 py-2 text-[13px] font-medium text-slate-600 transition-colors hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a href="/Akash_Meena_Resume.pdf" download="Akash_Meena_Resume.pdf" aria-label="Download Akash Meena resume" className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-violet-400 sm:px-4">
            <Download size={16} strokeWidth={1.9} aria-hidden="true" />
            <span className="hidden sm:inline">Resume</span>
          </a>
          <button type="button" onClick={toggleTheme} aria-label="Toggle light and dark mode" className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-white">
            <Moon size={17} strokeWidth={1.8} className="dark:hidden" aria-hidden="true" />
            <Sun size={18} strokeWidth={1.8} className="hidden dark:block" aria-hidden="true" />
          </button>
          <a href="#contact" className="hidden h-10 items-center gap-2 rounded-full bg-violet-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:inline-flex">
            Contact <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-white/15 dark:text-white lg:hidden">
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-6 py-4 dark:border-white/10 dark:bg-[#0b101a] lg:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1">
            {links.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white">{link.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-violet-700 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet-600 dark:text-violet-300 dark:hover:bg-white/10">Contact</a>
          </div>
        </nav>
      )}
    </header>
  );
}
