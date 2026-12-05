import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JobStatusBadge } from "@/components/jobs/job-status-badge";
import type { JobSummary } from "@/types/job";

export function JobCard({ job }: { job: JobSummary }) {
  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex min-h-40 flex-col rounded-lg border border-border bg-white p-5 transition-colors hover:border-brand-secondary hover:bg-brand-soft/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="break-words text-base font-semibold leading-6 text-slate-900 group-hover:text-primary">
            {job.title}
          </h3>
          {job.department && (
            <p className="mt-1 break-words text-sm text-slate-600">
              {job.department}
            </p>
          )}
        </div>
        <JobStatusBadge active={job.active} />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <span className="text-sm font-medium text-primary">
          View job details
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        />
      </div>
    </Link>
  );
}
