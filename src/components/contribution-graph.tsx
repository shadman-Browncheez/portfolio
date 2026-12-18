import type { ContributionDay } from "@/lib/github";

const dayFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

const levelClass = [
  "bg-[var(--heat-0)]",
  "bg-[var(--heat-1)]",
  "bg-[var(--heat-2)]",
  "bg-[var(--heat-3)]",
  "bg-[var(--heat-4)]",
];

type Cell = ContributionDay | null;

/** Groups days into Sunday-first weeks, padding the first week. */
function toWeeks(days: ContributionDay[]): Cell[][] {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.length === 0) return [];
  const firstWeekday = new Date(`${sorted[0].date}T00:00:00Z`).getUTCDay();
  const cells: Cell[] = [...Array<Cell>(firstWeekday).fill(null), ...sorted];
  const weeks: Cell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function monthLabels(weeks: Cell[][]): string[] {
  const labels: string[] = [];
  let lastMonth = -1;
  for (const week of weeks) {
    const first = week.find(Boolean);
    if (!first) {
      labels.push("");
      continue;
    }
    const d = new Date(`${first.date}T00:00:00Z`);
    labels.push(d.getUTCMonth() === lastMonth ? "" : monthFmt.format(d));
    lastMonth = d.getUTCMonth();
  }
  return labels;
}

export function ContributionGraph({ days, total }: { days: ContributionDay[]; total: number }) {
  const weeks = toWeeks(days);
  const halfway = Math.floor(weeks.length / 2);

  // Label a week with its month when the month changes.
  const labels = monthLabels(weeks);

  const busiest = days.reduce<ContributionDay | null>(
    (best, d) => (d.count > (best?.count ?? 0) ? d : best),
    null,
  );

  return (
    <figure>
      <div className="flex justify-end">
        <div className="w-max">
          <div className="flex gap-[3px] pb-2 text-[12px] text-muted" aria-hidden="true">
            {weeks.map((_, i) => (
              <span
                key={i}
                className={`relative h-4 w-[11px] md:w-[13px] ${i < halfway ? "max-md:hidden" : ""}`}
              >
                <span className="absolute left-0 whitespace-nowrap">{labels[i]}</span>
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]" aria-hidden="true">
            {weeks.map((week, i) => (
              <div
                key={i}
                className={`grid grid-rows-7 gap-[3px] ${i < halfway ? "max-md:hidden" : ""}`}
              >
                {Array.from({ length: 7 }, (_, d) => {
                  const day = week[d];
                  if (!day) return <span key={d} className="size-[11px] md:size-[13px]" />;
                  return (
                    <span
                      key={d}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${dayFmt.format(new Date(`${day.date}T00:00:00Z`))}`}
                      className={`size-[11px] rounded-[3px] md:size-[13px] ${levelClass[Math.min(day.level, 4)]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[14px] text-muted">
        <span>
          {total} contributions in the last year
          {busiest ? `, most on ${dayFmt.format(new Date(`${busiest.date}T00:00:00Z`))} (${busiest.count})` : ""}
          <span className="md:hidden">. Showing the last six months.</span>
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          Less
          {levelClass.map((c) => (
            <span key={c} className={`size-[11px] rounded-[3px] ${c}`} />
          ))}
          More
        </span>
      </figcaption>
    </figure>
  );
}
