import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JobStatusBadge } from "@/components/jobs/job-status-badge";
import { buttonVariants } from "@/components/ui/button";
import type { JobResponse } from "@/types/job";

export function JobDetailHeader({ job }: { job: JobResponse }) {
  return (
    <header className="space-y-5">
      <nav aria-label="Breadcrumb">
        <ol className="flex min-w-0 items-center gap-2 text-sm">
          <li>
            <Link
              href="/jobs"
              className="rounded-sm text-slate-500 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Jobs
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-300">
            /
          </li>
          <li
            aria-current="page"
            className="min-w-0 truncate font-medium text-slate-700"
          >
            {job.title}
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 space-y-3">
          <h2 className="min-w-0 break-words text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">
            {job.title}
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            {job.department && (
              <p className="text-sm text-slate-600">{job.department}</p>
            )}
            <JobStatusBadge active={job.active} />
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
          <Link
            href="/jobs"
            className={buttonVariants({
              variant: "outline",
              className: "w-full sm:w-auto",
            })}
          >
            <ArrowLeft aria-hidden="true" />
            Back to Jobs
          </Link>
          <Link
            href={`/applications?jobId=${job.id}`}
            className={buttonVariants({
              className: "w-full sm:w-auto",
            })}
          >
            View Applications
          </Link>
        </div>
      </div>
    </header>
  );
}
