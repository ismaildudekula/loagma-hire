"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardMetrics } from "@/components/dashboard/dashboard-metrics";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { HiringPipeline } from "@/components/dashboard/hiring-pipeline";
import { RecentApplications } from "@/components/dashboard/recent-applications";
import { useDashboardSummary } from "@/hooks/use-dashboard-summary";
import { useJobs } from "@/hooks/use-jobs";

export function Dashboard() {
  const jobsQuery = useJobs();
  const [selectedJobId, setSelectedJobId] = useState<number>();
  const jobs = jobsQuery.data;
  const selectedJob =
    jobs?.find((job) => job.id === selectedJobId) ??
    jobs?.find((job) => job.slug === "founding-engineer") ??
    jobs?.[0];
  const summaryQuery = useDashboardSummary(selectedJob?.id);
  const summary = summaryQuery.data;
  const isSummaryPending = !summary && summaryQuery.isPending;
  const isSummaryError = !summary && summaryQuery.isError;
  const retrySummary = () => {
    void summaryQuery.refetch();
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <DashboardHeader
        jobs={jobs}
        selectedJobId={selectedJob?.id}
        isLoadingJobs={jobsQuery.isPending}
        jobsError={jobsQuery.isError}
        onJobChange={setSelectedJobId}
        onRetryJobs={() => {
          void jobsQuery.refetch();
        }}
      />

      {jobsQuery.isPending ? (
        <DashboardSkeleton />
      ) : jobsQuery.isError ? (
        <div
          role="status"
          className="rounded-lg border border-border bg-white p-6 text-sm text-slate-600"
        >
          Dashboard data is unavailable until active jobs can be loaded. Use
          the retry action above to try again.
        </div>
      ) : !jobs?.length ? (
        <div
          role="status"
          className="rounded-lg border border-border bg-white p-6 text-sm text-slate-600"
        >
          There are no active positions to show yet.
        </div>
      ) : (
        <>
          {summaryQuery.isError && summary && (
            <p
              role="status"
              className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
            >
              The latest refresh failed. Showing the most recently loaded
              dashboard data.
            </p>
          )}
          <DashboardMetrics
            summary={summary}
            isPending={isSummaryPending}
            isError={isSummaryError}
            onRetry={retrySummary}
          />
          {selectedJob && (
            <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-2">
              <HiringPipeline
                summary={summary}
                jobId={selectedJob.id}
                isPending={isSummaryPending}
                isError={isSummaryError}
                onRetry={retrySummary}
              />
              <RecentApplications
                applications={summary?.recentApplications}
                isPending={isSummaryPending}
                isError={isSummaryError}
                onRetry={retrySummary}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
