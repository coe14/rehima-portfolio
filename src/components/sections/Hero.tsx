import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface DiceFace {
  id: string;
  pips: number;
  label: string;
  title: string;
  detail: string;
  rotateX: number;
  rotateY: number;
}

const DICE_FACES: DiceFace[] = [
  {
    id: "01",
    pips: 1,
    label: "01 · DIAGNOSE",
    title: "Understand the Root Problem",
    detail:
      "I break down ambiguous ideas into clear requirements and identify the real bottleneck first.",
    rotateX: 0,
    rotateY: 0,
  },
  {
    id: "02",
    pips: 2,
    label: "02 · ARCHITECT",
    title: "Structure Clean Full-Stack Flows",
    detail:
      "I design modular React, TypeScript, Node.js, and MongoDB systems that stay scalable and readable.",
    rotateX: 0,
    rotateY: -90,
  },
  {
    id: "03",
    pips: 3,
    label: "03 · BUILD",
    title: "Engineer with Precision & Speed",
    detail:
      "I combine modern full-stack craft with AI-assisted workflows while verifying every line of logic.",
    rotateX: 0,
    rotateY: -180,
  },
  {
    id: "04",
    pips: 4,
    label: "04 · REFINE",
    title: "Debug Edge Cases & Polish UI",
    detail:
      "I test edge cases thoroughly and refine typography, responsiveness, and user interaction.",
    rotateX: 0,
    rotateY: 90,
  },
  {
    id: "05",
    pips: 5,
    label: "05 · SHIP",
    title: "Deliver Production-Ready Results",
    detail:
      "I deploy reliable web platforms ready for real users, teams, and continuous iteration.",
    rotateX: -90,
    rotateY: 0,
  },
  {
    id: "RY",
    pips: 6,
    label: "RY · SOLVE & BUILD",
    title: "End-to-End Problem Solver",
    detail:
      "From concept to deployment—turning complex operational challenges into clean digital tools.",
    rotateX: 90,
    rotateY: 0,
  },
];

function DicePips({ count }: { count: number }) {
  // 3x3 grid positions (0..8)
  const activePositions: Record<number, number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  const active = activePositions[count] ?? [4];

  return (
    <div className="grid h-12 w-12 grid-cols-3 grid-rows-3 place-items-center">
      {Array.from({ length: 9 }).map((_, idx) => (
        <span
          key={idx}
          className={`h-2 w-2 rounded-full ${
            active.includes(idx) ? "bg-[#29231F]" : "bg-transparent"
          }`}
        />
      ))}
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

  // Half of cube size (144px / 2 = 72px)
  const faceTransforms = [
    "rotateY(0deg) translateZ(72px)",
    "rotateY(90deg) translateZ(72px)",
    "rotateY(180deg) translateZ(72px)",
    "rotateY(-90deg) translateZ(72px)",
    "rotateX(90deg) translateZ(72px)",
    "rotateX(-90deg) translateZ(72px)",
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

        {/* Right Side: Interactive 3D Rotating Dice + Matched Problem-Solving */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center space-y-8 lg:col-span-5"
        >
          {/* 3D Perspective Container */}
          <div
            style={{ perspective: "900px" }}
            className="flex h-48 w-48 items-center justify-center"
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
              className="relative h-36 w-36 cursor-pointer focus:outline-none"
            >
              {DICE_FACES.map((face, idx) => (
                <div
                  key={face.id}
                  style={{
                    transform: faceTransforms[idx],
                    backfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-[#B99A68] bg-[#EFE8DC] p-3.5 shadow-md"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#B99A68]">
                    {face.id}
                  </span>

                  <DicePips count={face.pips} />

                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#29231F]/75">
                    {face.id === "RY" ? "REHIMA YESUF" : "SOLVE · BUILD"}
                  </span>
                </div>
              ))}
            </motion.button>
          </div>

          {/* Matched Explanation Panel synced to active Dice Face */}
          <div className="w-full max-w-sm border-t border-[#B99A68]/35 pt-4 text-center">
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
                    idx === faceIndex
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