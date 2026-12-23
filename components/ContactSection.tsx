"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { ResumeModal } from "@/components/ResumeModal";

const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/hitenbhurani07@gmail.com";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

/**
 * High-conversion contact section with direct action cards and a
 * Formspree-wired message terminal.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hitenbhurani07@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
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
          subject: formData.subject,
          message: formData.message,
          _subject: "Portfolio Contact: " + formData.subject,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.message ||
            "Transmission failed. Please use direct email or WhatsApp."
        );
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Transmission failed. Please try again."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
          04 // INITIATE CONTACT
        </p>
        <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Let&apos;s build something that matters
          <span className="text-[#F59E0B]">.</span>
        </h2>
      </motion.div>

      {/* Obsidian Outer Frame with Radial Amber Glow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#07070A] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] md:p-10"
      >
        {/* Subtle Background Radial Amber Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#F59E0B]/10 blur-[120px]"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct High-Conversion Action Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* 1. Email Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={handleCopyEmail}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCopyEmail();
                }
              }}
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-[#0D0D12] p-5 transition-all duration-200 hover:border-[#F59E0B]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]/60"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F59E0B]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      Email (Click to Copy)
                    </p>
                    <p className="mt-0.5 font-mono text-sm text-foreground">
                      hitenbhurani07@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-muted transition-colors group-hover:text-[#F59E0B]">
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <a
                    href="mailto:hitenbhurani07@gmail.com"
                    onClick={(e) => e.stopPropagation()}
                    aria-label="Open email client"
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-muted transition-colors hover:border-[#F59E0B]/50 hover:text-[#F59E0B]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400"
                  >
                    <Check className="h-3 w-3" />
                    <span>Copied to clipboard</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. WhatsApp & Direct Call Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0D0D12] p-5 transition-all duration-200 hover:border-[#F59E0B]/50">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F59E0B]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    WhatsApp &amp; Direct Call
                  </p>
                  <p className="mt-0.5 font-mono text-sm text-foreground">
                    +91 84461 65674
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href="https://wa.me/918446165674"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="tel:+918446165674"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call</span>
                </a>
              </div>
            </div>

            {/* 3. LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/hitenbhurani/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D0D12] p-5 transition-all duration-200 hover:border-[#F59E0B]/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] font-mono text-xs font-semibold text-[#F59E0B]">
                  in
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 font-mono text-sm text-foreground">
                    linkedin.com/in/hitenbhurani
                  </p>
                </div>
              </div>

              <ArrowRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#F59E0B]" />
            </a>

            {/* 4. Resume High-Contrast Amber Card */}
            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              className="group flex w-full items-center justify-between rounded-2xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-5 text-left transition-all duration-200 hover:border-[#F59E0B] hover:bg-[#F59E0B]/15"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B] text-[#050507]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B]">
                    Curriculum Vitae
                  </p>
                  <p className="mt-0.5 font-syne text-base font-bold text-foreground">
                    Request Resume Access
                  </p>
                </div>
              </div>

              <ArrowUpRight className="h-4 w-4 text-[#F59E0B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Right Column: Interactive Message Terminal Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#09090D] p-6 md:p-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    &gt;_ message_terminal.tx
                  </span>
                  <span className="font-mono text-[11px] text-[#F59E0B]">
                    TLS // DIRECT
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Ada Lovelace"
                      className="w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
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
                      className="w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Subject / Opportunity
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                    placeholder="2027 SWE Role / AI Systems Collaboration"
                    className="w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder="Tell me about the team, problem, or system you're building..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#050507] px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Status Feedback + Submit Button */}
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-h-[24px]">
                  {status === "success" && (
                    <p className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>Message transmitted successfully.</span>
                    </p>
                  )}
                  {status === "error" && (
                    <p className="inline-flex items-center gap-2 font-mono text-xs text-rose-400">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </p>
                  )}
                </div>

                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#050507] shadow-[0_0_25px_rgba(245,158,11,0.28)] transition-all duration-200 hover:bg-[#fbbf24] hover:shadow-[0_0_35px_rgba(245,158,11,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </motion.div>

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </section>
  );
}
