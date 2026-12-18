import { Award, Briefcase, Clapperboard, GraduationCap } from "lucide-react";
import { timeline, type TimelineEntry } from "@/content/profile";
import { Section } from "./section";

function iconFor(entry: TimelineEntry) {
  if (entry.kind === "education") return GraduationCap;
  if (entry.kind === "certification") return Award;
  return entry.org.includes("Studio") ? Clapperboard : Briefcase;
}

function Track({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <div>
      <h3 className="type-heading text-2xl font-semibold text-fg">{title}</h3>
      <ol className="relative mt-8 space-y-10 border-l border-line pl-8">
        {entries.map((entry) => {
          const Icon = iconFor(entry);
          const current = entry.period?.includes("now");
          return (
            <li key={`${entry.title}-${entry.org}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[3.05rem] top-0 grid size-9 place-items-center rounded-full ring-4 ring-ink ${
                  current ? "bg-signal text-on-signal" : "bg-raised text-muted ring-offset-0"
                }`}
              >
                <Icon className="size-4" />
              </span>
              {entry.period ? (
                <p className={`text-[15px] ${current ? "text-signal-text" : "text-muted"}`}>{entry.period}</p>
              ) : null}
              <p className="type-heading mt-1 text-xl font-semibold text-fg md:text-[1.375rem]">{entry.title}</p>
              <p className="mt-0.5 text-fg/80">{entry.org}</p>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted">{entry.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Experience() {
  const work = timeline.filter((t) => t.kind === "work");
  const learning = timeline.filter((t) => t.kind !== "work");

  return (
    <Section
      id="experience"
      title="Experience and education"
      lede="Where I've worked and what I've studied."
    >
      <div className="grid gap-16 md:grid-cols-2 md:gap-12 lg:gap-20">
        <Track title="Work" entries={work} />
        <Track title="Education and certification" entries={learning} />
      </div>
    </Section>
  );
}
