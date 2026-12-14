import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface DiceFace {
  id: string;
  pipCount: number;
  label: string;
  title: string;
  detail: string;
  matchedSides: number;
  rotateX: number;
  rotateY: number;
}

const DICE_FACES: DiceFace[] = [
  {
    id: "01",
    pipCount: 8,
    label: "01 · DIAGNOSE (1/4 SIDES)",
    title: "Isolate the Core Bottleneck",
    detail:
      "I break complex symptoms down to their root cause and align the first foundation edge.",
    matchedSides: 1,
    rotateX: 0,
    rotateY: 0,
  },
  {
    id: "02",
    pipCount: 9,
    label: "02 · ARCHITECT (2/4 SIDES)",
    title: "Map Data & API Boundaries",
    detail:
      "I structure clean MongoDB schemas, Express routes, and TypeScript contracts so two sides lock in.",
    matchedSides: 2,
    rotateX: 0,
    rotateY: -90,
  },
  {
    id: "03",
    pipCount: 10,
    label: "03 · ENGINEER (3/4 SIDES)",
    title: "Build Responsive UI & Logic",
    detail:
      "I connect React interfaces with backend state and AI-assisted workflows—bringing three sides into sync.",
    matchedSides: 3,
    rotateX: 0,
    rotateY: -180,
  },
  {
    id: "04",
    pipCount: 11,
    label: "04 · VERIFY (4/4 SIDES)",
    title: "Test Edge Cases & Align Everything",
    detail:
      "I resolve edge cases, verify end-to-end behavior, and lock all four sides into alignment.",
    matchedSides: 4,
    rotateX: 0,
    rotateY: 90,
  },
  {
    id: "05",
    pipCount: 12,
    label: "05 · SOLVED (4/4 MATCHED)",
    title: "Production-Ready Solution Delivered",
    detail:
      "All four sides matched—clean, tested, and deployed for reliable real-world performance.",
    matchedSides: 4,
    rotateX: -90,
    rotateY: 0,
  },
  {
    id: "RY",
    pipCount: 12,
    label: "RY · FULL-STACK SOLVER",
    title: "Structured Thinking, Complete Execution",
    detail:
      "Turning multi-layered technical challenges into balanced, working systems.",
    matchedSides: 4,
    rotateX: 90,
    rotateY: 0,
  },
];

const PIP_COLORS = [
  "#29231F", // Espresso
  "#B99A68", // Gold
  "#2D6A4F", // Forest Green
  "#8B2635", // Wine Red
  "#C07A28", // Warm Amber
  "#3B5B6D", // Slate Blue
];

function MultiColorPips({ count }: { count: number }) {
  // 4x3 grid (12 slots total) so 8 to 12 pips sit cleanly and symmetrically
  const totalSlots = 12;
  const activeIndices = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="grid h-14 w-20 grid-cols-4 grid-rows-3 place-items-center gap-1">
      {Array.from({ length: totalSlots }).map((_, idx) => {
        const isActive = activeIndices.includes(idx);
        const color = PIP_COLORS[idx % PIP_COLORS.length];
        return (
          <span
            key={idx}
            style={{ backgroundColor: isActive ? color : "transparent" }}
            className="h-2.5 w-2.5 rounded-full shadow-2xs transition-transform duration-300"
          />
        );
      })}
    </div>
  );
}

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
  const [faceIndex, setFaceIndex] = useState<number>(0);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setEatTime(formatEatTime(new Date()));
    }, 30000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const rollTimer = setInterval(() => {
      setFaceIndex((prev) => (prev + 1) % DICE_FACES.length);
    }, 3000);
    return () => clearInterval(rollTimer);
  }, []);

  const currentFace = DICE_FACES[faceIndex];
  const allFourMatched = currentFace.matchedSides === 4;

  // Half of cube size (152px / 2 = 76px)
  const faceTransforms = [
    "rotateY(0deg) translateZ(76px)",
    "rotateY(90deg) translateZ(76px)",
    "rotateY(180deg) translateZ(76px)",
    "rotateY(-90deg) translateZ(76px)",
    "rotateX(90deg) translateZ(76px)",
    "rotateX(-90deg) translateZ(76px)",
  ];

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

        {/* Right Side: Multi-Color 8-12 Pip 3D Dice + 4-Side Match Visualizer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center space-y-6 lg:col-span-5"
        >
          {/* 4-Side Match Frame around the 3D Dice */}
          <div className="relative flex h-60 w-60 items-center justify-center">
            {/* Top Side Bar (Side 1) */}
            <div
              className={`absolute top-1.5 h-1.5 w-28 rounded-full transition-colors duration-300 ${
                currentFace.matchedSides >= 1
                  ? "bg-[#2D6A4F]"
                  : "bg-[#B99A68]/30"
              }`}
            />
            {/* Right Side Bar (Side 2) */}
            <div
              className={`absolute right-1.5 h-28 w-1.5 rounded-full transition-colors duration-300 ${
                currentFace.matchedSides >= 2
                  ? "bg-[#B99A68]"
                  : "bg-[#B99A68]/30"
              }`}
            />
            {/* Bottom Side Bar (Side 3) */}
            <div
              className={`absolute bottom-1.5 h-1.5 w-28 rounded-full transition-colors duration-300 ${
                currentFace.matchedSides >= 3
                  ? "bg-[#8B2635]"
                  : "bg-[#B99A68]/30"
              }`}
            />
            {/* Left Side Bar (Side 4) */}
            <div
              className={`absolute left-1.5 h-28 w-1.5 rounded-full transition-colors duration-300 ${
                currentFace.matchedSides >= 4
                  ? "bg-[#29231F]"
                  : "bg-[#B99A68]/30"
              }`}
            />

            {/* 3D Perspective Container */}
            <div
              style={{ perspective: "950px" }}
              className="flex h-44 w-44 items-center justify-center"
            >
              <motion.button
                type="button"
                onClick={() =>
                  setFaceIndex((prev) => (prev + 1) % DICE_FACES.length)
                }
                title="Click to roll next problem-solving step"
                animate={{
                  rotateX: currentFace.rotateX,
                  rotateY: currentFace.rotateY,
                }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-[152px] w-[152px] cursor-pointer focus:outline-none"
              >
                {DICE_FACES.map((face, idx) => (
                  <div
                    key={face.id}
                    style={{
                      transform: faceTransforms[idx],
                      backfaceVisibility: "hidden",
                    }}
                    className={`absolute inset-0 flex flex-col items-center justify-between rounded-2xl border-2 p-3.5 shadow-md transition-colors ${
                      face.matchedSides === 4
                        ? "border-[#2D6A4F] bg-[#EFE8DC]"
                        : "border-[#B99A68] bg-[#EFE8DC]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.16em]">
                      <span className="text-[#B99A68]">{face.id}</span>
                      <span className="text-[#2D6A4F]">
                        {face.pipCount} PTS
                      </span>
                    </div>

                    <MultiColorPips count={face.pipCount} />

                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#29231F]/80">
                      {face.matchedSides === 4
                        ? "4/4 MATCHED ✓"
                        : `${face.matchedSides}/4 ALIGNING`}
                    </span>
                  </div>
                ))}
              </motion.button>
            </div>
          </div>

          {/* 4-Side Status Badge + Matched Explanation */}
          <div className="w-full max-w-sm border-t border-[#B99A68]/35 pt-4 text-center">
            <div className="mb-2 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  allFourMatched
                    ? "bg-[#2D6A4F] text-[#F6F0E6]"
                    : "bg-[#EFE8DC] text-[#29231F]/75"
                }`}
              >
                {allFourMatched
                  ? "ALL 4 SIDES MATCHED · SOLVED"
                  : `ALIGNING SIDES: ${currentFace.matchedSides} OF 4`}
              </span>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B99A68]">
              HOW I SOLVE PROBLEMS · {currentFace.label}
            </p>

            <motion.div
              key={currentFace.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-2 space-y-1.5"
            >
              <h2 className="font-serif text-xl text-[#29231F]">
                {currentFace.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#29231F]/80 sm:text-sm">
                {currentFace.detail}
              </p>
            </motion.div>

            {/* 6-face selector dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {DICE_FACES.map((face, idx) => (
                <button
                  key={face.id}
                  type="button"
                  onClick={() => setFaceIndex(idx)}
                  aria-label={`Roll to ${face.label}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-[#2D6A4F]"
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