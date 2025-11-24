"use client";

import { motion } from "framer-motion";

type ValueCard = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const iconStyles = "h-8 w-8 text-white";

const values: ValueCard[] = [
  {
    title: "Ø·Ø±Ø§Ø­ÛŒ Ù…ØªÙ†Ø§Ø³Ø¨ Ø¨Ø§ Ø¨ÛŒØ²Ù†Ø³",
    description:
      "Ø¨Ø§ ÙˆØ±Ú©Ø´Ø§Ù¾ Ú©Ø´Ù Ùˆ ØªØ­Ù„ÛŒÙ„ Ø±Ù‚Ø¨Ø§ØŒ ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Û±Û°Û°Ùª Ø¨ÙˆÙ…ÛŒ Ùˆ Ù‡Ù…â€ŒØ±Ø§Ø³ØªØ§ Ø¨Ø§ Ø§Ù‡Ø¯Ø§Ù Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø± Ø´Ù…Ø§ Ø®Ù„Ù‚ Ù…ÛŒâ€ŒÚ©Ù†ÛŒÙ….",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconStyles}>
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
    title: "Ú©Ø§Ø± ØªÙ…ÛŒØ² Ùˆ Ù‚Ø§Ø¨Ù„ ØªÙˆØ³Ø¹Ù‡",
    description:
      "Ú©Ø¯Ù†ÙˆÛŒØ³ÛŒ Ù…Ø¯Ø±Ù† Ø¨Ø§ Next.js Ùˆ Tailwind + Ù…Ø³ØªÙ†Ø¯Ø³Ø§Ø²ÛŒ Ú©Ø§Ù…Ù„ Ø¨Ø±Ø§ÛŒ ØªØ­ÙˆÛŒÙ„ Ø¨ÛŒâ€ŒØ¯Ø±Ø¯Ø³Ø± Ø¨Ù‡ ØªÛŒÙ…â€ŒÙ‡Ø§ÛŒ Ø¢ÛŒÙ†Ø¯Ù‡.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconStyles}>
        <path
          d="M4 7h16M4 12h10M4 17h7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="17" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Ø§Ø³ØªÙØ§Ø¯Ù‡ Ù‡ÙˆØ´Ù…Ù†Ø¯Ø§Ù†Ù‡ Ø§Ø² AI",
    description:
      "Ù‡ÙˆØ´ Ù…ØµÙ†ÙˆØ¹ÛŒ Ø¯Ø± Ù¾Ø±ÙˆØ³Ù‡ ØªØ­Ù‚ÛŒÙ‚ØŒ ØªÙˆÙ„ÛŒØ¯ Ú©Ù¾ÛŒ Ùˆ ØªØ³Øª ØªØ¬Ø±Ø¨Ù‡ Ú©Ø§Ø±Ø¨Ø± Ø§Ø³ØªÙØ§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯Ø› Ù†Ù‡ ÙÙ‚Ø· Ø¯Ø± Ø­Ø¯ Ø´Ø¹Ø§Ø±.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconStyles}>
        <path
          d="M12 3v18M3 12h18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Ù‡Ù…Ø±Ø§Ù‡ÛŒ Ù…Ø±Ø­Ù„Ù‡â€ŒØ¨Ù‡â€ŒÙ…Ø±Ø­Ù„Ù‡",
    description:
      "Ø§Ø² Ø¬Ù„Ø³Ù‡ Ø§Ø³ØªØ±Ø§ØªÚ˜ÛŒ ØªØ§ Ù„Ø§Ù†Ú† Ù†Ù‡Ø§ÛŒÛŒ Ùˆ Ù†Ú¯Ù‡Ø¯Ø§Ø´ØªØŒ Ø¨Ø§ Ø±ÛŒØªÙ… Ù…Ø´Ø®Øµ Ùˆ Ú¯Ø²Ø§Ø±Ø´â€ŒÚ¯ÛŒØ±ÛŒ Ø´ÙØ§Ù Ú©Ù†Ø§Ø± Ø´Ù…Ø§ Ù‡Ø³ØªÛŒÙ….",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconStyles}>
        <path
          d="M6 17h4v4H6zM10 13h4v8h-4zM14 9h4v12h-4z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M4 7h14M12 5l2 2-2 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function WhyUs() {
  return (
    <motion.section
      id="why-us"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={container}
      className="space-y-8 text-right"
    >
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-white/50">
          Ú†Ø±Ø§ Ø¢Ø±ÛŒÙˆØŸ
        </p>
        <h3 className="text-3xl font-semibold text-white">
          Ø§Ø±Ø²Ø´â€ŒÙ‡Ø§ÛŒÛŒ Ú©Ù‡ Ù‡Ø± Ù¾Ø±ÙˆÚ˜Ù‡ Ø¨Ø§ Ø¢Ù†â€ŒÙ‡Ø§ Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯
        </h3>
        <p className="text-base text-white/70">
          ØªÛŒÙ… Ù…Ø§ Ù…Ø«Ù„ Ø´Ø±ÛŒÚ© Ù…Ø­ØµÙˆÙ„ Ú©Ù†Ø§Ø± Ø´Ù…Ø§Ø³ØªØ› Ù†Ù‡ ÙÙ‚Ø· ÛŒÚ© Ù…Ø¬Ø±ÛŒ.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {values.map((value) => (
          <motion.article
            key={value.title}
            variants={item}
            className="glow-card relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6"
          >
            <div className="mb-4 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-accent-purple shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              {value.icon}
            </div>
            <h4 className="text-2xl font-semibold text-white">{value.title}</h4>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {value.description}
            </p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
