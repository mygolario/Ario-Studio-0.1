"use client";

import { motion } from "framer-motion";

type ProcessStep = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const iconClasses =
  "h-6 w-6 text-accent-purple drop-shadow-[0_10px_20px_rgba(157,78,221,0.35)] dark:text-white";

const steps: ProcessStep[] = [
  {
    title: "ثبت بریف اولیه",
    description:
      "جلسه هماهنگی سریع + فرم بریف آنلاین برای جمع‌آوری اهداف، مخاطب و محدودیت‌ها.",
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
    title: "تحلیل و پیشنهاد",
    description:
      "تحقیق رقبا، ساخت نقشه راه و ارائه دک پیشنهادی شامل محدوده، زمان‌بندی و هزینه.",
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
    title: "طراحی وایرفریم و هویت بصری",
    description:
      "همکاری تعاملی روی وایرفریم، مودبورد و دایرکشن بصری تا تایید نهایی مسیر دیزاین.",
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
    title: "طراحی نهایی و توسعه",
    description:
      "پیاده‌سازی کامل UI در Next.js با انیمیشن‌های تعاملی، تست کیفیت و اتصال به ابزار محتوا.",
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
    title: "لانچ و تحویل",
    description:
      "دیپلوی روی زیرساخت دلخواه، آموزش تیم، تحویل مستندات و پشتیبانی پس از لانچ.",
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
    <section id="process" className="section-wrapper space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          فرآیند همکاری
        </p>
        <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
          از بریف تا لانچ، با مسیر کاملا شفاف
        </h3>
        <p className="text-base text-slate-600 dark:text-white/70">
          هر فاز با تحویل مشخص و بازخورد شما تایید می‌شود تا ریسک پروژه به حداقل برسد.
        </p>
      </div>

      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 right-4 block w-px bg-gradient-to-b from-accent-purple/60 via-black/10 to-transparent dark:via-white/10 md:left-1/2 md:-translate-x-1/2 md:right-auto" />
        <ul className="space-y-12">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={stepVariants}
              className="relative flex flex-col gap-4 rounded-3xl border border-black/5 bg-white p-6 text-slate-700 shadow-[0_20px_60px_rgba(15,23,42,0.07)] dark:border-white/10 dark:bg-white/5 dark:text-white/80 md:flex-row md:items-center md:gap-8"
            >
              <div className="flex items-center gap-4 md:w-1/3 md:justify-end">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-accent-purple dark:border-white/20 dark:bg-white/10">
                  {step.icon}
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-white/60">
                    مرحله {index + 1}
                  </p>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h4>
                </div>
              </div>
              <p className="text-sm leading-7 text-slate-600 dark:text-white/70 md:w-2/3">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
