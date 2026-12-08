import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';

export function Skills() {
  return (
    <section
      id="skills"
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
            03 · Technical Stack
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#29231F] sm:text-4xl">
            Tools and technologies across the stack.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#684B3A]">
            From typed React interfaces to RESTful Express APIs, relational and document
            databases, and mobile development.
          </p>
        </motion.div>

        {/* Skill Category Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-[#D9C8B0] bg-[#D9C8B0]/30 p-7 transition hover:border-[#B99A68]"
            >
              <div className="flex items-center gap-3 border-b border-[#684B3A]/15 pb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B99A68]/70 bg-[#F6F0E6] text-[#684B3A]">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold text-[#29231F]">
                  {category.title}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#D9C8B0] bg-[#F6F0E6] px-3.5 py-1.5 text-xs font-medium text-[#29231F] transition hover:border-[#684B3A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}