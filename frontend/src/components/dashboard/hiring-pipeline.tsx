import { DashboardError } from "@/components/dashboard/dashboard-error";
import { PipelineStageRow } from "@/components/dashboard/pipeline-stage-row";
import type { DashboardSummary } from "@/types/dashboard";

type HiringPipelineProps = {
  summary: DashboardSummary | undefined;
  jobId: number;
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function HiringPipeline({
  summary,
  jobId,
  isPending,
  isError,
  onRetry,
}: HiringPipelineProps) {
  if (isPending && !summary) {
    return (
      <section
        aria-label="Hiring pipeline loading"
        className="min-h-72 rounded-lg border border-border bg-white p-5 sm:p-6"
      >
        <p className="text-base font-semibold text-slate-900">Hiring Pipeline</p>
        <div className="mt-6 space-y-5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row}>
              <div className="h-4 w-32 animate-pulse rounded bg-slate-100" />
              <div className="mt-3 h-1.5 w-full animate-pulse rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (isError && !summary) {
    return (
      <section
        aria-labelledby="pipeline-title"
        className="space-y-4 rounded-lg border border-border bg-white p-5 sm:p-6"
      >
        <h3 id="pipeline-title" className="text-base font-semibold text-slate-900">
          Hiring Pipeline
        </h3>
        <DashboardError
          message="The hiring pipeline couldn’t be loaded."
          onRetry={onRetry}
        />
      </section>
    );
  }

  if (!summary) {
    return null;
  }

  const stages = summary.applicationsByStage;
  const maxCount = Math.max(0, ...stages.map((stage) => stage.applicationCount));

  return (
    <section
      aria-labelledby="pipeline-title"
      className="rounded-lg border border-border bg-white p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3
            id="pipeline-title"
            className="text-base font-semibold text-slate-900"
          >
            Hiring Pipeline
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Applications by stage
          </p>
        </div>
      </div>
      {summary.totalApplications === 0 && (
        <p className="mt-5 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">
          No applications yet for this position.
        </p>
      )}
      {stages.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">
          No hiring stages are configured for this position.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {stages.map((stage) => (
            <PipelineStageRow
              key={stage.stageId}
              stage={stage}
              maxCount={maxCount}
              jobId={jobId}
            />
          ))}
        </div>
      )}
    </section>
  );
}
