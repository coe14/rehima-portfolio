import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TYPED_LINES = [
  "Full-stack MERN & TypeScript systems built for clarity and speed.",
  "Clean interfaces backed by structured APIs and thoughtful architecture.",
  "Practical software engineered with modern tools and disciplined craft.",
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
  const [lineIndex, setLineIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setEatTime(formatEatTime(new Date()));
    }, 30000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const currentText = TYPED_LINES[lineIndex];

    if (!isDeleting && charIndex < currentText.length) {
      const typingTimer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 42);
      return () => clearTimeout(typingTimer);
    }

    if (!isDeleting && charIndex === currentText.length) {
      const pauseTimer = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charIndex > 0) {
      const eraseTimer = setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, 24);
      return () => clearTimeout(eraseTimer);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setLineIndex((prev) => (prev + 1) % TYPED_LINES.length);
    }
  }, [charIndex, isDeleting, lineIndex]);

  const visibleTypedText = TYPED_LINES[lineIndex].slice(0, charIndex);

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

        {/* Right Side: Clean Typewriter Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="border-l border-[#B99A68]/60 py-2 pl-6 sm:pl-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B99A68]">
              SIGNATURE NOTE
            </p>

            <div className="mt-4 min-h-[120px] sm:min-h-[136px]">
              <p className="font-serif text-2xl italic leading-relaxed text-[#29231F] sm:text-3xl">
                {visibleTypedText}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="ml-0.5 inline-block h-6 w-[1.5px] translate-y-0.5 bg-[#B99A68]"
                />
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#B99A68]/25 pt-4 font-mono text-xs text-[#29231F]/60">
              <span>RY · PORTFOLIO</span>
              <span>0{lineIndex + 1} / 0{TYPED_LINES.length}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}