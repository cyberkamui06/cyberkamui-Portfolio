"use client";

import { useState, FormEvent } from "react";
import {
  Mail,
  Copy,
  Check,
  Send,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/config/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedbackMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedbackMessage(
          data.error || "Failed to send message. Please verify your inputs."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message || "Your message has been delivered to CyberKamui."
      );
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while sending your message. You can also email directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-borderSubtle bg-charcoal/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            05 // Get In Touch
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Contact &amp; Channels
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-400">
            Have a software project, technical collaboration, or security discussion in
            mind? Reach out directly via email or send a message below.
          </p>
        </MotionWrapper>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <MotionWrapper delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-borderSubtle bg-charcoal p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Direct Email
              </span>
              <a
                href={SITE_CONFIG.emailHref}
                className="mt-2 block break-all text-lg font-semibold text-zinc-100 transition-colors hover:text-accent"
              >
                {SITE_CONFIG.email}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-emerald-400"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send Direct Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-obsidian px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-borderSubtle bg-charcoal p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Verified Profiles
              </span>
              <ul className="mt-4 space-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="group flex items-center justify-between rounded-lg border border-zinc-800/90 bg-obsidian/70 px-4 py-3 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-400 transition-colors group-hover:text-accent">
                          <SocialIcon iconKey={social.iconKey} className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-zinc-200">
                            {social.name}
                          </p>
                          <p className="font-mono text-xs text-zinc-500">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.18} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-borderSubtle bg-charcoal p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-zinc-100">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Messages are dispatched directly to {SITE_CONFIG.email}.
              </p>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-zinc-800 bg-obsidian px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-zinc-800 bg-obsidian px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project inquiry, collaboration, or question"
                  className="mt-2 w-full rounded-lg border border-zinc-800 bg-obsidian px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-lg border border-zinc-800 bg-obsidian px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === "submitting" ? "Sending Message..." : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
