"use client";

import { motion } from "framer-motion";

type ProcessStep = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const iconClasses =
  "h-6 w-6 text-white drop-shadow-[0_10px_20px_rgba(157,78,221,0.45)]";

const steps: ProcessStep[] = [
  {
    title: "Ø«Ø¨Øª Ø¨Ø±ÛŒÙ Ø§ÙˆÙ„ÛŒÙ‡",
    description:
      "Ø¬Ù„Ø³Ù‡ Ù‡Ù…Ø§Ù‡Ù†Ú¯ÛŒ Ø³Ø±ÛŒØ¹ + ÙØ±Ù… Ø¨Ø±ÛŒÙ Ø¢Ù†Ù„Ø§ÛŒÙ† Ø¨Ø±Ø§ÛŒ Ø¬Ù…Ø¹â€ŒØ¢ÙˆØ±ÛŒ Ø§Ù‡Ø¯Ø§ÙØŒ Ù…Ø®Ø§Ø·Ø¨ Ùˆ Ù…Ø­Ø¯ÙˆØ¯ÛŒØªâ€ŒÙ‡Ø§.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClasses}>
        <path
          d="M5 12h14M5 12l4 4m-4-4 4-4m10 4-4 4m4-4-4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "ØªØ­Ù„ÛŒÙ„ Ùˆ Ù¾ÛŒØ´Ù†Ù‡Ø§Ø¯",
    description:
      "ØªØ­Ù‚ÛŒÙ‚ Ø±Ù‚Ø¨Ø§ØŒ Ø³Ø§Ø®Øª Ù†Ù‚Ø´Ù‡ Ø±Ø§Ù‡ Ùˆ Ø§Ø±Ø§Ø¦Ù‡ Deck Ù¾ÛŒØ´Ù†Ù‡Ø§Ø¯ÛŒ Ø´Ø§Ù…Ù„ Ù…Ø­Ø¯ÙˆØ¯Ù‡ØŒ Ø²Ù…Ø§Ù†â€ŒØ¨Ù†Ø¯ÛŒ Ùˆ Ù‡Ø²ÛŒÙ†Ù‡.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClasses}>
        <path
          d="M4 12c0-4.418 3.134-8 7-8s7 3.582 7 8-3.134 8-7 8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M11 8l2 2-2 2M10 16h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Ø·Ø±Ø§Ø­ÛŒ ÙˆØ§ÛŒØ±ÙØ±ÛŒÙ… Ùˆ Ù‡ÙˆÛŒØª Ø¨ØµØ±ÛŒ",
    description:
      "Ù‡Ù…Ú©Ø§Ø±ÛŒ ØªØ¹Ø§Ù…Ù„ÛŒ Ø±ÙˆÛŒ ÙˆØ§ÛŒØ±ÙØ±ÛŒÙ…ØŒ Moodboard Ùˆ Direction Ø¨ØµØ±ÛŒ ØªØ§ ØªØ§ÛŒÛŒØ¯ Ù†Ù‡Ø§ÛŒÛŒ Ù…Ø³ÛŒØ± Ø¯ÛŒØ²Ø§ÛŒÙ†.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClasses}>
        <path
          d="M5 19V5h14v14H5z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M9 9h6v6H9z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Ø·Ø±Ø§Ø­ÛŒ Ù†Ù‡Ø§ÛŒÛŒ Ùˆ ØªÙˆØ³Ø¹Ù‡",
    description:
      "Ù¾ÛŒØ§Ø¯Ù‡â€ŒØ³Ø§Ø²ÛŒ Ú©Ø§Ù…Ù„ UI Ø¯Ø± Next.js + Ø§Ù†ÛŒÙ…ÛŒØ´Ù†â€ŒÙ‡Ø§ÛŒ ØªØ¹Ø§Ù…Ù„ÛŒØŒ ØªØ³Øª Ú©ÛŒÙÛŒØª Ùˆ Ø§ØªØµØ§Ù„ Ø¨Ù‡ Ø§Ø¨Ø²Ø§Ø±Ù‡Ø§ÛŒ Ù…Ø­ØªÙˆØ§.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClasses}>
        <path
          d="M6 8h12M6 12h12M6 16h7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M4 6h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "Ù„Ø§Ù†Ú† Ùˆ ØªØ­ÙˆÛŒÙ„",
    description:
      "Ø¯ÛŒÙ¾Ù„ÙˆÛŒ Ø±ÙˆÛŒ Ø²ÛŒØ±Ø³Ø§Ø®Øª Ø¯Ù„Ø®ÙˆØ§Ù‡ØŒ Ø¢Ù…ÙˆØ²Ø´ ØªÛŒÙ…ØŒ ØªØ­ÙˆÛŒÙ„ Ù…Ø³ØªÙ†Ø¯Ø§Øª Ùˆ Ø¯ÙˆØ±Ù‡ Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ù¾Ø³ Ø§Ø² Ù„Ø§Ù†Ú†.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClasses}>
        <path
          d="M12 3l7 7-7 7-7-7 7-7z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 10v5M12 17v4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const stepVariants = {
  hidden: { opacity: 0.2, x: 30 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: index * 0.1, ease: "easeOut" },
  }),
};

export function ProcessTimeline() {
  return (
    <section id="process" className="space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-white/50">
          ÙØ±Ø¢ÛŒÙ†Ø¯ Ù‡Ù…Ú©Ø§Ø±ÛŒ
        </p>
        <h3 className="text-3xl font-semibold text-white">
          Ø§Ø² Ø¨Ø±ÛŒÙ ØªØ§ Ù„Ø§Ù†Ú†ØŒ Ø¨Ø§ Ù…Ø³ÛŒØ± Ú©Ø§Ù…Ù„Ø§ Ø´ÙØ§Ù
        </h3>
        <p className="text-base text-white/70">
          Ù‡Ø± ÙØ§Ø² Ø¨Ø§ ØªØ­ÙˆÛŒÙ„ Ù…Ø´Ø®Øµ Ùˆ Ø¨Ø§Ø²Ø®ÙˆØ±Ø¯ Ø´Ù…Ø§ ØªØ§ÛŒÛŒØ¯ Ù…ÛŒâ€ŒØ´ÙˆØ¯ ØªØ§ Ø±ÛŒØ³Ú© Ù¾Ø±ÙˆÚ˜Ù‡ Ø¨Ù‡ Ø­Ø¯Ø§Ù‚Ù„ Ø¨Ø±Ø³Ø¯.
        </p>
      </div>

      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 right-4 block w-px bg-gradient-to-b from-accent-purple/60 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2 md:right-auto" />
        <ul className="space-y-12">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={stepVariants}
              className="relative flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:flex-row md:items-center md:gap-8"
            >
              <div className="flex items-center gap-4 md:w-1/3 md:justify-end">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-accent-purple">
                  {step.icon}
                </div>
                <div>
                  <p className="text-xs text-white/60">Ù…Ø±Ø­Ù„Ù‡ {index + 1}</p>
                  <h4 className="text-lg font-semibold text-white">
                    {step.title}
                  </h4>
                </div>
              </div>
              <p className="text-sm leading-7 text-white/70 md:w-2/3">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
