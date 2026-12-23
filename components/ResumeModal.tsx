"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  FileText,
  Loader2,
  Send,
  X,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/hitenbhurani07@gmail.com";

type RequestStatus = "idle" | "submitting" | "success" | "error";

/**
 * Gated resume access modal that logs requests via FormSubmit.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [status, setStatus] = useState<RequestStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    purpose: "",
  });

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

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStatus("idle");
      setErrorMessage("");
    }, 250);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          companyOrPurpose: formData.purpose,
          _subject: "Portfolio Resume Access Request",
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.message || "Unable to submit request. Please try again."
        );
      }

      setStatus("success");
      setFormData({ name: "", email: "", purpose: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to submit request. Please try again."
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#09090D] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8)] sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="resume-modal-title"
                    className="font-syne text-xl font-bold tracking-tight text-foreground"
                  >
                    Request Resume Access
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="rounded-full border border-white/10 bg-white/5 p-1.5 text-muted transition-colors hover:border-[#F59E0B]/50 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              Resume is gated to prevent scraping. Enter your details below to
              receive a direct copy.
            </p>

            {status === "success" ? (
              <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] p-4">
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p className="font-mono text-xs leading-relaxed text-emerald-300">
                    Request logged. Hiten will share the resume directly to your
                    email.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-[#F59E0B]/50 hover:text-[#F59E0B]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="resume-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="resume-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-white/10 bg-[#050507] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="resume-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Work / Official Email
                  </label>
                  <input
                    id="resume-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="ada@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050507] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="resume-purpose"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Company or Purpose
                  </label>
                  <input
                    id="resume-purpose"
                    type="text"
                    required
                    value={formData.purpose}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        purpose: e.target.value,
                      }))
                    }
                    placeholder="Recruiting for 2027 SWE / Internship"
                    className="w-full rounded-xl border border-white/10 bg-[#050507] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>

                {status === "error" && (
                  <p className="inline-flex items-center gap-2 font-mono text-xs text-rose-400">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#050507] shadow-[0_0_25px_rgba(245,158,11,0.25)] transition-all hover:bg-[#fbbf24] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Logging Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Access</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
