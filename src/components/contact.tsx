import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/content/profile";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { SocialGlyph } from "./icons";
import { Section } from "./section";

export function Contact() {
  return (
    <Section
      id="contact"
      title="Let's build something together"
      lede="I'm open to collaborations, freelance work and conversations about full-stack roles. Send a message here or email me directly."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col gap-10">
          <div>
            <p className="text-[15px] text-muted">Email</p>
            <a
              href={`mailto:${profile.email}`}
              className="type-heading mt-2 block break-all text-[1.65rem] font-semibold text-fg underline decoration-line-strong decoration-2 underline-offset-[6px] transition-colors hover:decoration-signal sm:text-3xl"
            >
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {socials
              .filter((s) => s.label !== "Email")
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-center gap-3">
                      <SocialGlyph label={s.label} className="size-5 text-muted group-hover:text-fg" />
                      <span className="font-medium text-fg">{s.label}</span>
                      <span className="hidden text-muted sm:inline">{s.handle}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
          </ul>

          <p className="text-[15px] text-muted">
            Based in {profile.location}, on Bangladesh time (GMT+6).
          </p>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
