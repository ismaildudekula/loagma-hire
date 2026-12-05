"use client";

import { useEffect, useState } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { ApplicationCard } from "@/components/applications/application-card";
import { ApplicationFilters } from "@/components/applications/application-filters";
import { ApplicationTable } from "@/components/applications/application-table";
import { ApplicationsEmptyState } from "@/components/applications/applications-empty-state";
import { ApplicationsErrorState } from "@/components/applications/applications-error-state";
import { ApplicationsHeader } from "@/components/applications/applications-header";
import { ApplicationsPagination } from "@/components/applications/applications-pagination";
import { ApplicationsSkeleton } from "@/components/applications/applications-skeleton";
import { useApplications } from "@/hooks/use-applications";
import { useJobStages } from "@/hooks/use-job-stages";
import { useJobs } from "@/hooks/use-jobs";
import type { ApplicationListParams } from "@/types/application";

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;
const SORT_FIELDS = [
  "submittedAt",
  "fullName",
  "currentCity",
  "yearsExperience",
] as const;

function parseInteger(
  value: string | null,
  minimum: number,
  maximum: number,
): number | undefined {
  if (value === null || !/^\d+$/.test(value)) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= minimum && parsed <= maximum
    ? parsed
    : undefined;
}

function getApplicationsHref(pathname: string, params: URLSearchParams) {
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export function ApplicationsInbox() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  const urlParams = new URLSearchParams(searchString);

  const jobId = parseInteger(urlParams.get("jobId"), 1, Number.MAX_SAFE_INTEGER);
  const stageId =
    jobId === undefined
      ? undefined
      : parseInteger(
          urlParams.get("stageId"),
          1,
          Number.MAX_SAFE_INTEGER,
        );
  const page =
    parseInteger(urlParams.get("page"), 0, 2_147_483_647) ?? 0;
  const size =
    parseInteger(urlParams.get("size"), 1, MAX_PAGE_SIZE) ??
    DEFAULT_PAGE_SIZE;
  const search = urlParams.get("search")?.trim() || undefined;
  const rawSortBy = urlParams.get("sortBy");
  const sortBy =
    SORT_FIELDS.find((field) => field === rawSortBy) ?? "submittedAt";
  const sortDirection =
    urlParams.get("sortDirection") === "ASC" ? "ASC" : "DESC";

  const applicationsQuery = useApplications({
    jobId,
    stageId,
    search,
    page,
    size,
    sortBy,
    sortDirection,
  });
  const jobsQuery = useJobs();
  const stagesQuery = useJobStages(jobId);
  const [searchResetKey, setSearchResetKey] = useState(0);
  const applications = applicationsQuery.data;
  const hasActiveFilters =
    Boolean(search) ||
    jobId !== undefined ||
    stageId !== undefined ||
    page > 0 ||
    size !== DEFAULT_PAGE_SIZE ||
    sortBy !== "submittedAt" ||
    sortDirection !== "DESC";

  useEffect(() => {
    if (!applications || applicationsQuery.isPlaceholderData) {
      return;
    }

    const lastValidPage = Math.max(applications.totalPages - 1, 0);
    if (page <= lastValidPage) {
      return;
    }

    const params = new URLSearchParams(searchString);
    if (lastValidPage === 0) {
      params.delete("page");
    } else {
      params.set("page", String(lastValidPage));
    }

    const nextHref = getApplicationsHref(pathname, params);
    const currentHref = getApplicationsHref(
      pathname,
      new URLSearchParams(searchString),
    );
    if (nextHref !== currentHref) {
      router.replace(nextHref, { scroll: false });
    }
  }, [
    applications,
    applicationsQuery.isPlaceholderData,
    page,
    pathname,
    router,
    searchString,
  ]);

  function pushParams(params: URLSearchParams) {
    const nextHref = getApplicationsHref(pathname, params);
    const currentHref = getApplicationsHref(
      pathname,
      new URLSearchParams(searchString),
    );
    if (nextHref !== currentHref) {
      router.push(nextHref, { scroll: false });
    }
  }

  function updateParams(update: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchString);
    update(params);
    params.delete("page");
    pushParams(params);
  }

  function handleJobChange(nextJobId: number | undefined) {
    updateParams((params) => {
      if (nextJobId === undefined) {
        params.delete("jobId");
      } else {
        params.set("jobId", String(nextJobId));
      }
      params.delete("stageId");
    });
  }

  function handleStageChange(nextStageId: number | undefined) {
    updateParams((params) => {
      if (nextStageId === undefined) {
        params.delete("stageId");
      } else {
        params.set("stageId", String(nextStageId));
      }
    });
  }

  function handleSortChange(
    nextSortBy: NonNullable<ApplicationListParams["sortBy"]>,
    nextSortDirection: NonNullable<
      ApplicationListParams["sortDirection"]
    >,
  ) {
    updateParams((params) => {
      params.set("sortBy", nextSortBy);
      params.set("sortDirection", nextSortDirection);
    });
  }

  function handlePageChange(nextPage: number) {
    if (nextPage < 0) {
      return;
    }

    const params = new URLSearchParams(searchString);
    if (nextPage === 0) {
      params.delete("page");
    } else {
      params.set("page", String(nextPage));
    }
    pushParams(params);
  }

  function handleClearFilters() {
    setSearchResetKey((current) => current + 1);
    if (searchString) {
      router.push(pathname, { scroll: false });
    }
  }

  if (!applications && applicationsQuery.isPending) {
    return <ApplicationsSkeleton />;
  }

  if (!applications && applicationsQuery.isError) {
    return (
      <div className="space-y-6">
        <ApplicationsHeader totalApplications={undefined} />
        <ApplicationFilters
          search={search}
          searchResetKey={searchResetKey}
          jobs={jobsQuery.data}
          isJobsLoading={jobsQuery.isPending}
          isJobsError={jobsQuery.isError}
          onRetryJobs={() => {
            void jobsQuery.refetch();
          }}
          selectedJobId={jobId}
          onJobChange={handleJobChange}
          stages={stagesQuery.data}
          isStagesLoading={stagesQuery.isPending}
          isStagesError={stagesQuery.isError}
          onRetryStages={() => {
            void stagesQuery.refetch();
          }}
          selectedStageId={stageId}
          onStageChange={handleStageChange}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />
        <ApplicationsErrorState
          onRetry={() => {
            void applicationsQuery.refetch();
          }}
        />
      </div>
    );
  }

  if (!applications) {
    return null;
  }

  const isFiltered = Boolean(search || jobId !== undefined || stageId !== undefined);

  return (
    <div className="space-y-6">
      <ApplicationsHeader totalApplications={applications.totalElements} />
      <ApplicationFilters
        search={search}
        searchResetKey={searchResetKey}
        jobs={jobsQuery.data}
        isJobsLoading={jobsQuery.isPending}
        isJobsError={jobsQuery.isError}
        onRetryJobs={() => {
          void jobsQuery.refetch();
        }}
        selectedJobId={jobId}
        onJobChange={handleJobChange}
        stages={stagesQuery.data}
        isStagesLoading={stagesQuery.isPending}
        isStagesError={stagesQuery.isError}
        onRetryStages={() => {
          void stagesQuery.refetch();
        }}
        selectedStageId={stageId}
        onStageChange={handleStageChange}
        sortBy={sortBy}
        sortDirection={sortDirection}
        onSortChange={handleSortChange}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      {applicationsQuery.isError && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-amber-900">
            The latest refresh failed. Showing the most recently loaded
            applications.
          </p>
          <button
            type="button"
            className="self-start text-sm font-medium text-amber-900 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
            onClick={() => {
              void applicationsQuery.refetch();
            }}
          >
            Retry
          </button>
        </div>
      )}

      {applicationsQuery.isPlaceholderData && (
        <p role="status" className="text-xs text-slate-500">
          Loading the selected page...
        </p>
      )}

      {applicationsQuery.isFetching &&
        !applicationsQuery.isPlaceholderData && (
          <p role="status" className="text-xs text-slate-500">
            Refreshing application results...
          </p>
        )}

      {applications.content.length > 0 ? (
        <>
          <ApplicationTable applications={applications.content} />
          <ul
            aria-label="Candidate applications"
            className="space-y-3 md:hidden"
          >
            {applications.content.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
              />
            ))}
          </ul>
        </>
      ) : (
        <ApplicationsEmptyState
          hasFilters={isFiltered}
          hasApplicationsOutsideCurrentPage={applications.totalElements > 0}
          onClearFilters={handleClearFilters}
        />
      )}

      <ApplicationsPagination
        page={applications}
        isLoadingNextPage={applicationsQuery.isPlaceholderData}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
