"use client";

import { motion } from "framer-motion";
import { useTheme, type ThemeMode } from "@/components/ThemeProvider";

interface ProjectVisualProps {
  projectId: string;
  isHovered?: boolean;
}

const VISUAL_THEMES: Record<
  ThemeMode,
  {
    panel: string;
    divider: string;
    lineMuted: string;
    lineSoft: string;
    accentText: string;
    accentBg: string;
    accentBorder: string;
    accentSolid: string;
    accentGlow: string;
    secondaryBadge: string;
    barGradient: string;
    ringTrack: string;
    phoneBezel: string;
  }
> = {
  dark: {
    panel: "border-white/10 bg-[#050507]/90",
    divider: "border-white/[0.06]",
    lineMuted: "bg-white/10",
    lineSoft: "bg-white/[0.07]",
    accentText: "text-[#F59E0B]",
    accentBg: "bg-[#F59E0B]/10",
    accentBorder: "border-[#F59E0B]/35",
    accentSolid: "#F59E0B",
    accentGlow: "shadow-[0_0_12px_2px_rgba(245,158,11,0.65)]",
    secondaryBadge:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    barGradient: "from-[#F59E0B]/40 to-[#F59E0B]",
    ringTrack: "rgba(255,255,255,0.08)",
    phoneBezel: "border-white/15 bg-[#050507]",
  },
  light: {
    panel: "border-[#09090B] bg-[#FFFFFF]",
    divider: "border-[#09090B]/15",
    lineMuted: "bg-[#09090B]/15",
    lineSoft: "bg-[#09090B]/10",
    accentText: "text-[#FF3B00]",
    accentBg: "bg-[#FF3B00]/10",
    accentBorder: "border-[#FF3B00]",
    accentSolid: "#FF3B00",
    accentGlow: "shadow-[0_0_8px_1px_rgba(255,59,0,0.45)]",
    secondaryBadge: "border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8]",
    barGradient: "from-[#FF3B00]/45 to-[#FF3B00]",
    ringTrack: "rgba(9,9,11,0.12)",
    phoneBezel: "border-[#09090B] bg-[#FAF9F6]",
  },
  blueprint: {
    panel: "border-[#00F0FF]/45 bg-[#03132B]",
    divider: "border-[#00F0FF]/20",
    lineMuted: "bg-[#00F0FF]/20",
    lineSoft: "bg-[#00F0FF]/12",
    accentText: "text-[#00F0FF]",
    accentBg: "bg-[#00F0FF]/10",
    accentBorder: "border-[#00F0FF]/50",
    accentSolid: "#00F0FF",
    accentGlow: "shadow-[0_0_12px_2px_rgba(0,240,255,0.75)]",
    secondaryBadge: "border-[#39FF14]/45 bg-[#39FF14]/10 text-[#39FF14]",
    barGradient: "from-[#00F0FF]/35 to-[#00F0FF]",
    ringTrack: "rgba(0,240,255,0.16)",
    phoneBezel: "border-[#00F0FF]/50 bg-[#020B1C]",
  },
};

function ComplianceScannerVisual({ theme }: { theme: ThemeMode }) {
  const t = VISUAL_THEMES[theme];
  return (
    <div className="relative flex h-full w-full items-center justify-center px-4 py-3">
      <div
        className={`relative w-full max-w-[280px] overflow-hidden rounded-xl border p-3.5 shadow-xl ${t.panel}`}
      >
        <div
          className={`mb-3 flex items-center justify-between border-b pb-2 ${t.divider}`}
        >
          <div className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${t.lineMuted}`} />
            <span className={`h-2 w-2 rounded-full ${t.lineMuted}`} />
            <span className="ml-1 font-mono text-[10px] text-muted">
              policy_audit.pdf
            </span>
          </div>
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold ${t.accentBg} ${t.accentText}`}
          >
            FASTAPI
          </span>
        </div>

        <div className="space-y-2">
          <div className={`h-2 w-4/5 rounded ${t.lineMuted}`} />
          <div className="flex items-center gap-2">
            <div
              className="h-2 w-2/3 rounded opacity-45"
              style={{ backgroundColor: t.accentSolid }}
            />
            <span
              className="h-2 w-8 rounded opacity-25"
              style={{ backgroundColor: t.accentSolid }}
            />
          </div>
          <div className={`h-2 w-11/12 rounded ${t.lineSoft}`} />
          <div className={`h-2 w-3/5 rounded ${t.lineMuted}`} />
        </div>

        {/* Sweeping laser scanline */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 72, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3.2,
            ease: "easeInOut",
          }}
          className={`pointer-events-none absolute inset-x-0 top-9 h-0.5 ${t.accentGlow}`}
          style={{
            background: `linear-gradient(to right, transparent, ${t.accentSolid}, transparent)`,
          }}
        />

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <motion.span
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[9px] ${t.accentBorder} ${t.accentBg} ${t.accentText}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: t.accentSolid }}
            />
            CLAUSE 4.2 • FLAGGED
          </motion.span>
          <span
            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[9px] ${t.secondaryBadge}`}
          >
            RULE ENGINE • VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
}

function TelemetryDashboardVisual({
  isHovered,
  theme,
}: {
  isHovered: boolean;
  theme: ThemeMode;
}) {
  const t = VISUAL_THEMES[theme];
  const gradId = `areaGrad-${theme}`;
  const barHeights = [
    { base: 28, hover: 44 },
    { base: 42, hover: 58 },
    { base: 34, hover: 52 },
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center px-4 py-3">
      <div
        className={`w-full max-w-[280px] rounded-xl border p-3.5 shadow-xl ${t.panel}`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${t.accentBorder} ${t.accentBg} ${t.accentText}`}
          >
            +34.8% REV
          </span>
          <span
            className={`rounded border px-2 py-0.5 font-mono text-[10px] ${t.secondaryBadge}`}
          >
            60FPS
          </span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <svg
            viewBox="0 0 150 64"
            className="h-16 flex-1 overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={t.accentSolid} stopOpacity="0.35" />
                <stop offset="100%" stopColor={t.accentSolid} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 52 C22 48, 30 30, 52 34 C72 38, 86 16, 108 20 C124 23, 136 10, 150 6 L150 64 L0 64 Z"
              fill={`url(#${gradId})`}
            />
            <motion.path
              d="M0 52 C22 48, 30 30, 52 34 C72 38, 86 16, 108 20 C124 23, 136 10, 150 6"
              stroke={t.accentSolid}
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0.35 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
            <motion.circle
              cx="150"
              cy="6"
              r="3.2"
              fill={t.accentSolid}
              animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </svg>

          <div
            className={`flex h-16 items-end gap-1.5 rounded-lg border px-2.5 py-2 ${t.divider}`}
          >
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
                className={`w-3 rounded-t bg-gradient-to-t ${t.barGradient}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileSystemVisual({ theme }: { theme: ThemeMode }) {
  const t = VISUAL_THEMES[theme];
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-4 px-4 py-3">
      <div
        className={`relative flex h-[156px] w-[104px] -rotate-3 flex-col items-center justify-between rounded-2xl border p-3 shadow-2xl ${t.phoneBezel}`}
      >
        <div className={`h-1 w-8 rounded-full ${t.lineMuted}`} />

        <div className="relative flex items-center justify-center">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke={t.ringTrack}
              strokeWidth="5"
              fill="none"
            />
            <motion.circle
              cx="32"
              cy="32"
              r="24"
              stroke={t.accentSolid}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={150.8}
              animate={{ strokeDashoffset: [150.8, 38] }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <span className="absolute font-mono text-[10px] font-semibold text-foreground">
            78%
          </span>
        </div>

        <span className="font-mono text-[8px] tracking-wider text-muted">
          LOCAL-FIRST
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <div
          className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-[9px] ${t.secondaryBadge}`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
          </span>
          <span>ROOM SQLITE • SYNCED</span>
        </div>

        <div
          className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 ${t.panel}`}
        >
          <div className="relative flex h-6 w-6 items-center justify-center">
            <motion.span
              animate={{ scale: [0.6, 1.8], opacity: [0.7, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
              className="absolute h-4 w-4 rounded-full border"
              style={{ borderColor: t.accentSolid }}
            />
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: t.accentSolid }}
            />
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
 * Renders the theme-aware animated UI visual for each flagship project.
 */
export function ProjectVisual({
  projectId,
  isHovered = false,
}: ProjectVisualProps) {
  const { theme } = useTheme();

  switch (projectId) {
    case "doc-risk":
      return <ComplianceScannerVisual theme={theme} />;
    case "business-analytics":
      return <TelemetryDashboardVisual isHovered={isHovered} theme={theme} />;
    case "femcare":
      return <MobileSystemVisual theme={theme} />;
    default:
      return null;
  }
}
