"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PROJECTS, type Project } from "@/data/projects";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { ProjectVisual } from "@/components/ProjectVisuals";

/**
 * Flagship Work section with 3D-tilting visual showcase cards,
 * live coded UI widgets, slide-over architecture drawers, and GitHub banner.
 */
export function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="relative z-10 mx-auto w-full max-w-[1360px] scroll-mt-24 px-4 py-16 sm:px-10 sm:py-24 lg:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          01 // SELECTED SYSTEMS
        </p>
        <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Flagship Architecture<span className="text-accent">.</span>
        </h2>
      </motion.div>

      {/* 3-Column Visual Showcase Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {FLAGSHIP_PROJECTS.map((project, index) => {
          const indexLabel = `0${index + 1}`;
          const isHovered = hoveredId === project.id;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <SpotlightCard
                dataCursor="INSPECT"
                onClick={() => setSelectedProject(project)}
                onHoverChange={(hovered) =>
                  setHoveredId(hovered ? project.id : null)
                }
                className="flex flex-col"
              >
                {/* Upper Visual Stage */}
                <div className="relative h-60 w-full overflow-hidden border-b border-border bg-surface-elevated pt-10">
                  {/* Subtle radial glow behind widget */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Big Syne watermarked index sitting cleanly above the widget */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 right-4 z-0 select-none font-syne text-5xl font-extrabold leading-none tracking-tighter text-foreground/[0.14] transition-colors duration-300 group-hover:text-accent/35"
                  >
                    {indexLabel}
                  </span>

                  {/* Live Animated UI Widget */}
                  <div className="relative z-10 h-full w-full">
                    <ProjectVisual
                      projectId={project.id}
                      isHovered={isHovered}
                    />
                  </div>
                </div>

                {/* Lower Content Stage */}
                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div>
                    <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                      {project.badge}
                    </span>

                    <h3 className="mt-4 font-syne text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Dual Actions: Inspect Architecture + Direct GitHub Repo */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors group-hover:text-accent">
                        <span>Inspect Architecture</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Full-Width "And Many More..." Interactive GitHub Banner */}
      <motion.a
        href="https://github.com/hitenBhurani07"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="group mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/60 sm:flex-row sm:items-center sm:px-8 sm:py-7"
      >
        <div>
          <p className="font-syne text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            And Many More<span className="text-accent">...</span>
          </p>
          <p className="mt-1 font-mono text-xs text-muted sm:text-sm">
            Explore more repositories, AI experiments, Web3 contracts &amp;
            hackathon builds.
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-4 py-2 font-mono text-xs font-medium text-accent transition-colors group-hover:bg-accent group-hover:text-accent-contrast">
          <span>github.com/hitenBhurani07</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </motion.a>

      {/* Slide-over Architecture Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
