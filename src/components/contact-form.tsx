"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; email: string }
  | { state: "error"; message: string; field?: string };

const fieldClass =
  "mt-2 w-full rounded-2xl border border-line bg-ink/60 px-4 py-3.5 text-fg placeholder:text-muted/70 transition-colors focus:border-signal focus:outline-none aria-[invalid=true]:border-rose-400";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ state: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        field?: string;
      };
      if (!res.ok || !json.ok) {
        setStatus({
          state: "error",
          message: json.error ?? "Your message couldn't be sent. Try again in a moment.",
          field: json.field,
        });
        if (json.field) form.querySelector<HTMLElement>(`[name="${json.field}"]`)?.focus();
        return;
      }
      setStatus({ state: "sent", email: data.email });
      form.reset();
    } catch {
      setStatus({
        state: "error",
        message: "You seem to be offline. Check your connection and try again.",
      });
    }
  }

  if (status.state === "sent") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-start justify-center rounded-[22px] border border-line bg-raised p-8 md:p-10"
      >
        <CircleCheck className="size-8 text-tide" aria-hidden="true" />
        <p className="type-heading mt-5 text-3xl font-semibold text-fg">Message sent</p>
        <p className="mt-3 text-muted">
          Thanks for reaching out. I&apos;ll reply to {status.email} as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-7 rounded-full border border-line-strong px-5 py-2.5 font-medium text-fg transition-colors hover:bg-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status.state === "sending";
  const fieldError = status.state === "error" ? status.field : undefined;

  return (
    <form
      onSubmit={onSubmit}
      className="relative rounded-[22px] border border-line bg-raised p-6 md:p-9"
      aria-describedby="contact-status"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[15px] font-medium text-fg">Your name</span>
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Jane Doe"
            aria-invalid={fieldError === "name" || undefined}
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="text-[15px] font-medium text-fg">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={fieldError === "email" || undefined}
            className={fieldClass}
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[15px] font-medium text-fg">Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          placeholder="Tell me about the project, the role or the idea."
          aria-invalid={fieldError === "message" || undefined}
          className={`${fieldClass} resize-y`}
        />
      </label>

      {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-status" aria-live="polite" className="min-h-6 text-[15px]">
          {status.state === "error" ? (
            <span className="inline-flex items-start gap-2 text-rose-400 [.light_&]:text-rose-700">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {status.message}
            </span>
          ) : (
            <span className="text-muted">Your message goes straight to my inbox.</span>
          )}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-on-signal transition-transform duration-200 ease-out-soft hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70"
        >
          {sending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              Send message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
