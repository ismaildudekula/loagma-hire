import { JobSelector } from "@/components/dashboard/job-selector";
import type { JobSummary } from "@/types/job";

type DashboardHeaderProps = {
  jobs: JobSummary[] | undefined;
  selectedJobId: number | undefined;
  isLoadingJobs: boolean;
  jobsError: boolean;
  onJobChange: (jobId: number) => void;
  onRetryJobs: () => void;
};

export function DashboardHeader({
  jobs,
  selectedJobId,
  isLoadingJobs,
  jobsError,
  onJobChange,
  onRetryJobs,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">
          Dashboard
        </h2>
        <p className="text-sm text-slate-600">
          Here&apos;s an overview of your hiring activity.
        </p>
      </div>
      <JobSelector
        jobs={jobs}
        selectedJobId={selectedJobId}
        isLoading={isLoadingJobs}
        isError={jobsError}
        onJobChange={onJobChange}
        onRetry={onRetryJobs}
      />
    </header>
  );
}
