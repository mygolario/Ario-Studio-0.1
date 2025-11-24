"use client";

import { motion } from "framer-motion";

const serviceItems = [
  {
    title: "طراحی و توسعه وب‌سایت",
    description:
      "طراحی تعاملی، توسعه Next.js و بهینه‌سازی کامل برای سرعت و سئو.",
    accent: "from-accent-purple/40 via-accent-blue/15 to-transparent",
  },
  {
    title: "برندسازی و هویت بصری",
    description:
      "سیستم هویت مکتوب، راهنمای استفاده و دارایی‌های تصویری یکپارچه.",
    accent: "from-accent-blue/40 via-accent-purple/15 to-transparent",
  },
  {
    title: "ریدیزاین وب‌سایت",
    description:
      "بازطراحی تجربه کاربری، ارتقای UI و بهبود شاخص‌های تبدیل.",
    accent: "from-accent-orange/40 via-accent-purple/15 to-transparent",
  },
  {
    title: "مشاوره دیجیتال برند",
    description:
      "راهبرد محتوا، نقشه تجربه و پایش مستمر عملکرد محصول.",
    accent: "from-accent-purple/30 via-accent-blue/10 to-transparent",
  },
];

export function Services() {
  return (
    <section className="space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          خدمات اختصاصی
        </p>
        <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
          هر آنچه برای ساخت برند دیجیتال نیاز دارید
        </h3>
        <p className="text-base text-slate-600 dark:text-white/70">
          تمام سرویس‌ها با رویکرد همکاری شفاف و تحویل مرحله‌به‌مرحله همراه است.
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
            className="relative overflow-hidden rounded-[28px] border border-black/5 bg-white/80 p-[1.2px] shadow-[0_10px_40px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:shadow-none"
          >
            <div
              className={`absolute inset-0 opacity-70 blur-xl bg-gradient-to-br ${service.accent}`}
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col gap-4 rounded-[26px] bg-white px-6 py-7 text-slate-700 dark:bg-background-dark/80 dark:text-white/80">
              <div className="space-y-2">
                <h4 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {service.title}
                </h4>
                <p className="text-sm leading-7 text-slate-600 dark:text-white/70">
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
