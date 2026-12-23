"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Magnet, RotateCcw, Zap } from "lucide-react";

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
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const TECH_SPECS: TechNodeSpec[] = [
  // Languages (#F59E0B)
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

  // Frontend & Mobile (#E4E4E7)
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

  // Backend & Data (#10B981)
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

  // AI & Infra (#FB923C)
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
 * Interactive 2D Physics Playground for Technical Arsenal.
 */
export function SystemsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
        isSmall ? 84 : 104,
        spec.label.length * (isSmall ? 7.2 : 8.5) + (isSmall ? 30 : 40)
      );
      const pillHeight = isSmall ? 34 : 40;
      const radius = pillWidth * 0.42;

      return {
        ...spec,
        x: (col + 0.8) * cellW + (Math.random() - 0.5) * 28,
        y: (row + 0.9) * cellH + (Math.random() - 0.5) * 24,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4,
        radius,
        pillWidth,
        pillHeight,
      };
    });
  }, []);

  const triggerShockwave = useCallback(() => {
    const { width, height } = boundsRef.current;
    const cx = width / 2;
    const cy = height / 2;

    shockwavesRef.current.push({
      x: cx,
      y: cy,
      radius: 12,
      alpha: 0.9,
    });

    bodiesRef.current.forEach((b) => {
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const impulse = Math.max(6, 18 - dist * 0.025);
      b.vx += (dx / dist) * impulse;
      b.vy += (dy / dist) * impulse - (gravityRef.current ? 5 : 0);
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

      ctx.clearRect(0, 0, width, height);

      // Smooth pointer velocity tracking
      ptr.vx = ptr.x - ptr.prevX;
      ptr.vy = ptr.y - ptr.prevY;
      ptr.prevX = ptr.x;
      ptr.prevY = ptr.y;

      // 1. Update physics for each body
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];

        if (ptr.grabbedIndex === i) {
          b.x = ptr.x;
          b.y = ptr.y;
          b.vx = ptr.vx * 0.85;
          b.vy = ptr.vy * 0.85;
        } else {
          if (hasGravity) {
            b.vy += 0.36;
          } else {
            // Subtle zero-G drift so nodes stay alive
            b.vx += (Math.random() - 0.5) * 0.03;
            b.vy += (Math.random() - 0.5) * 0.03;
          }

          // Gentle magnetic repulsion when moving mouse without dragging
          if (ptr.active && ptr.grabbedIndex === null) {
            const dx = b.x - ptr.x;
            const dy = b.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            const wakeRadius = 115;
            if (dist < wakeRadius && dist > 1) {
              const force = ((wakeRadius - dist) / wakeRadius) * 0.55;
              b.vx += (dx / dist) * force;
              b.vy += (dy / dist) * force;
            }
          }

          const damping = hasGravity ? 0.992 : 0.99;
          b.vx *= damping;
          b.vy *= damping;

          // Clamp max speed
          const speed = Math.hypot(b.vx, b.vy);
          if (speed > 22) {
            b.vx = (b.vx / speed) * 22;
            b.vy = (b.vy / speed) * 22;
          }

          b.x += b.vx;
          b.y += b.vy;
        }

        // Elastic wall collisions
        const halfW = b.pillWidth / 2;
        const halfH = b.pillHeight / 2;
        const restitution = hasGravity ? 0.62 : 0.82;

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
            b.vx *= 0.94; // Floor friction
          }
        }
      }

      // 2. Body-to-body elastic collision resolution
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minDist = (a.radius + b.radius) * 0.82;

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
              const e = 0.78;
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
            }
          }
        }
      }

      // 3. Draw constellation lines between nearby bodies of the same domain
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          if (a.domain !== b.domain) continue;

          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.28;
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // 4. Draw expanding shockwave rings
      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const ring = shockwavesRef.current[i];
        ring.radius += 14;
        ring.alpha *= 0.93;

        if (ring.alpha < 0.02) {
          shockwavesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = `rgba(245, 158, 11, ${ring.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Draw pill bodies
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const isHighlighted =
          ptr.grabbedIndex === i || ptr.hoveredIndex === i;

        const left = b.x - b.pillWidth / 2;
        const top = b.y - b.pillHeight / 2;

        ctx.save();
        if (isHighlighted) {
          ctx.shadowColor = "rgba(245, 158, 11, 0.55)";
          ctx.shadowBlur = 18;
        }

        drawRoundedRect(ctx, left, top, b.pillWidth, b.pillHeight, b.pillHeight / 2);
        ctx.fillStyle = isHighlighted ? "#14141C" : "#0D0D12";
        ctx.fill();

        ctx.lineWidth = isHighlighted ? 1.5 : 1;
        ctx.strokeStyle = isHighlighted ? "#F59E0B" : "rgba(255,255,255,0.12)";
        ctx.stroke();
        ctx.restore();

        // Domain color dot
        ctx.beginPath();
        ctx.arc(left + 15, b.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();

        // Label
        ctx.font = "500 12px var(--font-mono), ui-monospace, monospace";
        ctx.fillStyle = isHighlighted ? "#FFFFFF" : "#E4E4E7";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(b.label, left + 25, b.y + 0.5);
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
      className="relative z-10 mx-auto w-full max-w-[1360px] scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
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
          <p className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
            02 // CAPABILITIES
          </p>
          <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Technical Arsenal<span className="text-[#F59E0B]">.</span>
          </h2>
        </div>

        {/* Domain Legend */}
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            Languages
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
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
        className="overflow-hidden rounded-3xl border border-white/10 bg-[#07070A] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div
          ref={containerRef}
          className="relative h-[460px] w-full overflow-hidden md:h-[520px]"
        >
          {/* Subtle Radial Grid Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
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
                  ? "border-[#F59E0B] bg-[#F59E0B] font-semibold text-[#050507]"
                  : "border-white/15 bg-[#0D0D12]/80 text-foreground hover:border-[#F59E0B]/60"
              }`}
            >
              <Magnet className="h-3.5 w-3.5" />
              <span>{gravityEnabled ? "GRAVITY" : "ZERO-G"}</span>
            </button>

            <button
              type="button"
              onClick={triggerShockwave}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0D0D12]/80 px-3.5 py-1.5 font-mono text-[11px] text-foreground backdrop-blur-md transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
            >
              <Zap className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>SHOCKWAVE</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0D0D12]/80 px-3.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur-md transition-colors hover:border-white/30 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>RESET</span>
            </button>
          </div>

          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            style={{ cursor: cursorStyle, touchAction: "none" }}
            className="relative z-10 h-full w-full block"
          />
        </div>

        {/* Bottom Live Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#09090D] px-6 py-3.5 font-mono text-xs text-muted">
          {activeNode ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-foreground">
                <span className="text-[#F59E0B]">ACTIVE_NODE:</span>{" "}
                {activeNode.label}
              </span>
              <span className="hidden sm:inline text-white/15">|</span>
              <span>
                <span className="text-[#F59E0B]">DOMAIN:</span>{" "}
                {activeNode.domain}
              </span>
              <span className="hidden sm:inline text-white/15">|</span>
              <span>
                <span className="text-[#F59E0B]">APPLIED IN:</span>{" "}
                {activeNode.appliedIn}
              </span>
            </div>
          ) : (
            <span className="text-muted">
              INTERACT: DRAG &amp; THROW NODES OR TOGGLE GRAVITY
            </span>
          )}

          <span className="text-[11px] text-white/35">20 BODIES • 60FPS</span>
        </div>
      </motion.div>
    </section>
  );
}
