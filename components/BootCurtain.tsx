"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "hb_booted";
const BOOT_DURATION_MS = 900;

/**
 * Sub-1-second kinetic boot curtain that plays once per browser session.
 */
export function BootCurtain() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / BOOT_DURATION_MS);
      // Fast ease-out counter
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  const formattedPct = `${String(progress).padStart(2, "0")}%`;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot-curtain"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={(definition) => {
            if (definition === "exit") {
              setVisible(false);
            }
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6 select-none"
        >
          <div className="flex w-full max-w-xs flex-col items-center">
            <div className="font-syne text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              HB
              <span className="text-accent drop-shadow-[0_0_18px_color-mix(in_srgb,var(--accent)_75%,transparent)]">
                .
              </span>
            </div>

            <div className="mt-6 flex w-full items-center justify-between font-mono text-xs tracking-widest text-muted">
              <span>BOOT_SEQ</span>
              <span className="text-accent">{formattedPct}</span>
            </div>

            <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-border/25">
              <div
                className="h-full bg-accent shadow-[0_0_12px_var(--accent)] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
