"use client";

import { useEffect, useState } from "react";
import { useTheme, type ThemeMode } from "@/components/ThemeProvider";

const MODE_LABELS: Record<ThemeMode, string> = {
  dark: "OBSIDIAN",
  light: "EDITORIAL",
  blueprint: "X-RAY",
};

/**
 * Live corner telemetry HUD displaying FPS, scroll %, cursor XY, and active theme mode.
 */
export function SystemHud() {
  const { theme } = useTheme();
  const [fps, setFps] = useState(60);
  const [scrollPct, setScrollPct] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId = 0;
    let frames = 0;
    let lastTime = performance.now();

    const measureFps = (now: number) => {
      frames += 1;
      const elapsed = now - lastTime;
      if (elapsed >= 500) {
        setFps(Math.min(144, Math.round((frames * 1000) / elapsed)));
        frames = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(measureFps);
    };

    rafId = requestAnimationFrame(measureFps);

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPct(pct);
    };

    const handleMouseMove = (event: MouseEvent) => {
      setCoords({
        x: Math.round(event.clientX),
        y: Math.round(event.clientY),
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const pad2 = (n: number) => String(n).padStart(2, "0");
  const pad4 = (n: number) => String(n).padStart(4, "0");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 left-5 z-40 hidden select-none items-center gap-3 rounded-full border border-border bg-surface/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur-md shadow-lg lg:flex"
    >
      <span>
        <span className="text-accent">FPS:</span> {fps}
      </span>
      <span className="opacity-25">|</span>
      <span>
        <span className="text-accent">SCROLL:</span> {pad2(scrollPct)}%
      </span>
      <span className="opacity-25">|</span>
      <span>
        <span className="text-accent">XY:</span> X:{pad4(coords.x)} Y:
        {pad4(coords.y)}
      </span>
      <span className="opacity-25">|</span>
      <span>
        <span className="text-accent">MODE:</span> {MODE_LABELS[theme]}
      </span>
    </div>
  );
}
