"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

interface KineticDividerProps {
  topText: string;
  bottomText: string;
}

const ACCENT_WORDS = new Set([
  "SYSTEMS",
  "PRECISION",
  "OUTLAST",
  "ENGINEER",
]);

function renderStyledRow(text: string, highlightAccents: boolean) {
  const segments = text.split("•").map((s) => s.trim()).filter(Boolean);

  return [0, 1, 2].map((dupIdx) => (
    <span key={dupIdx} aria-hidden={dupIdx > 0} className="inline-flex items-center">
      {segments.map((word, wordIdx) => {
        const isAccent = highlightAccents && ACCENT_WORDS.has(word);
        return (
          <span key={`${dupIdx}-${wordIdx}`} className="inline-flex items-center">
            <span
              className={
                isAccent ? "text-accent" : undefined
              }
              style={
                isAccent
                  ? { WebkitTextStroke: "0px" }
                  : undefined
              }
            >
              {word}
            </span>
            <span
              className="mx-6 text-accent/70"
              style={highlightAccents ? { WebkitTextStroke: "0px" } : undefined}
            >
              •
            </span>
          </span>
        );
      })}
    </span>
  ));
}

/**
 * Full-bleed scroll-scrubbed kinetic typography divider with inertial spring physics.
 */
export function KineticDivider({ topText, bottomText }: KineticDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const topX = useTransform(smoothProgress, [0, 1], ["0%", "-28%"]);
  const bottomX = useTransform(smoothProgress, [0, 1], ["-28%", "0%"]);

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full overflow-hidden border-y border-border bg-surface/50 py-10 md:py-14"
    >
      <div className="flex flex-col gap-3 md:gap-5">
        {/* Top Row: Scrubs LEFT (hollow stroke + Accent words) */}
        <motion.div
          style={{
            x: topX,
            WebkitTextStroke:
              theme === "light"
                ? "1.5px #09090B"
                : theme === "blueprint"
                  ? "1px rgba(0, 240, 255, 0.55)"
                  : "1px rgba(255, 255, 255, 0.2)",
          }}
          className="flex w-max select-none whitespace-nowrap font-syne text-6xl font-extrabold uppercase leading-none tracking-tighter text-transparent sm:text-8xl lg:text-[7.5rem]"
        >
          {renderStyledRow(topText, true)}
        </motion.div>

        {/* Bottom Row: Scrubs RIGHT (subtle foreground fill) */}
        <motion.div
          style={{ x: bottomX }}
          className={`flex w-max select-none whitespace-nowrap font-syne text-6xl font-extrabold uppercase leading-none tracking-tighter sm:text-8xl lg:text-[7.5rem] ${
            theme === "light"
              ? "text-[#09090B]/15"
              : theme === "blueprint"
                ? "text-[#00F0FF]/15"
                : "text-white/10"
          }`}
        >
          {renderStyledRow(bottomText, false)}
        </motion.div>
      </div>
    </div>
  );
}
