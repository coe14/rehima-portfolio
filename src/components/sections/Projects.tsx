import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, X } from "lucide-react";

type ProjectFilter = "ALL" | "MERN" | "DASHBOARDS";

interface FeaturedProject {
  id: string;
  num: string;
  title: string;
  repoName: string;
  category: Exclude<ProjectFilter, "ALL">;
  meta: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  demoUrl: string;
  demoLabel: string;
}

interface CatalogProject {
  id: string;
  num: string;
  title: string;
  repoName: string;
  tag: string;
  year: string;
  repoUrl: string;
  demoUrl: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "afyahomecare",
    num: "01",
    title: "AfyaHomeCare",
    repoName: "coe14/afya-home-care",
    category: "MERN",
    meta: "FULL-STACK · 2026 · HOME HEALTHCARE PLATFORM",
    tagline:
      "Full-stack web platform connecting patients with licensed doctors and nurses for in-home medical care",
    summary:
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
    repoUrl: "https://github.com/coe14?tab=repositories",
    demoUrl: "https://github.com/coe14?tab=repositories",
    demoLabel: "Project Demo",
  },
  {
    id: "hudhud-restaurant",
    num: "02",
    title: "HUDHUD Restaurant",
    repoName: "coe14/hudhud-restaurant",
    category: "MERN",
    meta: "FULL-STACK · 2026 · ONLINE ORDERING WEB APP",
    tagline:
      "Full-stack restaurant ordering application with cart management, item mapping, and MongoDB Atlas persistence",
    summary:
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
    repoUrl: "https://github.com/coe14/hudhud-restaurant",
    demoUrl: "https://github.com/coe14/hudhud-restaurant#readme",
    demoLabel: "Live Demo",
  },
  {
    id: "rim-car-rental",
    num: "03",
    title: "RIM Car Rental",
    repoName: "coe14/car-rental-app",
    category: "MERN",
    meta: "FULL-STACK · 2026 · VEHICLE RENTAL SYSTEM",
    tagline:
      "Full-stack car rental platform backed by Express, Mongoose, and a seeded 20-vehicle inventory database",
    summary:
      "Collaborated on building a vehicle rental web application supporting fleet browsing, rental requests, and structured database records.",
    highlights: [
      "Built RESTful endpoints and Mongoose schemas paired with a seeded 20-vehicle database.",
      "Created a clean React interface for inspecting vehicles and managing rental bookings.",
    ],
    stack: ["React", "Express", "Mongoose", "MongoDB", "Node.js"],
    repoUrl: "https://github.com/coe14?tab=repositories",
    demoUrl: "https://github.com/coe14?tab=repositories",
    demoLabel: "Project Demo",
  },
  {
    id: "merchant-pulse",
    num: "04",
    title: "Merchant Pulse",
    repoName: "coe14/merchant-plus",
    category: "DASHBOARDS",
    meta: "SYSTEMS & UI · 2026 · OPERATIONS DASHBOARD",
    tagline:
      "React and TypeScript merchant dashboard for tracking orders, products, and customer activity",
    summary:
      "Designed and deployed a responsive merchant operations interface focused on fast order visibility, product tracking, and clear data hierarchy.",
    highlights: [
      "Built modular dashboard views in React and TypeScript for monitoring orders, products, and customers.",
      "Deployed on Vercel with attention to clean typography, spacing, and mobile/desktop responsiveness.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    repoUrl: "https://github.com/coe14/merchant-plus",
    demoUrl: "https://github.com/coe14/merchant-plus#readme",
    demoLabel: "Live Demo",
  },
];

const CATALOG_PROJECTS: CatalogProject[] = [
  {
    id: "ml-clustering",
    num: "05",
    title: "ML Clustering Comparison Suite",
    repoName: "VDpt/MLAlgorithms",
    tag: "PYTHON ML",
    year: "2026",
    repoUrl: "https://github.com/VDpt/MLAlgorithms",
    demoUrl: "https://github.com/VDpt/MLAlgorithms",
  },
  {
    id: "noor-reminders",
    num: "06",
    title: "Noor — Digital Clock & Reminders",
    repoName: "coe14/noor-reminders",
    tag: "REACT UI",
    year: "2026",
    repoUrl: "https://github.com/coe14?tab=repositories",
    demoUrl: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "hotel-booking-ui",
    num: "07",
    title: "Hotel Booking Interface",
    repoName: "coe14/hotel-booking-ui",
    tag: "TAILWIND UI",
    year: "2026",
    repoUrl: "https://github.com/coe14?tab=repositories",
    demoUrl: "https://github.com/coe14?tab=repositories",
  },
  {
    id: "java-auth-system",
    num: "08",
    title: "Java Auth System (Factory, State, Singleton)",
    repoName: "coe14/java-auth-system",
    tag: "JAVA & UML",
    year: "2026",
    repoUrl: "https://github.com/coe14?tab=repositories",
    demoUrl: "https://github.com/coe14?tab=repositories",
  },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("ALL");
  const [previewProject, setPreviewProject] = useState<FeaturedProject | null>(
    null
  );

  const visibleProjects = useMemo(() => {
    if (filter === "ALL") return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const counts = useMemo(
    () => ({
      ALL: FEATURED_PROJECTS.length,
      MERN: FEATURED_PROJECTS.filter((p) => p.category === "MERN").length,
      DASHBOARDS: FEATURED_PROJECTS.filter((p) => p.category === "DASHBOARDS")
        .length,
    }),
    []
  );

  return (
    <section
      id="projects"
      className="relative border-t border-[#B99A68]/30 bg-[#F6F0E6] py-24 md:py-28"
    >
      {/* Top subtle divider ornament */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-[#F6F0E6] px-3">
        <span className="block h-2.5 w-2.5 rotate-45 border border-[#B99A68]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Header & Filter Controls */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs tracking-[0.2em] text-[#B99A68]">
                04
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#29231F] sm:text-5xl">
                Projects
              </h2>

              <div className="mt-6 flex flex-col items-start gap-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setFilter("ALL")}
                  className={`cursor-pointer border-l-2 py-1 pl-3 text-left transition ${
                    filter === "ALL"
                      ? "border-[#29231F] font-semibold text-[#29231F]"
                      : "border-transparent text-[#29231F]/65 hover:text-[#29231F]"
                  }`}
                >
                  All Works ({counts.ALL})
                </button>

                <button
                  type="button"
                  onClick={() => setFilter("MERN")}
                  className={`cursor-pointer border-l-2 py-1 pl-3 text-left transition ${
                    filter === "MERN"
                      ? "border-[#29231F] font-semibold text-[#29231F]"
                      : "border-transparent text-[#29231F]/65 hover:text-[#29231F]"
                  }`}
                >
                  Full-Stack MERN ({counts.MERN})
                </button>

                <button
                  type="button"
                  onClick={() => setFilter("DASHBOARDS")}
                  className={`cursor-pointer border-l-2 py-1 pl-3 text-left transition ${
                    filter === "DASHBOARDS"
                      ? "border-[#29231F] font-semibold text-[#29231F]"
                      : "border-transparent text-[#29231F]/65 hover:text-[#29231F]"
                  }`}
                >
                  Dashboards &amp; UI ({counts.DASHBOARDS})
                </button>
              </div>
            </div>
          </div>

          {/* Right Featured Projects List */}
          <div className="space-y-12 lg:col-span-8">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-4 border-b border-[#B99A68]/30 pb-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#B99A68]">
                      {project.num}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-[#29231F] sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#29231F]/60">
                    {project.meta}
                  </span>
                </div>

                <p className="font-mono text-xs text-[#2D6A4F]">
                  Repo: {project.repoName}
                </p>

                <p className="border-l-2 border-[#B99A68] pl-4 font-serif text-lg leading-snug text-[#29231F]">
                  {project.tagline}
                </p>

                <p className="text-sm leading-relaxed text-[#29231F]/80">
                  {project.summary}
                </p>

                <ul className="space-y-1.5 text-sm text-[#29231F]/85">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A68]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-mono text-xs text-[#29231F]/70">
                  {project.stack.map((tech, tIdx) => (
                    <span key={tech}>
                      {tech}
                      {tIdx < project.stack.length - 1 && (
                        <span className="ml-3 text-[#B99A68]">·</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Action Links: Repository & Demo */}
                <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#29231F]/30 bg-[#EFE8DC] px-4 py-2 text-[#29231F] transition hover:border-[#29231F] hover:bg-[#29231F] hover:text-[#F6F0E6]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>Repository ↗</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B99A68] bg-[#29231F] px-4 py-2 text-[#F6F0E6] transition hover:border-[#2D6A4F] hover:bg-[#2D6A4F]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{project.demoLabel}</span>
                  </button>
                </div>
              </motion.article>
            ))}

            {/* Catalog Index with Repository & Demo Links */}
            <div className="pt-4">
              <div className="flex items-center justify-between border-b border-[#B99A68]/30 pb-3 font-mono text-xs text-[#29231F]/65">
                <span className="uppercase tracking-[0.2em]">
                  CATALOG INDEX
                </span>
                <span>{CATALOG_PROJECTS.length} additional builds</span>
              </div>

              <ul className="divide-y divide-[#B99A68]/25">
                {CATALOG_PROJECTS.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col justify-between gap-3 py-4 transition hover:bg-[#EFE8DC]/50 sm:flex-row sm:items-center sm:px-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#B99A68]">
                          {item.num}
                        </span>
                        <span className="font-serif text-lg text-[#29231F]">
                          {item.title}
                        </span>
                      </div>
                      <p className="pl-7 font-mono text-[11px] text-[#29231F]/60">
                        {item.repoName}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#29231F]/70">
                      <span>{item.tag}</span>
                      <span>{item.year}</span>
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-[#B99A68] underline-offset-4 transition hover:text-[#29231F]"
                      >
                        Repo ↗
                      </a>
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-[#2D6A4F] underline-offset-4 transition hover:text-[#2D6A4F]"
                      >
                        Demo ↗
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Demo Overview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewProject.title} Demo Overview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29231F]/60 p-4 backdrop-blur-2xs"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#B99A68] bg-[#F6F0E6] p-6 text-[#29231F] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#B99A68]/30 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B99A68]">
                  {previewProject.num} · {previewProject.demoLabel}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#29231F]">
                  {previewProject.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[#2D6A4F]">
                  {previewProject.repoName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close demo preview"
                className="cursor-pointer rounded-lg border border-[#B99A68]/40 p-1.5 text-[#29231F]/75 transition hover:bg-[#EFE8DC] hover:text-[#29231F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <p className="font-serif text-base leading-relaxed text-[#29231F]">
                {previewProject.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[#29231F]/80">
                {previewProject.summary}
              </p>

              <div className="rounded-xl border border-[#B99A68]/30 bg-[#EFE8DC] p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D6A4F]">
                  KEY WORKFLOW HIGHLIGHTS
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#29231F]/85 sm:text-sm">
                  {previewProject.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 font-mono text-xs">
                <a
                  href={previewProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#29231F]/35 bg-[#EFE8DC] px-4 py-2 text-[#29231F] transition hover:border-[#29231F]"
                >
                  <span>Open Repository ↗</span>
                </a>
                <a
                  href={previewProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#29231F] px-4 py-2 text-[#F6F0E6] transition hover:bg-[#2D6A4F]"
                >
                  <span>Launch Preview ↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}