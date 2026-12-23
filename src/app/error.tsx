"use client";

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <h1 className="text-3xl">
          Something went wrong loading this page
        </h1>
        <p className="mt-3 text-[var(--dim)]">Try again. If it keeps happening, reload the page.</p>
        <button
          type="button"
          onClick={() => retry()}
          className="btn go mt-8"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
