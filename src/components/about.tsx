import { about } from "@/content/profile";
import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div className="prose-measure space-y-6 text-lg leading-[1.7] text-fg/90 md:text-xl md:leading-[1.65]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <div className="space-y-10">
          <dl className="divide-y divide-line border-y border-line">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-4">
                <dt className="text-muted">{fact.label}</dt>
                <dd className="text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <blockquote className="relative rounded-3xl bg-raised p-7 ring-1 ring-line">
            <p className="text-lg leading-relaxed text-fg">{about.goal}</p>
            <footer className="mt-4 text-[15px] text-muted">Where I&apos;m heading</footer>
          </blockquote>
        </div>
      </div>
    </Section>
  );
}
