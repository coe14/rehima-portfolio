import { motion } from "framer-motion";

interface EducationItem {
  institution: string;
  period: string;
  program: string;
  bullets: string[];
  tags: string[];
}

const EDUCATION_ITEMS: EducationItem[] = [
  {
    institution: "Wollo University",
    period: "2023 — 2027 (Expected)",
    program: "BSc in Software Engineering · Kombolcha Institute of Technology",
    bullets: [
      "Core coursework in Data Structures & Algorithms, Software Architecture, Database Systems, Distributed Systems, and Machine Learning.",
      "Translating engineering theory into full-stack MERN applications, Java desktop systems, and Python data clustering workflows.",
    ],
    tags: [
      "Software Engineering",
      "Algorithms & Data Structures",
      "Database Systems",
      "Distributed Systems",
      "Machine Learning",
    ],
  },
  {
    institution: "DEMERA · Skillsoft Percipio",
    period: "2026",
    program: "Sponsored Software Engineering & Cloud Computing Track",
    bullets: [
      "Completed structured industry-aligned modules in modern software development practices and cloud computing fundamentals.",
      "Applied version control, REST API design, and deployment workflows across full-stack web projects.",
    ],
    tags: [
      "Cloud Computing",
      "Software Development",
      "REST APIs",
      "Git & GitHub",
      "Deployment",
    ],
  },
];

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-[#B99A68]/30 bg-[#F6F0E6] py-24 md:py-28"
    >
      {/* Top subtle ornament */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-[#F6F0E6] px-3">
        <span className="block h-2.5 w-2.5 rotate-45 border border-[#B99A68]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-12"
        >
          {/* Left Editorial Column (No Arabic) */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.2em] text-[#B99A68]">
              05
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#29231F] sm:text-5xl">
              Education
            </h2>
          </div>

          {/* Right Timeline Column */}
          <div className="relative space-y-12 border-l border-[#B99A68]/35 pl-7 lg:col-span-8">
            {EDUCATION_ITEMS.map((item) => (
              <div key={item.institution} className="relative space-y-3">
                {/* Timeline node */}
                <span className="absolute -left-[34px] top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#B99A68] bg-[#F6F0E6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A68]" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-normal text-[#29231F] sm:text-[26px]">
                    {item.institution}
                  </h3>
                  <span className="font-mono text-xs text-[#29231F]/60">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm font-medium text-[#29231F]/90">
                  {item.program}
                </p>

                <ul className="space-y-2 pt-1 text-sm leading-relaxed text-[#29231F]/80">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]/70" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="pt-2 font-mono text-xs leading-relaxed text-[#29231F]/55">
                  {item.tags.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}