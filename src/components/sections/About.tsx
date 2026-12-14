import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Globe, Mail, MapPin } from "lucide-react";

const ROLE_ROLES = [
  "Full-Stack Developer",
  "Problem Solver",
  "Technology Enthusiast",
];

const PILLARS = [
  {
    index: "01",
    title: "Problem-Solving Mindset",
    detail:
      "Breaking complex challenges into structured, practical solutions.",
  },
  {
    index: "02",
    title: "Full-Stack Development",
    detail:
      "Building with MongoDB, Express.js, React.js, Node.js, TypeScript, and Tailwind CSS.",
  },
  {
    index: "03",
    title: "Engineering & Innovation",
    detail:
      "Using AI-assisted workflows to explore ideas, debug faster, and ship cleaner code.",
  },
  {
    index: "04",
    title: "Continuous Growth",
    detail:
      "Deepening software architecture skills and refining everyday engineering craft.",
  },
  {
    index: "05",
    title: "Community & Impact",
    detail:
      "Supporting women in tech through peer discussions, collaboration, and shared digital growth.",
  },
];

export function About() {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % ROLE_ROLES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="relative border-t border-[#58B92B]/30 bg-[#E8F3E0] py-24 md:py-28"
    >
      {/* Top subtle divider ornament */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-[#E8F3E0] px-3">
        <span className="block h-2.5 w-2.5 rotate-45 border border-[#58B92B]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-12"
        >
          {/* Left Editorial Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs tracking-[0.2em] text-[#2D5A27]">
                02
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#111611] sm:text-5xl">
                About
              </h2>
              <div className="mt-4 h-[2px] w-12 bg-[#58B92B]" />
            </div>
          </div>

          {/* Right Interactive & Professional Content Column */}
          <div className="space-y-9 lg:col-span-8">
            <div className="space-y-4">
              {/* Interactive / Animated Role Strip */}
              <div
                role="group"
                aria-label="Core identity roles"
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#58B92B]/40 bg-[#DCECD0]/80 px-4 py-2 font-mono text-xs text-[#111611] shadow-2xs"
              >
                {ROLE_ROLES.map((role, idx) => {
                  const isCurrent = activeRoleIndex === idx;
                  return (
                    <span key={role} className="inline-flex items-center gap-2">
                      <motion.button
                        type="button"
                        onClick={() => setActiveRoleIndex(idx)}
                        whileHover={{ y: -1.5, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className={`relative cursor-pointer rounded-full px-2.5 py-1 transition ${
                          isCurrent
                            ? "bg-[#111611] font-semibold text-[#E8F3E0] shadow-xs"
                            : "text-[#111611]/75 hover:bg-[#58B92B]/20 hover:text-[#111611]"
                        }`}
                      >
                        {role}
                      </motion.button>
                      {idx < ROLE_ROLES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-[#2D5A27]/60"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>

              <motion.p
                key={activeRoleIndex}
                initial={{ opacity: 0.65, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="font-serif text-2xl leading-snug text-[#111611] sm:text-[30px]"
              >
                Turning complex problems into practical, efficient, and
                user-centered digital solutions.
              </motion.p>

              <p className="max-w-2xl text-sm leading-relaxed text-[#111611]/80 sm:text-base">
                I combine analytical thinking, creativity, and modern
                engineering practices to build software that makes a meaningful
                difference.
              </p>
            </div>

            {/* Structured Professional Pillar Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-2xl border border-[#58B92B]/30 bg-[#DCECD0]/75 p-5 shadow-2xs transition-colors duration-200 hover:border-[#58B92B] hover:bg-[#DCECD0] ${
                    idx === PILLARS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#58B92B] transition-transform duration-200 group-hover:scale-125" />
                      <h3 className="text-sm font-semibold tracking-tight text-[#111611] sm:text-base">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#2D5A27]/80">
                      {pillar.index}
                    </span>
                  </div>

                  <p className="mt-2.5 pl-5 text-xs leading-relaxed text-[#111611]/80 sm:text-sm">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Closing Philosophy Callout */}
            <motion.blockquote
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="rounded-r-xl border-l-2 border-[#58B92B] bg-[#DCECD0]/45 py-3 pl-5 pr-4 font-serif text-base italic leading-relaxed text-[#111611]/90 sm:text-lg"
            >
              Great software is not just about writing code; it is about
              understanding people, identifying problems, and engineering
              meaningful solutions.
            </motion.blockquote>

            {/* Bottom Metadata Grid */}
            <div className="grid gap-6 border-t border-[#58B92B]/30 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111611]/60">
                  Location
                </p>
                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#111611]">
                  <MapPin className="h-4 w-4 text-[#2D5A27]" />
                  <span>Ethiopia (Remote Worldwide)</span>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111611]/60">
                  Time Zone
                </p>
                <p className="mt-2 font-mono text-sm text-[#111611]">
                  Africa/Addis_Ababa (UTC+3)
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111611]/60">
                  Email
                </p>
                <a
                  href="mailto:rehimayesuf49@gmail.com"
                  className="mt-2 inline-flex items-center gap-2.5 font-mono text-sm text-[#111611] transition hover:text-[#2D5A27]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#58B92B]/40 bg-[#DCECD0]">
                    <Mail className="h-3.5 w-3.5 text-[#111611]/85" />
                  </span>
                  <span>rehimayesuf49@gmail.com</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111611]/60">
                  GitHub &amp; Availability
                </p>
                <a
                  href="https://github.com/coe14"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-2.5 font-mono text-sm text-[#111611] transition hover:text-[#2D5A27]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#58B92B]/40 bg-[#DCECD0]">
                    <Globe className="h-3.5 w-3.5 text-[#111611]/85" />
                  </span>
                  <span>github.com/coe14 · Open to Roles</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}