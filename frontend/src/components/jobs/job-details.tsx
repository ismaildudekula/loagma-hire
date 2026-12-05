"use client";

import Link from "next/link";
import { ApiRequestError } from "@/services/api-client";
import { JobDescription } from "@/components/jobs/job-description";
import { JobDetailHeader } from "@/components/jobs/job-detail-header";
import { JobDetailSkeleton } from "@/components/jobs/job-detail-skeleton";
import { JobPipeline } from "@/components/jobs/job-pipeline";
import { JobsErrorState } from "@/components/jobs/jobs-error-state";
import { buttonVariants } from "@/components/ui/button";
import { useJob } from "@/hooks/use-jobs";

function parseJobId(value: string): number | undefined {
  if (!/^[1-9]\d*$/.test(value)) {
    return undefined;
  }

  const jobId = Number(value);
  return Number.isSafeInteger(jobId) ? jobId : undefined;
}

function JobNotFound() {
  return (
    <section
      role="status"
      className="rounded-lg border border-border bg-white px-5 py-12 text-center"
    >
      <h2 className="text-lg font-semibold text-slate-900">Job not found</h2>
      <p className="mt-2 text-sm text-slate-600">
        This position may have been removed or the link may be incorrect.
      </p>
      <Link
        href="/jobs"
        className={buttonVariants({
          variant: "outline",
          size: "sm",
          className: "mt-5",
        })}
      >
        Back to Jobs
      </Link>
    </section>
  );
}

export function JobDetails({ jobId: rawJobId }: { jobId: string }) {
  const jobId = parseJobId(rawJobId);
  const jobQuery = useJob(jobId);
  const job = jobQuery.data;

  if (jobId === undefined) {
    return <JobNotFound />;
  }

  if (!job && jobQuery.isPending) {
    return <JobDetailSkeleton />;
  }

  if (!job && jobQuery.isError) {
    if (
      jobQuery.error instanceof ApiRequestError &&
      jobQuery.error.status === 404
    ) {
      return <JobNotFound />;
    }

    return (
      <div className="space-y-5">
        <JobsErrorState
          onRetry={() => {
            void jobQuery.refetch();
          }}
        />
        <Link
          href="/jobs"
          className={buttonVariants({
            variant: "ghost",
            size: "sm",
          })}
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) {
    return null;
  }

  const description = job.description?.trim();

  return (
    <div className="space-y-6 sm:space-y-8">
      {jobQuery.isError && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-amber-900">
            The latest refresh failed. Showing the job details already loaded.
          </p>
          <button
            type="button"
            className="self-start text-sm font-medium text-amber-900 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
            onClick={() => {
              void jobQuery.refetch();
            }}
          >
            Retry
          </button>
        </div>
      )}

      <JobDetailHeader job={job} />

      <div
        className={
          description
            ? "grid items-start gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
            : "space-y-6"
        }
      >
        {description && <JobDescription description={description} />}
        <JobPipeline stages={job.stages} />
      </div>
    </div>
  );
}
