"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Moon,
  Sun,
  Grid2X2,
} from "lucide-react";
import { ResumeModal } from "@/components/ResumeModal";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/CommandPalette";
import { useTheme, type ThemeMode } from "@/components/ThemeProvider";
import { useSound } from "@/lib/soundEngine";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

const THEME_OPTIONS: { id: ThemeMode; label: string; icon: typeof Moon }[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "blueprint", label: "X-Ray", icon: Grid2X2 },
];

function smoothScrollTo(href: string) {
  if (href === "#top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const target = document.querySelector(href);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Floating glassmorphic command navbar with 3-way Reality Switcher.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { playClick } = useSound();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    smoothScrollTo(href);
  };

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 sm:top-5 sm:w-[calc(100%-2rem)]">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-2 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.22)] sm:gap-3 sm:px-5"
      >
        {/* Left: Monogram */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="font-syne text-lg font-bold tracking-tight text-foreground transition-opacity hover:opacity-85"
        >
          HB<span className="text-accent">.</span>
        </a>

        {/* Center: Desktop anchor links */}
        <ul className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: 3-Way Reality Switcher, Status, Resume, Command Palette */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* 3-Way Segmented Theme Toggle */}
          <div
            role="group"
            aria-label="Theme switcher"
            className="flex items-center rounded-full border border-border bg-background/70 p-0.5"
          >
            {THEME_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isActive = mounted && theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setTheme(opt.id);
                  }}
                  aria-label={`Switch to ${opt.label} theme`}
                  aria-pressed={isActive}
                  title={opt.label}
                  className={`relative flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] transition-colors ${
                    isActive
                      ? "text-accent-contrast font-semibold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-theme-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <Icon className="relative z-10 h-3 w-3" />
                  <span className="relative z-10 hidden sm:inline">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available • 2027</span>
          </div>

          <button
            type="button"
            onClick={() => setResumeModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT));
            }}
            aria-label="Open command palette"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <span>⌘K</span>
          </button>

          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-border bg-background/60 p-1.5 text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 rounded-2xl border border-border bg-surface/95 p-4 backdrop-blur-md shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-background/60 hover:text-foreground"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-accent">
                      {link.href}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3 px-2">
              <div className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Available • 2027</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  playClick();
                  window.dispatchEvent(
                    new CustomEvent(OPEN_COMMAND_PALETTE_EVENT)
                  );
                }}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <span>⌘K Search</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </header>
  );
}
