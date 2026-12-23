"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ResumeModal } from "@/components/ResumeModal";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/CommandPalette";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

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
 * Floating glassmorphic command navbar fixed at the top center.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    smoothScrollTo(href);
  };

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0D0D12]/75 px-5 py-2.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
      >
        {/* Left: Monogram */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="font-syne text-lg font-bold tracking-tight text-foreground transition-opacity hover:opacity-85"
        >
          HB<span className="text-[#F59E0B]">.</span>
        </a>

        {/* Center: Desktop anchor links */}
        <ul className="hidden md:flex items-center gap-7">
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

        {/* Right: Status badge, Resume CTA, and Mobile menu toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available • 2027</span>
          </div>

          <button
            type="button"
            onClick={() => setResumeModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors duration-200 hover:border-[#F59E0B] hover:text-[#F59E0B]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT))
            }
            aria-label="Open command palette"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
          >
            <span>⌘K</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-full border border-white/10 bg-white/5 p-1.5 text-foreground transition-colors hover:border-[#F59E0B]/50 hover:text-[#F59E0B]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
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
            className="mt-2.5 rounded-2xl border border-white/10 bg-[#0D0D12]/90 p-4 backdrop-blur-md shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#F59E0B]/70">
                      {link.href}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex sm:hidden items-center gap-2 border-t border-white/10 pt-3 px-2 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Available • 2027</span>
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
