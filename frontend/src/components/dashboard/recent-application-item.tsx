import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StageBadge } from "@/components/applications/stage-badge";
import { LocalDate } from "@/components/ui/local-date";
import type { ApplicationListItem } from "@/types/application";

function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function RecentApplicationItem({
  application,
}: {
  application: ApplicationListItem;
}) {
  return (
    <li>
      <Link
        href={`/applications/${application.id}`}
        aria-label={`View application for ${application.fullName}`}
        className="flex items-start gap-3 rounded-md p-2 -mx-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:items-center"
      >
        <Avatar className="mt-0.5 bg-brand-soft sm:mt-0">
          <AvatarFallback className="bg-brand-soft text-xs font-semibold text-primary">
            {getInitials(application.fullName)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="truncate text-sm font-medium text-slate-900">
              {application.fullName}
            </p>
            <LocalDate
              value={application.submittedAt}
              className="shrink-0 text-xs text-slate-500"
            />
          </div>
          <p className="truncate text-xs text-slate-500">{application.email}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span>{application.job.title}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{application.currentCity}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>Experience: {application.yearsExperience}</span>
          </div>
        </div>
        <div className="hidden shrink-0 sm:block">
          <StageBadge
            stageKey={application.currentStage.stageKey}
            stageName={application.currentStage.name}
          />
        </div>
        <div className="sm:hidden">
          <StageBadge
            stageKey={application.currentStage.stageKey}
            stageName={application.currentStage.name}
          />
        </div>
      </Link>
    </li>
  );
}
