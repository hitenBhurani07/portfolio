"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { ResumeModal } from "@/components/ResumeModal";

const CONTACT_EMAIL = "hitenbhurani07@gmail.com";

/**
 * High-conversion contact section with direct action cards and a
 * zero-backend Direct Dispatch message terminal.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [dispatchReady, setDispatchReady] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (
      !trimmed.name ||
      !trimmed.email ||
      !trimmed.subject ||
      !trimmed.message
    ) {
      return;
    }

    setDispatchReady(true);
  };

  const emailBody = `From: ${formData.name.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`;
  const encodedSubject = encodeURIComponent(formData.subject.trim());
  const encodedEmailBody = encodeURIComponent(emailBody);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${encodedSubject}&body=${encodedEmailBody}`;
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedEmailBody}`;
  const whatsappUrl = `https://wa.me/918446165674?text=${encodeURIComponent(
    `Hi Hiten,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nSubject: ${formData.subject.trim()}\n\n${formData.message.trim()}`
  )}`;

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto w-full max-w-[1360px] scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          04 // INITIATE CONTACT
        </p>
        <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Let&apos;s build something that matters
          <span className="text-accent">.</span>
        </h2>
      </motion.div>

      {/* Obsidian Outer Frame with Radial Amber Glow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-border bg-surface-elevated p-6 shadow-2xl md:p-10"
      >
        {/* Subtle Background Radial Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct High-Conversion Action Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* 1. Email Card */}
            <div
              data-cursor="COPY"
              role="button"
              tabIndex={0}
              onClick={handleCopyEmail}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCopyEmail();
                }
              }}
              className="group relative cursor-pointer rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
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
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-border bg-background p-2 text-muted transition-all duration-200 group-hover:border-accent group-hover:text-accent">
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    onClick={(e) => e.stopPropagation()}
                    aria-label="Open email client"
                    className="rounded-lg border border-border bg-background p-2 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-contrast hover:shadow-[0_4px_14px_color-mix(in_srgb,var(--accent)_35%,transparent)]"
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
            <div className="rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:border-accent/60">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/60 text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    WhatsApp &amp; Direct Call
                  </p>
                  <p className="mt-0.5 font-mono text-sm text-foreground">
                    Instant message or voice call
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/918446165674"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-contrast hover:shadow-[0_6px_20px_color-mix(in_srgb,var(--accent)_30%,transparent)]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="tel:+918446165674"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-contrast hover:shadow-[0_6px_20px_color-mix(in_srgb,var(--accent)_30%,transparent)]"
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
              className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:border-accent/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/60 font-mono text-xs font-semibold text-accent">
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

              <ArrowRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-accent" />
            </a>

            {/* 4. Resume High-Contrast Accent Card */}
            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              className="group flex w-full items-center justify-between rounded-2xl border border-accent/45 bg-accent/10 p-5 text-left transition-all duration-200 hover:border-accent hover:bg-accent/15"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-contrast">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    Curriculum Vitae
                  </p>
                  <p className="mt-0.5 font-syne text-base font-bold text-foreground">
                    Request Resume Access
                  </p>
                </div>
              </div>

              <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Right Column: Zero-Backend Direct Dispatch Terminal */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 md:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-3.5">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  &gt;_ message_terminal.tx
                </span>
                <span className="font-mono text-[11px] text-accent">
                  {dispatchReady ? "DISPATCH // READY" : "ZERO-BACKEND // DIRECT"}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {!dispatchReady ? (
                  <motion.form
                    key="compose-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSubmit}
                    className="flex flex-1 flex-col justify-between"
                  >
                    <div className="space-y-4">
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
                            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none"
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
                            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none"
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
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none"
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
                          className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <MagneticButton>
                        <button
                          type="submit"
                          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-contrast shadow-[0_0_25px_color-mix(in_srgb,var(--accent)_30%,transparent)] transition-all duration-200 hover:opacity-95"
                        >
                          <span>Transmit Message</span>
                          <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </MagneticButton>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="dispatch-channels"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <h3 className="font-syne text-2xl font-bold tracking-tight text-foreground">
                        Select Dispatch Channel
                      </h3>
                      <p className="mt-1.5 text-sm text-muted">
                        Your message is packaged and ready. Choose how you want
                        to send it directly:
                      </p>

                      {/* Brief Preview */}
                      <div className="mt-4 rounded-xl border border-border bg-surface-elevated p-4 font-mono text-xs">
                        <div className="text-[10px] uppercase tracking-widest text-accent">
                          SUBJECT PREVIEW
                        </div>
                        <div className="mt-1 truncate font-medium text-foreground">
                          {formData.subject}
                        </div>
                        <div className="mt-1 text-[11px] text-muted">
                          From: {formData.name} ({formData.email})
                        </div>
                      </div>

                      {/* 3 Pre-filled Dispatch Buttons */}
                      <div className="mt-5 flex flex-col gap-3">
                        {/* 1. Primary Accent Button: Send via Gmail */}
                        <a
                          href={gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-between rounded-xl bg-accent px-4 py-3.5 text-sm font-semibold text-accent-contrast shadow-[0_0_25px_color-mix(in_srgb,var(--accent)_28%,transparent)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Mail className="h-4 w-4" />
                            <span>Send via Gmail</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>

                        {/* 2. Secondary Surface Button: Open Default Mail App */}
                        <a
                          href={mailtoUrl}
                          className="inline-flex w-full items-center justify-between rounded-xl border border-border bg-surface-elevated px-4 py-3.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Mail className="h-4 w-4 text-accent" />
                            <span>Open Default Mail App</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-muted" />
                        </a>

                        {/* 3. Outline Button: Send via WhatsApp */}
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-between rounded-xl border border-border bg-background px-4 py-3.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <MessageSquare className="h-4 w-4 text-accent" />
                            <span>Send via WhatsApp</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-muted" />
                        </a>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() => setDispatchReady(false)}
                        className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Edit Message</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
