"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { StratoShow } from "./StratoShow";

const bulletItems = [
  "طراحی وب‌سایت‌های مدرن و واکنش‌گرا",
  "برندسازی و هویت بصری یکپارچه",
  "همکاری شفاف و مرحله‌به‌مرحله",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".hero-glow", {
        opacity: 0.9,
        scale: 1.1,
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
      });

      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.15,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
      className="section-wrapper relative grid gap-12 overflow-hidden lg:grid-cols-2 lg:gap-20"
    >
      <span className="hero-glow pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-accent-purple/20 blur-3xl" />
      <span className="hero-glow pointer-events-none absolute -left-32 bottom-0 h-56 w-56 rounded-full bg-accent-blue/20 blur-3xl" />
      <motion.div
        variants={itemVariants}
        className="space-y-8 text-right lg:space-y-10"
      >
        <p className="hero-stagger text-sm uppercase tracking-[0.6em] text-slate-500 dark:text-white/60">
          ArioStudio / Tehran — 2025
        </p>

        <motion.h1
          variants={itemVariants}
          className="hero-stagger text-3xl font-semibold leading-relaxed text-slate-900 dark:text-white sm:text-4xl lg:text-5xl"
        >
          «استودیوی طراحی وب و برند، برای برندهایی که می‌خواهند جدی دیده شوند.»
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="hero-stagger text-base leading-9 text-slate-600 dark:text-white/70 lg:text-lg"
        >
          «آریو استودیو صفر تا صد طراحی وب‌سایت و هویت بصری شما را با رویکردی
          مدرن، مینیمال و مجهز به هوش مصنوعی انجام می‌دهد.»
        </motion.p>

        <motion.ul
          variants={containerVariants}
          className="hero-stagger space-y-4 text-slate-700 dark:text-white/80"
        >
          {bulletItems.map((bullet) => (
            <motion.li
              key={bullet}
              variants={itemVariants}
              className="flex items-center justify-end gap-3 text-base"
            >
              <span className="text-lg text-accent-purple">•</span>
              {bullet}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          variants={itemVariants}
          className="hero-stagger flex flex-wrap items-center gap-4 pt-4 text-sm"
        >
          <Link
            href="#contact"
            className="rounded-full bg-slate-900 px-8 py-3 font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 dark:bg-white dark:text-background-dark dark:shadow-white/20 dark:hover:bg-accent-purple dark:hover:text-white"
          >
            شروع پروژه
          </Link>
          <Link
            href="#services"
            className="rounded-full border border-slate-300 px-6 py-3 text-slate-700 transition hover:border-slate-500 hover:text-slate-900 dark:border-white/20 dark:text-white/80 dark:hover:border-accent-blue/60 dark:hover:text-white"
          >
            مشاهده خدمات
          </Link>
        </motion.div>
      </motion.div>

      <motion.div variants={itemVariants} className="lg:ps-10">
        <StratoShow />
      </motion.div>
    </motion.section>
  );
}

