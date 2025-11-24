"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="grid gap-12 py-16 text-right md:grid-cols-2 md:items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="space-y-4"
      >
        <p className="text-sm uppercase tracking-[0.5em] text-white/50">About</p>
        <h3 className="text-3xl font-semibold text-white">Ø¯Ø§Ø³ØªØ§Ù† Ø¢Ø±ÛŒÙˆ Ø§Ø³ØªÙˆØ¯ÛŒÙˆ</h3>
        <p className="text-base leading-8 text-white/70">
          Ø¢Ø±ÛŒÙˆ Ø§Ø³ØªÙˆØ¯ÛŒÙˆ Ø¯Ø± ØªÙ‡Ø±Ø§Ù† Ù…ØªÙˆÙ„Ø¯ Ø´Ø¯ Ø¨Ø§ Ù‡Ø¯Ù Ø®Ù„Ù‚ ØªØ¬Ø±Ø¨Ù‡â€ŒÙ‡Ø§ÛŒ Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ú©Ù‡ Ø­Ø³ ÛŒÚ© ÙÛŒÙ„Ù… Ø³ÛŒÙ†Ù…Ø§ÛŒÛŒ
          Ù„ÙˆÚ©Ø³ Ø±Ø§ Ø¯Ø± ÙˆØ¨ Ù…Ù†ØªÙ‚Ù„ Ù…ÛŒâ€ŒÚ©Ù†Ù†Ø¯. Ù…Ø§ ØªØ±Ú©ÛŒØ¨ÛŒ Ø§Ø² Ø·Ø±Ø§Ø­Ø§Ù† ØªØ¬Ø±Ø¨Ù‡ Ú©Ø§Ø±Ø¨Ø±ØŒ Ø§Ø³ØªØ±Ø§ØªÚ˜ÛŒØ³Øªâ€ŒÙ‡Ø§ÛŒ Ø¨Ø±Ù†Ø¯ Ùˆ
          ØªÙˆØ³Ø¹Ù‡â€ŒØ¯Ù‡Ù†Ø¯Ú¯Ø§Ù† Ø¹Ø§Ø´Ù‚ Ø¬Ø²Ø¦ÛŒØ§Øª Ù‡Ø³ØªÛŒÙ…. Ù‡Ø± Ù¾Ø±ÙˆÚ˜Ù‡ Ø¨Ø§ ØªØ­Ù‚ÛŒÙ‚ Ø¹Ù…ÛŒÙ‚ Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ø¨ÛŒØ²Ù†Ø³ØŒ ØµØ¯Ø§ Ùˆ Ù…Ø®Ø§Ø·Ø¨ Ø´Ø±ÙˆØ¹
          Ù…ÛŒâ€ŒØ´ÙˆØ¯ Ùˆ Ø¨Ø§ ØªØ­ÙˆÛŒÙ„ Ø²ÛŒØ±Ø³Ø§Ø®ØªÛŒ Ú©Ù‡ Ù‚Ø§Ø¨Ù„ Ø±Ø´Ø¯ Ùˆ Ù…Ù‚ÛŒØ§Ø³ Ø§Ø³Øª Ù¾Ø§ÛŒØ§Ù† Ù…ÛŒâ€ŒÛŒØ§Ø¨Ø¯. Ù…Ø§ Ø¨Ø§ÙˆØ± Ø¯Ø§Ø±ÛŒÙ… Ø·Ø±Ø§Ø­ÛŒ Ø¹Ø§Ù„ÛŒ
          ÙˆÙ‚ØªÛŒ Ø§Ø±Ø²Ø´Ù…Ù†Ø¯ Ø§Ø³Øª Ú©Ù‡ Ø¨Ù‡ Ø±Ø´Ø¯ ÙˆØ§Ù‚Ø¹ÛŒ Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø± Ù…Ù†Ø¬Ø± Ø´ÙˆØ¯Ø› Ø¨Ù†Ø§Ø¨Ø±Ø§ÛŒÙ† ØªÛŒÙ… Ù…Ø§ Ø¯Ø± ØªÙ…Ø§Ù… Ø·ÙˆÙ„ Ù…Ø³ÛŒØ±ØŒ Ú©Ù†Ø§Ø±
          Ø´Ù…Ø§ Ø¨Ù‡ Ø¹Ù†ÙˆØ§Ù† Ø´Ø±ÛŒÚ© Ù…Ø­ØµÙˆÙ„ Ù…ÛŒâ€ŒØ§ÛŒØ³ØªØ¯.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative h-72 w-full overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-[#1f1f1f] via-[#0f0f0f] to-[#050505] shadow-[0_30px_120px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-40 w-40 rotate-45 rounded-3xl border border-white/10 bg-white/5" />
          <div className="absolute h-20 w-20 -rotate-12 rounded-full border border-accent-purple/50 bg-accent-purple/10 blur-xl" />
        </div>
        <div className="absolute inset-6 rounded-[2.5rem] border border-white/5" />
      </motion.div>
    </section>
  );
}
