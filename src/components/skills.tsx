"use client";

import { useState } from "react";
import { SkillIcon } from "@/components/skill-icon";
import { allSkills, skillGroups } from "@/content/portfolio";

const filters = ["All", ...Object.keys(skillGroups)];

export function Skills() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="skills">
      <div className="top">
        <h2>Skills and tools</h2>
        <div className="chips" role="group" aria-label="Filter skills">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      {/* page-effects.ts sets data-lit when a globe tile lands on its slot. */}
      <ul id="grid">
        {allSkills.map((s) => (
          <li key={s.name} data-off={filter !== "All" && s.group !== filter ? "" : undefined}>
            <SkillIcon skill={s} />
            {s.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
