"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

const navItems = [
  { label: "خدمات", href: "#services" },
  { label: "پروسه", href: "#process" },
  { label: "نمونه‌کارها", href: "#featured" },
  { label: "درباره ما", href: "#about" },
  { label: "تماس", href: "#contact" },
];

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-black/5 bg-white/80 text-slate-900 shadow-[0_15px_50px_rgba(0,0,0,0.15)] backdrop-blur-2xl dark:border-white/5 dark:bg-background-dark/80 dark:text-white shadow-none"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-6 px-6 py-4 text-sm text-slate-700 dark:text-white/80">
        <div className="flex items-center gap-3 text-right">
          <div className="h-10 w-10 rounded-2xl border border-black/10 bg-white/80 text-slate-900 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white">
            <div className="flex h-full w-full items-center justify-center text-lg font-bold tracking-[0.3em]">
              A
            </div>
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              ArioStudio
            </p>
            <p className="text-xs text-slate-500 dark:text-white/60">
              طراحی وب و برندینگ
            </p>
          </div>
        </div>

        <nav className="flex flex-1 justify-center">
          <ul className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {navItems.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="relative text-slate-600 transition hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
                >
                  {item.label}
                  <span className="pointer-events-none absolute inset-x-0 -bottom-2 h-px origin-right scale-x-0 bg-gradient-to-l from-accent-blue via-accent-purple to-accent-orange transition duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="تغییر حالت روشن و تیره"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-slate-900 transition hover:border-black/20 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10"
          >
            {mounted && theme === "light" ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </button>

          <Link
            href="#contact"
            className="rounded-full border border-black/10 bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-accent-purple/60 dark:hover:bg-accent-purple/20"
          >
            رزرو جلسه
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

function SunIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364-1.414 1.414M7.05 16.95l-1.414 1.414m0-12.728 1.414 1.414m10.9 10.9 1.414 1.414"
      />
    </svg>
  );
}

function MoonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 15.5A9 9 0 1 1 11.5 3 7 7 0 0 0 21 15.5Z"
      />
    </svg>
  );
}

