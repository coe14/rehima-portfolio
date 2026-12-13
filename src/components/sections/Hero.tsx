import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:pb-28 md:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-7"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#29231F]/70">
            Rehima Yesuf · Full-Stack MERN Developer
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#29231F] sm:text-5xl">
            Full-Stack MERN Developer building practical web applications.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#29231F]/80 sm:text-lg">
            Fourth-year Software Engineering student at Wollo University crafting
            responsive React, TypeScript, and Node.js systems with AI-assisted
            workflows.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#29231F] px-6 py-3 text-sm font-medium text-[#F6F0E6] transition hover:bg-[#29231F]/90"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="/Rehima_Yesuf_CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#B99A68] bg-[#F6F0E6] px-6 py-3 text-sm font-medium text-[#29231F] transition hover:bg-[#B99A68]/15"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="flex items-center gap-5 pt-2 text-sm text-[#29231F]/80">
            <a
              href="https://github.com/coe14"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#29231F]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/rehima-yesuf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#29231F]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V9.67H5.79V17.34H8.34ZM7.06 8.62C7.95 8.62 8.51 8.03 8.51 7.29C8.49 6.53 7.95 5.96 7.08 5.96C6.21 5.96 5.64 6.53 5.64 7.29C5.64 8.03 6.2 8.62 7.05 8.62H7.06ZM18.21 17.34V12.99C18.21 10.66 16.96 9.57 15.3 9.57C13.95 9.57 13.34 10.31 13 10.83V9.67H10.45C10.48 10.22 10.45 17.34 10.45 17.34H13V13.06C13 12.83 13.02 12.6 13.09 12.44C13.27 11.99 13.69 11.52 14.39 11.52C15.31 11.52 15.66 12.22 15.66 13.25V17.34H18.21Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border border-[#B99A68]/60 bg-[#EFE8DC] p-8 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#B99A68]/40 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B99A68] bg-[#B99A68]/20 text-sm font-bold tracking-wider text-[#29231F]">
                RY
              </div>
              <span className="rounded-full border border-[#B99A68]/60 bg-[#F6F0E6] px-3 py-1 text-xs font-medium text-[#29231F]/80">
                Open to Internships
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#29231F]/60">
                  Core Stack
                </p>
                <p className="mt-1 text-sm font-semibold text-[#29231F]">
                  MongoDB · Express · React · Node.js · TypeScript
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#29231F]/60">
                  Education
                </p>
                <p className="mt-1 text-sm font-semibold text-[#29231F]">
                  BSc in Software Engineering (4th Year), Wollo University
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#29231F]/60">
                  Workflow
                </p>
                <p className="mt-1 text-sm font-semibold text-[#29231F]">
                  AI-Assisted Full-Stack Architecture &amp; Clean UI
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}