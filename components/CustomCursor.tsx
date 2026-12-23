"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Desktop-only context-aware morphing cursor.
 * Shows a 12px dot + 32px ring by default, expanding into a labeled pill
 * when hovering any element with `data-cursor="LABEL"`.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Zero-lag dot + smooth spring outer ring
  const dotX = useSpring(mouseX, { damping: 38, stiffness: 800, mass: 0.15 });
  const dotY = useSpring(mouseY, { damping: 38, stiffness: 800, mass: 0.15 });

  const ringX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.35 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = cursorEl?.getAttribute("data-cursor") || null;
      setLabel(nextLabel);
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden md:block"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Outer Ring / Morphing Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: label ? "auto" : 32,
          height: label ? 32 : 32,
          borderRadius: 9999,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className={`fixed top-0 left-0 flex items-center justify-center border transition-colors duration-200 ${
          label
            ? "border-accent bg-accent px-3.5 text-accent-contrast shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
            : "border-accent/55 bg-transparent"
        }`}
      >
        <AnimatePresence mode="wait">
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.14 }}
              className="whitespace-nowrap font-mono text-[10px] font-bold tracking-widest"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Center 12px Dot (hidden when expanded into pill) */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: label ? 0 : 1,
          opacity: label ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-3 w-3 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]"
      />
    </div>
  );
}
