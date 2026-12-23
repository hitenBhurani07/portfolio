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
      className="relative z-10 mx-auto w-full max-w-[1360px] scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
          01 // SELECTED SYSTEMS
        </p>
        <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Flagship Architecture<span className="text-[#F59E0B]">.</span>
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
                onClick={() => setSelectedProject(project)}
                onHoverChange={(hovered) =>
                  setHoveredId(hovered ? project.id : null)
                }
                className="flex flex-col"
              >
                {/* Upper Visual Stage */}
                <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.06] bg-[#07070A]">
                  {/* Subtle radial glow behind widget */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.12),transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Watermarked index */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-4 select-none font-syne text-6xl font-extrabold leading-none text-white/[0.04]"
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
                    <span className="inline-block rounded-full border border-[#F59E0B]/25 bg-[#F59E0B]/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F59E0B]">
                      {project.badge}
                    </span>

                    <h3 className="mt-4 font-syne text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Dual Actions: Inspect Architecture + Direct GitHub Repo */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors group-hover:text-[#F59E0B]">
                        <span>Inspect Architecture</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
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
        className="group mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D0D12]/80 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:border-[#F59E0B]/40 hover:bg-[#0D0D12] sm:flex-row sm:items-center sm:px-8 sm:py-7"
      >
        <div>
          <p className="font-syne text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-white sm:text-2xl">
            And Many More<span className="text-[#F59E0B]">...</span>
          </p>
          <p className="mt-1 font-mono text-xs text-muted sm:text-sm">
            Explore more repositories, AI experiments, Web3 contracts &amp;
            hackathon builds.
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-4 py-2 font-mono text-xs font-medium text-[#F59E0B] transition-colors group-hover:bg-[#F59E0B] group-hover:text-[#050507]">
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
