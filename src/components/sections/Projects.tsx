import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '../../data/projects';

const CATEGORIES = ['All', 'Full-Stack MERN', 'Frontend & Dashboard'] as const;

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="border-b border-[#D9C8B0] bg-[#F6F0E6] px-6 py-20 text-[#29231F]"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header & Filter Buttons */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#B99A68]">
              02 · Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#29231F] sm:text-4xl">
              Full-stack systems built for real workflows.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider transition ${
                    isActive
                      ? 'bg-[#29231F] text-[#F6F0E6]'
                      : 'border border-[#D9C8B0] bg-[#D9C8B0]/35 text-[#684B3A] hover:border-[#B99A68] hover:text-[#29231F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="flex flex-col justify-between rounded-2xl border border-[#D9C8B0] bg-[#D9C8B0]/30 p-7 transition hover:border-[#B99A68]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-[#B99A68]/70 bg-[#F6F0E6] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#684B3A]">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#684B3A] transition hover:text-[#29231F]"
                    >
                      <Github className="h-4 w-4" />
                      <span>Code</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#29231F] transition hover:text-[#684B3A]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A68]" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-semibold text-[#29231F]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#B99A68]">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#684B3A]">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <ul className="mt-5 space-y-2 border-t border-[#684B3A]/15 pt-4">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#684B3A]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B99A68]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="mt-6 flex flex-wrap gap-2 pt-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#D9C8B0] bg-[#F6F0E6] px-2.5 py-1 text-[11px] font-medium text-[#29231F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}