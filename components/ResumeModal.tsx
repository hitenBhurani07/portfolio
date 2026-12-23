"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Mail,
  MessageSquare,
  X,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL = "hitenbhurani07@gmail.com";
const SUBJECT = "Resume Request — Hiten Bhurani";
const BODY =
  "Hi Hiten,\n\nI came across your portfolio and would like to request your latest resume.\n\nRole / Company: \n\nThanks,";
const WHATSAPP_TEXT =
  "Hi Hiten, I saw your portfolio and would like to request your resume.";

const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
  SUBJECT
)}&body=${encodeURIComponent(BODY)}`;

const MAILTO_URL = `mailto:${EMAIL}?subject=${encodeURIComponent(
  SUBJECT
)}&body=${encodeURIComponent(BODY)}`;

const WHATSAPP_URL = `https://wa.me/918446165674?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

/**
 * Direct pre-filled resume request modal portaled to document.body
 * so ancestor transforms (e.g. Navbar) never clip or trap fixed positioning.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-2xl sm:p-7"
          >
            {/* Subtle top-right accent glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none -top-16 -right-16 absolute h-44 w-44 rounded-full bg-accent/15 blur-3xl"
            />

            {/* Header with prominent Close (X) button */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent/10 text-accent">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-accent">
                    PRIVACY-GATED // DIRECT COPY
                  </span>
                  <h2
                    id="resume-modal-title"
                    className="mt-0.5 font-syne text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                  >
                    Request Resume
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="relative z-10 mt-4 text-sm leading-relaxed text-muted">
              To keep my details private and send the most relevant version,
              request a direct copy via email or WhatsApp.
            </p>

            {/* Pre-filled Action Buttons */}
            <div className="relative z-10 mt-6 flex flex-col gap-3">
              {/* 1. Primary Accent Button: Request via Gmail */}
              <a
                href={GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between rounded-2xl bg-accent px-4 py-3.5 text-accent-contrast shadow-[0_0_25px_color-mix(in_srgb,var(--accent)_24%,transparent)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0" />
                  <div className="text-left">
                    <div className="text-sm font-semibold">
                      Request via Gmail
                    </div>
                    <div className="font-mono text-[10px] opacity-80">
                      Pre-filled compose in browser
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* 2. Secondary Surface Button: Open Default Mail App */}
              <a
                href={MAILTO_URL}
                className="group flex w-full items-center justify-between rounded-2xl border border-border bg-surface-elevated px-4 py-3.5 text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <div className="text-left">
                    <div className="text-sm font-medium">
                      Open Default Mail App
                    </div>
                    <div className="font-mono text-[10px] text-muted">
                      Launch system mail client
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
              </a>

              {/* 3. Outline Button: Request via WhatsApp */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between rounded-2xl border border-border bg-background px-4 py-3.5 text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 shrink-0 text-accent" />
                  <div className="text-left">
                    <div className="text-sm font-medium">
                      Request via WhatsApp
                    </div>
                    <div className="font-mono text-[10px] text-muted">
                      Quick direct message
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
