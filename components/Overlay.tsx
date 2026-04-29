"use client";

import type { MotionValue } from "framer-motion";
import { motion, useTransform } from "framer-motion";

type OverlayProps = {
  progress: MotionValue<number>;
};

export function Overlay({ progress }: OverlayProps) {
  const introOpacity = useTransform(progress, [0, 0.1, 0.24], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.24], [0, -96]);

  const craftOpacity = useTransform(progress, [0.18, 0.3, 0.44], [0, 1, 0]);
  const craftY = useTransform(progress, [0.18, 0.44], [88, -72]);

  const bridgeOpacity = useTransform(progress, [0.5, 0.62, 0.78], [0, 1, 0]);
  const bridgeY = useTransform(progress, [0.5, 0.78], [96, -84]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-5 py-5 text-[11px] uppercase tracking-[0.22em] text-white/70 sm:px-8 lg:px-12">
        <span>Hiten</span>
        <span>Selected Work</span>
      </div>

      <motion.section
        style={{ opacity: introOpacity, y: introY }}
        className="absolute inset-x-5 top-1/2 mx-auto flex max-w-5xl -translate-y-1/2 flex-col items-center text-center"
      >
        <p className="mb-4 text-xs uppercase tracking-[0.28em] text-white/54">
          Portfolio
        </p>
        <h1 className="text-balance text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.88] tracking-normal">
          My Name.
          <span className="block text-white/62">Creative Developer.</span>
        </h1>
      </motion.section>

      <motion.section
        style={{ opacity: craftOpacity, y: craftY }}
        className="absolute left-5 top-[46%] max-w-[680px] -translate-y-1/2 text-left sm:left-10 lg:left-16"
      >
        <p className="mb-5 text-xs uppercase tracking-[0.28em] text-[#84ffd4]/80">
          Direction / Interaction / Code
        </p>
        <h2 className="text-balance text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.92] tracking-normal">
          I build digital experiences.
        </h2>
      </motion.section>

      <motion.section
        style={{ opacity: bridgeOpacity, y: bridgeY }}
        className="absolute right-5 top-[50%] max-w-[760px] -translate-y-1/2 text-right sm:right-10 lg:right-16"
      >
        <p className="mb-5 text-xs uppercase tracking-[0.28em] text-[#ffd166]/80">
          Systems with feeling
        </p>
        <h2 className="text-balance text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.92] tracking-normal">
          Bridging design and engineering.
        </h2>
      </motion.section>
    </div>
  );
}
