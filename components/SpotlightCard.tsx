"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  dataCursor?: string;
}

const MAX_TILT_DEG = 5;

/**
 * Theme-adaptive surface card with 3D perspective tilt, animated conic border beam,
 * and cursor-tracking radial spotlight glow.
 */
export function SpotlightCard({
  children,
  className = "",
  onClick,
  onHoverChange,
  dataCursor,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-240);
  const mouseY = useMotionValue(-240);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 220, mass: 0.5 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);

  const surfaceGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--accent) 12%, transparent), transparent 72%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    mouseX.set(localX);
    mouseY.set(localY);

    if (window.matchMedia("(pointer: fine)").matches) {
      const percentX = localX / rect.width - 0.5;
      const percentY = localY / rect.height - 0.5;
      rawRotateY.set(percentX * (MAX_TILT_DEG * 2));
      rawRotateX.set(-percentY * (MAX_TILT_DEG * 2));
    }
  };

  const handleMouseEnter = () => {
    setHovered(true);
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    onHoverChange?.(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        data-cursor={dataCursor}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`group relative h-full overflow-hidden rounded-2xl border border-border bg-surface shadow-lg transition-colors duration-300 hover:border-accent/50 ${
          onClick
            ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            : ""
        } ${className}`}
      >
        {/* Radial surface spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: surfaceGlow,
            opacity: hovered ? 1 : 0,
          }}
        />

        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </motion.div>
    </div>
  );
}
