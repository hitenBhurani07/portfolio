"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { FORMATIONS, HeroCanvas } from "@/components/HeroCanvas";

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

  const triggerMorph = useCallback(() => {
    setFormationIndex((prev) => (prev + 1) % FORMATIONS.length);
    setShockwaveSignal((prev) => prev + 1);
  }, []);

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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-0"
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050507] via-[#050507]/70 to-transparent"
      />

      {/* Main Full-Bleed Editorial Stage */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-10 md:px-12">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 font-mono text-xs uppercase tracking-widest text-[#F59E0B] sm:text-sm"
          >
            HITEN BHURANI // SYSTEMS &amp; GRAPHICS ENGINEER
          </motion.p>

          {/* Headline with staggered word reveal */}
          <h1 className="font-syne text-5xl font-extrabold leading-[0.94] tracking-tight text-foreground sm:text-7xl xl:text-[5.5rem]">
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
                    word === "outlast."
                      ? "bg-gradient-to-r from-[#F59E0B] via-amber-300 to-[#EA580C] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(245,158,11,0.35)]"
                      : ""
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
            className="mt-7 max-w-2xl font-sans text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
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
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#050507] shadow-[0_0_25px_rgba(245,158,11,0.28)] transition-all duration-200 hover:bg-[#fbbf24] hover:shadow-[0_0_35px_rgba(245,158,11,0.45)]"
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
                className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#F59E0B]" />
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
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-[#0D0D12]/75 px-4 py-2.5 font-mono text-[11px] text-muted backdrop-blur-md shadow-xl">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]" />
              <span className="text-foreground">MESH: {activeFormation}</span>
            </div>
            <span className="text-white/15">|</span>
            <span>NODES: 6,500</span>
            <span className="hidden sm:inline text-white/15">|</span>
            <button
              type="button"
              onClick={triggerMorph}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 py-1 text-[10px] font-medium text-[#F59E0B] transition-colors hover:bg-[#F59E0B] hover:text-[#050507]"
            >
              <Sparkles className="h-3 w-3" />
              <span>[ CLICK CANVAS OR HERE TO MORPH ]</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Edge-to-Edge Infinite Tech Stack Marquee */}
      <div className="relative z-10 w-full border-y border-white/[0.06] bg-[#0D0D12]/45 py-3.5 backdrop-blur-xs">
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
                    <span className="text-[#F59E0B]">•</span>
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
