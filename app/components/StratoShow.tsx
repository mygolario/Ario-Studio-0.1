"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type StratoCard = {
  title: string;
  subtitle: string;
  badge: string;
  rotation: number;
  tilt: number;
  float: number;
  gradient: string;
  position: string;
};

const cards: StratoCard[] = [
  {
    title: "طراحی وب‌سایت",
    subtitle: "وب‌سایت‌های سینمایی، واکنش‌گرا و مجهز به هوش مصنوعی.",
    badge: "وب مدرن",
    rotation: -6,
    tilt: 4,
    float: -20,
    gradient: "from-accent-purple/60 via-accent-blue/20 to-accent-blue/5",
    position: "md:top-0 md:right-[6%]",
  },
  {
    title: "برندسازی",
    subtitle: "سیستم هویت بصری یکپارچه برای تجربه‌ای لوکس.",
    badge: "هویت بصری",
    rotation: 5,
    tilt: -4,
    float: -16,
    gradient: "from-accent-blue/50 via-accent-purple/20 to-accent-orange/20",
    position: "md:top-[32%] md:right-[-4%]",
  },
  {
    title: "ریدیزاین",
    subtitle: "بازطراحی وب‌سایت‌های قدیمی با استانداردهای ۲۰۲۵.",
    badge: "ارتقا",
    rotation: -3,
    tilt: 5,
    float: -22,
    gradient: "from-accent-orange/40 via-accent-purple/20 to-accent-blue/10",
    position: "md:bottom-[20%] md:right-[18%]",
  },
  {
    title: "مشاوره",
    subtitle: "هدایت استراتژیک محصول و تجربه کاربر.",
    badge: "استراتژی",
    rotation: 7,
    tilt: -5,
    float: -18,
    gradient: "from-accent-purple/40 via-accent-blue/10 to-accent-purple/5",
    position: "md:bottom-[-4%] md:right-[-2%]",
  },
];

export function StratoShow() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <motion.div
      ref={wrapperRef}
      style={{ y: translateY, opacity }}
      className="relative overflow-hidden rounded-[2.75rem] border border-black/5 bg-gradient-to-br from-white via-slate-50 to-white text-slate-900 shadow-[0_40px_120px_rgba(15,23,42,0.08)] p-6 md:p-10 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#040404] dark:via-[#0a0a0a] dark:to-[#050505] dark:text-white"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2.75rem] bg-gradient-to-br from-accent-purple/20 via-transparent to-accent-blue/10 blur-3xl dark:from-accent-purple/25 dark:to-accent-blue/10" />
      <div className="relative flex flex-col gap-6 md:h-[520px]" dir="rtl">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            className={`md:absolute ${card.position} w-full md:w-[240px]`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <motion.div
              className={`group rounded-[30px] bg-gradient-to-r ${card.gradient} p-[1.5px] shadow-[0_20px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
              animate={{
                y: [0, card.float, 0],
                rotate: [
                  card.rotation,
                  card.rotation + card.tilt,
                  card.rotation,
                ],
              }}
              transition={{
                duration: 6 + index,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: index * 0.2,
              }}
              whileHover={{
                scale: 1.04,
                boxShadow: "0 45px 140px rgba(157, 78, 221, 0.35)",
              }}
            >
              <div className="rounded-[28px] bg-white px-6 py-6 text-right text-slate-800 backdrop-blur-2xl dark:bg-white/5 dark:text-white/85">
                <span className="text-xs text-slate-500 dark:text-white/60">
                  {card.badge}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/70">
                  {card.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

