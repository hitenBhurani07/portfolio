"use client";

import { motion } from "framer-motion";

interface ProjectVisualProps {
  projectId: string;
  isHovered?: boolean;
}

/**
 * Live Compliance Scanner widget for Document Risk Intelligence Platform.
 */
function ComplianceScannerVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center px-4 py-3">
      <div className="relative w-full max-w-[280px] overflow-hidden rounded-xl border border-white/10 bg-[#050507]/90 p-3.5 shadow-xl">
        {/* Top bar */}
        <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-1 font-mono text-[10px] text-muted">
              policy_audit.pdf
            </span>
          </div>
          <span className="rounded bg-[#F59E0B]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#F59E0B]">
            FASTAPI
          </span>
        </div>

        {/* Clause lines */}
        <div className="space-y-2">
          <div className="h-2 w-4/5 rounded bg-white/10" />
          <div className="flex items-center gap-2">
            <div className="h-2 w-2/3 rounded bg-[#F59E0B]/35" />
            <span className="h-2 w-8 rounded bg-[#F59E0B]/20" />
          </div>
          <div className="h-2 w-11/12 rounded bg-white/[0.07]" />
          <div className="h-2 w-3/5 rounded bg-white/10" />
        </div>

        {/* Sweeping amber laser scanline */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 72, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3.2,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-x-0 top-9 h-0.5 bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent shadow-[0_0_12px_2px_rgba(245,158,11,0.65)]"
        />

        {/* Pulsing status tags */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <motion.span
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="inline-flex items-center gap-1 rounded border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[9px] text-[#F59E0B]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            CLAUSE 4.2 • FLAGGED
          </motion.span>
          <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] text-emerald-400">
            RULE ENGINE • VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Live Telemetry Dashboard widget for Business Analytics Dashboard.
 */
function TelemetryDashboardVisual({ isHovered }: { isHovered: boolean }) {
  const barHeights = [
    { base: 28, hover: 44 },
    { base: 42, hover: 58 },
    { base: 34, hover: 52 },
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center px-4 py-3">
      <div className="w-full max-w-[280px] rounded-xl border border-white/10 bg-[#050507]/90 p-3.5 shadow-xl">
        {/* KPI Header Pills */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#F59E0B]">
            +34.8% REV
          </span>
          <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            60FPS
          </span>
        </div>

        {/* Sparkline SVG + Animated Bar Columns */}
        <div className="flex items-end justify-between gap-3">
          {/* Glowing Amber Area/Sparkline */}
          <svg
            viewBox="0 0 150 64"
            className="h-16 flex-1 overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="amberArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 52 C22 48, 30 30, 52 34 C72 38, 86 16, 108 20 C124 23, 136 10, 150 6 L150 64 L0 64 Z"
              fill="url(#amberArea)"
            />
            <motion.path
              d="M0 52 C22 48, 30 30, 52 34 C72 38, 86 16, 108 20 C124 23, 136 10, 150 6"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0.35 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
            <motion.circle
              cx="150"
              cy="6"
              r="3"
              fill="#F59E0B"
              animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </svg>

          {/* 3 Animated Bar-Chart Columns */}
          <div className="flex h-16 items-end gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
            {barHeights.map((bar, idx) => (
              <motion.div
                key={idx}
                animate={{ height: isHovered ? bar.hover : bar.base }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: idx * 0.05,
                }}
                className="w-3 rounded-t bg-gradient-to-t from-[#F59E0B]/40 to-[#F59E0B]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Offline-First Mobile System widget for FemCare.
 */
function MobileSystemVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-4 px-4 py-3">
      {/* Tilted Dark Phone Bezel */}
      <div className="relative flex h-[156px] w-[104px] -rotate-3 flex-col items-center justify-between rounded-2xl border border-white/15 bg-[#050507] p-3 shadow-2xl">
        <div className="h-1 w-8 rounded-full bg-white/15" />

        {/* Glowing Circular Health-Ring Progress SVG */}
        <div className="relative flex items-center justify-center">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="5"
              fill="none"
            />
            <motion.circle
              cx="32"
              cy="32"
              r="24"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={150.8}
              animate={{ strokeDashoffset: [150.8, 38] }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <span className="absolute font-mono text-[10px] font-medium text-foreground">
            78%
          </span>
        </div>

        <span className="font-mono text-[8px] tracking-wider text-muted">
          LOCAL-FIRST
        </span>
      </div>

      {/* Sync & OpenStreetMap Radar Status */}
      <div className="flex flex-col gap-2.5">
        <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-[9px] text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>ROOM SQLITE • SYNCED</span>
        </div>

        {/* Radar Ping for Clinic Discovery */}
        <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#050507]/90 px-2.5 py-2">
          <div className="relative flex h-6 w-6 items-center justify-center">
            <motion.span
              animate={{ scale: [0.6, 1.8], opacity: [0.7, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
              className="absolute h-4 w-4 rounded-full border border-[#F59E0B]"
            />
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[9px] text-foreground">
              OSM CLINIC RADAR
            </span>
            <span className="font-mono text-[8px] text-muted">
              OVERPASS API
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders the dedicated animated UI visual for each flagship project.
 */
export function ProjectVisual({
  projectId,
  isHovered = false,
}: ProjectVisualProps) {
  switch (projectId) {
    case "doc-risk":
      return <ComplianceScannerVisual />;
    case "business-analytics":
      return <TelemetryDashboardVisual isHovered={isHovered} />;
    case "femcare":
      return <MobileSystemVisual />;
    default:
      return null;
  }
}
