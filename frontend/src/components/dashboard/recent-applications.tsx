import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DashboardError } from "@/components/dashboard/dashboard-error";
import { RecentApplicationItem } from "@/components/dashboard/recent-application-item";
import type { ApplicationListItem } from "@/types/application";

type RecentApplicationsProps = {
  applications: ApplicationListItem[] | undefined;
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function RecentApplications({
  applications,
  isPending,
  isError,
  onRetry,
}: RecentApplicationsProps) {
  if (isPending && !applications) {
    return (
      <section
        aria-label="Recent applications loading"
        className="min-h-72 rounded-lg border border-border bg-white p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-base font-semibold text-slate-900">
            Recent Applications
          </p>
          <DashboardSkeletonLink />
        </div>
        <ul className="mt-5 space-y-5" aria-hidden="true">
          {[0, 1, 2, 3].map((row) => (
            <li key={row} className="flex items-center gap-3">
              <div className="size-8 animate-pulse rounded-full bg-slate-100" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-36 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-48 animate-pulse rounded bg-slate-100" />
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (isError && !applications) {
    return (
      <section
        aria-labelledby="recent-applications-title"
        className="space-y-4 rounded-lg border border-border bg-white p-5 sm:p-6"
      >
        <h3
          id="recent-applications-title"
          className="text-base font-semibold text-slate-900"
        >
          Recent Applications
        </h3>
        <DashboardError
          message="Recent applications couldn’t be loaded."
          onRetry={onRetry}
        />
      </section>
    );
  }

  if (!applications) {
    return null;
  }

  return (
    <section
      aria-labelledby="recent-applications-title"
      className="rounded-lg border border-border bg-white p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3
            id="recent-applications-title"
            className="text-base font-semibold text-slate-900"
          >
            Recent Applications
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            The latest applications for this position
          </p>
        </div>
        <Link
          href="/applications"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:text-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          View all
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
      {applications.length === 0 ? (
        <p className="mt-6 rounded-md bg-slate-50 px-3 py-4 text-sm text-slate-600">
          No recent applications for this position.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {applications.slice(0, 5).map((application) => (
            <RecentApplicationItem
              key={application.id}
              application={application}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

function DashboardSkeletonLink() {
  return (
    <span
      aria-hidden="true"
      className="h-3 w-16 animate-pulse rounded bg-slate-100"
    />
  );
}
