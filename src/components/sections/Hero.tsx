import { motion } from "framer-motion";
import { ArrowUpRight, Download, Linkedin } from "lucide-react";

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
              <Linkedin className="h-4 w-4" />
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
          <div className="overflow-hidden rounded-3xl border border-[#B99A68]/60 bg-[#EFE8DC] p-4 shadow-sm">
            <img
              src="/src/assets/hero.png"
              alt="Stylized illustration representing Rehima Yesuf"
              className="h-80 w-full rounded-2xl object-cover sm:h-96"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}