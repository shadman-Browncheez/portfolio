import { skillGroups } from "@/content/profile";
import { SkillGlyph } from "./icons";
import { Section } from "./section";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills and tools"
      lede="The stack I ship with at work, plus the languages and tools from my coursework and side projects."
    >
      <div className="divide-y divide-line border-y border-line">
        {skillGroups.map((group, index) => (
          <div
            key={group.title}
            className="grid gap-6 py-9 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-12 md:py-11"
          >
            <div>
              <h3 className="type-heading text-2xl font-semibold text-fg md:text-[1.75rem]">
                {group.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{group.summary}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2.5" aria-label={`${group.title} skills`}>
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className={`group inline-flex items-center gap-2.5 rounded-full border py-2 pl-3 pr-4 text-[15px] transition-colors duration-200 ${
                    index === 0
                      ? "border-line-strong bg-raised text-fg"
                      : "border-line text-fg/90 hover:border-line-strong"
                  }`}
                >
                  <SkillGlyph
                    icon={skill.icon}
                    className="size-[18px] shrink-0 text-muted transition-colors group-hover:text-signal-text"
                  />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
