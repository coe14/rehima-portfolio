import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function formatEatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

const WORKFLOW_MODES = [
  {
    key: "BUILD",
    label: "How I Build",
    statement:
      "I arrive with structure—turning messy ideas into clean MERN & TypeScript systems.",
  },
  {
    key: "REFINE",
    label: "How I Refine",
    statement:
      "I spot bottlenecks early, fix root causes cleanly, and polish every UI detail.",
  },
  {
    key: "CURATE",
    label: "What I Ship",
    statement:
      "Every curated build in this portfolio is tested, practical, and ready to scale.",
  },
] as const;

export function Hero() {
  const [eatTime, setEatTime] = useState<string>(() => formatEatTime(new Date()));
  const [modeIndex, setModeIndex] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setEatTime(formatEatTime(new Date()));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const currentMode = WORKFLOW_MODES[modeIndex];

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pb-28 md:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#111611]/75">
            REMOTE-FIRST · {eatTime} EAT · OPEN TO INTERNSHIPS
          </p>

          <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#111611] sm:text-6xl">
            Rehima Yesuf
          </h1>

          <p className="max-w-xl text-xl leading-snug text-[#111611]/90 sm:text-2xl">
            Full-Stack MERN &amp; TypeScript Developer — AI-Assisted Web
            Systems &amp; Clean UI
          </p>

          {/* Interactive "Arriving, Refining & Curating" Statement */}
          <div className="space-y-3 rounded-2xl border border-[#111611]/15 bg-[#DCECD0]/80 p-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2D5A27]">
                CRAFT &amp; EXECUTION
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {WORKFLOW_MODES.map((mode, idx) => {
                  const active = idx === modeIndex;
                  return (
                    <button
                      key={mode.key}
                      type="button"
                      onClick={() => setModeIndex(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition ${
                        active
                          ? "bg-[#111611] font-semibold text-[#E8F3E0]"
                          : "bg-[#E8F3E0]/80 text-[#111611]/75 hover:bg-[#58B92B]/25 hover:text-[#111611]"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.p
              key={currentMode.key}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-sm leading-relaxed text-[#111611]/85"
            >
              {currentMode.statement}
            </motion.p>
          </div>

          <div className="border-t border-[#111611]/15 pt-5 text-sm leading-relaxed text-[#111611]/80">
            <span className="mr-2 font-mono text-xs uppercase tracking-[0.2em] text-[#2D5A27]">
              NOW
            </span>
            <span>
              Building AfyaHomeCare &amp; rehima-portfolio · MERN Stack,
              TypeScript &amp; Python ML · Women Students&apos; Forum Leader
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 font-mono text-sm text-[#111611]">
            <a
              href="https://github.com/coe14"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition hover:border-[#111611]"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/rehima-yesuf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition hover:border-[#111611]"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="mailto:rehimayesuf49@gmail.com"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition hover:border-[#111611]"
            >
              <span>Email</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.div>

        {/* Right High-Contrast Emblem Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            {/* Distinct contrast aura */}
            <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#58B92B]/25 blur-2xl" />

            <svg
              viewBox="0 0 320 320"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Outer bold dashed orbit */}
              <circle
                cx="160"
                cy="160"
                r="144"
                fill="none"
                stroke="#111611"
                strokeOpacity="0.65"
                strokeWidth="1.4"
                strokeDasharray="7 5"
              />

              {/* Inner vibrant green accent ring */}
              <circle
                cx="160"
                cy="160"
                r="116"
                fill="none"
                stroke="#58B92B"
                strokeOpacity="0.85"
                strokeWidth="1.5"
              />

              {/* Upward triangle in deep ink */}
              <polygon
                points="160,34 269,223 51,223"
                fill="none"
                stroke="#111611"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />

              {/* Downward triangle in vivid green */}
              <polygon
                points="160,286 51,97 269,97"
                fill="none"
                stroke="#58B92B"
                strokeOpacity="0.75"
                strokeWidth="1.2"
              />

              {/* Six crisp contrast nodes */}
              {[
                { cx: 160, cy: 34 },
                { cx: 269, cy: 97 },
                { cx: 269, cy: 223 },
                { cx: 160, cy: 286 },
                { cx: 51, cy: 223 },
                { cx: 51, cy: 97 },
              ].map((pt) => (
                <g key={`${pt.cx}-${pt.cy}`}>
                  <circle cx={pt.cx} cy={pt.cy} r="5.5" fill="#111611" />
                  <circle cx={pt.cx} cy={pt.cy} r="2.5" fill="#58B92B" />
                </g>
              ))}
            </svg>

            {/* Center RY Monogram Disc with strong contrast */}
            <div className="absolute flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-[#111611] bg-[#DCECD0] text-center shadow-lg">
              <span className="font-serif text-3xl font-medium tracking-wider text-[#111611]">
                RY
              </span>
              <span className="mt-1 rounded-full bg-[#111611] px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E8F3E0]">
                FULL-STACK
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}