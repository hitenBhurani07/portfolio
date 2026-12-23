"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Search,
  Terminal,
} from "lucide-react";
import { useSound } from "@/lib/soundEngine";

type CommandGroup = "NAVIGATION" | "ACTIONS" | "SYSTEM";

interface CommandItem {
  id: string;
  group: CommandGroup;
  label: string;
  hint: string;
  keywords: string;
  kind: "scroll" | "external" | "copy" | "whoami";
  target?: string;
}

const COMMANDS: CommandItem[] = [
  // NAVIGATION
  {
    id: "nav-work",
    group: "NAVIGATION",
    label: "Jump to Flagship Work",
    hint: "#work",
    keywords: "work projects flagship architecture",
    kind: "scroll",
    target: "#work",
  },
  {
    id: "nav-systems",
    group: "NAVIGATION",
    label: "Jump to Technical Arsenal (Physics)",
    hint: "#systems",
    keywords: "systems arsenal physics stack skills",
    kind: "scroll",
    target: "#systems",
  },
  {
    id: "nav-journey",
    group: "NAVIGATION",
    label: "Jump to The Path",
    hint: "#journey",
    keywords: "journey path timeline education vesit",
    kind: "scroll",
    target: "#journey",
  },
  {
    id: "nav-contact",
    group: "NAVIGATION",
    label: "Jump to Contact Hub",
    hint: "#contact",
    keywords: "contact email whatsapp dispatch",
    kind: "scroll",
    target: "#contact",
  },

  // ACTIONS
  {
    id: "act-email",
    group: "ACTIONS",
    label: "Copy Email (hitenbhurani07@gmail.com)",
    hint: "clipboard",
    keywords: "copy email mail hitenbhurani07",
    kind: "copy",
    target: "hitenbhurani07@gmail.com",
  },
  {
    id: "act-github",
    group: "ACTIONS",
    label: "Open GitHub Profile",
    hint: "github.com",
    keywords: "github profile repos code",
    kind: "external",
    target: "https://github.com/hitenBhurani07",
  },
  {
    id: "act-linkedin",
    group: "ACTIONS",
    label: "Open LinkedIn Profile",
    hint: "linkedin.com",
    keywords: "linkedin profile network",
    kind: "external",
    target: "https://www.linkedin.com/in/hitenbhurani/",
  },
  {
    id: "act-doc-risk",
    group: "ACTIONS",
    label: "Inspect: Document Risk Intelligence",
    hint: "repo",
    keywords: "document risk intelligence fastapi llm",
    kind: "external",
    target: "https://github.com/hitenBhurani07/ai-document-review-platform",
  },
  {
    id: "act-analytics",
    group: "ACTIONS",
    label: "Inspect: Business Analytics Dashboard",
    hint: "repo",
    keywords: "business analytics dashboard mern invictus",
    kind: "external",
    target:
      "https://github.com/hitenBhurani07/Business-Analytics-Dashboard-SR-42-Invictus",
  },
  {
    id: "act-femcare",
    group: "ACTIONS",
    label: "Inspect: FemCare",
    hint: "repo",
    keywords: "femcare android java room sqlite",
    kind: "external",
    target: "https://github.com/hitenBhurani07/menstrual_tracker",
  },

  // SYSTEM
  {
    id: "sys-whoami",
    group: "SYSTEM",
    label: "whoami",
    hint: "telemetry",
    keywords: "whoami bio info status vesit",
    kind: "whoami",
  },
];

const GROUP_ORDER: CommandGroup[] = ["NAVIGATION", "ACTIONS", "SYSTEM"];

export const OPEN_COMMAND_PALETTE_EVENT = "hb:open-command-palette";

/**
 * Global Cmd+K / Ctrl+K interactive Command Palette.
 */
export function CommandPalette() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [showWhoami, setShowWhoami] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { playClick } = useSound();

  useEffect(() => {
    setMounted(true);
  }, []);

  const openPalette = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
    setShowWhoami(false);
  }, []);

  const closePalette = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Global Cmd+K / Ctrl+K + custom trigger listener
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => {
          if (!prev) {
            playClick();
            setQuery("");
            setSelectedIndex(0);
            setShowWhoami(false);
          }
          return !prev;
        });
      }
    };

    const handleCustomOpen = () => openPalette();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleCustomOpen);
    };
  }, [openPalette, playClick]);

  // Lock body scroll & autofocus input when open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeCommand = useCallback(
    async (item: CommandItem) => {
      if (item.kind === "scroll" && item.target) {
        closePalette();
        const el = document.querySelector(item.target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      if (item.kind === "external" && item.target) {
        closePalette();
        window.open(item.target, "_blank", "noopener,noreferrer");
        return;
      }

      if (item.kind === "copy" && item.target) {
        try {
          await navigator.clipboard.writeText(item.target);
          setCopiedNotice(true);
          setTimeout(() => setCopiedNotice(false), 1800);
        } catch {
          // Ignore clipboard error
        }
        return;
      }

      if (item.kind === "whoami") {
        setShowWhoami((prev) => !prev);
      }
    },
    [closePalette]
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
      return;
    }

    if (filteredCommands.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filteredCommands[selectedIndex];
      if (target) {
        void executeCommand(target);
      }
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closePalette}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Glass Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#09090D]/95 shadow-[0_32px_96px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#F59E0B]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search..."
                className="w-full bg-transparent font-mono text-sm text-foreground placeholder:text-muted/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted hover:text-foreground"
              >
                ESC
              </button>
            </div>

            {/* Inline Copied / whoami Banners */}
            {(copiedNotice || showWhoami) && (
              <div className="space-y-2 border-b border-white/10 bg-[#050507]/80 px-4 py-3">
                {copiedNotice && (
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>Copied hitenbhurani07@gmail.com to clipboard.</span>
                  </div>
                )}
                {showWhoami && (
                  <div className="flex items-start gap-2 font-mono text-xs leading-relaxed text-[#F59E0B]">
                    <Terminal className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      Hiten Bhurani // Final-Year B.E. Computer Engg (VESIT
                      Mumbai, 8.37 CGPA) • Full-Stack, AI &amp; Mobile Systems.
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Filtered Command Groups */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-muted">
                  No matching commands found.
                </div>
              ) : (
                GROUP_ORDER.map((group) => {
                  const items = filteredCommands.filter(
                    (c) => c.group === group
                  );
                  if (items.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted/70">
                        {group}
                      </div>
                      <div className="space-y-0.5">
                        {items.map((item) => {
                          const flatIdx = filteredCommands.indexOf(item);
                          const isSelected = flatIdx === selectedIndex;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setSelectedIndex(flatIdx)}
                              onClick={() => void executeCommand(item)}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                                isSelected
                                  ? "bg-[#F59E0B]/15 text-foreground"
                                  : "text-muted hover:bg-white/[0.04] hover:text-foreground"
                              }`}
                            >
                              <span className="flex items-center gap-2.5 text-sm">
                                {item.kind === "copy" ? (
                                  <Copy
                                    className={`h-3.5 w-3.5 ${
                                      isSelected
                                        ? "text-[#F59E0B]"
                                        : "text-muted"
                                    }`}
                                  />
                                ) : item.kind === "whoami" ? (
                                  <Terminal
                                    className={`h-3.5 w-3.5 ${
                                      isSelected
                                        ? "text-[#F59E0B]"
                                        : "text-muted"
                                    }`}
                                  />
                                ) : item.kind === "external" ? (
                                  <ArrowUpRight
                                    className={`h-3.5 w-3.5 ${
                                      isSelected
                                        ? "text-[#F59E0B]"
                                        : "text-muted"
                                    }`}
                                  />
                                ) : (
                                  <ArrowRight
                                    className={`h-3.5 w-3.5 ${
                                      isSelected
                                        ? "text-[#F59E0B]"
                                        : "text-muted"
                                    }`}
                                  />
                                )}
                                <span
                                  className={
                                    item.kind === "whoami" ? "font-mono" : ""
                                  }
                                >
                                  {item.label}
                                </span>
                              </span>

                              <span className="font-mono text-[10px] text-muted/70">
                                {item.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#050507]/60 px-4 py-2 font-mono text-[10px] text-muted/70">
              <span>↑↓ Navigate • ↵ Execute</span>
              <span>Cmd/Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
