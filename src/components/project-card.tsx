"use client";

import Image from "next/image";
import { useState } from "react";
import type { Work } from "@/content/portfolio";

const workflow = [
  ["Report filed", "M6 2h8l4 4v16H6zM9 11h6M9 15h6"],
  ["Evidence attached", "M20 11l-8 8a5 5 0 0 1-7-7l8-8a3 3 0 0 1 5 5l-8 8a1 1 0 0 1-2-2l7-7"],
  ["Investigator assigned", "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5"],
  ["Status logged", "M4 12l5 5L20 6"],
];

export function ProjectCard({ work }: { work: Work }) {
  const [night, setNight] = useState(false);
  const pictures = [work.image, work.nightImage].filter((p) => p !== undefined);
  return (
    <article className="card">
      <div className={night ? "pic night" : "pic"}>
        {pictures.map((p) => (
          <Image key={p.src} src={p.src} alt={p.alt} width={1200} height={750} sizes="(max-width: 760px) 100vw, 590px" />
        ))}
        {pictures.length === 0 && (
          <div className="flow">
            {workflow.map(([label, path]) => (
              <div key={label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={path} />
                </svg>
                {label}
              </div>
            ))}
          </div>
        )}
        {work.nightImage && (
          <button className="btn" type="button" onClick={() => setNight(!night)}>
            {night ? "Show day" : "Show night"}
          </button>
        )}
      </div>
      <div className="body">
        <h3>{work.name}</h3>
        <p>{work.text}</p>
        <small>{work.by}</small>
        <ul className="tags">
          {work.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {work.more && (
          <details>
            <summary>How it works</summary>
            <ul>
              {work.more.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </details>
        )}
        <a className="btn" href={work.href}>
          {work.linkLabel}
        </a>
      </div>
    </article>
  );
}
