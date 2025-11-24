import Link from "next/link";

const footerLinks = [
  { label: "Ø®Ø¯Ù…Ø§Øª", href: "#services" },
  { label: "Ù¾Ø±ÙˆØ³Ù‡", href: "#process" },
  { label: "Ù†Ù…ÙˆÙ†Ù‡â€ŒÚ©Ø§Ø±Ù‡Ø§", href: "#featured" },
  { label: "Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ù…Ø§", href: "#about" },
  { label: "ØªÙ…Ø§Ø³", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 py-10 text-right text-slate-600 dark:border-white/10 dark:text-white/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white text-lg font-bold text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
            A
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900 dark:text-white">ArioStudio</p>
            <p className="text-xs text-slate-500 dark:text-white/60">Ø·Ø±Ø§Ø­ÛŒ ÙˆØ¨ Ùˆ Ø¨Ø±Ù†Ø¯ÛŒÙ†Ú¯</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-500 transition hover:text-slate-900 dark:text-white/60 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-slate-500 dark:text-white/50">
          Â© {new Date().getFullYear()} ArioStudio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
