const stageStyles = new Map<string, string>([
  ["applied", "bg-slate-100 text-slate-700 ring-slate-600/10"],
  ["initial_review", "bg-blue-50 text-blue-700 ring-blue-600/10"],
  ["technical_call", "bg-purple-50 text-purple-700 ring-purple-600/10"],
  ["practical_task", "bg-indigo-50 text-indigo-700 ring-indigo-600/10"],
  ["final_decision", "bg-amber-50 text-amber-800 ring-amber-600/10"],
  ["hired", "bg-emerald-50 text-emerald-700 ring-emerald-600/10"],
  ["rejected", "bg-rose-50 text-rose-700 ring-rose-600/10"],
]);

type StageBadgeProps = {
  stageKey: string;
  stageName: string;
};

export function StageBadge({ stageKey, stageName }: StageBadgeProps) {
  const colorClasses =
    stageStyles.get(stageKey) ?? "bg-slate-100 text-slate-700 ring-slate-600/10";

  return (
    <span
      className={`inline-flex max-w-full items-center truncate rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${colorClasses}`}
    >
      {stageName}
    </span>
  );
}
