import { motion } from "framer-motion";

interface SkillLink {
  name: string;
  url: string;
}

interface SkillCategory {
  label: string;
  items: SkillLink[];
}

const STACK_CATEGORIES: SkillCategory[] = [
  {
    label: "FRONTEND",
    items: [
      { name: "React", url: "https://react.dev/learn" },
      { name: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
      { name: "JavaScript (ES6+)", url: "https://javascript.info/" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/docs" },
      { name: "Framer Motion", url: "https://motion.dev/docs/react" },
      { name: "HTML5 & CSS3", url: "https://developer.mozilla.org/en-US/docs/Web" },
    ],
  },
  {
    label: "BACKEND & DATABASE",
    items: [
      { name: "Node.js", url: "https://nodejs.org/en/learn" },
      { name: "Express.js", url: "https://expressjs.com/en/starter/installing.html" },
      { name: "MongoDB", url: "https://www.mongodb.com/docs/" },
      { name: "Mongoose", url: "https://mongoosejs.com/docs/guide.html" },
      { name: "RESTful APIs", url: "https://restfulapi.net/" },
      { name: "Python", url: "https://docs.python.org/3/tutorial/" },
      { name: "Java", url: "https://dev.java/learn/" },
    ],
  },
  {
    label: "TOOLS & DEPLOYMENT",
    items: [
      { name: "Git", url: "https://git-scm.com/doc" },
      { name: "GitHub", url: "https://docs.github.com/en/get-started" },
      { name: "MongoDB Atlas", url: "https://www.mongodb.com/docs/atlas/" },
      { name: "Postman", url: "https://learning.postman.com/docs/introduction/overview/" },
      { name: "Vercel", url: "https://vercel.com/docs" },
      { name: "VS Code", url: "https://code.visualstudio.com/docs" },
    ],
  },
  {
    label: "AI WORKFLOW",
    items: [
      { name: "AI-Assisted Engineering", url: "https://ai.google.dev/gemini-api/docs" },
      { name: "Prompt Engineering", url: "https://ai.google.dev/gemini-api/docs/prompting-strategies" },
      { name: "Rapid Prototyping", url: "https://react.dev/learn/thinking-in-react" },
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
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
              03
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#29231F] sm:text-5xl">
              Stack
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#29231F]/65">
              Click any technology to open its official documentation and learning guide.
            </p>
          </div>

          {/* Right Categorized Rows */}
          <div className="divide-y divide-[#B99A68]/25 lg:col-span-8">
            {STACK_CATEGORIES.map((category, idx) => (
              <div
                key={category.label}
                className={`grid gap-4 sm:grid-cols-12 ${
                  idx === 0 ? "pb-7" : "py-7"
                }`}
              >
                <div className="sm:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#29231F]/60">
                    {category.label}
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-3 sm:col-span-8">
                  {category.items.map((skill) => (
                    <a
                      key={skill.name}
                      href={skill.url}
                      target="_blank"
                      rel="noreferrer"
                      title={`Open ${skill.name} official docs`}
                      className="group inline-flex items-center gap-1.5 font-mono text-sm text-[#29231F]/85 transition hover:text-[#29231F]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B99A68]/70 transition group-hover:scale-125 group-hover:bg-[#29231F]" />
                      <span className="border-b border-transparent pb-0.5 group-hover:border-[#B99A68]">
                        {skill.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[11px] text-[#B99A68] opacity-0 transition group-hover:opacity-100"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}