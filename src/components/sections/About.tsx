import { motion } from "framer-motion";
import { Globe, Mail, MapPin } from "lucide-react";

const HIGHLIGHTS = [
  "Built and deployed full-stack web platforms including AfyaHomeCare, HUDHUD Restaurant, RIM Car Rental, and Merchant Pulse.",
  "Deeply skilled in the MERN stack (MongoDB, Express, React, Node.js), TypeScript, Tailwind CSS, Python, and Java.",
  "Leveraging AI-assisted engineering workflows to accelerate architecture, clean code delivery, debugging, and rapid prototyping.",
  "Leading community initiatives through the Women Students' Forum while focusing on remote-ready digital systems and user-centered interfaces.",
];

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[#B99A68]/30 bg-[#F6F0E6] py-24 md:py-28"
    >
      {/* Top subtle divider ornament */}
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
          {/* Left Editorial Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.2em] text-[#B99A68]">
              02
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#29231F] sm:text-5xl">
              About
            </h2>
            <p
              dir="rtl"
              className="mt-4 pr-6 text-right font-serif text-lg text-[#29231F]/65 lg:pr-10"
            >
              نبذة
            </p>
          </div>

          {/* Right Content Column */}
          <div className="space-y-8 lg:col-span-8">
            <p className="font-serif text-2xl italic leading-relaxed text-[#29231F] sm:text-[28px] sm:leading-[1.45]">
              Full-stack software engineer designing practical, responsive web
              applications and end-to-end digital platforms across modern
              JavaScript, TypeScript, and AI-assisted workflows.
            </p>

            {/* Concise Dash Bullet List */}
            <ul className="space-y-3.5 text-sm leading-relaxed text-[#29231F]/80 sm:text-base">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="mt-2.5 h-[1.5px] w-3 shrink-0 bg-[#B99A68]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Bottom Metadata Grid */}
            <div className="grid gap-6 border-t border-[#B99A68]/35 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#29231F]/55">
                  Location
                </p>
                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#29231F]">
                  <MapPin className="h-4 w-4 text-[#B99A68]" />
                  <span>Ethiopia (Remote Worldwide)</span>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#29231F]/55">
                  Time Zone
                </p>
                <p className="mt-2 font-mono text-sm text-[#29231F]">
                  Africa/Addis_Ababa (UTC+3)
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#29231F]/55">
                  Email
                </p>
                <a
                  href="mailto:rehimayesuf49@gmail.com"
                  className="mt-2 inline-flex items-center gap-2.5 font-mono text-sm text-[#29231F] transition hover:text-[#B99A68]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#B99A68]/50 bg-[#EFE8DC]">
                    <Mail className="h-3.5 w-3.5 text-[#29231F]/80" />
                  </span>
                  <span>rehimayesuf49@gmail.com</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#29231F]/55">
                  GitHub &amp; Availability
                </p>
                <a
                  href="https://github.com/coe14"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-2.5 font-mono text-sm text-[#29231F] transition hover:text-[#B99A68]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#B99A68]/50 bg-[#EFE8DC]">
                    <Globe className="h-3.5 w-3.5 text-[#29231F]/80" />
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