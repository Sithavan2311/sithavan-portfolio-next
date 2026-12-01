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
  if (name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (message.trim().length < 10) {
    errors.message = "Please enter a short message (at least 10 characters).";
  }
  return errors;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ kind: "info" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    const validationErrors = validateForm(name, email, message);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        kind: "error",
        text: "Please fix the highlighted fields before opening your email client.",
      });
      return;
    }

    const mailtoHref = buildMailtoHref();
    window.location.href = mailtoHref;
    setStatus({
      kind: "info",
      text: `Your default email application was triggered with a draft to ${RECIPIENT_EMAIL}. Because no server-side email backend is configured on this site, please send the draft from your email client or copy the message below.`,
    });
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
    <div className="interactive-card rounded-xl border border-sky-200/80 bg-white p-6">
      <h3 className="text-lg font-semibold text-sky-800">Compose Email Inquiry</h3>
      <p className="mt-1 text-sm text-slate-600">
        This site does not have a backend mail server configured. Submitting validates your message and opens a
        pre-filled email draft to{" "}
        <a
          href={`mailto:${RECIPIENT_EMAIL}`}
          className="interactive-link inline-block rounded font-medium text-sky-700 underline underline-offset-2 hover:text-sky-800"
        >
          {RECIPIENT_EMAIL}
        </a>
        .
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="e.g. Priya Sharma"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="e.g. priya@company.com"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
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
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Hi Sithavan, I would like to discuss a Junior Software Engineer, QA Automation, or freelance project..."
            className="mt-1.5 w-full resize-y rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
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
            className="interactive-btn inline-flex items-center justify-center rounded-lg border border-sky-700 bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white hover:border-sky-800 hover:bg-sky-800 active:bg-sky-900"
          >
            Open Email Draft
          </button>
          <button
            type="button"
            onClick={handleCopyFallback}
            className="interactive-btn inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 active:bg-sky-100"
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
