"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.querySelector<HTMLElement>("#top a, #top button")?.focus({ preventScroll: true });
      }}
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[15px] text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
      Back to top
    </button>
  );
}
