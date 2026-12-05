import Link from "next/link";
import type { StageApplicationCount } from "@/types/dashboard";

type PipelineStageRowProps = {
  stage: StageApplicationCount;
  maxCount: number;
  jobId: number;
};

export function PipelineStageRow({
  stage,
  maxCount,
  jobId,
}: PipelineStageRowProps) {
  const barWidth =
    maxCount > 0 ? (stage.applicationCount / maxCount) * 100 : 0;
  const isNavigable =
    Number.isSafeInteger(stage.stageId) && stage.stageId > 0;
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-medium text-slate-800">
            {stage.stageName}
          </span>
          {stage.terminal && (
            <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
              Terminal
            </span>
          )}
        </div>
        <span className="shrink-0 text-sm tabular-nums text-slate-600">
          {new Intl.NumberFormat("en").format(stage.applicationCount)}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${barWidth}%` }}
        />
      </div>
    </>
  );

  if (!isNavigable) {
    return <div className="rounded-md py-1">{content}</div>;
  }

  return (
    <Link
      href={`/applications?jobId=${jobId}&stageId=${stage.stageId}`}
      aria-label={`View applications in ${stage.stageName}`}
      className="block rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {content}
    </Link>
  );
}
