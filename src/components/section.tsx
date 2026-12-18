import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

/**
 * A page section with a left-aligned heading. The heading column sits beside
 * the content on wide screens and above it on small ones.
 */
export function Section({
  id,
  title,
  lede,
  children,
  className = "",
}: {
  id: string;
  title: string;
  lede?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`border-t border-line py-24 md:py-32 ${className}`}
    >
      <Container>
        <header className="mb-14 md:mb-20">
          <h2
            id={headingId}
            className="type-heading text-[2.5rem] font-semibold text-fg sm:text-5xl md:text-[4rem]"
          >
            {title}
          </h2>
          {lede ? (
            <p className="prose-measure mt-5 text-lg text-muted md:text-xl">{lede}</p>
          ) : null}
        </header>
        {children}
      </Container>
    </section>
  );
}
