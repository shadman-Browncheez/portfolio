"use client";

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <h1 className="type-heading text-3xl font-semibold text-fg">
          Something went wrong loading this page
        </h1>
        <p className="mt-3 text-muted">Try again. If it keeps happening, reload the page.</p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-8 rounded-full bg-signal px-6 py-3 font-medium text-on-signal"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
