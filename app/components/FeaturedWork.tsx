"use client";

import { motion } from "framer-motion";

const cards = Array.from({ length: 3 });

export function FeaturedWork() {
  return (
    <section id="featured" className="section-wrapper space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          نمونه‌کارها
        </p>
        <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
          به‌زودی
        </h3>
        <p className="text-base text-slate-600 dark:text-white/70">
          پروژه‌های تازه در حال مستندسازی و آماده‌سازی برای نمایش هستند.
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
            className="rounded-[28px] border border-black/5 bg-white p-4 text-slate-700 shadow-[0_10px_35px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:text-white/80"
          >
            <div className="aspect-video w-full rounded-2xl bg-gradient-to-br from-slate-200 via-white to-slate-100 shadow-inner dark:from-white/10 dark:via-white/0 dark:to-black/30" />
            <div className="space-y-1 px-2 py-4">
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                به‌زودی
              </p>
              <p className="text-sm text-slate-600 dark:text-white/65">
                نمونه‌کارهای جدید در حال آماده‌سازی است.
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
