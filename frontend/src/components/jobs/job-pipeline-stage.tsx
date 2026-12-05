import type { JobStage } from "@/types/job";

export function JobPipelineStage({
  stage,
  isLast,
}: {
  stage: JobStage;
  isLast: boolean;
}) {
  const stateClasses =
    stage.initial && stage.terminal
      ? {
          marker: "border-brand-secondary bg-brand-soft",
          panel: "border-brand-tertiary bg-brand-soft/50",
        }
      : stage.initial
        ? {
            marker: "border-brand-secondary bg-brand-soft",
            panel: "border-brand-tertiary bg-brand-soft/50",
          }
        : stage.terminal
          ? {
              marker: "border-slate-300 bg-slate-100",
              panel: "border-slate-200 bg-slate-50/70",
            }
          : {
              marker: "border-slate-300 bg-white",
              panel: "border-border bg-white",
            };

  return (
    <li className="relative flex gap-4 pb-5 last:pb-0">
      <div className="relative flex w-8 shrink-0 justify-center">
        <span
          aria-hidden="true"
          className={`relative z-10 mt-4 size-3 rounded-full border-2 ${stateClasses.marker}`}
        />
        {!isLast && (
          <span
            aria-hidden="true"
            className="absolute top-7 bottom-0 w-px bg-slate-200"
          />
        )}
      </div>

      <div
        className={`min-w-0 flex-1 rounded-md border p-4 ${stateClasses.panel}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h4 className="break-words text-sm font-semibold text-slate-900">
              {stage.name}
            </h4>
            <p className="mt-1 text-xs text-slate-500">
              Order {stage.displayOrder}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {stage.initial && (
              <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-primary">
                Initial stage
              </span>
            )}
            {stage.terminal && (
              <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">
                Terminal stage
              </span>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
