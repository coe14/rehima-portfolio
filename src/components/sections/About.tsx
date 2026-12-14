import { motion } from "framer-motion";
import { Globe, Mail, MapPin } from "lucide-react";

const PILLARS = [
  {
    title: "Problem-Solving Mindset",
    detail:
      "Breaking complex challenges into structured, practical solutions.",
  },
  {
    title: "Full-Stack Development",
    detail:
      "Building with MongoDB, Express.js, React.js, Node.js, TypeScript, and Tailwind CSS.",
  },
  {
    title: "Engineering & Innovation",
    detail:
      "Using AI-assisted workflows to explore ideas, debug faster, and ship cleaner code.",
  },
  {
    title: "Continuous Growth",
    detail:
      "Deepening software architecture skills and refining everyday engineering craft.",
  },
  {
    title: "Community & Impact",
    detail:
      "Empowering women in tech through mentorship, sharing, and digital opportunity.",
  },
];

export function About() {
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
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-12"
        >
          {/* Left Editorial Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.2em] text-[#2D5A27]">
              02
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#111611] sm:text-5xl">
              About
            </h2>
          </div>

          {/* Right User-Friendly Content Column */}
          <div className="space-y-8 lg:col-span-8">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2D5A27]">
                Full-Stack Developer · Problem Solver · Technology Enthusiast
              </p>

              <p className="font-serif text-2xl leading-snug text-[#111611] sm:text-[28px]">
                Turning complex problems into practical, efficient, and
                user-centered digital solutions.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-[#111611]/80 sm:text-base">
                I combine analytical thinking, creativity, and modern
                engineering practices to build software that makes a meaningful
                difference.
              </p>
            </div>

            {/* Clean Scannable Pillars */}
            <ul className="grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.title}
                  className="rounded-xl border border-[#58B92B]/25 bg-[#DCECD0]/65 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#58B92B]" />
                    <h3 className="text-sm font-semibold text-[#111611]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-4 text-xs leading-relaxed text-[#111611]/80 sm:text-sm">
                    {pillar.detail}
                  </p>
                </li>
              ))}
            </ul>

            {/* Closing Philosophy Line */}
            <blockquote className="border-l-2 border-[#58B92B] pl-4 font-serif text-base italic leading-relaxed text-[#111611]/90 sm:text-lg">
              Great software is not just about writing code; it is about
              understanding people, identifying problems, and engineering
              meaningful solutions.
            </blockquote>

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