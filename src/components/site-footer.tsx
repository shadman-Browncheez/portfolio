import { cacheLife } from "next/cache";
import { profile, socials } from "@/content/profile";
import { BackToTop } from "./back-to-top";
import { Container } from "./section";
import { SocialGlyph } from "./icons";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-muted">
          © <CurrentYear /> {profile.name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-2">
          <ul className="flex items-center gap-1" aria-label="Profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg"
                >
                  <SocialGlyph label={s.label} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="mx-2 h-6 w-px bg-line" />
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
