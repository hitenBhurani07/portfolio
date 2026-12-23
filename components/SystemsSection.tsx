"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Layers } from "lucide-react";

type DomainId = "languages" | "frontend" | "backend" | "ai";

interface ConstellationDomain {
  id: DomainId;
  code: string;
  label: string;
  stack: string[];
  appliedIn: string;
  // Coordinates in 800x420 SVG space and percentage for HTML node overlay
  svgX: number;
  svgY: number;
  posClass: string;
  floatDelay: number;
}

const DOMAINS: ConstellationDomain[] = [
  {
    id: "languages",
    code: "MOD_01",
    label: "LANGUAGES",
    stack: ["Java", "Python", "TypeScript", "JavaScript", "SQL"],
    appliedIn: "Document Risk Intelligence, FemCare, Business Analytics",
    svgX: 152,
    svgY: 92,
    posClass: "left-[19%] top-[22%]",
    floatDelay: 0,
  },
  {
    id: "frontend",
    code: "MOD_02",
    label: "FRONTEND & MOBILE",
    stack: ["Next.js", "React", "Tailwind CSS", "Android SDK", "Kotlin"],
    appliedIn: "Business Analytics Dashboard, FemCare, Portfolio",
    svgX: 648,
    svgY: 92,
    posClass: "left-[81%] top-[22%]",
    floatDelay: 0.4,
  },
  {
    id: "backend",
    code: "MOD_03",
    label: "BACKEND & DATA",
    stack: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Room SQLite",
    ],
    appliedIn:
      "Document Risk Intelligence, Business Analytics Dashboard, FemCare",
    svgX: 152,
    svgY: 328,
    posClass: "left-[19%] top-[78%]",
    floatDelay: 0.8,
  },
  {
    id: "ai",
    code: "MOD_04",
    label: "AI & INFRA",
    stack: ["NLP / LLMs", "LangChain", "Docker", "Git & GitHub", "Vercel"],
    appliedIn: "Document Risk Intelligence, Full-Stack CI/CD & Cloud",
    svgX: 648,
    svgY: 328,
    posClass: "left-[81%] top-[78%]",
    floatDelay: 1.2,
  },
];

const CENTER_X = 400;
const CENTER_Y = 210;

/**
 * Interactive System Architecture Constellation with animated SVG node graph
 * and a live telemetry HUD inspector.
 */
export function SystemsSection() {
  const [activeId, setActiveId] = useState<DomainId>("backend");

  const activeDomain =
    DOMAINS.find((domain) => domain.id === activeId) ?? DOMAINS[2];

  return (
    <section
      id="systems"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
          02 // CAPABILITIES
        </p>
        <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Technical Arsenal<span className="text-[#F59E0B]">.</span>
        </h2>
      </motion.div>

      {/* Interactive Cockpit Frame */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#07070A] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] md:p-10"
      >
        {/* Subtle Radial Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(circle at 40% 50%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(circle at 40% 50%, black 20%, transparent 80%)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left / Main Stage: Interactive Animated SVG Node Graph */}
          <div className="lg:col-span-8">
            {/* Desktop Constellation Canvas */}
            <div className="relative hidden h-[420px] w-full select-none md:block">
              <svg
                viewBox="0 0 800 420"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                {/* Orbital rings around center core */}
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="112"
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="185"
                  stroke="rgba(245,158,11,0.08)"
                  strokeDasharray="2 8"
                />

                {/* Animated Energy Beams connecting Core to each Hub */}
                {DOMAINS.map((domain) => {
                  const isActive = domain.id === activeId;
                  const midX = (CENTER_X + domain.svgX) / 2;
                  const pathD = `M ${CENTER_X} ${CENTER_Y} Q ${midX} ${CENTER_Y} ${domain.svgX} ${domain.svgY}`;

                  return (
                    <g key={domain.id}>
                      {/* Base dim track */}
                      <path
                        d={pathD}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1.5"
                      />
                      {/* Animated dashed energy beam */}
                      <motion.path
                        d={pathD}
                        stroke={isActive ? "#F59E0B" : "rgba(255,255,255,0.22)"}
                        strokeWidth={isActive ? 2.25 : 1.25}
                        strokeDasharray="6 6"
                        animate={{ strokeDashoffset: [0, -24] }}
                        transition={{
                          repeat: Infinity,
                          ease: "linear",
                          duration: isActive ? 1.1 : 2.6,
                        }}
                        style={{
                          filter: isActive
                            ? "drop-shadow(0 0 8px rgba(245, 158, 11, 0.7))"
                            : "none",
                        }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central Core Node */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.4,
                    ease: "easeInOut",
                  }}
                  className="relative flex flex-col items-center justify-center rounded-2xl border border-[#F59E0B]/45 bg-[#0D0D12] px-5 py-4 shadow-[0_0_40px_rgba(245,158,11,0.18)]"
                >
                  <span className="absolute -inset-2 -z-10 rounded-3xl bg-[#F59E0B]/10 blur-xl" />
                  <Cpu className="mb-1.5 h-5 w-5 text-[#F59E0B]" />
                  <span className="font-mono text-xs font-semibold tracking-widest text-foreground">
                    HITEN // CORE
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] text-muted">
                    SYSTEM_GRAPH
                  </span>
                </motion.div>
              </div>

              {/* 4 Orbital Domain Hubs */}
              {DOMAINS.map((domain) => {
                const isActive = domain.id === activeId;
                return (
                  <motion.div
                    key={domain.id}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.8,
                      delay: domain.floatDelay,
                      ease: "easeInOut",
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 ${domain.posClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(domain.id)}
                      onMouseEnter={() => setActiveId(domain.id)}
                      className={`group relative flex min-w-[168px] flex-col items-start rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#F59E0B]/70 bg-[#0D0D12] shadow-[0_0_30px_rgba(245,158,11,0.22)] opacity-100 scale-[1.03]"
                          : "border-white/10 bg-[#0D0D12]/80 opacity-60 hover:opacity-95 hover:border-white/25"
                      }`}
                    >
                      {/* Pulsing amber halo when active */}
                      {isActive && (
                        <motion.span
                          aria-hidden="true"
                          animate={{ opacity: [0.35, 0.7, 0.35] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2.2,
                            ease: "easeInOut",
                          }}
                          className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl bg-[#F59E0B]/20 blur-md"
                        />
                      )}

                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-widest text-[#F59E0B]">
                          {domain.code}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive
                              ? "bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]"
                              : "bg-white/20"
                          }`}
                        />
                      </div>

                      <span className="mt-1.5 font-syne text-sm font-bold tracking-tight text-foreground">
                        {domain.label}
                      </span>

                      <span className="mt-0.5 font-mono text-[10px] text-muted">
                        {domain.stack.length} modules
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Stacked Interactive Selector */}
            <div className="flex flex-col gap-3 md:hidden">
              <div className="flex items-center justify-center gap-2 rounded-xl border border-[#F59E0B]/35 bg-[#0D0D12] px-4 py-2.5">
                <Cpu className="h-4 w-4 text-[#F59E0B]" />
                <span className="font-mono text-xs font-semibold tracking-widest text-foreground">
                  HITEN // CORE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {DOMAINS.map((domain) => {
                  const isActive = domain.id === activeId;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setActiveId(domain.id)}
                      className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? "border-[#F59E0B]/70 bg-[#0D0D12] shadow-[0_0_20px_rgba(245,158,11,0.18)]"
                          : "border-white/10 bg-[#0D0D12]/60 opacity-70"
                      }`}
                    >
                      <span className="font-mono text-[10px] text-[#F59E0B]">
                        {domain.code}
                      </span>
                      <span className="mt-1 font-syne text-xs font-bold text-foreground">
                        {domain.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Telemetry HUD Inspector */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#0D0D12]/90 p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B]">
                  SYS_MODULE // {activeDomain.label}
                </div>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F59E0B] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F59E0B]" />
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDomain.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4"
                >
                  {/* Crisp Interactive Tech Tiles */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {activeDomain.stack.map((tech) => (
                      <div
                        key={tech}
                        className="group/tile relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#050507] px-3 py-2.5 font-mono text-xs text-foreground/90 transition-all duration-200 hover:border-[#F59E0B]/50 hover:text-white hover:shadow-[0_0_16px_rgba(245,158,11,0.12)]"
                      >
                        <span className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]/70 transition-colors group-hover/tile:bg-[#F59E0B]" />
                          <span className="truncate">{tech}</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Applied In Readout */}
                  <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#050507]/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                      <Layers className="h-3 w-3 text-[#F59E0B]" />
                      <span>Applied In</span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed text-foreground/90">
                      {activeDomain.appliedIn}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
