"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Copying is blocked, select it above");
    }
    setTimeout(() => setLabel("Copy email address"), 2000);
  }

  return (
    <button className="btn" type="button" onClick={copy}>
      {label}
    </button>
  );
}
