import { StageBadge } from "@/components/applications/stage-badge";
import { LocalDate } from "@/components/ui/local-date";
import type { ApplicationStageHistory } from "@/types/application";

export function ActivityTimelineItem({
  event,
  isLast,
}: {
  event: ApplicationStageHistory;
  isLast: boolean;
}) {
  return (
    <li className="relative pl-7">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-4 h-full w-px bg-slate-200"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 size-4 rounded-full border-2 border-brand-secondary bg-white"
      />
      <div className="pb-6">
        {event.fromStage ? (
          <div className="flex flex-wrap items-center gap-2">
            <StageBadge
              stageKey={event.fromStage.stageKey}
              stageName={event.fromStage.name}
            />
            <span className="text-xs text-slate-500">to</span>
            <StageBadge
              stageKey={event.toStage.stageKey}
              stageName={event.toStage.name}
            />
          </div>
        ) : (
          <p className="text-sm font-medium text-slate-800">
            Application received
          </p>
        )}
        {event.changedBy?.name && (
          <p className="mt-2 text-xs text-slate-500">
            Changed by {event.changedBy.name}
          </p>
        )}
        <LocalDate
          value={event.changedAt}
          includeTime
          className="mt-1 block text-xs text-slate-500"
        />
      </div>
    </li>
  );
}
