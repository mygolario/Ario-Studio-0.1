"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type PackageTier = {
  title: string;
  description: string;
  bullets: string[];
  accent: string;
  badge?: string;
};

const packages: PackageTier[] = [
  {
    title: "Launch Package",
    description:
      "Ø¨Ø±Ø§ÛŒ Ø¨Ø±Ù†Ø¯Ù‡Ø§ÛŒÛŒ Ú©Ù‡ Ù†ÛŒØ§Ø² Ø¨Ù‡ Ù„Ø§Ù†Ú† Ø³Ø±ÛŒØ¹ ÙˆØ¨â€ŒØ³Ø§ÛŒØª Ùˆ Ù‡ÙˆÛŒØª Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ø¯Ø§Ø±Ù†Ø¯.",
    bullets: [
      "Ø§Ø³ØªØ±Ø§ØªÚ˜ÛŒ ÛŒÚ©â€ŒØ±ÙˆØ²Ù‡ + ÙˆØ±Ú©Ø´Ø§Ù¾ Ø¨Ø±Ù†Ø¯",
      "Ø·Ø±Ø§Ø­ÛŒ Ùˆ ØªÙˆØ³Ø¹Ù‡ ØµÙØ­Ù‡ ÙØ±ÙˆØ¯ Ø³ÛŒÙ†Ù…Ø§ÛŒÛŒ",
      "Ù¾Ú©ÛŒØ¬ Ø¨Ø±Ù†Ø¯ÛŒÙ†Ú¯ Ø³Ø¨Ú© (Ù„ÙˆÚ¯ÙˆØŒ Ø±Ù†Ú¯ØŒ ØªØ§ÛŒÙ¾Ùˆ)",
    ],
    accent: "from-accent-purple/50 via-accent-blue/20 to-transparent",
    badge: "Ù…Ø­Ø¨ÙˆØ¨",
  },
  {
    title: "Growth Package",
    description:
      "Ù…Ù†Ø§Ø³Ø¨ ØªÛŒÙ…â€ŒÙ‡Ø§ÛŒÛŒ Ú©Ù‡ Ø¨Ù‡ Ø¯Ù†Ø¨Ø§Ù„ Ø³ÛŒØ³ØªÙ… Ø·Ø±Ø§Ø­ÛŒ Ù…Ø§Ú˜ÙˆÙ„Ø§Ø± Ùˆ Ù…Ù‚ÛŒØ§Ø³â€ŒÙ¾Ø°ÛŒØ± Ù‡Ø³ØªÙ†Ø¯.",
    bullets: [
      "Ø·Ø±Ø§Ø­ÛŒ Ú©Ø§Ù…Ù„ ÙˆØ¨â€ŒØ³Ø§ÛŒØª Ú†Ù†Ø¯ ØµÙØ­Ù‡â€ŒØ§ÛŒ",
      "Ø³ÛŒØ³ØªÙ… Ø¯ÛŒØ²Ø§ÛŒÙ† + Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø§Ø³ØªÙØ§Ø¯Ù‡",
      "Ø§ØªÙˆÙ…Ø§Ø³ÛŒÙˆÙ† Ù…Ø­ØªÙˆØ§ Ùˆ ØªØ­ÙˆÛŒÙ„ Ø³Ø¦Ùˆ Ø¢Ù…Ø§Ø¯Ù‡",
    ],
    accent: "from-accent-blue/50 via-accent-purple/20 to-transparent",
  },
  {
    title: "Ultimate / Custom",
    description:
      "Ù¾Ø±ÙˆÚ˜Ù‡â€ŒÙ‡Ø§ÛŒ Ø³ÙØ§Ø±Ø´ÛŒ Ø¨Ø§ Ù†ÛŒØ§Ø²Ù‡Ø§ÛŒ Ø®Ø§ØµØ› Ø§Ø² ÙˆØ¨â€ŒØ§Ù¾ ØªØ§ Ø·Ø±Ø§Ø­ÛŒ Ù…Ø­ØµÙˆÙ„ ØªØ¹Ø§Ù…Ù„ÛŒ.",
    bullets: [
      "ØªØ­Ù‚ÛŒÙ‚ Ú©Ø§Ø±Ø¨Ø± Ùˆ Ù†Ù‚Ø´Ù‡ ØªØ¬Ø±Ø¨Ù‡",
      "Ø·Ø±Ø§Ø­ÛŒ Ù…Ø­ØµÙˆÙ„ØŒ ÙˆØ¨â€ŒØ§Ù¾ ÛŒØ§ Ø¯Ø§Ø´Ø¨ÙˆØ±Ø¯",
      "Ù‡Ù…Ú©Ø§Ø±ÛŒ Ø§Ø¯Ø§Ù…Ù‡â€ŒØ¯Ø§Ø± + ØªÛŒÙ… Ø¯ÛŒØ²Ø§ÛŒÙ† Ù…Ø³ØªÙ‚Ø±",
    ],
    accent: "from-accent-orange/40 via-accent-purple/30 to-transparent",
  },
];

export function Packages() {
  return (
    <section className="space-y-10 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-white/50">
          Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ Ù‡Ù…Ú©Ø§Ø±ÛŒ
        </p>
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold text-white">
            Ø³Ù‡ Ù…Ø³ÛŒØ± Ø¨Ø±Ø§ÛŒ Ø´Ø±ÙˆØ¹ Ù‡Ù…Ú©Ø§Ø±ÛŒ Ø¨Ø§ Ø¢Ø±ÛŒÙˆ Ø§Ø³ØªÙˆØ¯ÛŒÙˆ
          </h2>
          <p className="text-base text-white/70">
            Ø¨Ø³ØªÙ‡ Ù…Ù†Ø§Ø³Ø¨ Ø®ÙˆØ¯ØªØ§Ù† Ø±Ø§ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯ ÛŒØ§ Ø§Ø² Ú¯Ø²ÛŒÙ†Ù‡ Ultimate ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ
            Ú©Ø§Ù…Ù„Ø§ Ø³ÙØ§Ø±Ø´ÛŒ Ø¨Ø³Ø§Ø²ÛŒØ¯.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((pkg, index) => (
          <motion.article
            key={pkg.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            whileHover={{
              y: -12,
              boxShadow: "0 35px 120px rgba(157, 78, 221, 0.35)",
            }}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-[1.5px] transition-all duration-500"
          >
            <div
              className={`absolute inset-0 opacity-60 blur-2xl transition group-hover:opacity-100 bg-gradient-to-br ${pkg.accent}`}
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col rounded-[30px] bg-background-dark/80 px-7 py-8 text-white/80">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-white">
                  {pkg.title}
                </h3>
                {pkg.badge ? (
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                    {pkg.badge}
                  </span>
                ) : null}
              </div>

              <p className="mt-4 text-sm leading-7 text-white/70">
                {pkg.description}
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-7">
                {pkg.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start justify-end gap-3 text-white/80"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-2 text-sm font-semibold text-white transition hover:border-accent-purple/70 hover:text-white"
                >
                  Ø¬Ø²Ø¦ÛŒØ§Øª Ø¨ÛŒØ´ØªØ±
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
