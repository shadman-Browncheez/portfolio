import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, FileText, GitFork, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import {
  caseStudies,
  featuredProjects,
  profile,
  research,
  type Project,
} from "@/content/profile";
import { getGitHubData, indexRepos, type Repo } from "@/lib/github";
import { ProjectMedia } from "./project-media";
import { Section } from "./section";

const repoUrl = (repo: string) => `https://github.com/${profile.githubUser}/${repo}`;

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

function RepoMeta({ stats }: { stats?: Repo }) {
  if (!stats) return null;
  const items: ReactNode[] = [];
  if (stats.stars > 0) {
    items.push(
      <span key="stars" className="inline-flex items-center gap-1.5">
        <Star className="size-4" aria-hidden="true" />
        {stats.stars} {stats.stars === 1 ? "star" : "stars"}
      </span>,
    );
  }
  if (stats.forks > 0) {
    items.push(
      <span key="forks" className="inline-flex items-center gap-1.5">
        <GitFork className="size-4" aria-hidden="true" />
        {stats.forks} {stats.forks === 1 ? "fork" : "forks"}
      </span>,
    );
  }
  if (stats.pushedAt) {
    items.push(
      <span key="updated">Updated {monthYear.format(new Date(stats.pushedAt))}</span>,
    );
  }
  if (items.length === 0) return null;
  return <div className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted">{items}</div>;
}

function ProjectRow({ project, index, stats }: { project: Project; index: number; stats?: Repo }) {
  const flip = index % 2 === 1;
  const demo = project.demo ?? stats?.homepage ?? undefined;

  return (
    <article
      aria-labelledby={`project-${project.repo}`}
      className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14"
    >
      <div className={`lg:sticky lg:top-28 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ProjectMedia project={project} priority={index === 0} />
      </div>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="text-[15px] text-muted">{project.context}</p>
        <h3
          id={`project-${project.repo}`}
          className="type-heading mt-3 text-[2rem] font-semibold text-fg md:text-[2.5rem]"
        >
          {project.name}
        </h3>
        <p className="mt-2 text-lg text-fg/90">{project.tagline}</p>
        <p className="mt-5 leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-6 space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-fg/90">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-tide" />
              {h}
            </li>
          ))}
        </ul>

        {project.role ? (
          <p className="mt-6 border-l-2 border-signal pl-4 text-[15px] text-fg/90">{project.role}</p>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full bg-raised px-3 py-1 text-[14px] text-fg/85 ring-1 ring-line">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={stats?.url ?? repoUrl(project.repo)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-medium text-fg transition-colors hover:bg-raised"
          >
            <SiGithub className="size-4" aria-hidden="true" />
            View the code
            <span className="sr-only"> for {project.name} on GitHub</span>
          </a>
          {demo ? (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-signal-text underline-offset-4 hover:underline"
            >
              Open the live demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
          <RepoMeta stats={stats} />
        </div>
      </div>
    </article>
  );
}

export async function Projects() {
  const data = await getGitHubData();
  const repos = indexRepos(data.repos);

  return (
    <Section
      id="work"
      title="Selected work"
      lede="Projects from my GitHub: web and desktop apps, a graphics scene, and the planning work behind software. Most were built with classmates at AIUB, and I say what my part was where it matters."
    >
      <div className="space-y-24 md:space-y-32">
        {featuredProjects.map((project, i) => (
          <ProjectRow
            key={project.repo}
            project={project}
            index={i}
            stats={repos.get(project.repo.toLowerCase())}
          />
        ))}
      </div>

      <div className="mt-28 md:mt-36">
        <h3 className="type-heading text-3xl font-semibold text-fg md:text-[2.5rem]">
          Planning and engineering documents
        </h3>
        <p className="prose-measure mt-4 text-muted">
          Software is more than code. These two repositories hold the full plans and reports, with
          diagrams.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {caseStudies.map((study) => (
            <article
              key={study.repo}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-raised/50 transition-colors hover:border-line-strong"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-white">
                <Image
                  src={study.image.src}
                  alt={study.image.alt}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h4 className="type-heading text-2xl font-semibold text-fg">{study.name}</h4>
                <p className="mt-3 leading-relaxed text-muted">{study.description}</p>
                <p className="mt-4 text-[15px] text-fg/90">{study.role}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
                  {study.tags.map((t) => (
                    <li key={t} className="rounded-full px-3 py-1 text-[14px] text-fg/85 ring-1 ring-line">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-7">
                  {study.document ? (
                    <a
                      href={study.document.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-signal-text underline-offset-4 hover:underline"
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      {study.document.label}
                    </a>
                  ) : null}
                  <a
                    href={repoUrl(study.repo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-fg underline-offset-4 hover:underline"
                  >
                    <SiGithub className="size-4" aria-hidden="true" />
                    Repository
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-24 grid gap-8 rounded-[22px] border border-dashed border-line-strong p-6 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-12 md:p-10">
        <div>
          <h3 className="type-heading text-2xl font-semibold text-fg">Machine learning and research</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Work I&apos;ve done outside the web. There&apos;s no public repository for these yet.
          </p>
        </div>
        <ul className="divide-y divide-line">
          {research.map((r) => (
            <li key={r.name} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <span className="font-medium text-fg">{r.name}</span>
              <span className="text-[15px] text-muted sm:text-right">{r.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
