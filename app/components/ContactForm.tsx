"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, type ChangeEvent } from "react";

const projectTypes = [
  "Ø·Ø±Ø§Ø­ÛŒ ÙˆØ¨â€ŒØ³Ø§ÛŒØª Ø¬Ø¯ÛŒØ¯",
  "Ø¨Ø±Ù†Ø¯Ø³Ø§Ø²ÛŒ Ùˆ Ù‡ÙˆÛŒØª",
  "Ø±ÛŒØ¯ÛŒØ²Ø§ÛŒÙ† ØªØ¬Ø±Ø¨Ù‡ Ú©Ø§Ø±Ø¨Ø±ÛŒ",
  "Ù…Ø´Ø§ÙˆØ±Ù‡ Ùˆ Ù‡Ù…Ø±Ø§Ù‡ÛŒ Ù…Ø­ØµÙˆÙ„",
  "Ø³Ø§ÛŒØ±",
];

const statusOptions = [
  "Ø§Ø³ØªØ§Ø±Øªâ€ŒØ¢Ù¾ Ø¯Ø± Ù…Ø±Ø­Ù„Ù‡ Ø±Ø§Ù‡â€ŒØ§Ù†Ø¯Ø§Ø²ÛŒ",
  "Ø¨Ø±Ù†Ø¯ Ø¯Ø± Ø­Ø§Ù„ Ø±Ø´Ø¯",
  "Ø´Ø±Ú©Øª ØªØ«Ø¨ÛŒØªâ€ŒØ´Ø¯Ù‡",
  "Ø¯Ø± Ø­Ø§Ù„ ØªØ­Ù‚ÛŒÙ‚ Ùˆ Ø¨Ø±Ø±Ø³ÛŒ",
];

const budgetOptions = [
  "Ú©Ù…ØªØ± Ø§Ø² ÛµÛ°Û° Ù…ÛŒÙ„ÛŒÙˆÙ† ØªÙˆÙ…Ø§Ù†",
  "ÛµÛ°Û° ØªØ§ Û± Ù…ÛŒÙ„ÛŒØ§Ø±Ø¯ ØªÙˆÙ…Ø§Ù†",
  "Û± ØªØ§ Û² Ù…ÛŒÙ„ÛŒØ§Ø±Ø¯ ØªÙˆÙ…Ø§Ù†",
  "Ø¨ÛŒØ´ Ø§Ø² Û² Ù…ÛŒÙ„ÛŒØ§Ø±Ø¯ ØªÙˆÙ…Ø§Ù†",
];

const timelineOptions = [
  "Û± ØªØ§ Û² Ù…Ø§Ù‡",
  "Û³ ØªØ§ Û´ Ù…Ø§Ù‡",
  "Ûµ ØªØ§ Û¶ Ù…Ø§Ù‡",
  "Ø§Ù†Ø¹Ø·Ø§Ùâ€ŒÙ¾Ø°ÛŒØ±",
];

const steps = [
  { title: "Ù…Ø´Ø®ØµØ§Øª Ø§ÙˆÙ„ÛŒÙ‡", description: "Ø§Ø·Ù„Ø§Ø¹Ø§Øª ØªÙ…Ø§Ø³ Ùˆ Ù…Ø¹Ø±ÙÛŒ Ú©ÙˆØªØ§Ù‡." },
  { title: "Ù†ÙˆØ¹ Ù¾Ø±ÙˆÚ˜Ù‡", description: "Ø§Ù†ØªØ®Ø§Ø¨ Ø®Ø¯Ù…Ø§Øª Ù…ÙˆØ±Ø¯ Ù†ÛŒØ§Ø²." },
  { title: "ÙˆØ¶Ø¹ÛŒØª ÙØ¹Ù„ÛŒ", description: "Ø´Ø±Ø­ Ú†Ø§Ù„Ø´ ÛŒØ§ Ù…ÙˆÙ‚Ø¹ÛŒØª Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø±." },
  { title: "Ø¨ÙˆØ¯Ø¬Ù‡ Ùˆ Ø²Ù…Ø§Ù†", description: "Ù…Ø­Ø¯ÙˆØ¯Ù‡ Ù‡Ø²ÛŒÙ†Ù‡ Ùˆ ØªØ§ÛŒÙ…â€ŒÙ„Ø§ÛŒÙ† Ù…Ø¯Ù†Ø¸Ø±." },
  { title: "Ù…Ø±ÙˆØ± Ùˆ Ø§Ø±Ø³Ø§Ù„", description: "Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø±Ø§ Ø¯ÙˆØ¨Ø§Ø±Ù‡ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯." },
];

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  projectTypes: string[];
  status: string;
  description: string;
  budget: string;
  timeline: string;
};

const initialFormState: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  projectTypes: [],
  status: "",
  description: "",
  budget: "",
  timeline: "",
};

const slideVariants = {
  enter: { x: 40, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -40, opacity: 0 },
};

export function ContactForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialFormState);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = steps.length;
  const progress = useMemo(
    () => (step / (totalSteps - 1)) * 100,
    [step, totalSteps]
  );

  const handleChange = (field: keyof FormState, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const toggleProjectType = (type: string) => {
    setForm((prev) => {
      const exists = prev.projectTypes.includes(type);
      const projectTypes = exists
        ? prev.projectTypes.filter((item) => item !== type)
        : [...prev.projectTypes, type];
      return { ...prev, projectTypes };
    });
    setError(null);
  };

  const validateStep = () => {
    switch (step) {
      case 0:
        if (!form.name || !form.phone || !form.email) {
          return "Ù„Ø·ÙØ§ Ù†Ø§Ù…ØŒ Ø´Ù…Ø§Ø±Ù‡ ØªÙ…Ø§Ø³ Ùˆ Ø§ÛŒÙ…ÛŒÙ„ Ø±Ø§ Ú©Ø§Ù…Ù„ Ú©Ù†ÛŒØ¯.";
        }
        return null;
      case 1:
        if (!form.projectTypes.length) {
          return "Ø­Ø¯Ø§Ù‚Ù„ ÛŒÚ© Ù†ÙˆØ¹ Ù¾Ø±ÙˆÚ˜Ù‡ Ø±Ø§ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯.";
        }
        return null;
      case 2:
        if (!form.status || form.description.trim().length < 15) {
          return "ÙˆØ¶Ø¹ÛŒØª ÙØ¹Ù„ÛŒ Ùˆ ØªÙˆØ¶ÛŒØ­ Ø­Ø¯Ø§Ù‚Ù„ Û±Ûµ Ú©Ø§Ø±Ø§Ú©ØªØ± Ù„Ø§Ø²Ù… Ø§Ø³Øª.";
        }
        return null;
      case 3:
        if (!form.budget || !form.timeline) {
          return "Ø¨ÙˆØ¯Ø¬Ù‡ Ø­Ø¯ÙˆØ¯ÛŒ Ùˆ Ø²Ù…Ø§Ù†â€ŒØ¨Ù†Ø¯ÛŒ Ø±Ø§ Ù…Ø´Ø®Øµ Ú©Ù†ÛŒØ¯.";
        }
        return null;
      default:
        return null;
    }
  };

  const goNext = () => {
    const message = validateStep();
    if (message) {
      setError(message);
      return;
    }
    setError(null);
    if (step < totalSteps - 1) {
      setStep((prev) => prev + 1);
    } else {
      setSubmitted(true);
    }
  };

  const goPrev = () => {
    setError(null);
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <InputField
              label="Ù†Ø§Ù… Ùˆ Ù†Ø§Ù… Ø®Ø§Ù†ÙˆØ§Ø¯Ú¯ÛŒ"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
            />
            <InputField
              label="Ù†Ø§Ù… Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø±"
              value={form.company}
              onChange={(e) => handleChange("company", e.target.value)}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="Ø´Ù…Ø§Ø±Ù‡ ØªÙ…Ø§Ø³"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                required
              />
              <InputField
                label="Ø§ÛŒÙ…ÛŒÙ„"
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                required
              />
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-white/70">
              Ù†ÙˆØ¹ Ø®Ø¯Ù…Ø§Øª Ù…ÙˆØ±Ø¯ Ù†Ø¸Ø± Ø±Ø§ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯:
            </p>
            <div className="flex flex-wrap gap-3">
              {projectTypes.map((type) => {
                const active = form.projectTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleProjectType(type)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      active
                        ? "border-accent-purple bg-accent-purple/15 text-accent-purple dark:text-white"
                        : "border-black/10 text-slate-600 hover:border-slate-400 dark:border-white/20 dark:text-white/70"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <label className="space-y-2 text-sm">
              <span className="text-slate-800 dark:text-white">ÙˆØ¶Ø¹ÛŒØª ÙØ¹Ù„ÛŒ Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø±</span>
              <select
                className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white"
                value={form.status}
                onChange={(e) => handleChange("status", e.target.value)}
              >
                <option value="" disabled>
                  Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯
                </option>
                {statusOptions.map((status) => (
                  <option
                    key={status}
                    value={status}
                    className="bg-white text-slate-900 dark:bg-background-dark dark:text-white"
                  >
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-slate-800 dark:text-white">ØªÙˆØ¶ÛŒØ­ Ú©ÙˆØªØ§Ù‡</span>
              <textarea
                rows={4}
                className="w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Ú†Ù‡ Ú†ÛŒØ²ÛŒ Ø¨Ø±Ø§ÛŒØªØ§Ù† Ø§Ù‡Ù…ÛŒØª Ø¯Ø§Ø±Ø¯ØŸ"
              />
            </label>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <label className="space-y-2 text-sm">
              <span className="text-slate-800 dark:text-white">Ø¨ÙˆØ¯Ø¬Ù‡ Ø­Ø¯ÙˆØ¯ÛŒ</span>
              <select
                className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white"
                value={form.budget}
                onChange={(e) => handleChange("budget", e.target.value)}
              >
                <option value="" disabled>
                  Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯
                </option>
                {budgetOptions.map((budget) => (
                  <option
                    key={budget}
                    value={budget}
                    className="bg-white text-slate-900 dark:bg-background-dark dark:text-white"
                  >
                    {budget}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-slate-800 dark:text-white">Ø²Ù…Ø§Ù†â€ŒØ¨Ù†Ø¯ÛŒ</span>
              <select
                className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white"
                value={form.timeline}
                onChange={(e) => handleChange("timeline", e.target.value)}
              >
                <option value="" disabled>
                  Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ù†ÛŒØ¯
                </option>
                {timelineOptions.map((timeline) => (
                  <option
                    key={timeline}
                    value={timeline}
                    className="bg-white text-slate-900 dark:bg-background-dark dark:text-white"
                  >
                    {timeline}
                  </option>
                ))}
              </select>
            </label>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4 text-sm leading-7 text-slate-600 dark:text-white/75">
            <p>
              Ù„Ø·ÙØ§ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø«Ø¨Øªâ€ŒØ´Ø¯Ù‡ Ø±Ø§ Ù…Ø±ÙˆØ± Ú©Ù†ÛŒØ¯ Ùˆ Ø¯Ø± ØµÙˆØ±Øª Ù†ÛŒØ§Ø² Ø¨Ø±Ú¯Ø±Ø¯ÛŒØ¯ Ùˆ ÙˆÛŒØ±Ø§ÛŒØ´ Ú©Ù†ÛŒØ¯.
            </p>
            <div className="rounded-2xl border border-black/10 bg-white/90 p-4 dark:border-white/10 dark:bg-white/5">
              <h4 className="text-slate-900 dark:text-white">Ù…Ø´Ø®ØµØ§Øª</h4>
              <ul className="mt-2 space-y-1">
                <li>Ù†Ø§Ù…: {form.name}</li>
                <li>Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø±: {form.company || "-"}</li>
                <li>
                  ØªÙ…Ø§Ø³: {form.phone} / {form.email}
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/90 p-4 dark:border-white/10 dark:bg-white/5">
              <h4 className="text-slate-900 dark:text-white">Ù¾Ø±ÙˆÚ˜Ù‡</h4>
              <ul className="mt-2 space-y-1">
                <li>Ù†ÙˆØ¹: {form.projectTypes.join("ØŒ ") || "-"}</li>
                <li>ÙˆØ¶Ø¹ÛŒØª: {form.status}</li>
                <li>Ø¨ÙˆØ¯Ø¬Ù‡: {form.budget}</li>
                <li>Ø²Ù…Ø§Ù†â€ŒØ¨Ù†Ø¯ÛŒ: {form.timeline}</li>
              </ul>
              <p className="mt-3 text-slate-600 dark:text-white/70">
                ØªÙˆØ¶ÛŒØ­: {form.description || "-"}
              </p>
            </div>
            {submitted && (
              <div className="rounded-2xl border border-green-500/30 bg-green-600/10 px-4 py-3 text-green-800 dark:border-green-400/30 dark:bg-green-500/10 dark:text-green-200">
                Ø¨Ø±ÛŒÙ Ø´Ù…Ø§ Ø«Ø¨Øª Ø´Ø¯! Ø¨Ù‡â€ŒØ²ÙˆØ¯ÛŒ Ø¨Ø§ Ø´Ù…Ø§ ØªÙ…Ø§Ø³ Ù…ÛŒâ€ŒÚ¯ÛŒØ±ÛŒÙ….
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="contact" className="section-wrapper space-y-8 text-right">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-white/50">
          Ø¢ØºØ§Ø² Ù‡Ù…Ú©Ø§Ø±ÛŒ
        </p>
        <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
          Ø¨Ø±ÛŒÙ Ù¾Ø±ÙˆÚ˜Ù‡ Ø±Ø§ Ø¨Ø±Ø§ÛŒ Ù…Ø§ Ø¨ÙØ±Ø³ØªÛŒØ¯
        </h3>
        <p className="text-base text-slate-600 dark:text-white/70">
          ÙØ±Ù… Ú†Ù†Ø¯ Ù…Ø±Ø­Ù„Ù‡â€ŒØ§ÛŒ Ø²ÛŒØ± Ú©Ù…Ú© Ù…ÛŒâ€ŒÚ©Ù†Ø¯ Ø³Ø±ÛŒØ¹â€ŒØªØ± Ø¨Ù‡ Ø¬Ù…Ø¹â€ŒØ¨Ù†Ø¯ÛŒ Ø¨Ø±Ø³ÛŒÙ….
        </p>
      </div>

      <div className="rounded-[32px] border border-black/5 bg-white/90 p-6 text-slate-700 shadow-[0_30px_120px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:text-white/80">
        <div className="mb-6 flex flex-col gap-4">
          <div className="text-xs font-medium text-slate-500 dark:text-white/60">
            Ù…Ø±Ø­Ù„Ù‡ {step + 1} Ø§Ø² {totalSteps}
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-l from-accent-orange via-accent-purple to-accent-blue"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex flex-wrap justify-between gap-3 text-xs text-slate-500 dark:text-white/60">
            {steps.map((s, index) => (
              <div key={s.title} className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs ${
                    index === step
                      ? "border-accent-purple text-accent-purple dark:text-white"
                      : index < step
                      ? "border-slate-300 text-slate-700 dark:border-white/40 dark:text-white"
                      : "border-slate-200 text-slate-400 dark:border-white/15 dark:text-white/50"
                  }`}
                >
                  {index + 1}
                </span>
                <span className={index === step ? "text-slate-800 dark:text-white" : "text-slate-500 dark:text-white/50"}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-4"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {error && (
          <p className="mt-4 text-sm text-amber-600 dark:text-amber-300">{error}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 0}
            className="rounded-full border border-black/10 px-6 py-2 text-sm text-slate-600 transition hover:border-slate-400 disabled:opacity-40 dark:border-white/15 dark:text-white/70 dark:hover:border-white/40"
          >
            Ù…Ø±Ø­Ù„Ù‡ Ù‚Ø¨Ù„
          </button>
          <div className="flex gap-3">
            {step === totalSteps - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="rounded-full bg-slate-900 px-8 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-background-dark dark:hover:bg-accent-purple dark:hover:text-white"
              >
                Ø§Ø±Ø³Ø§Ù„ Ø¨Ø±ÛŒÙ
              </button>
            ) : (
              <button
                type="button"
                onClick={goNext}
                className="rounded-full bg-accent-purple/80 px-8 py-2 text-sm font-semibold text-white transition hover:bg-accent-purple"
              >
                Ù…Ø±Ø­Ù„Ù‡ Ø¨Ø¹Ø¯
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

type InputFieldProps = {
  label: string;
  type?: string;
  value: string;
  required?: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

function InputField({ label, type = "text", value, onChange, required }: InputFieldProps) {
  return (
    <label className="space-y-2 text-sm">
      <span className="text-slate-800 dark:text-white">
        {label}
        {required ? <span className="text-accent-orange"> *</span> : null}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
      />
    </label>
  );
}
