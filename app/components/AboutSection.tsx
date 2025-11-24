"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-wrapper grid gap-12 text-right md:grid-cols-2 md:items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="space-y-4"
      >
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          About
        </p>
        <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
          داستان آریو استودیو
        </h3>
        <p className="text-base leading-8 text-slate-600 dark:text-white/70">
          آریو استودیو در تهران متولد شد تا تجربه‌های دیجیتالی خلق کند که حس یک
          فیلم سینمایی لوکس را در وب منتقل می‌کنند. ما ترکیبی از طراحان تجربه
          کاربر، استراتژیست‌های برند و توسعه‌دهندگان عاشق جزئیات هستیم. هر
          پروژه با تحقیق عمیق درباره بیزنس، صدا و مخاطب شروع می‌شود و با تحویل
          زیرساختی قابل رشد و مقیاس پایان می‌یابد. باور داریم طراحی عالی زمانی
          ارزشمند است که به رشد واقعی کسب‌وکار منجر شود؛ بنابراین در تمام طول
          مسیر کنار شما به عنوان شریک محصول می‌ایستیم.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative h-72 w-full overflow-hidden rounded-[3rem] border border-black/5 bg-gradient-to-br from-slate-100 via-white to-slate-200 shadow-[0_30px_120px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-gradient-to-br dark:from-[#1f1f1f] dark:via-[#0f0f0f] dark:to-[#050505] dark:shadow-[0_30px_120px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-40 w-40 rotate-45 rounded-3xl border border-black/10 bg-white/40 dark:border-white/10 dark:bg-white/5" />
          <div className="absolute h-20 w-20 -rotate-12 rounded-full border border-accent-purple/40 bg-accent-purple/15 blur-2xl dark:border-accent-purple/50 dark:bg-accent-purple/10" />
        </div>
        <div className="absolute inset-6 rounded-[2.5rem] border border-black/5 dark:border-white/5" />
      </motion.div>
    </section>
  );
}
