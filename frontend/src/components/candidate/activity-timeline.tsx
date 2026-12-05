"use client";

import { CandidateSection } from "@/components/candidate/candidate-section";
import { ActivityTimelineItem } from "@/components/candidate/activity-timeline-item";
import { Button } from "@/components/ui/button";
import { useApplicationHistory } from "@/hooks/use-application-history";

export function ActivityTimeline({
  applicationId,
}: {
  applicationId: number;
}) {
  const historyQuery = useApplicationHistory(applicationId);
  const history = historyQuery.data;

  return (
    <CandidateSection title="Activity timeline">
      {historyQuery.isPending && !history && (
        <div
          role="status"
          aria-label="Loading application activity"
          className="space-y-3"
        >
          <div className="h-14 animate-pulse rounded-md bg-slate-100" />
          <div className="h-14 animate-pulse rounded-md bg-slate-100" />
        </div>
      )}

      {historyQuery.isError && !history && (
        <div className="flex flex-col items-start gap-2">
          <p role="alert" className="text-sm text-rose-700">
            Application activity could not be loaded.
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              void historyQuery.refetch();
            }}
          >
            Retry
          </Button>
        </div>
      )}

      {historyQuery.isError && history && (
        <p role="status" className="mb-3 text-xs text-amber-800">
          The latest activity refresh failed. Showing the activity already
          loaded.
        </p>
      )}

      {history && history.length === 0 && (
        <p className="text-sm text-slate-500">
          No application activity has been recorded yet.
        </p>
      )}

      {history && history.length > 0 && (
        <>
          <p className="mb-4 text-xs text-slate-500">
            Newest activity first
          </p>
          <ol aria-label="Application activity" className="pl-0">
            {history.map((event, index) => (
              <ActivityTimelineItem
                key={event.id}
                event={event}
                isLast={index === history.length - 1}
              />
            ))}
          </ol>
        </>
      )}
    </CandidateSection>
  );
}
