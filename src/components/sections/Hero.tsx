import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[#D9C8B0] bg-[#F6F0E6] px-6 py-20 text-[#29231F] sm:py-28"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-12">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="md:col-span-7"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#B99A68] bg-[#D9C8B0]/45 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#684B3A]">
            Software Engineering · Full-Stack MERN
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#29231F] sm:text-5xl">
            Building structured, human-centered web systems with clarity.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#684B3A] sm:text-lg">
            I&apos;m <span className="font-semibold text-[#29231F]">Rehima Yesuf</span>, a
            fourth-year Software Engineering student at Wollo University crafting full-stack
            React, TypeScript, and Node.js applications for real-world operations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#29231F] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#F6F0E6] transition hover:bg-[#684B3A]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 text-[#B99A68]" />
            </a>

            <a
              href="https://github.com/coe14"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#684B3A]/40 bg-[#D9C8B0]/40 px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#29231F] transition hover:border-[#29231F] hover:bg-[#D9C8B0]"
            >
              <Github className="h-4 w-4 text-[#684B3A]" />
              <span>GitHub</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium uppercase tracking-widest text-[#684B3A] transition hover:text-[#29231F]"
            >
              <Mail className="h-4 w-4 text-[#B99A68]" />
              <span>Contact</span>
            </a>
          </div>
        </motion.div>

        {/* Right Editorial Monogram & Focus Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-5"
        >
          <div className="rounded-2xl border border-[#B99A68]/70 bg-[#D9C8B0]/45 p-7 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#684B3A]/20 pb-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B99A68] bg-[#F6F0E6] text-lg font-bold tracking-widest text-[#29231F]">
                RY
              </div>
              <span className="rounded-full border border-[#684B3A]/30 bg-[#F6F0E6] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#684B3A]">
                Open to Internships
              </span>
            </div>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#684B3A]">Primary Stack</dt>
                <dd className="font-medium text-[#29231F]">React · TypeScript · Node</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#684B3A]">Databases</dt>
                <dd className="font-medium text-[#29231F]">MongoDB · PostgreSQL</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#684B3A]">Focus</dt>
                <dd className="font-medium text-[#29231F]">Clean Architecture &amp; UI</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#684B3A]">Location</dt>
                <dd className="font-medium text-[#29231F]">Ethiopia · Remote Ready</dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}