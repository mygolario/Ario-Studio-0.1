"use client";

import { motion } from "framer-motion";

type ValueCard = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const iconStyles = "h-8 w-8 text-accent-purple dark:text-white";

const values: ValueCard[] = [
  {
    title: "طراحی متناسب با بیزنس",
    description:
      "با ورکشاپ کشف و تحلیل رقبا، تجربه‌ای صددرصد بومی و هماهنگ با اهداف شما می‌سازیم.",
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
    title: "کار تمیز و قابل توسعه",
    description:
      "کدنویسی مدرن با Next.js و Tailwind به‌همراه مستندسازی کامل برای تحویل بی‌دردسر.",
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
    title: "استفاده هوشمندانه از AI",
    description:
      "هوش مصنوعی در تحقیق، نوشتن کپی و تست تجربه کاربر استفاده می‌شود؛ نه فقط در حد شعار.",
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
    title: "همراهی مرحله‌به‌مرحله",
    description:
      "از جلسه استراتژی تا لانچ و نگهداشت با ریتم مشخص و گزارش‌گیری شفاف همراه شما هستیم.",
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
      className="section-wrapper space-y-8 text-right"
    >
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          چرا آریو؟
        </p>
        <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
          ارزش‌هایی که هر پروژه با آن‌ها ساخته می‌شود
        </h3>
        <p className="text-base text-slate-600 dark:text-white/70">
          تیم ما مثل شریک محصول کنار شماست؛ نه فقط یک مجری.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {values.map((value) => (
          <motion.article
            key={value.title}
            variants={item}
            className="glow-card relative overflow-hidden rounded-[28px] border border-black/5 bg-white p-6 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white/80"
          >
            <div className="mb-4 inline-flex rounded-2xl border border-slate-200 bg-white/80 p-3 text-accent-purple shadow-[0_10px_30px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-white/5">
              {value.icon}
            </div>
            <h4 className="text-2xl font-semibold text-slate-900 dark:text-white">
              {value.title}
            </h4>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/70">
              {value.description}
            </p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
