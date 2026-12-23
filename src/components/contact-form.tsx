"use client";

import { useState, type FormEvent } from "react";

type Status = { state: "idle" | "sending" | "sent" | "error"; text: string };

/** Posts to /api/contact, which emails the message through Resend. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle", text: "" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending", text: "Sending your message." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; field?: string };
      if (!res.ok || !json.ok) {
        setStatus({ state: "error", text: json.error ?? "Your message couldn't be sent. Try again in a moment." });
        if (json.field) form.querySelector<HTMLElement>(`[name="${json.field}"]`)?.focus();
        return;
      }
      form.reset();
      setStatus({ state: "sent", text: `Message sent. I'll reply to ${data.email} as soon as I can.` });
    } catch {
      setStatus({ state: "error", text: "You seem to be offline. Check your connection and try again." });
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="who">Your name</label>
      <input id="who" name="name" required maxLength={100} autoComplete="name" />
      <label htmlFor="email">Your email</label>
      <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
      <label htmlFor="msg">Message</label>
      <textarea
        id="msg"
        name="message"
        required
        minLength={10}
        maxLength={5000}
        placeholder="What are you working on?"
      />
      {/* Hidden from people; bots fill it in and the API drops the message. */}
      <div className="trap" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" aria-label="Company" />
      </div>
      <div className="row" style={{ marginTop: 0 }}>
        <button className="btn go" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending" : "Send message"}
        </button>
      </div>
      <p id="said" role="status" className={status.state === "error" ? "bad" : undefined}>
        {status.text}
      </p>
    </form>
  );
}
