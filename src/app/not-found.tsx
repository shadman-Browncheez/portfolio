import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="type-display text-[8rem] font-bold text-signal-text">404</p>
        <h1 className="type-heading mt-4 text-3xl font-semibold text-fg">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-muted">The link may be old or mistyped.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-signal px-6 py-3 font-medium text-on-signal"
        >
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
