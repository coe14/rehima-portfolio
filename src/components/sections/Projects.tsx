import { useState } from "react";
import { motion } from "framer-motion";

type FilterCategory = "ALL" | "FULL_STACK" | "SYSTEMS_UI";

interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  meta: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  category: Exclude<FilterCategory, "ALL">;
  repoUrl: string;
  liveUrl?: string;
}

interface CatalogProject {
  id: string;
  number: string;
  title: string;
  domain: string;
  year: string;
  url: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "afyahomecare",
    number: "01",
    title: "AfyaHomeCare",
    meta: "FULL-STACK · 2026 · HOME HEALTHCARE PLATFORM",
    summary:
      "Full-stack web platform connecting patients with licensed doctors and nurses for in-home medical care",
    description:
      "Built with a client frontend and Express backend to coordinate home healthcare requests, provider availability, and patient care workflows.",
    highlights: [
      "Structured full-stack architecture with React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB.",
      "Designed patient-to-clinician care booking flows with clear status tracking and responsive interfaces.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    category: "FULL_STACK",
    repoUrl: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "hudhud-restaurant",
    number: "02",
    title: "HUDHUD Restaurant",
    meta: "FULL-STACK · 2026 · ONLINE ORDERING WEB APP",
    summary:
      "Full-stack restaurant ordering application with cart management, item mapping, and MongoDB Atlas persistence",
    description:
      "Developed and deployed a complete restaurant ordering experience featuring menu item mapping, live cart state, and backend API persistence.",
    highlights: [
      "Engineered dynamic menu browsing and cart state management using React, TypeScript, and Tailwind CSS.",
      "Connected Express APIs to MongoDB Atlas and deployed the application on Vercel.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Vercel",
    ],
    category: "FULL_STACK",
    repoUrl: "https://github.com/coe14/hudhud-restaurant",
  },
  {
    id: "rim-car-rental",
    number: "03",
    title: "RIM Car Rental",
    meta: "FULL-STACK · 2026 · VEHICLE RENTAL SYSTEM",
    summary:
      "Full-stack car rental platform backed by Express, Mongoose, and a seeded 20-vehicle inventory database",
    description:
      "Collaborated on building a vehicle rental web application supporting fleet browsing, rental requests, and structured database records.",
    highlights: [
      "Built RESTful endpoints and Mongoose schemas paired with a seeded 20-vehicle database.",
      "Created a clean React interface for inspecting vehicles and managing rental bookings.",
    ],
    stack: ["React", "Express", "Mongoose", "MongoDB", "Node.js"],
    category: "FULL_STACK",
    repoUrl: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "merchant-pulse",
    number: "04",
    title: "Merchant Pulse",
    meta: "SYSTEMS & UI · 2026 · OPERATIONS DASHBOARD",
    summary:
      "React and TypeScript merchant dashboard for tracking orders, products, and customer activity",
    description:
      "Designed and deployed a responsive merchant operations interface focused on fast order visibility, product tracking, and clear data hierarchy.",
    highlights: [
      "Built modular dashboard views in React and TypeScript for monitoring orders, products, and customers.",
      "Deployed on Vercel with attention to clean typography, spacing, and mobile/desktop responsiveness.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    category: "SYSTEMS_UI",
    repoUrl: "https://github.com/coe14/merchant-plus",
  },
];

const CATALOG_INDEX: CatalogProject[] = [
  {
    id: "ml-clustering",
    number: "05",
    title: "ML Clustering Comparison Suite",
    domain: "PYTHON ML",
    year: "2026",
    url: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "noor-clock",
    number: "06",
    title: "Noor — Digital Clock & Reminders",
    domain: "REACT UI",
    year: "2026",
    url: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "hotel-booking",
    number: "07",
    title: "Hotel Booking Interface",
    domain: "TAILWIND UI",
    year: "2026",
    url: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "java-auth-uml",
    number: "08",
    title: "Java Auth System (Factory, State, Singleton)",
    domain: "JAVA & UML",
    year: "2026",
    url: "https://github.com/coe14?tab=repositories",
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("ALL");

  const visibleFeatured =
    activeFilter === "ALL"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeFilter);

  const filterButtons: { key: FilterCategory; label: string; count: number }[] = [
    { key: "ALL", label: "All Works", count: FEATURED_PROJECTS.length },
    {
      key: "FULL_STACK",
      label: "Full-Stack MERN",
      count: FEATURED_PROJECTS.filter((p) => p.category === "FULL_STACK").length,
    },
    {
      key: "SYSTEMS_UI",
      label: "Dashboards & UI",
      count: FEATURED_PROJECTS.filter((p) => p.category === "SYSTEMS_UI").length,
    },
  ];

  return (
    <section
      id="projects"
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
          {/* Left Sticky Editorial Sidebar */}
          <div className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#B99A68]">
                  04
                </p>
                <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#29231F] sm:text-5xl">
                  Projects
                </h2>
              </div>

              <div className="flex flex-col items-start space-y-2.5 border-l border-[#B99A68]/35 pl-4 text-sm">
                {filterButtons.map((btn) => {
                  const isActive = activeFilter === btn.key;
                  return (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => setActiveFilter(btn.key)}
                      className={`text-left transition ${
                        isActive
                          ? "font-semibold text-[#29231F]"
                          : "text-[#29231F]/60 hover:text-[#29231F]"
                      }`}
                    >
                      <span>{btn.label}</span>
                      <span className="ml-1.5 font-mono text-xs text-[#29231F]/55">
                        ({btn.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Detailed Project Cards + Catalog Index */}
          <div className="space-y-14 lg:col-span-8">
            <div className="divide-y divide-[#B99A68]/30">
              {visibleFeatured.map((project, index) => (
                <article
                  key={project.id}
                  className={`space-y-4 ${
                    index === 0 ? "pb-12" : "py-12"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#B99A68]">
                        {project.number}
                      </span>
                      <h3 className="font-serif text-2xl font-normal text-[#29231F] sm:text-3xl">
                        {project.title}
                      </h3>
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#29231F]/60">
                      {project.meta}
                    </span>
                  </div>

                  {/* Left-bordered summary callout */}
                  <blockquote className="border-l-2 border-[#B99A68] pl-4 text-sm leading-relaxed text-[#29231F]/90 sm:text-base">
                    {project.summary}
                  </blockquote>

                  <p className="text-sm leading-relaxed text-[#29231F]/80">
                    {project.description}
                  </p>

                  <ul className="space-y-2 text-sm leading-relaxed text-[#29231F]/80">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]/75" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-1 font-mono text-xs text-[#29231F]/60">
                    {project.stack.join(" · ")}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-xs text-[#29231F]">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#29231F]/40 pb-0.5 transition hover:border-[#29231F]"
                      >
                        <span>Launch Project</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#29231F]/80 transition hover:text-[#29231F]"
                    >
                      <span>Source Code</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Catalog Index Table */}
            <div className="border-t border-[#B99A68]/35 pt-10">
              <div className="mb-5 flex items-baseline justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#29231F]/60">
                  CATALOG INDEX
                </p>
                <p className="font-mono text-xs text-[#29231F]/55">
                  {CATALOG_INDEX.length} additional builds
                </p>
              </div>

              <div className="divide-y divide-[#B99A68]/20 border-t border-b border-[#B99A68]/20">
                {CATALOG_INDEX.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 transition hover:bg-[#EFE8DC]/60"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#29231F]/45">
                        {item.number}
                      </span>
                      <span className="font-serif text-lg text-[#29231F] group-hover:underline">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-5 font-mono text-xs text-[#29231F]/65">
                      <span className="hidden uppercase tracking-[0.14em] sm:inline">
                        {item.domain}
                      </span>
                      <span>{item.year}</span>
                      <span
                        aria-hidden="true"
                        className="text-[#29231F] transition group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}