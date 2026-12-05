"use client";

import { Button } from "@/components/ui/button";
import { ApplicationSearch } from "@/components/applications/application-search";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { JobStage, JobSummary } from "@/types/job";
import type { ApplicationListParams } from "@/types/application";

const sortOptions: {
  value: string;
  label: string;
  sortBy: NonNullable<ApplicationListParams["sortBy"]>;
  sortDirection: NonNullable<ApplicationListParams["sortDirection"]>;
}[] = [
  {
    value: "submittedAt-DESC",
    label: "Newest first",
    sortBy: "submittedAt",
    sortDirection: "DESC",
  },
  {
    value: "submittedAt-ASC",
    label: "Oldest first",
    sortBy: "submittedAt",
    sortDirection: "ASC",
  },
  {
    value: "fullName-ASC",
    label: "Candidate name A-Z",
    sortBy: "fullName",
    sortDirection: "ASC",
  },
  {
    value: "fullName-DESC",
    label: "Candidate name Z-A",
    sortBy: "fullName",
    sortDirection: "DESC",
  },
];

type ApplicationFiltersProps = {
  search: string | undefined;
  searchResetKey: number;
  jobs: JobSummary[] | undefined;
  isJobsLoading: boolean;
  isJobsError: boolean;
  onRetryJobs: () => void;
  selectedJobId: number | undefined;
  onJobChange: (jobId: number | undefined) => void;
  stages: JobStage[] | undefined;
  isStagesLoading: boolean;
  isStagesError: boolean;
  onRetryStages: () => void;
  selectedStageId: number | undefined;
  onStageChange: (stageId: number | undefined) => void;
  sortBy: NonNullable<ApplicationListParams["sortBy"]>;
  sortDirection: NonNullable<ApplicationListParams["sortDirection"]>;
  onSortChange: (
    sortBy: NonNullable<ApplicationListParams["sortBy"]>,
    sortDirection: NonNullable<ApplicationListParams["sortDirection"]>,
  ) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
};

export function ApplicationFilters({
  search,
  searchResetKey,
  jobs,
  isJobsLoading,
  isJobsError,
  onRetryJobs,
  selectedJobId,
  onJobChange,
  stages,
  isStagesLoading,
  isStagesError,
  onRetryStages,
  selectedStageId,
  onStageChange,
  sortBy,
  sortDirection,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
}: ApplicationFiltersProps) {
  const selectedSortValue = `${sortBy}-${sortDirection}`;
  const stageHelp =
    selectedJobId === undefined
      ? "Select a job before filtering by stage."
      : isStagesLoading
        ? "Loading stages for this job."
        : isStagesError
          ? "Stages could not be loaded."
          : undefined;

  return (
    <section
      aria-label="Filter applications"
      className="rounded-lg border border-border bg-white p-4 sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(16rem,1.5fr)_repeat(3,minmax(10rem,1fr))]">
        <div key={`${search ?? ""}-${searchResetKey}`} className="min-w-0">
          <ApplicationSearch initialSearch={search ?? ""} />
        </div>

        <div className="min-w-0">
          <label
            id="job-filter-label"
            className="mb-1.5 block text-xs font-medium text-slate-600"
          >
            Job
          </label>
          <Select
            items={[
              { value: "all", label: "All Jobs" },
              ...(jobs ?? []).map((job) => ({
                value: String(job.id),
                label: job.title,
              })),
            ]}
            value={selectedJobId === undefined ? "all" : String(selectedJobId)}
            onValueChange={(value) => {
              if (value === "all") {
                onJobChange(undefined);
                return;
              }

              if (typeof value === "string") {
                const jobId = Number(value);
                if (Number.isSafeInteger(jobId) && jobId > 0) {
                  onJobChange(jobId);
                }
              }
            }}
            disabled={isJobsLoading || isJobsError}
          >
            <SelectTrigger
              aria-labelledby="job-filter-label"
              className="w-full bg-white"
            >
              <SelectValue
                placeholder={isJobsLoading ? "Loading jobs..." : "All Jobs"}
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Jobs</SelectItem>
              {(jobs ?? []).map((job) => (
                <SelectItem key={job.id} value={String(job.id)}>
                  {job.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isJobsError && (
            <div className="mt-1.5 flex items-center gap-2 text-xs text-rose-700">
              <span role="alert">Couldn&apos;t load jobs.</span>
              <Button
                type="button"
                variant="link"
                size="xs"
                className="h-auto p-0"
                onClick={onRetryJobs}
              >
                Try again
              </Button>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <label
            id="stage-filter-label"
            className="mb-1.5 block text-xs font-medium text-slate-600"
          >
            Stage
          </label>
          <Select
            items={[
              { value: "all", label: "All Stages" },
              ...(stages ?? []).map((stage) => ({
                value: String(stage.id),
                label: stage.name,
              })),
            ]}
            value={
              isStagesLoading && stages === undefined
                ? null
                : selectedStageId === undefined
                  ? "all"
                  : String(selectedStageId)
            }
            onValueChange={(value) => {
              if (value === "all") {
                onStageChange(undefined);
                return;
              }

              if (typeof value === "string") {
                const stageId = Number(value);
                if (Number.isSafeInteger(stageId) && stageId > 0) {
                  onStageChange(stageId);
                }
              }
            }}
            disabled={
              selectedJobId === undefined ||
              isStagesLoading ||
              isStagesError
            }
          >
            <SelectTrigger
              aria-labelledby="stage-filter-label"
              aria-describedby="stage-filter-help"
              className="w-full bg-white"
            >
              <SelectValue
                placeholder={
                  selectedJobId === undefined
                    ? "Select a job first"
                    : isStagesLoading
                      ? "Loading stages..."
                      : "All Stages"
                }
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              {(stages ?? []).map((stage) => (
                <SelectItem key={stage.id} value={String(stage.id)}>
                  {stage.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div
            id="stage-filter-help"
            className="mt-1.5 min-h-4 text-xs text-slate-500"
          >
            {stageHelp}
            {isStagesError && selectedJobId !== undefined && (
              <>
                {" "}
                <button
                  type="button"
                  className="font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={onRetryStages}
                >
                  Try again
                </button>
              </>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <label
            id="application-sort-label"
            className="mb-1.5 block text-xs font-medium text-slate-600"
          >
            Sort by
          </label>
          <Select
            items={sortOptions.map(({ value, label }) => ({ value, label }))}
            value={selectedSortValue}
            onValueChange={(value) => {
              const option = sortOptions.find(
                (candidate) => candidate.value === value,
              );
              if (option) {
                onSortChange(option.sortBy, option.sortDirection);
              }
            }}
          >
            <SelectTrigger
              aria-labelledby="application-sort-label"
              className="w-full bg-white"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex min-h-8 flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <p className="flex items-center gap-2 text-xs text-slate-500">
          Search matches candidate names and email addresses.
        </p>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
          >
            Clear filters
          </Button>
        )}
      </div>
    </section>
  );
}
