"use client";

import { JobCard } from "@/components/jobs/job-card";
import { JobsEmptyState } from "@/components/jobs/jobs-empty-state";
import { JobsErrorState } from "@/components/jobs/jobs-error-state";
import { JobsHeader } from "@/components/jobs/jobs-header";
import { JobsSkeleton } from "@/components/jobs/jobs-skeleton";
import { useJobs } from "@/hooks/use-jobs";

export function JobsList() {
  const jobsQuery = useJobs();
  const jobs = jobsQuery.data;

  if (!jobs && jobsQuery.isPending) {
    return <JobsSkeleton />;
  }

  if (!jobs && jobsQuery.isError) {
    return (
      <div className="space-y-6">
        <JobsHeader />
        <JobsErrorState
          onRetry={() => {
            void jobsQuery.refetch();
          }}
        />
      </div>
    );
  }

  if (!jobs) {
    return null;
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <JobsHeader />

      {jobsQuery.isError && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-amber-900">
            The latest refresh failed. Showing the most recently loaded jobs.
          </p>
          <button
            type="button"
            className="self-start text-sm font-medium text-amber-900 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
            onClick={() => {
              void jobsQuery.refetch();
            }}
          >
            Retry
          </button>
        </div>
      )}

      {jobs.length > 0 ? (
        <ul
          aria-label="Available jobs"
          className="grid list-none gap-4 p-0 md:grid-cols-2 2xl:grid-cols-3"
        >
          {jobs.map((job) => (
            <li key={job.id}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
      ) : (
        <JobsEmptyState />
      )}
    </div>
  );
}
