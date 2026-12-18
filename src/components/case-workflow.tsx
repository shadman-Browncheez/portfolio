import { CircleCheck, CircleX, FileText, ShieldCheck, UserRoundSearch } from "lucide-react";

/**
 * A drawn version of SpeakOut's case workflow, taken from the project's
 * README: a report is submitted, assigned, investigated, then resolved or
 * dismissed. Used instead of a screenshot.
 */
const steps = [
  { icon: FileText, title: "Report submitted", note: "Anonymous, with evidence" },
  { icon: ShieldCheck, title: "Assigned", note: "Admin picks an investigator" },
  { icon: UserRoundSearch, title: "Under investigation", note: "Notes saved to history" },
];

export function CaseWorkflow() {
  return (
    <div
      role="img"
      aria-label="SpeakOut case workflow: report submitted, assigned to an investigator, under investigation, then resolved or dismissed"
      className="relative aspect-[16/10] w-full overflow-hidden bg-[linear-gradient(150deg,#0f3557,#123f68_45%,#0d2a47)] p-5 text-white sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div aria-hidden="true" className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between text-sm text-white/70">
          <span className="font-semibold text-white">Case workflow</span>
          <span className="rounded-full bg-white/10 px-3 py-1">Bribery</span>
        </div>

        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur sm:p-4">
                <step.icon className="size-5 text-sky-200 sm:size-6" />
                <p className="mt-2 text-[13px] font-semibold leading-tight sm:mt-3 sm:text-base">{step.title}</p>
                <p className="mt-1 hidden text-[13px] leading-snug text-white/65 sm:block">{step.note}</p>
              </div>
              {i < steps.length - 1 ? (
                <span className="absolute -right-2 top-1/2 h-px w-2 bg-white/40 sm:-right-4 sm:w-4" />
              ) : null}
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap gap-2 text-[13px] sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-1.5 text-emerald-100 ring-1 ring-emerald-300/30">
            <CircleCheck className="size-4" /> Resolved
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-400/15 px-3 py-1.5 text-rose-100 ring-1 ring-rose-300/25">
            <CircleX className="size-4" /> Dismissed
          </span>
        </div>
      </div>
    </div>
  );
}
