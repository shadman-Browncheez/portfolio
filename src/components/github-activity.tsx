import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { getGitHubData, languageBreakdown } from "@/lib/github";
import { ContributionGraph } from "./contribution-graph";
import { Section } from "./section";

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
const dayMonthYear = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const languageColors = ["var(--tide)", "var(--signal)", "#8fa2ff", "#e58fae", "#b6c0dc", "#7ccf8a"];

export async function GitHubActivity() {
  const data = await getGitHubData();
  const ownRepos = data.repos.filter(
    (r) => r.name.toLowerCase() !== profile.githubUser.toLowerCase(),
  );
  const languages = languageBreakdown(ownRepos);
  const totalStars = data.repos.reduce((sum, r) => sum + r.stars, 0);
  const recent = ownRepos
    .filter((r) => r.pushedAt)
    .sort((a, b) => (b.pushedAt ?? "").localeCompare(a.pushedAt ?? ""))
    .slice(0, 5);

  const stats = [
    { value: String(data.user.publicRepos), label: "Public repositories" },
    ...(data.contributions
      ? [{ value: String(data.contributions.total), label: "Contributions in the last year" }]
      : []),
    { value: String(languages.length), label: "Primary languages across repos" },
    ...(totalStars > 0 ? [{ value: String(totalStars), label: "Stars earned" }] : []),
    { value: monthYear.format(new Date(data.user.createdAt)), label: "On GitHub since" },
  ];

  return (
    <Section
      id="activity"
      title="On GitHub"
      lede="Pulled from the GitHub API and refreshed every few hours, so these numbers stay current without me touching the site."
    >
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-4">
        {stats.slice(0, 4).map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-2 bg-ink p-5 md:p-7">
            <dt className="text-[15px] leading-snug text-muted">{s.label}</dt>
            <dd className="type-display text-5xl font-bold text-fg md:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 rounded-[22px] border border-line bg-raised/50 p-5 md:p-8">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="type-heading text-2xl font-semibold text-fg">Contribution activity</h3>
          <a
            href={`https://github.com/${profile.githubUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[15px] font-medium text-signal-text underline-offset-4 hover:underline"
          >
            See the full profile
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        {data.contributions && data.contributions.days.length > 0 ? (
          <ContributionGraph days={data.contributions.days} total={data.contributions.total} />
        ) : (
          <p className="text-muted">
            The contribution calendar couldn&apos;t be loaded right now. It will appear on the next
            refresh.
          </p>
        )}
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <div className="rounded-[22px] border border-line p-5 md:p-8">
          <h3 className="type-heading text-2xl font-semibold text-fg">Languages</h3>
          <p className="mt-2 text-[15px] text-muted">Primary language of each public repository.</p>
          {languages.length > 0 ? (
            <>
              <div
                className="mt-6 flex h-3 overflow-hidden rounded-full bg-[var(--heat-0)]"
                role="img"
                aria-label={languages.map((l) => `${l.name}: ${l.count}`).join(", ")}
              >
                {languages.map((l, i) => (
                  <span
                    key={l.name}
                    style={{ width: `${l.share * 100}%`, background: languageColors[i % languageColors.length] }}
                    className="h-full border-r-2 border-ink last:border-r-0"
                  />
                ))}
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {languages.map((l, i) => (
                  <li key={l.name} className="flex items-center gap-2 text-[15px]">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full"
                      style={{ background: languageColors[i % languageColors.length] }}
                    />
                    <span className="text-fg">{l.name}</span>
                    <span className="text-muted">
                      {l.count} {l.count === 1 ? "repo" : "repos"}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-6 text-muted">No language data yet.</p>
          )}
        </div>

        <div className="rounded-[22px] border border-line p-5 md:p-8">
          <h3 className="type-heading text-2xl font-semibold text-fg">Recently updated</h3>
          <ul className="mt-5 divide-y divide-line">
            {recent.map((r) => (
              <li key={r.name}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-fg group-hover:text-signal-text">
                      {r.name}
                    </span>
                    <span className="text-[14px] text-muted">
                      {[r.language, r.pushedAt ? `updated ${dayMonthYear.format(new Date(r.pushedAt))}` : null]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 text-[14px] text-muted">
        {data.source === "live"
          ? `Live data, last fetched ${dayMonthYear.format(new Date(data.asOf))}.`
          : `GitHub's API wasn't reachable, so this is a snapshot from ${dayMonthYear.format(new Date(data.asOf))}.`}
      </p>
    </Section>
  );
}
