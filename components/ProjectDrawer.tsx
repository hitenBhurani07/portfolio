"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, GitBranch, CheckCircle2 } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Animated slide-over architecture drawer with ESC handling and body scroll lock.
 */
export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-[#08080C] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div>
                <span className="inline-block rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-[#F59E0B]">
                  {project.badge}
                </span>
                <h2
                  id="drawer-project-title"
                  className="mt-3 font-syne text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project drawer"
                className="shrink-0 rounded-full border border-white/10 bg-white/5 p-2 text-muted transition-colors hover:border-[#F59E0B]/50 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 space-y-8">
              {/* Interactive System Architecture Flow */}
              <section>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>System Architecture Flow</span>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D12] p-5">
                  <div className="flex flex-col">
                    {project.architectureNodes.map((node, index) => {
                      const isLast =
                        index === project.architectureNodes.length - 1;
                      return (
                        <motion.div
                          key={node}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.1 + index * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex flex-col"
                        >
                          <div className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#050507] px-4 py-3 transition-colors hover:border-[#F59E0B]/40">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#F59E0B]/30 bg-[#F59E0B]/10 font-mono text-[11px] font-medium text-[#F59E0B]">
                              0{index + 1}
                            </span>
                            <span className="font-mono text-xs sm:text-sm text-foreground">
                              {node}
                            </span>
                          </div>

                          {!isLast && (
                            <div className="ml-7 flex h-6 items-center">
                              <div className="relative h-full w-px bg-gradient-to-b from-[#F59E0B]/70 via-[#F59E0B]/30 to-[#F59E0B]/70">
                                <span className="absolute -bottom-1 -left-[3px] h-1.5 w-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]" />
                              </div>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Problem & Engineering Approach */}
              <section>
                <h3 className="mb-2.5 font-mono text-xs uppercase tracking-widest text-muted">
                  Problem &amp; Engineering Approach
                </h3>
                <p className="text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                  {project.problemApproach}
                </p>
              </section>

              {/* Key Technical Decisions */}
              <section>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
                  Key Technical Decisions
                </h3>
                <ul className="space-y-3">
                  {project.keyDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0D0D12]/70 p-3.5 text-sm leading-relaxed text-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Tech Stack */}
              <section>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#050507]/80 px-6 py-4 sm:px-8">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-[#fbbf24]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>View on GitHub</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
