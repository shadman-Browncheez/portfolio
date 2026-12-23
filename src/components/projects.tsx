"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ProjectCard } from "@/components/project-card";
import { projects, reports, research } from "@/content/portfolio";

/** Projects stay folded behind one button until a visitor asks for them. */
export function Projects() {
  const [open, setOpen] = useState(false);
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const showButton = useRef<HTMLButtonElement>(null);

  // Links marked data-open-projects (such as the one in the hero) open the list too.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("[data-open-projects]")) setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function show() {
    flushSync(() => setOpen(true));
    title.current?.focus({ preventScroll: true });
  }

  function hide() {
    flushSync(() => setOpen(false));
    section.current?.scrollIntoView();
    showButton.current?.focus({ preventScroll: true });
  }

  return (
    <section id="projects" ref={section}>
      <h2 ref={title} tabIndex={-1} style={{ outline: 0 }}>
        Projects
      </h2>
      <div className="peek" hidden={open}>
        <div className="fan" aria-hidden="true">
          {["quiz", "airport-day", "airport-night"].map((n) => (
            <Image key={n} src={`/projects/${n}.png`} alt="" width={820} height={512} sizes="340px" />
          ))}
        </div>
        <div>
          <h3>Web apps, desktop software, graphics and research</h3>
          <p>
            {projects.length} builds with source code, {reports.length} engineering reports and {research.length}{" "}
            research projects.
          </p>
          <button
            ref={showButton}
            className="btn go"
            type="button"
            aria-expanded={open}
            aria-controls="allwork"
            onClick={show}
          >
            Show all projects
          </button>
        </div>
      </div>
      <div id="allwork" className="in2" hidden={!open}>
        <div id="work">
          {projects.map((p) => (
            <ProjectCard key={p.name} work={p} />
          ))}
        </div>
        <h3 className="sub">Planning and engineering reports</h3>
        <div id="cases">
          {reports.map((p) => (
            <ProjectCard key={p.name} work={p} />
          ))}
        </div>
        <h3 className="sub">Research and data work</h3>
        <div className="lab">
          {research.map((r) => (
            <div key={r.name}>
              <h3>{r.name}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
        <button className="btn" type="button" id="less" onClick={hide}>
          Hide projects
        </button>
      </div>
    </section>
  );
}
