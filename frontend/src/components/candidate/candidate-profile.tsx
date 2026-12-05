"use client";

import Link from "next/link";
import { ApiRequestError } from "@/services/api-client";
import { ActivityTimeline } from "@/components/candidate/activity-timeline";
import { CandidateAnswerCard } from "@/components/candidate/candidate-answer-card";
import { CandidateDetailSkeleton } from "@/components/candidate/candidate-detail-skeleton";
import { CandidateHeader } from "@/components/candidate/candidate-header";
import { CandidateInformation } from "@/components/candidate/candidate-information";
import { CandidateProjects } from "@/components/candidate/candidate-projects";
import { CandidateResume } from "@/components/candidate/candidate-resume";
import { NotesPanel } from "@/components/candidate/notes-panel";
import { StageManager } from "@/components/candidate/stage-manager";
import { buttonVariants } from "@/components/ui/button";
import { useApplicationDetail } from "@/hooks/use-application-detail";

function parseApplicationId(value: string): number | undefined {
  if (!/^[1-9]\d*$/.test(value)) {
    return undefined;
  }

  const applicationId = Number(value);
  return Number.isSafeInteger(applicationId) ? applicationId : undefined;
}

function CandidateNotFound() {
  return (
    <section
      role="status"
      className="rounded-lg border border-border bg-white px-5 py-12 text-center"
    >
      <h2 className="text-lg font-semibold text-slate-900">
        Candidate application not found
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        This application may have been removed or the link may be incorrect.
      </p>
      <Link
        href="/applications"
        className={buttonVariants({
          variant: "outline",
          size: "sm",
          className: "mt-5",
        })}
      >
        Back to applications
      </Link>
    </section>
  );
}

export function CandidateProfile({
  applicationId: rawApplicationId,
}: {
  applicationId: string;
}) {
  const applicationId = parseApplicationId(rawApplicationId);
  const applicationQuery = useApplicationDetail(applicationId);
  const application = applicationQuery.data;

  if (applicationId === undefined) {
    return <CandidateNotFound />;
  }

  if (!application && applicationQuery.isPending) {
    return <CandidateDetailSkeleton />;
  }

  if (!application && applicationQuery.isError) {
    if (
      applicationQuery.error instanceof ApiRequestError &&
      applicationQuery.error.status === 404
    ) {
      return <CandidateNotFound />;
    }

    return (
      <section
        role="alert"
        className="rounded-lg border border-rose-200 bg-white px-5 py-10 text-center"
      >
        <h2 className="text-lg font-semibold text-slate-900">
          Candidate details could not be loaded
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          The hiring service could not return this application. Please try
          again.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            className={buttonVariants({ variant: "outline", size: "sm" })}
            onClick={() => {
              void applicationQuery.refetch();
            }}
          >
            Retry
          </button>
          <Link
            href="/applications"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Back to applications
          </Link>
        </div>
      </section>
    );
  }

  if (!application) {
    return null;
  }

  return (
    <div className="space-y-6">
      {applicationQuery.isError && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-amber-900">
            The latest refresh failed. Showing the candidate details already
            loaded.
          </p>
          <button
            type="button"
            className="self-start text-sm font-medium text-amber-900 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
            onClick={() => {
              void applicationQuery.refetch();
            }}
          >
            Retry
          </button>
        </div>
      )}

      <CandidateHeader application={application} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <CandidateInformation application={application} />
          <CandidateResume
            resumeUrl={application.resumeUrl}
            linkedinUrl={application.linkedinUrl}
          />
          <CandidateProjects projectLinks={application.projectLinks} />
          <CandidateAnswerCard
            title="Hardest production problem fixed"
            answer={application.hardestProductionProblem}
          />
          <CandidateAnswerCard
            title="Why should we hire you?"
            answer={application.whyHireMe}
          />
        </div>

        <aside aria-label="Hiring workspace" className="space-y-6">
          <StageManager application={application} />
          <NotesPanel applicationId={application.id} />
          <ActivityTimeline applicationId={application.id} />
        </aside>
      </div>
    </div>
  );
}
