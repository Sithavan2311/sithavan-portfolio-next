"use client";

import { useState } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const RECIPIENT_EMAIL = "sithavan2311@gmail.com";

function validateForm(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.name = "Please enter your name (2 to 100 characters).";
  }
  if (trimmedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }
  if (trimmedMessage.length < 10 || trimmedMessage.length > 1500) {
    errors.message = "Please enter a short message (10 to 1500 characters).";
  }
  return errors;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "info" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const triggerMailtoFallback = (reasonText: string) => {
    window.location.href = buildMailtoHref();
    setStatus({
      kind: "info",
      text: `${reasonText} Your default email application was opened with a draft to ${RECIPIENT_EMAIL}, or you can copy the message below.`,
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    const validationErrors = validateForm(name, email, message);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        kind: "error",
        text: "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; fallback?: string; error?: string }
        | null;

      if (response.ok && payload?.ok) {
        setName("");
        setEmail("");
        setMessage("");
        setStatus({
          kind: "success",
          text: `Your message was sent to ${RECIPIENT_EMAIL}. Thank you for reaching out.`,
        });
        return;
      }

      if (response.status === 503 || response.status === 404 || response.status === 405 || payload?.fallback === "mailto") {
        triggerMailtoFallback("Server email delivery is not configured on this environment.");
        return;
      }

      setStatus({
        kind: "error",
        text: payload?.error || "Unable to send your message right now. Please try emailing directly.",
      });
    } catch {
      triggerMailtoFallback("Could not reach the server endpoint.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyFallback = async () => {
    const payload = `To: ${RECIPIENT_EMAIL}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setStatus({
        kind: "info",
        text: `Copied your message and ${RECIPIENT_EMAIL} to the clipboard.`,
      });
    } catch {
      setStatus({
        kind: "error",
        text: `Could not access the clipboard automatically. Please email ${RECIPIENT_EMAIL} directly.`,
      });
    }
  };

  return (
    <div className="interactive-card rounded-2xl border border-blue-200/80 p-6">
      <h3 className="text-lg font-semibold text-[#0f294a]">Send an Inquiry</h3>
      <p className="mt-1 text-sm text-slate-600">
        Validates your message and submits via{" "}
        <code className="rounded bg-blue-50 px-1 py-0.5 text-xs text-[#0f294a]">/api/contact</code> when configured, or
        opens a pre-filled email draft to{" "}
        <a
          href={`mailto:${RECIPIENT_EMAIL}`}
          className="interactive-link inline-block rounded font-medium text-blue-700 underline underline-offset-2 hover:text-[#0f294a]"
        >
          {RECIPIENT_EMAIL}
        </a>
        .
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="e.g. Priya Sharma"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-blue-700"
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
            Your Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="e.g. priya@company.com"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-blue-700"
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            maxLength={1500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Hi Sithavan, I would like to discuss a Junior Software Engineer, QA Automation, or freelance project..."
            className="mt-1.5 w-full resize-y rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-blue-700"
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-800 bg-gradient-to-b from-blue-700 to-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white hover:from-blue-600 hover:to-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send / Open Draft"}
          </button>
          <button
            type="button"
            onClick={handleCopyFallback}
            className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-4 py-2.5 text-sm font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
          >
            {copied ? "Copied Details" : "Copy Email & Message"}
          </button>
        </div>

        {status && (
          <div
            role={status.kind === "error" ? "alert" : "status"}
            className={`rounded-md border px-3.5 py-2.5 text-sm ${
              status.kind === "error"
                ? "border-red-300 bg-red-50 text-red-900"
                : status.kind === "success"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                  : "border-sky-200 bg-sky-50 text-slate-900"
            }`}
          >
            {status.text}
          </div>
        )}
      </form>
    </div>
  );
}
