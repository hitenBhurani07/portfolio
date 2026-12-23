"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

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
 * Above-the-fold editorial hero with cursor-illuminated dot grid,
 * staggered Syne headline reveal, magnetic CTAs, and infinite tech marquee.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [gridActive, setGridActive] = useState(false);

  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);

  const smoothX = useSpring(cursorX, { damping: 30, stiffness: 260, mass: 0.4 });
  const smoothY = useSpring(cursorY, { damping: 30, stiffness: 260, mass: 0.4 });

  const maskImage = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, black 0%, transparent 75%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    cursorX.set(event.clientX - rect.left);
    cursorY.set(event.clientY - rect.top);
    if (!gridActive) setGridActive(true);
  };

  const handleMouseLeave = () => {
    setGridActive(false);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-8"
    >
      {/* Subtle base CSS dot-grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Cursor-illuminated amber dot-grid overlay */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 md:block"
        style={{
          backgroundImage:
            "radial-gradient(rgba(245, 158, 11, 0.45) 1.25px, transparent 1.25px)",
          backgroundSize: "28px 28px",
          maskImage,
          WebkitMaskImage: maskImage,
          opacity: gridActive ? 1 : 0,
        }}
      />

      {/* Bottom vignette fade for seamless section transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050507] to-transparent"
      />

      {/* Main Centered-Asymmetric Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 sm:px-10 lg:px-12">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 font-mono text-xs uppercase tracking-widest text-[#F59E0B] sm:text-sm"
          >
            HITEN BHURANI // COMPUTER ENGINEER • FULL-STACK &amp; AI SYSTEMS
          </motion.p>

          {/* Headline with staggered word reveal */}
          <h1 className="font-syne text-4xl font-extrabold leading-[1.03] tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]">
            {HEADLINE_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.26em] inline-block overflow-hidden align-bottom pb-[0.06em]"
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
                    word === "outlast." ? "text-[#F59E0B]" : ""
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
            className="mt-10 flex flex-wrap items-center gap-4"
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
      </div>

      {/* Bottom Infinite-Scrolling Tech Stack Marquee */}
      <div className="relative z-10 mt-14 w-full border-y border-white/[0.06] bg-[#0D0D12]/40 py-3.5 backdrop-blur-xs">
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
