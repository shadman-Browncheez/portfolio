"use client";

import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/content/profile";
import { CaseWorkflow } from "./case-workflow";

/** Screenshot in a device-like bezel. Projects with a second image get a toggle. */
export function ProjectMedia({ project, priority = false }: { project: Project; priority?: boolean }) {
  const [alt, setAlt] = useState(false);
  const image = alt && project.altImage ? project.altImage : project.image;

  return (
    <div className="group/media relative rounded-[22px] border border-line bg-sunken p-2 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.55)] md:p-2.5">
      <div className="relative overflow-hidden rounded-[16px] bg-raised">
        {image ? (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full transition-transform duration-700 ease-out-soft group-hover/media:scale-[1.015]"
          />
        ) : project.visual === "case-workflow" ? (
          <CaseWorkflow />
        ) : null}
      </div>

      {project.altImage ? (
        <button
          type="button"
          onClick={() => setAlt((v) => !v)}
          aria-pressed={alt}
          className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-[15px] font-medium text-fg ring-1 ring-line-strong backdrop-blur transition-transform hover:-translate-y-0.5"
        >
          {alt ? (
            <>
              <Sun className="size-4" aria-hidden="true" /> Switch to day
            </>
          ) : (
            <>
              <Moon className="size-4" aria-hidden="true" /> Switch to night
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}
