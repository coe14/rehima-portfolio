import { motion } from 'framer-motion';
import { Code2, Database, Users } from 'lucide-react';

const PILLARS = [
  {
    icon: Code2,
    title: 'Incremental Engineering',
    description:
      'I build full-stack features step by step—focusing on clean TypeScript interfaces, modular components, and tracing errors to their root cause.',
  },
  {
    icon: Database,
    title: 'Structured Data & APIs',
    description:
      'From MongoDB schemas to RESTful Express endpoints, I design backends that keep business workflows reliable and easy to maintain.',
  },
  {
    icon: Users,
    title: 'Community & Leadership',
    description:
      'As an executive leader in the female students’ forum at Wollo University, I advocate for peer collaboration and women building in tech.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[#D9C8B0] bg-[#F6F0E6] px-6 py-20 text-[#29231F]"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#B99A68]">
            01 · About Me
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#29231F] sm:text-4xl">
            Driven by clarity, systems thinking, and purposeful software.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#684B3A]">
            I am a fourth-year Software Engineering student at Wollo University focused on
            full-stack MERN development. Whether designing a healthcare coordination platform,
            a restaurant ordering system, or a merchant operations dashboard, I prioritize
            maintainable architecture and calm, intuitive interfaces.
          </p>
        </motion.div>

        {/* Three Editorial Pillar Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-2xl border border-[#D9C8B0] bg-[#D9C8B0]/30 p-6 transition hover:border-[#B99A68]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B99A68]/70 bg-[#F6F0E6] text-[#684B3A]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#29231F]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#684B3A]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}