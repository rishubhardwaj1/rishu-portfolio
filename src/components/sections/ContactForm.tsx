"use client";

import { useState } from "react";
import { profile } from "@/content";
import type { ContactFormState } from "@/types";
import Button from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

const INITIAL: ContactFormState = { name: "", email: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The message form: client-side validation, a single POST to
 * /api/contact, and explicit idle/sending/success/error states.
 * Errors render in an aria-live region so screen readers announce
 * them without focus games. Mail-unconfigured responses fall back
 * to a mailto: link rather than a dead end.
 */
export default function ContactForm() {
  const [values, setValues] = useState<ContactFormState>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const fieldClass =
    "w-full rounded border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors hover:border-line-strong focus:border-accent";

  function update<K extends keyof ContactFormState>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    // Validate before touching the network.
    if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!EMAIL_RE.test(values.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Something went wrong.");
      }

      setStatus("success");
      setValues(INITIAL);
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't send the message. Please email me directly instead.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-start justify-center rounded-lg border border-line bg-surface p-6 sm:p-8"
      >
        <span className="eyebrow">Message sent</span>
        <h3 className="mt-4 font-display text-2xl tracking-tight text-ink">
          Thanks — I'll be in touch soon.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
          Your message landed in my inbox. Expect a reply within 24 hours.
        </p>
        <Button
          variant="secondary"
          size="md"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 sm:p-8"
    >
      <h3 className="text-base font-semibold tracking-tight text-ink">
        Send a message
      </h3>
      <p className="mt-1 text-sm text-ink-muted">
        Three fields — that's it.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@company.com"
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="What are you building, and how can I help?"
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      {/* Error region — announced politely, no focus stealing. */}
      <div aria-live="polite" className="min-h-0">
        {error && (
          <p className="mt-4 rounded border border-line bg-surface-muted px-3 py-2 text-sm text-ink-secondary">
            {error}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-6">
        <Button type="submit" size="md" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-xs text-ink-muted">
          Or email{" "}
          <a
            href={`mailto:${profile.email}`}
            className="link-underline text-ink-secondary"
          >
            directly
          </a>
          .
        </p>
      </div>
    </form>
  );
}
