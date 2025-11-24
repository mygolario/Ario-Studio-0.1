"use client";

import { motion } from "framer-motion";

const serviceItems = [
  {
    title: "Ø·Ø±Ø§Ø­ÛŒ Ùˆ ØªÙˆØ³Ø¹Ù‡ ÙˆØ¨â€ŒØ³Ø§ÛŒØª",
    description:
      "Ø·Ø±Ø§Ø­ÛŒ ØªØ¹Ø§Ù…Ù„ÛŒØŒ ØªÙˆØ³Ø¹Ù‡ Next.js Ùˆ Ø¨Ù‡ÛŒÙ†Ù‡â€ŒØ³Ø§Ø²ÛŒ Ú©Ø§Ù…Ù„ Ø¨Ø±Ø§ÛŒ Ø³Ø±Ø¹Øª Ùˆ Ø³Ø¦Ùˆ.",
    accent: "from-accent-purple/40 via-accent-blue/15 to-transparent",
  },
  {
    title: "Ø¨Ø±Ù†Ø¯Ø³Ø§Ø²ÛŒ Ùˆ Ù‡ÙˆÛŒØª Ø¨ØµØ±ÛŒ",
    description:
      "Ø³ÛŒØ³ØªÙ… Ù‡ÙˆÛŒØª Ù…Ú©ØªÙˆØ¨ØŒ Ú¯Ø§ÛŒØ¯Ù„Ø§ÛŒÙ† Ú©Ø§Ù…Ù„ Ùˆ Ø¯Ø§Ø±Ø§ÛŒÛŒâ€ŒÙ‡Ø§ÛŒ ØªØµÙˆÛŒØ±ÛŒ ÛŒÚ©Ù¾Ø§Ø±Ú†Ù‡.",
    accent: "from-accent-blue/40 via-accent-purple/15 to-transparent",
  },
  {
    title: "Ø±ÛŒØ¯ÛŒØ²Ø§ÛŒÙ† ÙˆØ¨â€ŒØ³Ø§ÛŒØª",
    description:
      "Ø¨Ø§Ø²Ø·Ø±Ø§Ø­ÛŒ ØªØ¬Ø±Ø¨Ù‡ Ú©Ø§Ø±Ø¨Ø±ÛŒØŒ Ø§Ø±ØªÙ‚Ø§ÛŒ UI Ùˆ Ø¨Ù‡Ø¨ÙˆØ¯ Ø´Ø§Ø®Øµâ€ŒÙ‡Ø§ÛŒ ØªØ¨Ø¯ÛŒÙ„.",
    accent: "from-accent-orange/40 via-accent-purple/15 to-transparent",
  },
  {
    title: "Ù…Ø´Ø§ÙˆØ±Ù‡ Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ø¨Ø±Ù†Ø¯",
    description:
      "Ø±Ø§Ù‡Ø¨Ø±Ø¯ Ù…Ø­ØªÙˆØ§ØŒ Ù†Ù‚Ø´Ù‡ ØªØ¬Ø±Ø¨Ù‡ØŒ Ùˆ Ù†Ø¸Ø§Ø±Øª Ù…Ø³ØªÙ…Ø± Ø¨Ø± Ø¹Ù…Ù„Ú©Ø±Ø¯ Ù…Ø­ØµÙˆÙ„.",
    accent: "from-accent-purple/30 via-accent-blue/10 to-transparent",
  },
];

export function Services() {
  return (
    <section className="space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-white/50">
          Ø®Ø¯Ù…Ø§Øª Ø§Ø®ØªØµØ§ØµÛŒ
        </p>
        <h3 className="text-3xl font-semibold text-white">
          Ù‡Ø± Ø¢Ù†Ú†Ù‡ Ø¨Ø±Ø§ÛŒ Ø³Ø§Ø®Øª Ø¨Ø±Ù†Ø¯ Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ù†ÛŒØ§Ø² Ø¯Ø§Ø±ÛŒØ¯
        </h3>
        <p className="text-base text-white/70">
          ØªÙ…Ø§Ù… Ø³Ø±ÙˆÛŒØ³â€ŒÙ‡Ø§ Ø¨Ø§ Ø±ÙˆÛŒÚ©Ø±Ø¯ Ù‡Ù…Ú©Ø§Ø±ÛŒ Ø´ÙØ§Ù Ùˆ ØªØ­ÙˆÛŒÙ„ Ù…Ø±Ø­Ù„Ù‡â€ŒØ§ÛŒ Ù‡Ù…Ø±Ø§Ù‡ Ø§Ø³Øª.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {serviceItems.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.05 }}
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-[1.2px]"
          >
            <div
              className={`absolute inset-0 opacity-70 blur-xl bg-gradient-to-br ${service.accent}`}
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col gap-4 rounded-[26px] bg-background-dark/80 px-6 py-7 text-white/80">
              <div className="space-y-2">
                <h4 className="text-2xl font-semibold text-white">
                  {service.title}
                </h4>
                <p className="text-sm leading-7 text-white/70">
                  {service.description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
