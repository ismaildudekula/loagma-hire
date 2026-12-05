"use client";

import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { JobSummary } from "@/types/job";

type JobSelectorProps = {
  jobs: JobSummary[] | undefined;
  selectedJobId: number | undefined;
  isLoading: boolean;
  isError: boolean;
  onJobChange: (jobId: number) => void;
  onRetry: () => void;
};

export function JobSelector({
  jobs,
  selectedJobId,
  isLoading,
  isError,
  onJobChange,
  onRetry,
}: JobSelectorProps) {
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex h-10 items-center gap-2 rounded-md border border-border bg-white px-3 text-sm text-slate-500 sm:min-w-64"
      >
        <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
        Loading jobs
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center gap-3">
        <p role="alert" className="text-sm text-rose-700">
          Couldn&apos;t load jobs.
        </p>
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  }

  if (!jobs?.length) {
    return (
      <p role="status" className="text-sm text-slate-500">
        No active jobs available
      </p>
    );
  }

  return (
    <div className="w-full sm:w-64">
      <label
        id="job-selector-label"
        className="mb-1.5 block text-xs font-medium text-slate-600"
      >
        Hiring for
      </label>
      <Select
        items={jobs.map((job) => ({
          value: String(job.id),
          label: job.title,
        }))}
        value={selectedJobId === undefined ? null : String(selectedJobId)}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          const jobId = Number(value);
          if (Number.isSafeInteger(jobId) && jobId > 0) {
            onJobChange(jobId);
          }
        }}
      >
        <SelectTrigger
          aria-labelledby="job-selector-label"
          className="w-full bg-white"
        >
          <SelectValue placeholder="Select a job" />
        </SelectTrigger>
        <SelectContent>
          {jobs.map((job) => (
            <SelectItem key={job.id} value={String(job.id)}>
              {job.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
