"use client";

import { useEffect } from "react";
import { SkillIcon } from "@/components/skill-icon";
import { allSkills } from "@/content/portfolio";
import { startPageEffects } from "@/lib/page-effects";

/** The floating skill tiles. startPageEffects() positions them on every frame. */
export function SkillGlobe() {
  useEffect(() => startPageEffects(), []);
  return (
    <div id="layer" aria-hidden="true">
      <div id="ring" />
      <div id="tip" />
      {allSkills.map((s) => (
        <SkillIcon key={s.name} skill={s} title={s.name} style={{ visibility: "hidden" }} />
      ))}
    </div>
  );
}
