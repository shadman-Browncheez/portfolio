import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="text-[7rem] leading-none text-[var(--hot)] [font-family:var(--font-display)]">404</p>
        <h1 className="mt-6! text-3xl">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-[var(--dim)]">The link may be old or mistyped.</p>
        <Link
          href="/"
          className="btn go mt-8"
        >
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
