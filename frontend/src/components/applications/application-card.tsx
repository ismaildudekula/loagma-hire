import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StageBadge } from "@/components/applications/stage-badge";
import {
  getCandidateInitials,
} from "@/components/applications/application-formatters";
import { LocalDate } from "@/components/ui/local-date";
import type { ApplicationListItem } from "@/types/application";

export function ApplicationCard({
  application,
}: {
  application: ApplicationListItem;
}) {
  return (
    <li>
      <Link
        href={`/applications/${application.id}`}
        aria-label={`View application for ${application.fullName}`}
        className="block rounded-lg border border-border bg-white p-4 transition-colors hover:border-brand-tertiary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="flex min-w-0 items-start gap-3">
          <Avatar className="bg-brand-soft">
            <AvatarFallback className="bg-brand-soft text-xs font-semibold text-primary">
              {getCandidateInitials(application.fullName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {application.fullName}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {application.email}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-slate-400"
              />
            </div>
            <p className="mt-3 truncate text-sm font-medium text-slate-800">
              {application.job.title}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500">
              <span>Experience: {application.yearsExperience}</span>
              <span>{application.currentCity}</span>
              <LocalDate value={application.submittedAt} />
            </div>
            <div className="mt-3">
              <StageBadge
                stageKey={application.currentStage.stageKey}
                stageName={application.currentStage.name}
              />
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}
