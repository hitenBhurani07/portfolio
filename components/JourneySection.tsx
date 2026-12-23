"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowDownRight, Terminal } from "lucide-react";

interface Milestone {
  period: string;
  title: string;
  description: string;
}

const MILESTONES: Milestone[] = [
  {
    period: "2026 — PRESENT",
    title: "Final-Year B.E. & Production Systems — VESIT Mumbai",
    description:
      "Maintaining 8.37 CGPA (9.2 Sem-6 SGPA, zero backlogs). Built Document Risk Intelligence Platform, FemCare (solo offline-first Android), Invictus Hackathon Finalist, and Nomura Hackathon Round 2.",
  },
  {
    period: "2023 — 2025",
    title: "B.E. Computer Engineering Foundation — VESIT Mumbai",
    description:
      "Built core CS fundamentals in Java, DSA, SQL, and OOPs before scaling into full-stack MERN, Next.js, and backend architectures.",
  },
  {
    period: "2021 — 2023",
    title: "Class 12 (Science) — SMT. CHM College, Ulhasnagar",
    description:
      "Completed HSC Science and cleared MHT-CET to pursue Computer Engineering.",
  },
  {
    period: "2021",
    title: "Class 10 (SSC)",
    description:
      "Secured 82.00% and built my early foundation in mathematics and logical problem-solving.",
  },
];

const TERMINAL_ROWS = [
  {
    key: "INSTITUTION:",
    value: "VESIT, University of Mumbai (Class of 2027)",
  },
  {
    key: "ACADEMICS:",
    value: "8.37 CGPA • 9.2 Sem-6 SGPA",
  },
  {
    key: "FOCUS:",
    value: "Full-Stack Engineering • Backend Systems • Applied AI",
  },
  {
    key: "LOCATION:",
    value: "Mumbai, India (IST)",
  },
];

function scrollToContact() {
  const target = document.querySelector("#contact");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Scroll-linked engineering trajectory timeline paired with a sticky
 * live status terminal readout.
 */
export function JourneySection() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 85%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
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
          03 // TRAJECTORY
        </p>
        <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          The Path<span className="text-[#F59E0B]">.</span>
        </h2>
      </motion.div>

      {/* 2-Column Asymmetric Grid */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Column: Scroll-Linked Interactive Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-10 lg:col-span-7">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-white/[0.08] sm:left-3.5"
          />

          {/* Scroll-linked glowing amber progress beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, originY: 0 }}
            className="absolute top-2 bottom-2 left-3 w-px bg-gradient-to-b from-[#F59E0B] via-[#F59E0B] to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.65)] sm:left-3.5"
          />

          <div className="space-y-6">
            {MILESTONES.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Pulsing milestone node */}
                <motion.span
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#F59E0B]/40 bg-[#050507] sm:-left-9"
                >
                  <span className="h-2 w-2 rounded-full bg-[#F59E0B] shadow-[0_0_10px_#F59E0B]" />
                </motion.span>

                {/* Glass Milestone Card */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D12] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors duration-300 hover:border-white/[0.14]">
                  <span className="inline-block rounded-full border border-[#F59E0B]/25 bg-[#F59E0B]/10 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#F59E0B]">
                    {milestone.period}
                  </span>

                  <h3 className="mt-4 font-syne text-xl font-bold tracking-tight text-foreground">
                    {milestone.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Sticky Live Status Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090D] shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>

              <div className="flex items-center gap-1.5 font-mono text-xs text-muted">
                <Terminal className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>status.log</span>
              </div>

              <span className="w-10" aria-hidden="true" />
            </div>

            {/* Telemetry Readout */}
            <div className="space-y-4 p-5 sm:p-6 font-mono text-xs">
              {/* Status Row with pulsing green dot */}
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3.5">
                <div className="text-[10px] uppercase tracking-widest text-muted">
                  STATUS:
                </div>
                <div className="mt-1.5 flex items-center gap-2 font-medium text-emerald-400">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>OPEN FOR 2027 ROLES &amp; JAN 2027 INTERNSHIP</span>
                </div>
              </div>

              {/* Key-Value Rows */}
              <div className="space-y-3 border-t border-white/[0.06] pt-4">
                {TERMINAL_ROWS.map((row) => (
                  <div key={row.key} className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#F59E0B]/85">
                      {row.key}
                    </span>
                    <span className="leading-relaxed text-foreground/90">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive Command Footer */}
              <div className="border-t border-white/[0.06] pt-4">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left font-mono text-xs text-foreground transition-all duration-200 hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/10"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[#F59E0B]">&gt;</span>
                    <span>ping hiten --contact</span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.05,
                        ease: "linear",
                      }}
                      className="inline-block h-3.5 w-1.5 bg-[#F59E0B]"
                    />
                  </span>
                  <ArrowDownRight className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#F59E0B]" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
