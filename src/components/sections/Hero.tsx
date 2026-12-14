import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface DiceSide {
  id: string;
  pipCount: number;
  sideName: string;
  matchedCount: number;
  title: string;
  detail: string;
  rotX: number;
  rotY: number;
}

const SIX_SIDES: DiceSide[] = [
  {
    id: "01",
    pipCount: 8,
    sideName: "FRONT",
    matchedCount: 1,
    title: "Clarify the Core Problem",
    detail:
      "I define the real problem and requirements before writing code so side 1 locks in cleanly.",
    rotX: 18,
    rotY: 24,
  },
  {
    id: "02",
    pipCount: 9,
    sideName: "RIGHT",
    matchedCount: 2,
    title: "Structure Data & APIs",
    detail:
      "I design predictable schemas, routes, and TypeScript types—aligning the second side.",
    rotX: 18,
    rotY: -66,
  },
  {
    id: "03",
    pipCount: 10,
    sideName: "BACK",
    matchedCount: 3,
    title: "Build Clean Full-Stack Flows",
    detail:
      "I connect React UI, backend logic, and AI-assisted workflows to bring three sides into sync.",
    rotX: 18,
    rotY: -156,
  },
  {
    id: "04",
    pipCount: 11,
    sideName: "LEFT",
    matchedCount: 4,
    title: "Handle Edge Cases & Errors",
    detail:
      "I trace failure paths, loading states, and validation so four sides hold firm.",
    rotX: 18,
    rotY: 114,
  },
  {
    id: "05",
    pipCount: 12,
    sideName: "TOP",
    matchedCount: 5,
    title: "Refine Layout & Responsiveness",
    detail:
      "I polish spacing, readability, and motion across screens—bringing five sides into alignment.",
    rotX: -72,
    rotY: 24,
  },
  {
    id: "06",
    pipCount: 12,
    sideName: "BOTTOM",
    matchedCount: 6,
    title: "All 6 Sides Matched — Solved",
    detail:
      "Every side aligned: tested, practical, and ready for real-world deployment.",
    rotX: 108,
    rotY: 24,
  },
];

const PIP_COLORS = [
  "#29231F",
  "#B99A68",
  "#2D6A4F",
  "#8B2635",
  "#C07A28",
  "#3B5B6D",
];

function MultiColorPips({ count }: { count: number }) {
  const activeIndices = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="grid h-14 w-20 grid-cols-4 grid-rows-3 place-items-center gap-1">
      {Array.from({ length: 12 }).map((_, idx) => {
        const isActive = activeIndices.includes(idx);
        const color = PIP_COLORS[idx % PIP_COLORS.length];
        return (
          <span
            key={idx}
            style={{ backgroundColor: isActive ? color : "transparent" }}
            className="h-2.5 w-2.5 rounded-full"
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
  const [activeSideIdx, setActiveSideIdx] = useState<number>(0);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setEatTime(formatEatTime(new Date()));
    }, 30000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveSideIdx((prev) => (prev + 1) % SIX_SIDES.length);
    }, 2600);
    return () => clearInterval(stepTimer);
  }, []);

  const currentSide = SIX_SIDES[activeSideIdx];
  const allSixMatched = currentSide.matchedCount === 6;

  // Half of cube size (148px / 2 = 74px)
  const faceTransforms = [
    "rotateY(0deg) translateZ(74px)",
    "rotateY(90deg) translateZ(74px)",
    "rotateY(180deg) translateZ(74px)",
    "rotateY(-90deg) translateZ(74px)",
    "rotateX(90deg) translateZ(74px)",
    "rotateX(-90deg) translateZ(74px)",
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

        {/* Right Side: Continuous 3D Rotating Dice + All 6 Sides Match */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center space-y-7 lg:col-span-5"
        >
          {/* Clean 3D Dice Cube */}
          <div
            onClick={() =>
              setActiveSideIdx((prev) => (prev + 1) % SIX_SIDES.length)
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveSideIdx((prev) => (prev + 1) % SIX_SIDES.length);
              }
            }}
            title="3D problem-solving dice — click to cycle sides"
            style={{ perspective: "900px" }}
            className="flex h-52 w-52 cursor-pointer items-center justify-center focus:outline-none"
          >
            <motion.div
              animate={{
                rotateX: currentSide.rotX,
                rotateY: currentSide.rotY,
              }}
              transition={{
                duration: 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-[148px] w-[148px]"
            >
              {SIX_SIDES.map((side, idx) => (
                <div
                  key={side.id}
                  style={{
                    transform: faceTransforms[idx],
                    backfaceVisibility: "hidden",
                  }}
                  className={`absolute inset-0 flex flex-col items-center justify-between rounded-2xl border-2 bg-[#EFE8DC] p-3 shadow-md ${
                    side.matchedCount === 6
                      ? "border-[#2D6A4F]"
                      : "border-[#B99A68]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between font-mono text-[10px]">
                    <span className="text-[#B99A68]">{side.id}</span>
                    <span className="text-[#2D6A4F]">{side.pipCount} PTS</span>
                  </div>

                  <MultiColorPips count={side.pipCount} />

                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#29231F]/80">
                    {side.matchedCount}/6 {side.sideName}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* 6-Side Match Status & Problem-Solving Explanation */}
          <div className="w-full max-w-sm border-t border-[#B99A68]/35 pt-4 text-center">
            <div className="mb-2 flex items-center justify-center font-mono text-[10px] uppercase tracking-[0.18em]">
              <span
                className={`rounded-full px-3 py-0.5 ${
                  allSixMatched
                    ? "bg-[#2D6A4F] text-[#F6F0E6]"
                    : "bg-[#EFE8DC] text-[#29231F]/80"
                }`}
              >
                {allSixMatched
                  ? "ALL 6 SIDES MATCHED · SOLVED"
                  : `MATCHING SIDES: ${currentSide.matchedCount} OF 6`}
              </span>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B99A68]">
              HOW I SOLVE PROBLEMS · {currentSide.id} ({currentSide.sideName})
            </p>

            <div className="mt-2 space-y-1.5">
              <h2 className="font-serif text-xl text-[#29231F]">
                {currentSide.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#29231F]/80 sm:text-sm">
                {currentSide.detail}
              </p>
            </div>

            {/* 6-side selector dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {SIX_SIDES.map((side, idx) => (
                <button
                  key={side.id}
                  type="button"
                  onClick={() => setActiveSideIdx(idx)}
                  aria-label={`Select side ${side.id}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeSideIdx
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