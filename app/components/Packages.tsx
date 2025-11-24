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
      "برای برندهایی که نیاز به لانچ سریع وب‌سایت و هویت دیجیتال دارند.",
    bullets: [
      "استراتژی یک‌روزه + ورکشاپ برند",
      "طراحی و توسعه صفحه فرود سینمایی",
      "پکیج برندینگ سبک (لوگو، رنگ، تایپو)",
    ],
    accent: "from-accent-purple/50 via-accent-blue/20 to-transparent",
    badge: "محبوب",
  },
  {
    title: "Growth Package",
    description:
      "مناسب تیم‌هایی که به دنبال سیستم طراحی ماژولار و مقیاس‌پذیر هستند.",
    bullets: [
      "طراحی کامل وب‌سایت چند صفحه‌ای",
      "سیستم دیزاین + راهنمای استفاده",
      "اتوماسیون محتوا و تحویل سئو آماده",
    ],
    accent: "from-accent-blue/50 via-accent-purple/20 to-transparent",
  },
  {
    title: "Ultimate / Custom",
    description:
      "پروژه‌های سفارشی برای نیازهای خاص؛ از وب‌اپ تا محصول تعاملی.",
    bullets: [
      "تحقیق کاربر و نقشه تجربه",
      "طراحی محصول، وب‌اپ یا داشبورد",
      "همکاری ادامه‌دار + تیم دیزاین مستقر",
    ],
    accent: "from-accent-orange/40 via-accent-purple/30 to-transparent",
  },
];

export function Packages() {
  return (
    <section className="space-y-10 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          بسته‌های همکاری
        </p>
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
            سه مسیر برای شروع همکاری با آریو استودیو
          </h2>
          <p className="text-base text-slate-600 dark:text-white/70">
            بسته مناسب خودتان را انتخاب کنید یا از گزینه Ultimate تجربه‌ای کاملا
            سفارشی بسازید.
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
            className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/80 p-[1.5px] transition-all duration-500 dark:border-white/10 dark:bg-white/5"
          >
            <div
              className={`absolute inset-0 opacity-60 blur-2xl transition group-hover:opacity-100 bg-gradient-to-br ${pkg.accent}`}
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col rounded-[30px] bg-white px-7 py-8 text-slate-700 shadow-[0_15px_50px_rgba(15,23,42,0.08)] dark:bg-background-dark/80 dark:text-white/80">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {pkg.title}
                </h3>
                {pkg.badge ? (
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 dark:border-white/15 dark:text-white/70">
                    {pkg.badge}
                  </span>
                ) : null}
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-white/70">
                {pkg.description}
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-7">
                {pkg.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start justify-end gap-3 text-slate-700 dark:text-white/80"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:text-slate-900 dark:border-white/15 dark:text-white dark:hover:border-accent-purple/70"
                >
                  جزئیات بیشتر
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
