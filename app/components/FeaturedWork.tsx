"use client";

import { motion } from "framer-motion";

const cards = Array.from({ length: 3 });

export function FeaturedWork() {
  return (
    <section id="featured" className="space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-white/50">
          Ù†Ù…ÙˆÙ†Ù‡â€ŒÚ©Ø§Ø±Ù‡Ø§
        </p>
        <h3 className="text-3xl font-semibold text-white">Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ</h3>
        <p className="text-base text-white/70">
          Ù¾Ø±ÙˆÚ˜Ù‡â€ŒÙ‡Ø§ÛŒ ØªØ§Ø²Ù‡ Ø¯Ø± Ø­Ø§Ù„ Ù…Ø³ØªÙ†Ø¯Ø³Ø§Ø²ÛŒ Ùˆ Ø¢Ù…Ø§Ø¯Ù‡â€ŒØ³Ø§Ø²ÛŒ Ø¨Ø±Ø§ÛŒ Ù†Ù…Ø§ÛŒØ´ Ù‡Ø³ØªÙ†Ø¯.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((_, index) => (
          <motion.article
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="rounded-[28px] border border-white/10 bg-white/5 p-4 text-white/80"
          >
            <div className="aspect-video w-full rounded-2xl bg-gradient-to-br from-white/10 via-white/0 to-black/30 shadow-inner" />
            <div className="space-y-1 px-2 py-4">
              <p className="text-lg font-semibold text-white">Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ</p>
              <p className="text-sm text-white/65">
                Ù†Ù…ÙˆÙ†Ù‡ Ú©Ø§Ø±Ù‡Ø§ÛŒ Ø¬Ø¯ÛŒØ¯ Ø¯Ø± Ø­Ø§Ù„ Ø¢Ù…Ø§Ø¯Ù‡â€ŒØ³Ø§Ø²ÛŒ Ø§Ø³Øª.
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
