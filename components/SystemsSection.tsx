"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Magnet, RotateCcw, Zap } from "lucide-react";
import { useTheme, type ThemeMode } from "@/components/ThemeProvider";
import { useSound } from "@/lib/soundEngine";

type DomainKey =
  | "Languages"
  | "Frontend & Mobile"
  | "Backend & Data"
  | "AI & Infra";

interface TechNodeSpec {
  label: string;
  domain: DomainKey;
  color: string;
  appliedIn: string;
}

interface PhysicsBody extends TechNodeSpec {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pillWidth: number;
  pillHeight: number;
  flash: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const TECH_SPECS: TechNodeSpec[] = [
  {
    label: "Java",
    domain: "Languages",
    color: "#F59E0B",
    appliedIn: "FemCare (Android), Core DSA & Systems",
  },
  {
    label: "Python",
    domain: "Languages",
    color: "#F59E0B",
    appliedIn: "Document Risk Intelligence Platform",
  },
  {
    label: "TypeScript",
    domain: "Languages",
    color: "#F59E0B",
    appliedIn: "Portfolio, Full-Stack Next.js Apps",
  },
  {
    label: "JavaScript",
    domain: "Languages",
    color: "#F59E0B",
    appliedIn: "Business Analytics Dashboard (MERN)",
  },
  {
    label: "SQL",
    domain: "Languages",
    color: "#F59E0B",
    appliedIn: "Document Risk Intelligence, FemCare",
  },
  {
    label: "Next.js",
    domain: "Frontend & Mobile",
    color: "#E4E4E7",
    appliedIn: "Portfolio & Full-Stack SSR Platforms",
  },
  {
    label: "React",
    domain: "Frontend & Mobile",
    color: "#E4E4E7",
    appliedIn: "Business Analytics Dashboard",
  },
  {
    label: "Tailwind CSS",
    domain: "Frontend & Mobile",
    color: "#E4E4E7",
    appliedIn: "Portfolio & Web Dashboards",
  },
  {
    label: "Android SDK",
    domain: "Frontend & Mobile",
    color: "#E4E4E7",
    appliedIn: "FemCare (Solo Mobile System)",
  },
  {
    label: "Kotlin",
    domain: "Frontend & Mobile",
    color: "#E4E4E7",
    appliedIn: "Modern Android UI & Jetpack Compose",
  },
  {
    label: "Node.js",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "Business Analytics Dashboard",
  },
  {
    label: "Express.js",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "Business Analytics Dashboard",
  },
  {
    label: "FastAPI",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "Document Risk Intelligence Platform",
  },
  {
    label: "PostgreSQL",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "Document Risk Intelligence Platform",
  },
  {
    label: "MongoDB",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "Business Analytics Dashboard",
  },
  {
    label: "Firebase",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "FemCare Background Cloud Sync",
  },
  {
    label: "Room SQLite",
    domain: "Backend & Data",
    color: "#10B981",
    appliedIn: "FemCare Local-First Persistence",
  },
  {
    label: "NLP / LLMs",
    domain: "AI & Infra",
    color: "#FB923C",
    appliedIn: "Document Risk Intelligence Platform",
  },
  {
    label: "Docker",
    domain: "AI & Infra",
    color: "#FB923C",
    appliedIn: "Containerized Backend Services",
  },
  {
    label: "Git",
    domain: "AI & Infra",
    color: "#FB923C",
    appliedIn: "All Production & Hackathon Repos",
  },
];

const CANVAS_THEMES: Record<
  ThemeMode,
  {
    pillBg: string;
    pillActiveBg: string;
    pillBorder: string;
    pillText: string;
    pillActiveText: string;
    accent: string;
    flashColor: string;
    shockwaveRgb: string;
    hardShadow: boolean;
    lineWidth: number;
  }
> = {
  dark: {
    pillBg: "#0D0D12",
    pillActiveBg: "#181822",
    pillBorder: "rgba(255, 255, 255, 0.2)",
    pillText: "#F4F4F5",
    pillActiveText: "#FFFFFF",
    accent: "#F59E0B",
    flashColor: "#FFFFFF",
    shockwaveRgb: "245, 158, 11",
    hardShadow: false,
    lineWidth: 1.5,
  },
  light: {
    pillBg: "#FFFFFF",
    pillActiveBg: "#FFF1EC",
    pillBorder: "#09090B",
    pillText: "#09090B",
    pillActiveText: "#09090B",
    accent: "#FF3B00",
    flashColor: "#FF3B00",
    shockwaveRgb: "255, 59, 0",
    hardShadow: true,
    lineWidth: 2,
  },
  blueprint: {
    pillBg: "rgba(0, 240, 255, 0.12)",
    pillActiveBg: "rgba(0, 240, 255, 0.24)",
    pillBorder: "#00F0FF",
    pillText: "#E0F7FF",
    pillActiveText: "#FFFFFF",
    accent: "#00F0FF",
    flashColor: "#39FF14",
    shockwaveRgb: "0, 240, 255",
    hardShadow: false,
    lineWidth: 1.5,
  },
};

const LIGHT_DOMAIN_COLORS: Record<DomainKey, string> = {
  Languages: "#FF3B00",
  "Frontend & Mobile": "#1D4ED8",
  "Backend & Data": "#059669",
  "AI & Infra": "#7C3AED",
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * Interactive 2D Physics Playground for Technical Arsenal with chunky pills,
 * collision impact flashes, and 3-theme adaptation.
 */
export function SystemsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { theme } = useTheme();
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  const { playMorph, playCollision } = useSound();
  const playCollisionRef = useRef(playCollision);
  playCollisionRef.current = playCollision;

  const [gravityEnabled, setGravityEnabled] = useState(false);
  const gravityRef = useRef(false);
  gravityRef.current = gravityEnabled;

  const [activeNode, setActiveNode] = useState<TechNodeSpec | null>(null);
  const [cursorStyle, setCursorStyle] = useState<"default" | "grab" | "grabbing">(
    "default"
  );

  const bodiesRef = useRef<PhysicsBody[]>([]);
  const shockwavesRef = useRef<ShockwaveRing[]>([]);
  const boundsRef = useRef({ width: 900, height: 500 });

  const pointerRef = useRef<{
    x: number;
    y: number;
    prevX: number;
    prevY: number;
    vx: number;
    vy: number;
    active: boolean;
    grabbedIndex: number | null;
    hoveredIndex: number | null;
  }>({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    vx: 0,
    vy: 0,
    active: false,
    grabbedIndex: null,
    hoveredIndex: null,
  });

  const initBodies = useCallback((width: number, height: number) => {
    const isSmall = width < 640;
    const cols = isSmall ? 4 : 5;
    const rows = Math.ceil(TECH_SPECS.length / cols);

    bodiesRef.current = TECH_SPECS.map((spec, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cellW = width / (cols + 0.6);
      const cellH = height / (rows + 0.8);

      const pillWidth = Math.max(
        isSmall ? 78 : 120,
        spec.label.length * (isSmall ? 6.8 : 9.2) + (isSmall ? 26 : 48)
      );
      const pillHeight = isSmall ? 34 : 48;
      const radius = pillWidth * 0.44;

      return {
        ...spec,
        x: (col + 0.8) * cellW + (Math.random() - 0.5) * 28,
        y: (row + 0.9) * cellH + (Math.random() - 0.5) * 24,
        vx: (Math.random() - 0.5) * 1.6,
        vy: (Math.random() - 0.5) * 1.6,
        radius,
        pillWidth,
        pillHeight,
        flash: 0,
      };
    });
  }, []);

  const triggerShockwave = useCallback(() => {
    playMorph();
    const { width, height } = boundsRef.current;
    const cx = width / 2;
    const cy = height / 2;

    shockwavesRef.current.push({
      x: cx,
      y: cy,
      radius: 12,
      alpha: 0.95,
    });

    bodiesRef.current.forEach((b) => {
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const impulse = Math.max(7, 20 - dist * 0.025);
      b.vx += (dx / dist) * impulse;
      b.vy += (dy / dist) * impulse - (gravityRef.current ? 5 : 0);
      b.flash = 0.85;
    });
  }, []);

  const handleReset = useCallback(() => {
    const { width, height } = boundsRef.current;
    setGravityEnabled(false);
    gravityRef.current = false;
    setActiveNode(null);
    initBodies(width, height);
  }, [initBodies]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const h = Math.max(360, rect.height);

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const prevW = boundsRef.current.width;
      boundsRef.current = { width: w, height: h };

      if (bodiesRef.current.length === 0 || Math.abs(prevW - w) > 160) {
        initBodies(w, h);
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let rafId = 0;

    const step = () => {
      rafId = requestAnimationFrame(step);
      const { width, height } = boundsRef.current;
      const bodies = bodiesRef.current;
      const ptr = pointerRef.current;
      const hasGravity = gravityRef.current;
      const palette = CANVAS_THEMES[themeRef.current];

      ctx.clearRect(0, 0, width, height);

      ptr.vx = ptr.x - ptr.prevX;
      ptr.vy = ptr.y - ptr.prevY;
      ptr.prevX = ptr.x;
      ptr.prevY = ptr.y;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.flash *= 0.86;
        if (b.flash < 0.02) b.flash = 0;

        if (ptr.grabbedIndex === i) {
          b.x = ptr.x;
          b.y = ptr.y;
          b.vx = ptr.vx * 0.85;
          b.vy = ptr.vy * 0.85;
        } else {
          if (hasGravity) {
            b.vy += 0.38;
          } else {
            b.vx += (Math.random() - 0.5) * 0.035;
            b.vy += (Math.random() - 0.5) * 0.035;
          }

          if (ptr.active && ptr.grabbedIndex === null) {
            const dx = b.x - ptr.x;
            const dy = b.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            const wakeRadius = 125;
            if (dist < wakeRadius && dist > 1) {
              const force = ((wakeRadius - dist) / wakeRadius) * 0.6;
              b.vx += (dx / dist) * force;
              b.vy += (dy / dist) * force;
            }
          }

          const damping = hasGravity ? 0.992 : 0.99;
          b.vx *= damping;
          b.vy *= damping;

          const speed = Math.hypot(b.vx, b.vy);
          if (speed > 24) {
            b.vx = (b.vx / speed) * 24;
            b.vy = (b.vy / speed) * 24;
          }

          b.x += b.vx;
          b.y += b.vy;
        }

        const halfW = b.pillWidth / 2;
        const halfH = b.pillHeight / 2;
        const restitution = hasGravity ? 0.65 : 0.84;

        if (b.x - halfW < 8) {
          b.x = 8 + halfW;
          b.vx = Math.abs(b.vx) * restitution;
        } else if (b.x + halfW > width - 8) {
          b.x = width - 8 - halfW;
          b.vx = -Math.abs(b.vx) * restitution;
        }

        if (b.y - halfH < 8) {
          b.y = 8 + halfH;
          b.vy = Math.abs(b.vy) * restitution;
        } else if (b.y + halfH > height - 8) {
          b.y = height - 8 - halfH;
          b.vy = -Math.abs(b.vy) * restitution;
          if (hasGravity) {
            b.vx *= 0.94;
          }
        }
      }

      // Body-to-body elastic collision resolution + impact flash
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minDist = (a.radius + b.radius) * 0.84;

          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;

            if (ptr.grabbedIndex !== i && ptr.grabbedIndex !== j) {
              a.x -= nx * overlap * 0.5;
              a.y -= ny * overlap * 0.5;
              b.x += nx * overlap * 0.5;
              b.y += ny * overlap * 0.5;
            } else if (ptr.grabbedIndex === i) {
              b.x += nx * overlap;
              b.y += ny * overlap;
            } else {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
            }

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;

            if (velAlongNormal < 0) {
              const e = 0.8;
              const jImpulse = (-(1 + e) * velAlongNormal) / 2;
              const impulseX = jImpulse * nx;
              const impulseY = jImpulse * ny;

              if (ptr.grabbedIndex !== i) {
                a.vx -= impulseX;
                a.vy -= impulseY;
              }
              if (ptr.grabbedIndex !== j) {
                b.vx += impulseX;
                b.vy += impulseY;
              }

              // Trigger collision impact flash & sound on meaningful impacts
              if (Math.abs(velAlongNormal) > 1.4) {
                a.flash = 1;
                b.flash = 1;
                playCollisionRef.current(
                  Math.min(1, Math.abs(velAlongNormal) / 10)
                );
              }
            }
          }
        }
      }

      // Constellation lines between nearby bodies of same domain
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          if (a.domain !== b.domain) continue;

          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist < 150) {
            const alpha =
              themeRef.current === "blueprint"
                ? (1 - dist / 150) * 0.45
                : (1 - dist / 150) * 0.32;
            ctx.strokeStyle =
              themeRef.current === "blueprint"
                ? "#00F0FF"
                : themeRef.current === "light"
                  ? LIGHT_DOMAIN_COLORS[a.domain]
                  : a.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // Shockwave rings
      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const ring = shockwavesRef.current[i];
        ring.radius += 14;
        ring.alpha *= 0.93;

        if (ring.alpha < 0.02) {
          shockwavesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = `rgba(${palette.shockwaveRgb}, ${ring.alpha})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw chunky pill bodies
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const isHighlighted =
          ptr.grabbedIndex === i || ptr.hoveredIndex === i;

        const left = b.x - b.pillWidth / 2;
        const top = b.y - b.pillHeight / 2;

        ctx.save();
        // Hard brutalist offset shadow in Light mode
        if (palette.hardShadow) {
          drawRoundedRect(
            ctx,
            left + 3,
            top + 3,
            b.pillWidth,
            b.pillHeight,
            b.pillHeight / 2
          );
          ctx.fillStyle = isHighlighted ? palette.accent : "#09090B";
          ctx.fill();
        } else if (isHighlighted || b.flash > 0.15) {
          ctx.shadowColor = b.flash > 0.2 ? palette.flashColor : palette.accent;
          ctx.shadowBlur = isHighlighted ? 20 : b.flash * 22;
        }

        drawRoundedRect(ctx, left, top, b.pillWidth, b.pillHeight, b.pillHeight / 2);
        ctx.fillStyle = isHighlighted ? palette.pillActiveBg : palette.pillBg;
        ctx.fill();

        if (b.flash > 0.05) {
          ctx.save();
          ctx.globalAlpha = b.flash * 0.26;
          ctx.fillStyle = palette.flashColor;
          ctx.fill();
          ctx.restore();
        }

        ctx.lineWidth = palette.lineWidth;
        ctx.strokeStyle =
          b.flash > 0.25
            ? palette.flashColor
            : isHighlighted
              ? palette.accent
              : palette.pillBorder;
        ctx.stroke();
        ctx.restore();

        const dotColor =
          themeRef.current === "light"
            ? LIGHT_DOMAIN_COLORS[b.domain]
            : themeRef.current === "blueprint"
              ? "#00F0FF"
              : b.color;
        ctx.beginPath();
        ctx.arc(left + 17, b.y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        ctx.font = "600 13px var(--font-mono), ui-monospace, monospace";
        ctx.fillStyle = isHighlighted ? palette.pillActiveText : palette.pillText;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(b.label, left + 29, b.y + 0.5);
      }
    };

    step();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [initBodies]);

  const findHitBody = (x: number, y: number): number | null => {
    const bodies = bodiesRef.current;
    for (let i = bodies.length - 1; i >= 0; i--) {
      const b = bodies[i];
      if (
        Math.abs(x - b.x) <= b.pillWidth / 2 + 4 &&
        Math.abs(y - b.y) <= b.pillHeight / 2 + 4
      ) {
        return i;
      }
    }
    return null;
  };

  const getLocalCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = getLocalCoords(e);
    const hit = findHitBody(x, y);
    const ptr = pointerRef.current;

    ptr.x = x;
    ptr.y = y;
    ptr.prevX = x;
    ptr.prevY = y;
    ptr.active = true;

    if (hit !== null) {
      ptr.grabbedIndex = hit;
      ptr.hoveredIndex = hit;
      setActiveNode(bodiesRef.current[hit]);
      setCursorStyle("grabbing");
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = getLocalCoords(e);
    const ptr = pointerRef.current;
    ptr.x = x;
    ptr.y = y;
    ptr.active = true;

    if (ptr.grabbedIndex !== null) {
      return;
    }

    const hit = findHitBody(x, y);
    ptr.hoveredIndex = hit;
    if (hit !== null) {
      setActiveNode(bodiesRef.current[hit]);
      setCursorStyle("grab");
    } else {
      setCursorStyle("default");
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ptr = pointerRef.current;
    if (ptr.grabbedIndex !== null) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
      ptr.grabbedIndex = null;
      setCursorStyle(ptr.hoveredIndex !== null ? "grab" : "default");
    }
  };

  const handlePointerLeave = () => {
    const ptr = pointerRef.current;
    ptr.active = false;
    if (ptr.grabbedIndex === null) {
      ptr.hoveredIndex = null;
      setCursorStyle("default");
    }
  };

  return (
    <section
      id="systems"
      className="relative z-10 mx-auto w-full max-w-[1360px] scroll-mt-24 px-4 py-16 sm:px-10 sm:py-24 lg:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            02 // CAPABILITIES
          </p>
          <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Technical Arsenal<span className="text-accent">.</span>
          </h2>
        </div>

        {/* Domain Legend */}
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            Languages
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-400" />
            Frontend &amp; Mobile
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            Backend &amp; Data
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FB923C]" />
            AI &amp; Infra
          </span>
        </div>
      </motion.div>

      {/* Interactive 2D Physics Viewport */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-3xl border border-border bg-surface-elevated shadow-2xl"
      >
        <div
          ref={containerRef}
          className="relative h-[380px] w-full overflow-hidden sm:h-[440px] md:h-[520px]"
        >
          {/* Subtle Radial Grid Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(color-mix(in srgb, var(--foreground) 18%, transparent) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top-Right Canvas HUD Controls */}
          <div className="pointer-events-auto absolute top-4 right-4 z-20 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setGravityEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] backdrop-blur-md transition-colors ${
                gravityEnabled
                  ? "border-accent bg-accent font-semibold text-accent-contrast"
                  : "border-border bg-surface/85 text-foreground hover:border-accent"
              }`}
            >
              <Magnet className="h-3.5 w-3.5" />
              <span>{gravityEnabled ? "GRAVITY" : "ZERO-G"}</span>
            </button>

            <button
              type="button"
              onClick={triggerShockwave}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/85 px-3.5 py-1.5 font-mono text-[11px] text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              <Zap className="h-3.5 w-3.5 text-accent" />
              <span>SHOCKWAVE</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/85 px-3.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur-md transition-colors hover:border-accent hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>RESET</span>
            </button>
          </div>

          <canvas
            ref={canvasRef}
            data-cursor="DRAG"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            style={{ cursor: cursorStyle, touchAction: "none" }}
            className="relative z-10 block h-full w-full"
          />
        </div>

        {/* Bottom Live Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-6 py-3.5 font-mono text-xs text-muted">
          {activeNode ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-foreground">
                <span className="text-accent">ACTIVE_NODE:</span>{" "}
                {activeNode.label}
              </span>
              <span className="hidden sm:inline opacity-25">|</span>
              <span>
                <span className="text-accent">DOMAIN:</span> {activeNode.domain}
              </span>
              <span className="hidden sm:inline opacity-25">|</span>
              <span>
                <span className="text-accent">APPLIED IN:</span>{" "}
                {activeNode.appliedIn}
              </span>
            </div>
          ) : (
            <span className="text-muted">
              INTERACT: DRAG &amp; THROW NODES OR TOGGLE GRAVITY
            </span>
          )}

          <span className="text-[11px] opacity-60">20 BODIES • 60FPS</span>
        </div>
      </motion.div>
    </section>
  );
}
