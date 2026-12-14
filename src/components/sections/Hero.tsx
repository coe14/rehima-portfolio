import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PROBLEM_SOLVING_STEPS = [
  {
    step: "01 · DIAGNOSE",
    title: "Break Down the Root Problem",
    detail:
      "I separate symptoms from root causes and map clear, practical requirements first.",
  },
  {
    step: "02 · ARCHITECT",
    title: "Structure Clean Full-Stack Logic",
    detail:
      "I design modular React, TypeScript, Node.js, and MongoDB flows that stay readable.",
  },
  {
    step: "03 · VERIFY & SHIP",
    title: "Test, Refine & Deliver reliably",
    detail:
      "I debug edge cases, polish UI details, and ship solutions that work in real use.",
  },
];

function formatEatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function Hero() {
  const [eatTime, setEatTime] = useState<string>(() => formatEatTime(new Date()));
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setEatTime(formatEatTime(new Date()));
    }, 30000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const cycleTimer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROBLEM_SOLVING_STEPS.length);
    }, 2800);
    return () => clearInterval(cycleTimer);
  }, []);

  const currentStep = PROBLEM_SOLVING_STEPS[activeIndex];

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl bg-[#F6F0E6] px-6 pb-20 pt-14 md:pb-28 md:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#29231F]/65">
            REMOTE-FIRST · {eatTime} EAT · OPEN TO INTERNSHIPS
          </p>

          <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#29231F] sm:text-6xl">
            Rehima Yesuf
          </h1>

          <p className="max-w-xl text-xl leading-snug text-[#29231F]/85 sm:text-2xl">
            Full-Stack MERN &amp; TypeScript Developer — AI-Assisted Web
            Systems &amp; Clean UI
          </p>

          <div className="border-t border-[#B99A68]/35 pt-5 text-sm leading-relaxed text-[#29231F]/80">
            <span className="mr-2 font-mono text-xs uppercase tracking-[0.2em] text-[#B99A68]">
              NOW
            </span>
            <span>
              Building AfyaHomeCare &amp; rehima-portfolio · MERN Stack,
              TypeScript &amp; Python ML · Women Students&apos; Forum Leader
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 font-mono text-sm text-[#29231F]">
            <a
              href="https://github.com/coe14"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition hover:border-[#29231F]"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/rehima-yesuf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition hover:border-[#29231F]"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="mailto:rehimayesuf49@gmail.com"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition hover:border-[#29231F]"
            >
              <span>Email</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Spinning RY Disc + How I Solve Problems */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center space-y-6 lg:col-span-5"
        >
          {/* Rotating RY Emblem Disc */}
          <div className="relative flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
            <motion.svg
              viewBox="0 0 260 260"
              className="h-full w-full text-[#B99A68]"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle
                cx="130"
                cy="130"
                r="118"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <circle
                cx="130"
                cy="130"
                r="96"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <circle cx="130" cy="12" r="3.5" fill="currentColor" />
              <circle cx="248" cy="130" r="3.5" fill="currentColor" />
              <circle cx="130" cy="248" r="3.5" fill="currentColor" />
              <circle cx="12" cy="130" r="3.5" fill="currentColor" />
            </motion.svg>

            <motion.button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % PROBLEM_SOLVING_STEPS.length)
              }
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              title="Click to cycle problem-solving approach"
              className="absolute flex h-36 w-36 cursor-pointer flex-col items-center justify-center rounded-full border border-[#B99A68]/75 bg-[#EFE8DC] text-center shadow-sm"
            >
              <span className="font-serif text-3xl tracking-wide text-[#29231F]">
                RY
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#29231F]/65">
                SOLVE · BUILD
              </span>
            </motion.button>
          </div>

          {/* Problem-Solving Explanation synced with rotation */}
          <div className="w-full max-w-sm border-t border-[#B99A68]/35 pt-4 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B99A68]">
              HOW I SOLVE PROBLEMS · {currentStep.step}
            </p>

            <motion.div
              key={currentStep.step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-2 space-y-1.5"
            >
              <h2 className="font-serif text-xl text-[#29231F]">
                {currentStep.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#29231F]/80 sm:text-sm">
                {currentStep.detail}
              </p>
            </motion.div>

            {/* Step indicators */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {PROBLEM_SOLVING_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${item.step}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-[#29231F]"
                      : "w-2 bg-[#B99A68]/50 hover:bg-[#B99A68]"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}