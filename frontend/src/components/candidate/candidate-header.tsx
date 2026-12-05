import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StageBadge } from "@/components/applications/stage-badge";
import { getCandidateInitials } from "@/components/applications/application-formatters";
import type { ApplicationDetail } from "@/types/application";

export function CandidateHeader({
  application,
}: {
  application: ApplicationDetail;
}) {
  return (
    <header className="space-y-5">
      <nav aria-label="Breadcrumb">
        <ol className="flex min-w-0 items-center gap-2 text-sm text-slate-500">
          <li>
            <Link
              href="/applications"
              className="inline-flex items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Applications
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-300">
            /
          </li>
          <li
            aria-current="page"
            className="truncate font-medium text-slate-700"
          >
            {application.fullName}
          </li>
        </ol>
      </nav>

      <div className="rounded-lg border border-border bg-white p-5 sm:p-6">
        <div className="flex min-w-0 items-start gap-4">
          <Avatar size="lg" className="bg-brand-soft">
            <AvatarFallback className="bg-brand-soft text-sm font-semibold text-primary">
              {getCandidateInitials(application.fullName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h2 className="break-words text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {application.fullName}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {application.job.title}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StageBadge
                stageKey={application.currentStage.stageKey}
                stageName={application.currentStage.name}
              />
              <span className="text-sm text-slate-500">
                {application.yearsExperience}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <span className="text-sm text-slate-500">
                {application.currentCity}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
