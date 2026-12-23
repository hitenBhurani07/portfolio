"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { FORMATIONS, HeroCanvas } from "@/components/HeroCanvas";
import { useSound } from "@/lib/soundEngine";

const HEADLINE_WORDS = [
  "I",
  "engineer",
  "systems",
  "that",
  "ship,",
  "scale,",
  "and",
  "outlast.",
];

const TECH_STACK = [
  "NEXT.JS",
  "TYPESCRIPT",
  "PYTHON",
  "FASTAPI",
  "JAVA",
  "SOLIDITY",
  "POSTGRESQL",
  "DOCKER",
  "ANDROID",
  "PYTORCH",
];

function scrollToSection(selector: string) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Full-bleed editorial Hero powered by a custom Three.js GLSL particle morphing
 * engine and an interactive WebGL HUD.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formationIndex, setFormationIndex] = useState(0);
  const [shockwaveSignal, setShockwaveSignal] = useState(0);
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0, active: false });
  const { playMorph } = useSound();

  const triggerMorph = useCallback(() => {
    playMorph();
    setFormationIndex((prev) => (prev + 1) % FORMATIONS.length);
    setShockwaveSignal((prev) => prev + 1);
  }, [playMorph]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    setMouseNorm({ x: nx, y: ny, active: true });
  };

  const handleMouseLeave = () => {
    setMouseNorm((prev) => ({ ...prev, active: false }));
  };

  const activeFormation = FORMATIONS[formationIndex];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-0 md:pt-28"
    >
      {/* Interactive Three.js GLSL Particle Background */}
      <HeroCanvas
        formationIndex={formationIndex}
        shockwaveSignal={shockwaveSignal}
        mouseNorm={mouseNorm}
        onCanvasClick={triggerMorph}
      />

      {/* Subtle Bottom Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/70 to-transparent"
      />

      {/* Main Full-Bleed Editorial Stage */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-10 md:px-12">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 font-mono text-xs uppercase tracking-widest text-accent sm:text-sm"
          >
            HITEN BHURANI // SOFTWARE DEVELOPER • FULL-STACK &amp; AI SYSTEMS
          </motion.p>

          {/* Headline with staggered word reveal */}
          <h1 className="font-syne text-[2.5rem] font-extrabold leading-[0.98] tracking-tight text-foreground sm:text-7xl xl:text-[5.5rem] sm:leading-[0.94]">
            {HEADLINE_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.24em] inline-block overflow-hidden align-bottom pb-[0.06em]"
              >
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + index * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    word === "outlast." ? "text-accent" : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 max-w-2xl font-sans text-base leading-relaxed text-muted sm:text-lg"
          >
            Final-year Computer Engineering student at VESIT Mumbai (8.37 CGPA).
            Building production-grade AI pipelines, full-stack platforms, and
            decentralized architectures.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#work");
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-contrast shadow-[0_0_25px_color-mix(in_srgb,var(--accent)_30%,transparent)] transition-all duration-200 hover:opacity-95"
              >
                <span>Explore Flagship Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#contact");
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/75 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors duration-200 hover:border-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                <span>Initiate Contact</span>
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Bottom-Right Interactive WebGL HUD */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto mt-10 self-start lg:mt-0 lg:self-end"
        >
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface/80 px-4 py-2.5 font-mono text-[11px] text-muted backdrop-blur-md shadow-xl">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              <span className="text-foreground">MESH: {activeFormation}</span>
            </div>
            <span className="opacity-25">|</span>
            <span>NODES: 6,500</span>
            <span className="hidden sm:inline opacity-25">|</span>
            <button
              type="button"
              onClick={triggerMorph}
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-accent transition-colors hover:bg-accent hover:text-accent-contrast"
            >
              <Sparkles className="h-3 w-3" />
              <span>[ CLICK CANVAS OR HERE TO MORPH ]</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Edge-to-Edge Infinite Tech Stack Marquee */}
      <div className="relative z-10 w-full border-y border-border bg-surface/60 py-3.5 backdrop-blur-xs">
        <div
          className="overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 28,
            }}
            className="flex w-max items-center whitespace-nowrap"
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex items-center"
              >
                {TECH_STACK.map((tech) => (
                  <span
                    key={`${dupIndex}-${tech}`}
                    className="inline-flex items-center font-mono text-xs tracking-widest text-muted"
                  >
                    <span className="px-4">{tech}</span>
                    <span className="text-accent">•</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
