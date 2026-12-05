import { JobPipelineStage } from "@/components/jobs/job-pipeline-stage";
import type { JobStage } from "@/types/job";

export function JobPipeline({ stages }: { stages: JobStage[] }) {
  const orderedStages = [...stages].sort(
    (first, second) => first.displayOrder - second.displayOrder,
  );

  return (
    <section
      aria-labelledby="job-pipeline-title"
      className="rounded-lg border border-border bg-white p-5 sm:p-6"
    >
      <div>
        <h3
          id="job-pipeline-title"
          className="text-base font-semibold text-slate-900"
        >
          Hiring pipeline
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          The ordered stages configured for this position.
        </p>
      </div>

      {orderedStages.length > 0 ? (
        <ol className="mt-5 list-none p-0">
          {orderedStages.map((stage, index) => (
            <JobPipelineStage
              key={stage.id}
              stage={stage}
              isLast={index === orderedStages.length - 1}
            />
          ))}
        </ol>
      ) : (
        <p className="mt-5 rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm text-slate-600">
          No hiring stages are configured for this position.
        </p>
      )}
    </section>
  );
}
