import type { CSSProperties } from "react";
import icons from "@/content/icons.json";
import type { Skill } from "@/content/portfolio";

/** One skill tile. Logos are Simple Icons (CC0); skills without one show text. */
export function SkillIcon({ skill, style, title }: { skill: Skill; style?: CSSProperties; title?: string }) {
  const path = (icons as Record<string, string>)[skill.icon];
  return (
    <span className="ic" style={{ color: skill.color, ...style }} data-name={title} aria-hidden="true">
      {path ? (
        <svg viewBox="0 0 24 24">
          <path d={path} />
        </svg>
      ) : (
        skill.icon
      )}
    </span>
  );
}
